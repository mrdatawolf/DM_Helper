import { createWizardHost } from './player-wizard-host.js';
import { state } from './player-state.js';
import { loadCharacters, viewCharacter } from './player-characters.js';
import { openLevelUpModal } from './player-character-sheet.js';
import { openEditCharacter } from './player-edit-form.js';
import { filterWizardPayload, loadWizardModules } from './player-wizard-integration.js';

let activeHost = null;
let activeCampaign = null;
let activeSystemContent = null;
let activeUniverseContent = null;

async function currentCampaign() {
    const token = localStorage.getItem('token');
    const data = await apiFetch('/api/auth/campaigns', { headers: { Authorization: `Bearer ${token}` } });
    const campaign = data.campaigns.find(item => item.id === data.current_campaign_id);
    if (!campaign) throw new Error('Select a campaign before creating a character.');
    return campaign;
}

function applyGuideGate() {
    const button = document.getElementById('create-character-btn');
    if (!button || !localStorage.getItem('amber_guide_acknowledged')) return;
    button.disabled = false;
    button.classList.remove('btn-create-locked');
    const reminder = document.getElementById('guide-reminder-btn');
    if (reminder) reminder.style.display = 'none';
}

function showGuideReminder() { document.getElementById('guide-reminder-modal').classList.add('show'); }
function acknowledgeGuide() {
    localStorage.setItem('amber_guide_acknowledged', '1');
    document.getElementById('guide-reminder-modal').classList.remove('show');
    applyGuideGate();
}

function renderLoadError(message) {
    const body = document.querySelector('#create-character-modal .wizard-body');
    body.replaceChildren();
    const error = document.createElement('p');
    error.className = 'error-message';
    error.textContent = message;
    body.appendChild(error);
}

async function openCreateCharacter() {
    if (!localStorage.getItem('amber_guide_acknowledged')) return;
    document.getElementById('create-character-modal').classList.add('show');
    try {
        activeCampaign = await currentCampaign();
        const [{ systemSteps, universeSteps }, shadows, systemContent, universeContent] = await Promise.all([
            loadWizardModules(activeCampaign),
            activeCampaign.universe_id ? apiFetch('/api/shadows?startingOnly=true') : Promise.resolve([]),
            apiFetch('/api/system/content/wizard'),
            activeCampaign.universe_id ? apiFetch('/api/universe/content/wizard') : Promise.resolve({})
        ]);
        activeSystemContent = systemContent;
        activeUniverseContent = universeContent;
        const progress = document.getElementById('wizard-steps');
        const body = document.querySelector('#create-character-modal .wizard-body');
        progress.replaceChildren();
        activeHost = createWizardHost({
            systemSteps, universeSteps, container: body,
            counter: document.getElementById('wizard-step-counter'),
            backButton: document.getElementById('wizard-back-btn'),
            nextButton: document.getElementById('wizard-next-btn'),
            submitButtons: submitButtons(),
            infoPanel: document.getElementById('wizard-info-panel'),
            wizardState: { shadows },
            filterForReview: wizardState => filterWizardPayload(wizardState, activeCampaign, activeSystemContent,
                activeUniverseContent, { forReview: true }),
            onValidationError: message => showToast(message)
        });
        for (const [index, step] of activeHost.steps.entries()) {
            const marker = document.createElement('div');
            marker.className = 'wstep';
            marker.textContent = `${index + 1}. ${step.title}`;
            progress.appendChild(marker);
        }
        activeHost.render();
    } catch (error) {
        activeHost = null;
        renderLoadError(error.message);
        showToast(error.message);
    }
}

function closeCreateCharacter() {
    document.getElementById('create-character-modal').classList.remove('show');
    activeHost = null;
}
function wizardNext() { if (activeHost) activeHost.next(); }
function wizardBack() { if (activeHost) activeHost.back(); }

// D&D characters can go straight on to level 2 and beyond (TASK-056): the
// "advance to level N" path is the level-up flow, one level at a time.
function submitButtons() {
    const levelButton = document.getElementById('wizard-submit-level-btn');
    const buttons = [document.getElementById('wizard-submit-btn'), document.getElementById('wizard-submit-edit-btn')];
    if (levelButton && activeCampaign?.system_id === 'dnd5e') buttons.push(levelButton);
    else if (levelButton) levelButton.style.display = 'none';
    return buttons;
}

async function wizardSubmit(continueToEdit = false) {
    if (!activeHost || activeHost.currentStep.id !== 'host:review') return;
    const buttons = submitButtons();
    buttons.forEach(button => { button.disabled = true; });
    try {
        const payload = filterWizardPayload(activeHost.wizardState, activeCampaign, activeSystemContent, activeUniverseContent);
        const character = await apiFetch('/api/characters', {
            method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
            body: JSON.stringify(payload)
        });
        closeCreateCharacter();
        await loadCharacters();
        if (continueToEdit === 'level-up') {
            await viewCharacter(character.id);
            await openLevelUpModal(character, () => viewCharacter(character.id));
        } else if (continueToEdit) openEditCharacter(character.id);
    } catch (error) {
        // The host returns the player to the step that owns the error and shows it there.
        if (error.body && activeHost) activeHost.showSubmissionError(error.body);
        else showToast(`Error: ${error.message}`);
    } finally {
        buttons.forEach(button => { button.disabled = false; });
    }
}

Object.assign(window, { acknowledgeGuide, closeCreateCharacter, openCreateCharacter, showGuideReminder, wizardBack, wizardNext, wizardSubmit });

export { applyGuideGate, closeCreateCharacter, filterWizardPayload, loadWizardModules };
