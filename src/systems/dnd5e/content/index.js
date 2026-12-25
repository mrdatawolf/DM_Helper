const metadata = require('./srd/metadata');
const collections = ['classes', 'subclasses', 'species', 'backgrounds', 'feats', 'spells', 'options'];
const base = { ...metadata, classes: require('./srd/classes'), subclasses: require('./srd/subclasses'), species: require('./srd/species'),
    backgrounds: require('./srd/backgrounds'), feats: require('./srd/feats'),
    spells: require('./srd/spells'), options: require('./srd/options') };
const grantKinds = new Set('skill save armor weapon tool language expertise mastery feature feat spell size speed abilityIncrease spellcasting'.split(' '));
const predicateKinds = new Set('level class abilityMinimum proficiency feat option knowsSpell all any'.split(' '));
const statKeys = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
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
        // knowsSpell: the character knows at least one of the listed spells (IDs resolve via the walk).
        if (p.kind === 'knowsSpell' && (!Array.isArray(p.spellIds) || !p.spellIds.length ||
            p.spellIds.some(id => !pack.spells.some(s => s.id === id)))) throw new Error('Invalid knowsSpell predicate');
    }
    function walk(value) {
        if (!value || typeof value !== 'object') return;
        if ('deferredUntil' in value || 'deferredSpellChoices' in value) throw new Error('Unresolved deferred spell content');
        if ('pendingOptions' in value) throw new Error('Unresolved pending choice options');
        if (value.choices) value.choices.forEach(choice => {
            if (!Array.isArray(choice.optionIds)) throw new Error('Missing choice options');
            if (choice.kind === 'mastery' && (choice.count < 1 || choice.optionIds.some(id =>
                !pack.options.some(o => o.id === id && o.kind === 'weapon' &&
                    (!choice.meleeOnly || o.weaponType === 'Melee'))))) throw new Error('Invalid mastery choice');
            if (choice.creatureType === 'Beast' && (
                !Number.isFinite(choice.maximumChallengeRating) || choice.maximumChallengeRating < 0 ||
                typeof choice.allowFlySpeed !== 'boolean' || choice.optionIds.some(id =>
                    !pack.options.some(o => o.id === id && o.kind === 'beast' &&
                        o.challengeRating <= choice.maximumChallengeRating &&
                        (choice.allowFlySpeed || o.speeds.fly === 0))))) throw new Error('Invalid beast choice');
            if (choice.kind === 'spell') {
                const lists = choice.spellListIds || [choice.spellListId];
                if (!Array.isArray(lists) || !lists.length ||
                    !lists.includes(choice.spellListId) ||
                    lists.some(id => !pack.options.some(o => o.id === id && o.kind === 'spell-list')) ||
                    !Number.isInteger(choice.spellLevelMinimum) || !Number.isInteger(choice.spellLevelMaximum) ||
                    choice.spellLevelMinimum < 0 || choice.spellLevelMaximum > 9 ||
                    choice.spellLevelMinimum > choice.spellLevelMaximum ||
                    choice.optionIds.some(id => !pack.spells.some(s => s.id === id &&
                        s.level >= choice.spellLevelMinimum && s.level <= choice.spellLevelMaximum &&
                        (!choice.school || s.school === choice.school) &&
                        (!choice.castingTime || s.castingTime.split(' or Ritual')[0] === choice.castingTime) &&
                        (!choice.ritualOnly || s.ritual) &&
                        s.spellListIds.some(list => lists.includes(list))))) throw new Error('Invalid spell choice');
            }
            if (choice.selectedSpellGrant) {
                const g = choice.selectedSpellGrant;
                if (choice.kind !== 'spell' || !statKeys.includes(g.castingAbility) ||
                    typeof g.alwaysPrepared !== 'boolean' || typeof g.countsAgainstPreparedSpells !== 'boolean' ||
                    typeof g.canUseSpellSlots !== 'boolean') throw new Error('Invalid selected spell grant');
            }
        });
        if (value.grants) value.grants.forEach(g => {
            if (!grantKinds.has(g.kind)) throw new Error(`Unknown grant: ${g.kind}`);
            if (g.kind === 'spell' && !pack.spells.some(s => s.id === g.targetId)) throw new Error(`Unresolved reference: ${g.targetId}`);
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
            if (!statKeys.includes(entry.spellcasting.ability) ||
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
    const schools = new Set('Abjuration Conjuration Divination Enchantment Evocation Illusion Necromancy Transmutation'.split(' '));
    pack.spells.forEach(spell => {
        if (!spell.name || !spell.description || !spell.source?.kind || !spell.source?.label || !spell.source?.reference ||
            !Array.isArray(spell.grants) || !Array.isArray(spell.choices) ||
            !Number.isInteger(spell.level) || spell.level < 0 || spell.level > 9 || !schools.has(spell.school) ||
            !spell.castingTime || !spell.range || !spell.duration ||
            typeof spell.concentration !== 'boolean' || typeof spell.ritual !== 'boolean' ||
            !Array.isArray(spell.components) || !spell.components.length ||
            new Set(spell.components).size !== spell.components.length ||
            spell.components.some(c => !['V', 'S', 'M'].includes(c)) ||
            typeof spell.materialComponents !== 'string' ||
            spell.components.includes('M') !== Boolean(spell.materialComponents) ||
            !Array.isArray(spell.classIds) || !spell.classIds.length ||
            new Set(spell.classIds).size !== spell.classIds.length ||
            spell.classIds.some(id => !pack.classes.some(c => c.id === id)) ||
            !Array.isArray(spell.spellListIds) || spell.spellListIds.length !== spell.classIds.length ||
            new Set(spell.spellListIds).size !== spell.spellListIds.length ||
            spell.spellListIds.some(id => !pack.options.some(o => o.id === id && o.kind === 'spell-list' &&
                spell.classIds.includes(o.classId) && o.spellIds?.includes(spell.id)))) throw new Error('Invalid spell entry');
    });
    pack.options.filter(o => o.kind === 'spell-list').forEach(list => {
        if (!pack.classes.some(c => c.id === list.classId) || !Array.isArray(list.spellIds) ||
            new Set(list.spellIds).size !== list.spellIds.length ||
            list.spellIds.some(id => !pack.spells.some(s => s.id === id && s.spellListIds.includes(list.id) &&
                s.classIds.includes(list.classId)))) throw new Error('Invalid spell list');
    });
    pack.options.filter(o => ['weapon', 'armor', 'condition', 'beast', 'mastery-property'].includes(o.kind)).forEach(option => {
        if (!option.name || !option.description || !option.source?.reference ||
            !Number.isInteger(option.source.page) || !Array.isArray(option.grants) ||
            !Array.isArray(option.choices)) throw new Error('Invalid option entry');
        if (option.kind === 'weapon' && (
            !['Simple', 'Martial'].includes(option.category) || !['Melee', 'Ranged'].includes(option.weaponType) ||
            !/^\d+(d\d+)?$/.test(option.damage) || !['Bludgeoning', 'Piercing', 'Slashing'].includes(option.damageType) ||
            !Array.isArray(option.properties) || option.properties.some(p =>
                !['Ammunition', 'Finesse', 'Heavy', 'Light', 'Loading', 'Reach', 'Thrown', 'Two-Handed', 'Versatile'].includes(p.name) ||
                (['Ammunition', 'Thrown'].includes(p.name) && (!p.range || p.range.unit !== 'ft' ||
                    !Number.isFinite(p.range.normal) || p.range.normal <= 0 ||
                    !Number.isFinite(p.range.long) || p.range.long < p.range.normal)) ||
                (p.name === 'Versatile' && !/^\d+d\d+$/.test(p.damage))) ||
            !pack.options.some(o => o.id === option.masteryPropertyId && o.kind === 'mastery-property') ||
            !Number.isFinite(option.cost?.amount) || option.cost.amount < 0 || !['CP', 'SP', 'GP'].includes(option.cost.currency) ||
            !Number.isFinite(option.weight?.amount) || option.weight.amount < 0 || option.weight.unit !== 'lb' ||
            option.grants.some(g => g.kind !== 'mastery' || g.targetId !== option.id))) throw new Error('Invalid weapon entry');
        if (option.kind === 'condition' && (typeof option.summary !== 'string' || !option.summary.trim() ||
            /[\r\n]/.test(option.summary) || option.source.kind !== 'srd' || !option.source.label)) throw new Error('Invalid condition entry');
        if (option.kind === 'armor' && (!['Light', 'Medium', 'Heavy', 'Shield'].includes(option.category) ||
            (option.category === 'Shield' ? !Number.isInteger(option.acBonus) || option.acBonus < 0
                : !Number.isInteger(option.baseAc) || option.baseAc < 10 ||
                    !(option.dexCap === null || (Number.isInteger(option.dexCap) && option.dexCap >= 0))) ||
            !(option.strengthRequirement === null || Number.isInteger(option.strengthRequirement)) ||
            typeof option.stealthDisadvantage !== 'boolean')) throw new Error('Invalid armor entry');
        if (option.kind === 'beast' && (option.creatureType !== 'Beast' ||
            !['Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan'].includes(option.size) ||
            !Number.isFinite(option.challengeRating) || option.challengeRating < 0 ||
            !option.speeds || !['walk', 'fly', 'swim'].every(k => k in option.speeds) ||
            Object.entries(option.speeds).some(([k, v]) => !['walk', 'fly', 'swim', 'climb', 'burrow'].includes(k) ||
                !Number.isFinite(v) || v < 0))) throw new Error('Invalid beast entry');
    });
    // Character-origin rules (SRD p. 20): fixed and chosen languages must name language options.
    const origin = pack.rules?.origin;
    if (origin) {
        const isLanguage = id => pack.options.some(o => o.id === id && o.kind === 'language');
        if (!Array.isArray(origin.grants) || !Array.isArray(origin.choices) ||
            origin.grants.some(g => g.kind !== 'language' || !isLanguage(g.targetId)) ||
            origin.choices.some(c => c.kind !== 'language' || !Number.isInteger(c.count) || c.count < 0 ||
                !Array.isArray(c.optionIds) || c.optionIds.length < c.count || !c.optionIds.every(isLanguage))) {
            throw new Error('Invalid origin rules');
        }
    }
    return pack;
}
function assemblePack(contribution = {}) {
    const pack = structuredClone(base);
    for (const key of collections) pack[key].push(...structuredClone(contribution[key] || []));
    pack.contributions = contribution.id ? [{ id: contribution.id, revision: contribution.revision }] : [];
    return validatePack(pack);
}
module.exports = { assemblePack, validatePack };
