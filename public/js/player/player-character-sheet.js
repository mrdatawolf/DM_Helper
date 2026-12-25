import '../ability-conversion.js';
import '../dnd-computed-character.js';
import '../dnd5e-sheet-fill.js';
import '../dnd5e-liminal-sheet.js';

const { scoreFromPercentile, dndModifier, percentileFromScore } = AbilityConversion;
const { computedCharacter } = DndComputedCharacter;

const ABILITIES = [
    ['strength', 'STR', 'Strength'], ['dexterity', 'DEX', 'Dexterity'],
    ['constitution', 'CON', 'Constitution'], ['intelligence', 'INT', 'Intelligence'],
    ['wisdom', 'WIS', 'Wisdom'], ['charisma', 'CHA', 'Charisma'],
];
const SKILLS = [
    ['acrobatics', 'Acrobatics', 'dexterity'], ['animal_handling', 'Animal Handling', 'wisdom'],
    ['arcana', 'Arcana', 'intelligence'], ['athletics', 'Athletics', 'strength'],
    ['deception', 'Deception', 'charisma'], ['history', 'History', 'intelligence'],
    ['insight', 'Insight', 'wisdom'], ['intimidation', 'Intimidation', 'charisma'],
    ['investigation', 'Investigation', 'intelligence'], ['medicine', 'Medicine', 'wisdom'],
    ['nature', 'Nature', 'intelligence'], ['perception', 'Perception', 'wisdom'],
    ['performance', 'Performance', 'charisma'], ['persuasion', 'Persuasion', 'charisma'],
    ['religion', 'Religion', 'intelligence'], ['sleight_of_hand', 'Sleight of Hand', 'dexterity'],
    ['stealth', 'Stealth', 'dexterity'], ['survival', 'Survival', 'wisdom'],
];

const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const signed = value => Number(value) >= 0 ? `+${Number(value)}` : String(Number(value));
const number = (value, fallback = 0) => Number.isFinite(Number(value)) ? Number(value) : fallback;

// Choices for 'select' slots. Values match the edit form's Spells tab; a stored
// full ability name (e.g. "Charisma") resolves to its abbreviation.
const SELECT_FIELDS = {
    spellcasting_ability: {
        options: [['', 'None'], ['INT', 'Intelligence'], ['WIS', 'Wisdom'], ['CHA', 'Charisma']],
        normalize: value => {
            const stored = String(value ?? '').toLowerCase();
            return ABILITIES.find(([key, short]) => stored === key || stored === short.toLowerCase())?.[1] ?? '';
        },
    },
};
const selectLabel = (field, value) => {
    const { options, normalize } = SELECT_FIELDS[field];
    return options.find(([optionValue]) => optionValue && optionValue === normalize(value))?.[1] ?? value;
};

// Creates the one reusable inline-edit control used by every scalar sheet field.
function editableField(container, fieldName, value, type = 'text') {
    const element = document.createElement('span');
    element.className = 'sheet-editable';
    element.dataset.field = fieldName;
    element.dataset.type = type;
    element.tabIndex = 0;
    element.title = 'Click to edit';
    element.textContent = type === 'checkbox' ? (value ? '✓' : '○') : (value ?? '—');
    container.append(element);
    return element;
}

async function saveCharacterField(character, fieldName, value) {
    await apiFetch(`/api/characters/${character.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify({ [fieldName]: value }),
    });
}

function activateInlineEditing(container, character, refresh) {
    container.querySelectorAll('[data-edit-slot]').forEach(slot => {
        const type = slot.dataset.editType || 'text';
        const storedValue = character[slot.dataset.editSlot];
        const displayValue = slot.dataset.editShown !== undefined ? (slot.dataset.editShown || null) : type === 'ability' ? scoreFromPercentile(number(storedValue, 31))
            : type === 'select' ? selectLabel(slot.dataset.editSlot, storedValue) : storedValue;
        editableField(slot, slot.dataset.editSlot, displayValue, type);
    });
    const begin = async element => {
        if (element.dataset.type === 'checkbox') {
            try {
                await saveCharacterField(character, element.dataset.field, character[element.dataset.field] ? 0 : 1);
                await refresh();
            } catch (error) { showToast(error.message); }
            return;
        }
        if (element.querySelector('input, textarea, select')) return;
        const oldValue = character[element.dataset.field] ?? '';
        let input;
        if (element.dataset.type === 'select') {
            const { options, normalize } = SELECT_FIELDS[element.dataset.field];
            input = document.createElement('select');
            options.forEach(([value, label]) => {
                const option = document.createElement('option');
                option.value = value; option.textContent = label;
                input.append(option);
            });
            input.value = normalize(oldValue);
        } else {
            input = element.dataset.type === 'textarea' ? document.createElement('textarea') : document.createElement('input');
            input.type = element.dataset.type === 'ability' ? 'number' : (element.dataset.type || 'text');
            input.value = element.dataset.type === 'ability' ? scoreFromPercentile(number(oldValue, 31)) : oldValue;
            if (element.dataset.type === 'ability') { input.min = '1'; input.max = '30'; }
        }
        element.textContent = '';
        element.append(input);
        input.focus(); if (input.select) input.select();
        let saving = false;
        const save = async () => {
            if (saving) return; saving = true;
            let value = input.value === '' ? null : input.value;
            if (['number', 'ability'].includes(element.dataset.type) && value !== null) value = number(value);
            if (element.dataset.type === 'ability') value = percentileFromScore(value);
            try { await saveCharacterField(character, element.dataset.field, value); await refresh(); }
            catch (error) { showToast(error.message); await refresh(); }
        };
        input.addEventListener('blur', save, { once: true });
        if (input.tagName === 'SELECT') input.addEventListener('change', save, { once: true });
        input.addEventListener('keydown', event => { if (event.key === 'Enter' && input.tagName !== 'TEXTAREA') input.blur(); });
    };
    container.addEventListener('click', event => {
        const editable = event.target.closest('.sheet-editable');
        if (editable) begin(editable);
    });
    container.addEventListener('keydown', event => {
        const editable = event.target.closest('.sheet-editable');
        if (editable && ['Enter', ' '].includes(event.key)) { event.preventDefault(); begin(editable); }
    });
}

function slot(field, type = 'text') {
    return `<span data-edit-slot="${field}" data-edit-type="${type}"></span>`;
}

// Shared list wiring for both child resources; config supplies only their field shapes.
function editableList(container, character, config, refresh) {
    container.addEventListener('click', async event => {
        const action = event.target.dataset.listAction;
        if (!action) return;
        const row = event.target.closest('[data-list-id]');
        try {
            if (action === 'delete') {
                await apiFetch(`/api/characters/${character.id}/${config.resource}/${row.dataset.listId}`, {
                    method: 'DELETE', headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
                });
            } else if (action === 'add') {
                const body = config.create();
                if (!body) return;
                await apiFetch(`/api/characters/${character.id}/${config.resource}`, {
                    method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
                    body: JSON.stringify(body)
                });
            } else if (action === 'toggle') {
                await apiFetch(`/api/characters/${character.id}/${config.resource}/${row.dataset.listId}`, {
                    method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
                    body: JSON.stringify({ is_prepared: event.target.checked ? 1 : 0 })
                });
            } else if (action === 'edit') {
                const item = character[config.resource].find(entry => String(entry.id) === row.dataset.listId);
                const body = config.edit(item);
                if (!body) return;
                await apiFetch(`/api/characters/${character.id}/${config.resource}/${item.id}`, {
                    method: 'PUT', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
                    body: JSON.stringify(body)
                });
            }
            await refresh();
        } catch (error) { showToast(error.message); }
    });
}

function promptWeapon(existing = {}) {
    const name = prompt('Weapon name', existing.name || ''); if (name === null || !name.trim()) return null;
    const attack = prompt('Attack bonus', existing.attack_bonus ?? 0); if (attack === null) return null;
    const damage = prompt('Damage / type', existing.damage_type || ''); if (damage === null) return null;
    return { name: name.trim(), attack_bonus: number(attack), damage_type: damage };
}
function promptSpell(existing = {}) {
    const spell_name = prompt('Spell name', existing.spell_name || ''); if (spell_name === null || !spell_name.trim()) return null;
    const spell_level = prompt('Spell level (0 for cantrip)', existing.spell_level ?? 0); if (spell_level === null) return null;
    const casting_time = prompt('Casting time', existing.casting_time || ''); if (casting_time === null) return null;
    const range = prompt('Range', existing.range || ''); if (range === null) return null;
    const components = prompt('Components', existing.components || ''); if (components === null) return null;
    const material_components = prompt('Material components', existing.material_components || ''); if (material_components === null) return null;
    const notes = prompt('Spell notes', existing.notes || ''); if (notes === null) return null;
    return {
        spell_name: spell_name.trim(), spell_level: number(spell_level), casting_time, range,
        components, material_components, notes,
        concentration: confirm('Does this spell require concentration?') ? 1 : 0,
        ritual: confirm('Can this spell be cast as a ritual?') ? 1 : 0,
        is_prepared: existing.is_prepared ?? 1,
    };
}

// The D&D sheet in the Liminal Ranger layout (TASK-060, CONTRACT-006). The
// values come from GET /api/characters/:id/sheet, filled on the server by
// public/js/dnd5e-sheet-fill.js; render() leaves a placeholder that bind()
// fills, then wires inline editing for the hand-entered fields (O1).
function renderDndCharacterSheet(character) {
    return `<section class="dnd-sheet" data-character-id="${escapeHtml(character.id)}">
        <div class="sheet-actions"><button class="btn-primary" data-level-up>Level Up</button> <button class="btn-primary" data-download-pdf>Download PDF</button></div>
        <div data-sheet-mount><p class="panel-note">Loading sheet…</p></div>
    </section>`;
}

async function loadFilledSheet(characterId) {
    return apiFetch(`/api/characters/${characterId}/sheet`, { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
}

// A compact form keeps the condition, source notes and end note together.
function bindConditions(container, character, options, refresh) {
    const host = container.querySelector('[data-condition-form]');
    const request = async (method, id, body) => apiFetch(`/api/characters/${character.id}/conditions${id == null ? '' : `/${encodeURIComponent(id)}`}`, {
        method, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
        ...(body ? { body: JSON.stringify(body) } : {})
    });
    container.addEventListener('click', async event => {
        const button = event.target.closest('[data-list-action]');
        if (!button) return;
        const action = button.dataset.listAction;
        const id = button.closest('[data-list-id]')?.dataset.listId;
        const existing = (character.conditions || []).find(row => String(row.id) === id);
        if (action === 'delete') {
            button.disabled = true;
            try { await request('DELETE', id); await refresh(); }
            catch (error) { showToast(error.message); button.disabled = false; }
            return;
        }
        if (!['add', 'edit'].includes(action)) return;
        const row = existing || {};
        host.innerHTML = `<form class="condition-form">
            <label>Condition <select name="condition_id"><option value="">Other</option>
                ${options.map(option => `<option value="${escapeHtml(option.id)}">${escapeHtml(option.name)}</option>`).join('')}</select></label>
            <label data-condition-name>Name <input name="name" type="text"></label>
            <label data-condition-level hidden>Level <input name="level" type="number" min="1" max="6" step="1"></label>
            <label>Effect <textarea name="effect" placeholder="Leave blank to use the condition summary"></textarea></label>
            <p class="ls-note" data-condition-summary></p>
            <label>Until <input name="until" type="text" placeholder="Save ends (CON 13), Long Rest…"></label>
            <p role="alert" data-condition-error></p>
            <button type="submit">Save condition</button> <button type="button" data-condition-cancel>Cancel</button>
        </form>`;
        const form = host.querySelector('form');
        const input = name => form.elements.namedItem(name);
        // Preserve an unavailable content ID for display rather than silently turning it into Other.
        if (row.condition_id && !options.some(option => option.id === row.condition_id)) {
            const missing = document.createElement('option');
            missing.value = row.condition_id; missing.textContent = `${row.name} (unavailable)`;
            input('condition_id').append(missing);
        }
        for (const name of ['condition_id', 'name', 'effect', 'until']) input(name).value = row[name] || '';
        input('level').value = row.level ?? 1;
        const change = () => {
            const selected = input('condition_id').value;
            const exhaustion = selected === 'srd:condition:exhaustion';
            form.querySelector('[data-condition-name]').hidden = Boolean(selected);
            input('name').required = !selected;
            form.querySelector('[data-condition-level]').hidden = !exhaustion;
            input('level').disabled = !exhaustion;
            input('level').required = exhaustion;
            form.querySelector('[data-condition-summary]').textContent = options.find(option => option.id === selected)?.summary || '';
        };
        change();
        input('condition_id').addEventListener('change', change);
        form.querySelector('[data-condition-cancel]').addEventListener('click', () => host.replaceChildren());
        form.addEventListener('submit', async event => {
            event.preventDefault();
            const save = form.querySelector('[type="submit"]');
            if (save.disabled) return;
            save.disabled = true;
            const body = Object.fromEntries(['condition_id', 'name', 'effect', 'until'].map(name => [name, input(name).value]));
            body.level = input('level').disabled ? null : Number(input('level').value);
            try { await request(existing ? 'PUT' : 'POST', existing?.id, body); await refresh(); }
            catch (error) { form.querySelector('[data-condition-error]').textContent = error.message; save.disabled = false; }
        });
        input('condition_id').focus();
    });
}

/** Feats spent on a session ledger row: hand-entered by the player (CONTRACT-006 Q10). */
function bindLedger(container, character, refresh) {
    container.addEventListener('click', async event => {
        const button = event.target.closest('[data-feats-spent]');
        if (!button) return;
        const current = character.ledger_feats_spent?.[button.dataset.featsSpent] ?? '';
        const answer = prompt('Feats spent this session', current);
        if (answer === null) return;
        const map = { ...(character.ledger_feats_spent || {}) };
        if (answer.trim() === '') delete map[button.dataset.featsSpent];
        else map[button.dataset.featsSpent] = Math.trunc(number(answer));
        try { await saveCharacterField(character, 'ledger_feats_spent', map); await refresh(); }
        catch (error) { showToast(error.message); }
    });
}

async function downloadCharacterPdf(character) {
    if (!globalThis.PDFLib) throw new Error('PDF library has not loaded yet');
    const computed = computedCharacter(character);
    const bytes = await fetch('/assets/dnd-5e-character-sheet-template.pdf').then(response => response.arrayBuffer());
    const pdf = await PDFLib.PDFDocument.load(bytes);
    const form = pdf.getForm();
    const setText = (name, value) => { try { form.getTextField(name).setText(String(value ?? '')); } catch {} };
    const setCheck = (name, checked) => { try { if (checked) form.getCheckBox(name).check(); else form.getCheckBox(name).uncheck(); } catch {} };
    setText('Character Name', character.name); setText('Class & Level', `${character.class_type || ''} ${character.subclass || ''} ${character.level || ''}`.trim());
    setText('Background', character.background); setText('Player Name', character.owner_username); setText('Race', character.species); setText('Alignment', character.alignment); setText('Experience Points', character.experience_points);
    for (const [key, , label] of ABILITIES) { setText(`${label} Ability Score`, computed.ability[key].score); setText(`${label} Bonus`, signed(computed.ability[key].modifier)); setText(`${label} Save Score`, signed(computed.ability[key].save)); }
    setText('Inspiration', character.heroic_inspiration ? 'Yes' : ''); setText('Proficiency Bonus', signed(computed.proficiency)); setText('Passive Perception', computed.passivePerception); setText('Initiative', signed(computed.initiative)); setText('Speed', character.speed); setText('Armor Class', character.ac?.value ?? character.armor_class);
    setText('Hit Point Maximum', character.max_hp); setText('Current Hit Points', character.current_hp); setText('Temporary Hit Points', character.temp_hit_points); setText('Hit Dice Total', character.hit_dice_total); setText('Hit Dice Tally', character.hit_dice_current);
    for (let i = 1; i <= 3; i++) { setCheck(`Death Success ${i}`, number(character.death_save_successes) >= i); setCheck(`Death Failure ${i}`, number(character.death_save_failures) >= i); }
    SKILLS.forEach(([key, label]) => { const rank = number(character[`skill_${key}`]); setText(`${label} Score`, signed(computed.skills[key])); setCheck(`${label} Proficiency`, rank >= 1); setCheck(`${label} Expertise`, rank >= 2); });
    (character.weapons || []).slice(0, 6).forEach((weapon, index) => { const n = index + 1; setText(`Weapon ${n} Name`, weapon.name); setText(`Weapon ${n} Bonus`, signed(weapon.attack_bonus)); setText(`Weapon ${n} Damage/Type`, weapon.damage_type); });
    setText('Copper Pieces', character.copper_pieces); setText('Silver Pieces', character.silver_pieces); setText('Gold Pieces', character.gold_pieces); setText('Platinum Pieces', character.platinum_pieces);
    setText('Equipment', (character.gear || []).map(item => `${item.quantity || 1}× ${item.item_name}`).join('\n')); setText('Languages and Other Proficiencies', [character.languages, character.tools_proficiency].filter(Boolean).join('\n'));
    [['Light Armor Proficiency','armor_light'],['Medium Armor Proficiency','armor_medium'],['Heavy Armor Proficiency','armor_heavy'],['Shields Proficiency','armor_shields'],['Simple Weapons Proficiency','weapons_simple'],['Martial Weapons Proficiency','weapons_martial']].forEach(([field,key]) => setCheck(field, character[key]));
    ['Age','Height','Weight','Eyes','Skin','Hair'].forEach(field => setText(field, character[field.toLowerCase()])); setText('Character appearance', character.appearance); setText('Personality Traits', character.personality); setText('Desires', character.desires); setText('Fears', character.fears); setText('Allies and Organisations', character.allies_organizations); setText('Treasure 1', character.treasure); setText('Character Backstory 1', character.backstory);
    setText('Features and Traits', [character.class_features, character.species_traits, character.feats].filter(Boolean).join('\n')); setText('Spellcasting Class', character.class_type); setText('Spellcasting Ability', character.spellcasting_ability); setText('Spell Save DC', computed.spellSaveDc); setText('Spell Attack Bonus', signed(computed.spellAttackBonus));
    for (let level = 1; level <= 9; level++) { setText(`Level ${level} Slots`, character[`spell_slots_${level}_total`]); setText(`Level ${level} Expended`, character[`spell_slots_${level}_expended`]); }
    const grouped = Object.groupBy ? Object.groupBy(character.spells || [], spell => number(spell.spell_level)) : (character.spells || []).reduce((groups, spell) => ((groups[spell.spell_level] ||= []).push(spell), groups), {});
    for (const [levelText, spells] of Object.entries(grouped)) spells.forEach((spell, index) => { const level = Number(levelText); const prefix = level === 0 ? 'Cantrip' : `Level ${level} Spell`; setText(`${prefix} ${index + 1}`, spell.spell_name); if (level > 0) setCheck(`Level ${level} Prepared ${index + 1}`, spell.is_prepared); });
    const output = await pdf.save(); const blob = new Blob([output], { type: 'application/pdf' }); const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `${character.name || 'character'}-sheet.pdf`; link.click(); URL.revokeObjectURL(link.href);
}

async function bindDndCharacterSheet(container, character, refresh) {
    container.querySelector('[data-download-pdf]').addEventListener('click', () => downloadCharacterPdf(character).catch(error => showToast(error.message)));
    container.querySelector('[data-level-up]')?.addEventListener('click', () => openLevelUpModal(character, refresh).catch(error => showToast(error.message)));
    const mount = container.querySelector('[data-sheet-mount]');
    let filled;
    try {
        filled = await loadFilledSheet(character.id);
    } catch (error) {
        mount.innerHTML = `<p class="panel-note error">${escapeHtml(error.message)}</p>`;
        return;
    }
    mount.innerHTML = DndLiminalSheet.renderLiminalSheet(filled, { editable: true });
    // Editing AC starts from the typed value, so it is blank while AC is worked out.
    const sheetCharacter = { ...filled.character, armor_class: filled.lists.ac.override };
    activateInlineEditing(mount, sheetCharacter, refresh);
    editableList(mount.querySelector('[data-list="weapons"]'), sheetCharacter, { resource: 'weapons', create: () => promptWeapon(), edit: promptWeapon }, refresh);
    editableList(mount.querySelector('[data-list="spells"]'), sheetCharacter, { resource: 'spells', create: () => promptSpell(), edit: promptSpell }, refresh);
    bindConditions(mount.querySelector('[data-list="conditions"]'), sheetCharacter, filled.conditionOptions || [], refresh);
    bindLedger(mount, sheetCharacter, refresh);
}

/** Opens the D&D level-up flow (TASK-056) in the shared modal; refreshes the sheet after a level is gained. */
async function openLevelUpModal(character, refresh) {
    const { openLevelUp } = await import('../systems/dnd5e/level-up-panel.js');
    const overlay = document.getElementById('modal-overlay');
    document.getElementById('modal-title').textContent = `Level Up — ${character.name}`;
    const mount = document.getElementById('modal-body');
    mount.replaceChildren();
    overlay.classList.add('active');
    await openLevelUp({
        characterId: character.id, token: localStorage.getItem('token'), mount,
        onDone: () => overlay.classList.remove('active'),
        // The sheet behind the modal is redrawn after each level gained.
        onLevel: () => refresh()
    });
}

if (globalThis.CharacterSystemRegistry) {
    CharacterSystemRegistry.registerRuntime({
        id: 'dnd5e', label: 'D&D 5e',
        sheet: { render: renderDndCharacterSheet, bind: bindDndCharacterSheet },
        dice: { id: 'd20', roll: rollD20WithClaims => rollD20WithClaims() },
        derivedStats: { compute: computedCharacter },
        pdfExport: { export: downloadCharacterPdf }
    });
}

export { bindConditions, bindDndCharacterSheet, computedCharacter, downloadCharacterPdf, editableField, editableList, openLevelUpModal, renderDndCharacterSheet };
