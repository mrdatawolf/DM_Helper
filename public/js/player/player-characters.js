// player-characters.js — split from player-dashboard.js (behavior unchanged)
import { state } from './player-state.js';
import '../imprint-labels.js';
import { switchTab } from './player-core.js';
import { loadCharacterClaims } from './player-claims.js';
import { renderFamiliarsSection } from './player-familiars.js';
import { renderGearSection, renderPowersSection } from './player-gear-powers.js';
import { bindDndCharacterSheet, renderDndCharacterSheet } from './player-character-sheet.js';
import { showModal } from './player-modal-utils.js';

/** The character's Pattern imprint by its short name, with the full name as a tooltip. */
function patternLabel(character) {
    const imprint = ImprintLabels.patternImprint(character);
    return imprint ? `<span title="${imprint.title}">${imprint.label}</span>` : 'None';
}

// Load user's characters
async function loadCharacters() {
    const token = localStorage.getItem('token');
    const container = document.getElementById('characters-list');

    try {
        const data = await apiFetch('/api/auth/characters', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        state.userCharacters = data.characters || [];

        if (state.userCharacters.length === 0) {
            container.innerHTML = `
                <div class="info-message" style="grid-column: 1 / -1;">
                    <h3>Welcome to Your Character Dashboard!</h3>
                    <p>You don't have any characters yet. Click the "Create New Character" button above to get started!</p>
                </div>
            `;
            return;
        }

        // Render character cards
        container.innerHTML = state.userCharacters.map(char => `
            <div class="character-card">
                <div onclick="viewCharacter(${char.id})" style="cursor: pointer;">
                    ${char.image_url ? `<img class="character-thumbnail" src="${escHtml(char.image_url)}" alt="${escHtml(char.name)}">` : ''}
                    <h3>${escHtml(char.name)}</h3>
                    <div class="character-meta">
                        <span>${escHtml(char.species || char.race)}</span>
                        <span>•</span>
                        <span>${escHtml(char.class_type)}</span>
                        <span>•</span>
                        <span>Level ${char.level}</span>
                    </div>
                    <div class="character-stats">
                        <div class="stat-item">
                            <div class="stat-label">HP</div>
                            <div class="stat-value">${char.current_hp}/${char.max_hp}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Order/Chaos</div>
                            <div class="stat-value">${char.order_chaos_value}</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-label">Pattern</div>
                            <div class="stat-value">${patternLabel(char)}</div>
                        </div>
                    </div>
                </div>
                <div class="character-card-actions" style="margin-top: 10px; display: flex; gap: 8px;">
                    <button class="btn-secondary btn-sm" onclick="event.stopPropagation(); viewCharacterStory(${char.id})">Story</button>
                    <button class="btn-secondary btn-sm" onclick="event.stopPropagation(); editCharacterStory(${char.id})">Edit Story</button>
                    <button class="btn-secondary btn-sm" onclick="event.stopPropagation(); viewCharacterAs(${char.id})">View As...</button>
                    <button class="btn-secondary btn-sm" onclick="event.stopPropagation(); openEditCharacter(${char.id})">Edit</button>
                </div>
            </div>
        `).join('');

    } catch (error) {
        if (error.status === 401) {
            window.location.href = '/player-login.html';
            return;
        }
        console.error('Error loading characters:', error);
        console.error('Error details:', error.message);
        console.error('Token present:', !!token);
        container.innerHTML = `
            <div class="error-message" style="grid-column: 1 / -1;">
                <p>Failed to load characters: ${error.message}</p>
                <p>Please check the browser console for details or try refreshing the page.</p>
            </div>
        `;
    }
}

function viewCharacterAs(characterId) {
    const character = state.userCharacters.find(item => item.id === characterId);
    if (!character) return;
    showModal(`View ${character.name} As...`, CharacterSystemRegistry.renderSystemPicker('selectCharacterSystem', characterId));
}

function selectCharacterSystem(characterId, systemId) {
    const character = state.userCharacters.find(item => item.id === characterId);
    const system = CharacterSystemRegistry.getCharacterSystem(systemId);
    if (!character || !system) return;
    showModal(`${character.name} — ${system.label}`, system.render(character));
    if (systemId === 'dnd5e-full') upgradeFullSheet(characterId);
}

// In a D&D campaign, replace the character-only view with the server's filled
// sheet, which has the content pack and universe data (TASK-060, CONTRACT-006).
async function upgradeFullSheet(characterId) {
    try {
        const filled = await apiFetch(`/api/characters/${characterId}/sheet`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        const body = document.getElementById('modal-body');
        if (body?.querySelector('.dnd-full-sheet')) body.innerHTML = DndFullSheet.renderDndFullSheet(filled.character, filled);
    } catch {
        // Not a D&D campaign, or the sheet is unavailable: keep the view shown.
    }
}

// View character details
async function viewCharacter(characterId) {
    const token = localStorage.getItem('token');

    try {
        const character = await apiFetch(`/api/characters/${characterId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        state.currentCharacter = character;

        // Show character sheet
        await displayCharacterSheet(character);

    } catch (error) {
        console.error('Error loading character:', error);
        showToast('Failed to load character details');
    }
}

// Display character sheet
async function displayCharacterSheet(character) {
    const system = await CharacterSystemRegistry.loadActiveSystem(localStorage.getItem('token'));
    const container = document.getElementById('character-details');
    const listContainer = document.getElementById('characters-list');

    // Hide character list, show character sheet
    listContainer.style.display = 'none';
    container.style.display = 'block';

    container.innerHTML = `
        <div class="character-sheet-header">
            <div></div>
            <div style="display: flex; gap: 10px;">
                <button class="btn-primary" onclick="openEditCharacter(${character.id})">Edit Character</button>
                <button class="back-button" onclick="closeCharacterSheet()">← Back to Characters</button>
            </div>
        </div>

        <div class="character-sheet-content">
            ${character.image_url ? `<img class="character-full-image" src="${escHtml(character.image_url)}" alt="${escHtml(character.name)}">` : ''}
            ${system.sheet.render(character)}

            <h3>Amber Attributes</h3>
            <div class="form-grid">
                <div class="stat-display">
                    <strong>Order/Chaos Balance:</strong> ${character.order_chaos_value}
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${character.order_chaos_value}%; background: ${getOrderChaosColor(character.order_chaos_value)}"></div>
                    </div>
                </div>
                <div class="stat-display">
                    <strong>Pattern Imprint:</strong> ${patternLabel(character)}
                </div>
                <div class="stat-display">
                    <strong>Logrus Imprint:</strong> ${character.logrus_imprint ? 'Logrus' : 'None'}
                </div>
                <div class="stat-display">
                    <strong>Blood Purity:</strong> ${escHtml(character.blood_purity) || 'None'}
                </div>
                <div class="stat-display">
                    <strong>Trump Artist:</strong> ${character.trump_artist ? 'Yes' : 'No'}
                </div>
            </div>

            ${renderGearSection(character)}

            ${renderPowersSection(character)}

            ${renderFamiliarsSection(character)}

            <div class="character-actions">
                <button class="btn-primary" onclick="viewCharacterClaims()">View Claims</button>
                <button class="btn-primary" onclick="viewCharacterProgress()">View Progress</button>
            </div>
        </div>
    `;
    system.sheet.bind(container.querySelector('.dnd-sheet'), character, () => viewCharacter(character.id));
}

// Close character sheet
function closeCharacterSheet() {
    document.getElementById('character-details').style.display = 'none';
    document.getElementById('characters-list').style.display = 'grid';
    state.currentCharacter = null;
}

// Get color based on Order/Chaos value
function getOrderChaosColor(value) {
    if (value >= 75) return '#3498db'; // Order blue
    if (value >= 25) return '#95a5a6'; // Neutral gray
    return '#e74c3c'; // Chaos red
}

// View character claims
function viewCharacterClaims() {
    switchTab('claims');
}

// View character progress
function viewCharacterProgress() {
    switchTab('progress');
}

// Load claims for current character
async function loadClaims() {
    if (!state.currentCharacter) {
        document.getElementById('claims-content').innerHTML = `
            <div class="info-message">
                <p>Select a character from "My Characters" to view and manage their claims.</p>
            </div>
        `;
        return;
    }

    // Use the new loadCharacterClaims function
    await loadCharacterClaims(state.currentCharacter.id);
}

// Load progress for current character
async function loadProgress() {
    if (!state.currentCharacter) {
        document.getElementById('progress-content').innerHTML = `
            <div class="info-message">
                <p>Select a character from "My Characters" to view their progress timeline.</p>
            </div>
        `;
        return;
    }

    const token = localStorage.getItem('token');
    const container = document.getElementById('progress-content');

    try {
        const progress = await apiFetch(`/api/progress/character/${state.currentCharacter.id}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (progress.length === 0) {
            container.innerHTML = `
                <div class="info-message">
                    <p>${escHtml(state.currentCharacter.name)} has no progress entries yet.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = `
            <h3>${escHtml(state.currentCharacter.name)}'s Progress Timeline</h3>
            <div class="progress-timeline">
                ${progress.map(entry => `
                    <div class="progress-entry">
                        <h4>Session ${entry.session_id}</h4>
                        <p><strong>Date:</strong> ${new Date(entry.session_date).toLocaleDateString()}</p>
                        ${entry.feats_gained ? `<p><strong>Feats Gained:</strong> ${escHtml(entry.feats_gained)}</p>` : ''}
                        ${entry.order_chaos_shift ? `<p><strong>Order/Chaos Shift:</strong> ${entry.order_chaos_shift > 0 ? '+' : ''}${entry.order_chaos_shift}</p>` : ''}
                        ${entry.notes ? `<p>${escHtml(entry.notes)}</p>` : ''}
                    </div>
                `).join('')}
            </div>
        `;

    } catch (error) {
        console.error('Error loading progress:', error);
        container.innerHTML = `
            <div class="error-message">
                <p>Failed to load progress. Please try again.</p>
            </div>
        `;
    }
}

// Referenced from generated onclick="..." HTML (see ADR-001).
Object.assign(window, {
    closeCharacterSheet, selectCharacterSystem, viewCharacter, viewCharacterAs,
    viewCharacterClaims, viewCharacterProgress,
});

// Used by other player-*.js modules.
export { loadCharacters, loadClaims, loadProgress, viewCharacter };

