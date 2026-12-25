const path = require('path');
const { dndModifier } = require('../../../public/js/ability-conversion');
const { DND5E_CHARACTER_COLUMNS } = require('../../database/migrations/014-character-extension-data');
const { mutateDocument, readDocument, writeDocument } = require('../extension-data');
const { readProfile } = require('../../capabilities/profile');
const { projectPercentiles } = require('./capability-projection');
const build = require('./build');
const { armorClass } = require('../../../public/js/dnd5e-sheet-fill');

const ZERO_FIELDS = DND5E_CHARACTER_COLUMNS.filter(field =>
    field.startsWith('skill_') || field.startsWith('save_') ||
    field.startsWith('spell_slots_') || field.startsWith('armor_') ||
    field.startsWith('weapons_') || field.endsWith('_pieces') ||
    ['temp_hit_points', 'initiative_bonus', 'heroic_inspiration', 'death_save_successes',
        'death_save_failures', 'spell_attack_bonus', 'attunement_slots_used'].includes(field)
);
const SHEET_DEFAULTS = Object.freeze(Object.assign(
    Object.fromEntries(DND5E_CHARACTER_COLUMNS.map(field => [field, null])),
    Object.fromEntries(ZERO_FIELDS.map(field => [field, 0])),
    { armor_class: 10, max_hp: 10, current_hp: 10, speed: 30, proficiency_bonus: 2,
        passive_perception: 10, hit_dice_total: '1d8', hit_dice_current: '1d8',
        spell_save_dc: 8, attunement_slots_max: 3 }
));

// Hand-entered sheet values added by CONTRACT-006 (O1): the field notes under
// the class feature box, and feats spent per session ledger row, keyed by the
// character_progress id. Stored in the sheet document only; no column.
const HAND_ENTERED_FIELDS = Object.freeze(['field_notes', 'ledger_feats_spent']);

function checkHandEntered(updates) {
    const fail = message => Object.assign(new Error(message), { status: 400 });
    if ('field_notes' in updates && updates.field_notes !== null && typeof updates.field_notes !== 'string') {
        throw fail('field_notes must be text');
    }
    if ('ledger_feats_spent' in updates) {
        const value = updates.ledger_feats_spent;
        const ok = value === null || (typeof value === 'object' && !Array.isArray(value)
            && Object.entries(value).every(([key, spent]) => /^\d+$/.test(key) && (spent === null || Number.isInteger(spent))));
        if (!ok) throw fail('ledger_feats_spent must map session ledger rows to whole numbers');
    }
}

// A typed AC overrides the computed one; clearing it goes back to computing
// (CONTRACT-006, TASK-061). The flag is what tells a typed 10 from the default.
function withArmorClassFlag(updates) {
    if (!('armor_class' in updates)) return updates;
    const blank = updates.armor_class === null || updates.armor_class === '';
    const value = blank ? null : Number(updates.armor_class);
    if (!blank && !Number.isInteger(value)) {
        throw Object.assign(new Error('armor_class must be a whole number, or blank'), { status: 400 });
    }
    return { ...updates, armor_class: value, armor_class_manual: blank ? 0 : 1 };
}

function createDocument(sheet = {}) {
    return {
        schema_version: 1,
        sheet: { ...SHEET_DEFAULTS, ...sheet },
        gear: [], powers: [], spells: [], feats: [], weapons: [], conditions: []
    };
}

function hydrateSheet(db, character, system = module.exports) {
    if (!character) return character;
    const data = readDocument(db, character.id, system);
    if (!data) throw new Error(`Missing ${system.namespace} data for character ${character.id}`);
    const profile = readProfile(db, character.id);
    const hydrated = { ...character, ...data.sheet, ...projectPercentiles(profile) };
    // The AC to show wherever the full sheet fill is not run (lists, summaries,
    // edit forms). Uses the base pack: no universe contributes armor.
    return { ...hydrated, conditions: data.conditions || [], ac: armorClass({ character: hydrated, document: data, pack: build.packFor(null) }) };
}

function hydrateCharacter(db, character, system = module.exports) {
    const hydrated = hydrateSheet(db, character, system);
    const data = readDocument(db, character.id, system);
    return { ...hydrated,
        gear: data.gear || [], powers: data.powers || [],
        spells: [...(data.spells || [])].sort((a, b) => a.spell_level - b.spell_level || a.spell_name.localeCompare(b.spell_name)),
        weapons: [...(data.weapons || [])].sort((a, b) => a.sort_order - b.sort_order || a.id - b.id) };
}

function updateSheet(db, characterId, updates, system = module.exports) {
    checkHandEntered(updates);
    const changes = withArmorClassFlag(updates);
    return mutateDocument(db, characterId, system, data => Object.assign(data.sheet, changes));
}

function rollD20(random = Math.random) {
    return Math.floor(random() * 20) + 1;
}

module.exports = Object.freeze({
    id: 'dnd5e',
    label: 'D&D 5e',
    namespace: 'system:dnd5e',
    content: Object.freeze({
        wizard: require('./content/player-wizard-data'),
        wizardPack: build.wizardPack,
        guidePath: path.join(__dirname, 'content', 'PLAYER_GUIDE.md')
    }),
    // Structured creation fields (CONTRACT-005). The build's rules live in
    // CONTRACT-004; build.js resolves it against the campaign's content pack.
    submission: Object.freeze({
        [build.FIELD]: Object.freeze({ resolve: build.resolve, derivedFields: build.DERIVED_FIELDS })
    }),
    sheet: Object.freeze({
        read: 'character_extension_data',
        browserRenderer: '/js/player/player-character-sheet.js',
        fields: Object.freeze([...DND5E_CHARACTER_COLUMNS, ...HAND_ENTERED_FIELDS]),
        defaults: SHEET_DEFAULTS,
        createDocument,
        hydrateCharacter,
        hydrateSheet,
        update: updateSheet,
        readDocument: (db, characterId) => readDocument(db, characterId, module.exports),
        writeDocument: (db, characterId, document) => writeDocument(db, characterId, module.exports, document),
        mutateDocument: (db, characterId, mutation) => mutateDocument(db, characterId, module.exports, mutation)
    }),
    dice: Object.freeze({ id: 'd20', roll: rollD20 }),
    derivedStats: Object.freeze({ abilityModifier: dndModifier }),
    pdfExport: Object.freeze({
        template: '/assets/dnd-5e-character-sheet-template.pdf',
        browserExporter: 'downloadCharacterPdf'
    }),
    conversionRenderer: Object.freeze({ id: 'dnd5e', browserRenderer: '/js/dnd-readonly-sheet.js' })
});
