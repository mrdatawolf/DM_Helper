const metadata = require('./srd/metadata');
const collections = ['classes', 'subclasses', 'species', 'backgrounds', 'feats', 'spells', 'options'];
const base = { ...metadata, classes: require('./srd/classes'), subclasses: require('./srd/subclasses'), species: require('./srd/species'),
    backgrounds: require('./srd/backgrounds'), feats: require('./srd/feats'),
    spells: [], options: require('./srd/options') };
const grantKinds = new Set('skill save armor weapon tool language expertise mastery feature feat spell size speed abilityIncrease spellcasting'.split(' '));
// Choices whose option lists live in content not yet in the pack. Each marker is only
// accepted while its slice is listed in metadata.incompleteSlices.
const pendingOptionKinds = Object.freeze({
    weapons: { kind: 'mastery', slice: 'weapons' },
    beastForms: { kind: 'feature', slice: 'beasts' }
});
const predicateKinds = new Set('level class abilityMinimum proficiency feat option all any'.split(' '));
// Spell slots per row: standard slots, or Pact Magic (a slot count at one slot level).
function slotsValid(spellcasting, row) {
    if (spellcasting.type === 'pactMagic') {
        const pact = row.pactMagic;
        return Boolean(pact) && Number.isInteger(pact.slots) && pact.slots > 0 &&
            Number.isInteger(pact.slotLevel) && pact.slotLevel >= 1 && pact.slotLevel <= 5;
    }
    return Boolean(row.spellSlots);
}
function validatePack(pack) {
    if (!pack.source?.license || !pack.source?.attribution) throw new Error('Missing pack license or attribution');
    const ids = new Set();
    function register(value) {
        if (!value || typeof value !== 'object') return;
        if (value.id) {
            if (ids.has(value.id)) throw new Error(`Duplicate ID: ${value.id}`);
            ids.add(value.id);
        }
        for (const child of Object.values(value)) {
            if (Array.isArray(child)) child.forEach(register);
            else if (child && typeof child === 'object') register(child);
        }
    }
    collections.forEach(key => {
        if (!Array.isArray(pack[key])) throw new Error(`Missing collection: ${key}`);
        pack[key].forEach(register);
    });
    function predicate(p) {
        if (!predicateKinds.has(p.kind)) throw new Error(`Unknown predicate: ${p.kind}`);
        if (p.kind === 'all' || p.kind === 'any') {
            if (!Array.isArray(p.predicates) || !p.predicates.length) throw new Error('Empty predicate group');
            p.predicates.forEach(predicate);
        }
    }
    function walk(value) {
        if (!value || typeof value !== 'object') return;
        if ('pendingOptions' in value) {
            const pending = pendingOptionKinds[value.pendingOptions];
            if (!pending || value.kind !== pending.kind ||
                'optionIds' in value || !Number.isInteger(value.count) || value.count < 1 ||
                !pack.incompleteSlices?.includes(pending.slice)) throw new Error('Invalid pending choice options');
        }
        if (value.choices) value.choices.forEach(choice => {
            if (choice.deferredUntil === 'slice3') {
                if (!pack.incompleteSlices?.includes('spells') || choice.kind !== 'spell' ||
                    !pack.options.some(o => o.id === choice.spellListId && o.kind === 'spell-list') ||
                    'optionIds' in choice || !Number.isInteger(choice.count) || choice.count < 1 ||
                    !Number.isInteger(choice.spellLevelMinimum) || !Number.isInteger(choice.spellLevelMaximum) ||
                    choice.spellLevelMinimum < 0 || choice.spellLevelMaximum > 9 ||
                    choice.spellLevelMinimum > choice.spellLevelMaximum) throw new Error('Invalid deferred spell choice');
                return;
            }
            if (!Array.isArray(choice.optionIds) && !(choice.pendingOptions in pendingOptionKinds)) throw new Error('Missing choice options');
        });
        if (value.grants) value.grants.forEach(g => {
            if (!grantKinds.has(g.kind)) throw new Error(`Unknown grant: ${g.kind}`);
        });
        if (value.prerequisites) value.prerequisites.forEach(predicate);
        if (value.optionIds) {
            if (!Number.isInteger(value.count) || value.count < 0 || value.count > new Set(value.optionIds).size) throw new Error('Unsatisfiable choice count');
            if (new Set(value.optionIds).size !== value.optionIds.length) throw new Error('Duplicate choice option');
        }
        for (const key of ['cantrips', 'preparedSpells']) {
            if (key in value && (!Number.isInteger(value[key]) || value[key] < 0)) throw new Error('Invalid spell count');
        }
        if ('spellSlots' in value) {
            if (!value.spellSlots || typeof value.spellSlots !== 'object' || Array.isArray(value.spellSlots) ||
                Object.entries(value.spellSlots).some(([level, count]) => !/^[1-9]$/.test(level) ||
                    !Number.isInteger(count) || count < 0)) throw new Error('Invalid spell slots');
        }
        for (const [key, child] of Object.entries(value)) {
            if (key === 'targetId' && value.kind === 'spell' && value.deferredUntil === 'slice3' && pack.incompleteSlices?.includes('spells') && /^srd:spell:/.test(child) && value.value?.name) continue;
            if (key !== 'id' && /Id$/.test(key) && child != null && !ids.has(child)) throw new Error(`Unresolved reference: ${child}`);
            if (/Ids$/.test(key) && Array.isArray(child)) child.forEach(id => {
                if (!ids.has(id)) throw new Error(`Unresolved reference: ${id}`);
            });
            if (Array.isArray(child)) child.forEach(walk);
            else if (child && typeof child === 'object') walk(child);
        }
    }
    collections.forEach(key => pack[key].forEach(walk));
    function progression(entry, isClass) {
        if (!entry.name || !entry.description || !entry.source?.kind || !entry.source?.label || !entry.source?.reference) throw new Error('Invalid class or subclass entry');
        const rows = entry.progression;
        if (!Array.isArray(rows) || !rows.length || (isClass && rows.length !== 20)) throw new Error('Invalid progression');
        rows.forEach((row, i) => {
            if (!Number.isInteger(row.level) || row.level < 1 || row.level > 20 ||
                (i && row.level <= rows[i - 1].level) || (isClass && row.level !== i + 1)) throw new Error('Invalid progression level');
            if (!Array.isArray(row.features) || row.features.some(f => !f.id || !f.name || !f.description)) throw new Error('Invalid progression features');
            if (isClass && (row.proficiencyBonus !== 2 + Math.floor((row.level - 1) / 4) ||
                !row.columns || !Array.isArray(row.choices))) throw new Error('Invalid class progression');
        });
    }
    pack.classes.forEach(entry => {
        progression(entry, true);
        if (![6, 8, 10, 12].includes(entry.hitDie) || !Array.isArray(entry.saves) ||
            !Array.isArray(entry.primary) || !Array.isArray(entry.secondary) || !entry.minStats || !entry.desc ||
            !Array.isArray(entry.grants) || !Array.isArray(entry.choices) ||
            !Number.isInteger(entry.subclassLevel) || entry.subclassLevel < 1 || entry.subclassLevel > 20 ||
            !Array.isArray(entry.subclassIds)) throw new Error('Invalid class traits');
        if (entry.spellcasting) {
            if (!['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'].includes(entry.spellcasting.ability) ||
                !entry.spellcasting.focus || !entry.spellcasting.preparation ||
                !pack.options.some(o => o.kind === 'spell-list' && o.id === entry.spellcasting.spellListId) ||
                entry.progression.some(row => !('preparedSpells' in row) || !slotsValid(entry.spellcasting, row))) throw new Error('Invalid class spellcasting');
        }
        entry.subclassIds.forEach(id => {
            if (!pack.subclasses.some(s => s.id === id && s.classId === entry.id)) throw new Error('Invalid subclass ownership');
        });
    });
    pack.subclasses.forEach(entry => {
        progression(entry, false);
        const parent = pack.classes.find(c => c.id === entry.classId);
        if (!parent || !parent.subclassIds.includes(entry.id) || entry.progression[0].level !== parent.subclassLevel) throw new Error('Invalid subclass ownership');
    });
    return pack;
}
function assemblePack(contribution = {}) {
    const pack = structuredClone(base);
    for (const key of collections) pack[key].push(...structuredClone(contribution[key] || []));
    pack.contributions = contribution.id ? [{ id: contribution.id, revision: contribution.revision }] : [];
    return validatePack(pack);
}
module.exports = { assemblePack, validatePack };
