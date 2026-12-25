// TASK-061: AC worked out from equipped armor, shields and features
// (CONTRACT-006 "Armor class"; SRD 5.2.1 p. 92).
const test = require('node:test');
const assert = require('node:assert');
const { armorClass } = require('../public/js/dnd5e-sheet-fill');
const { percentileFromScore } = require('../public/js/ability-conversion');
const { assemblePack, validatePack } = require('../src/systems/dnd5e/content');

const pack = assemblePack();
const KEYS = { STR: 'strength', DEX: 'dexterity', CON: 'constitution', INT: 'intelligence', WIS: 'wisdom', CHA: 'charisma' };

/** gear: names, or [name, extra fields]; all equipped unless overridden. */
function ac({ scores = {}, gear = [], feats = [], ...character } = {}) {
    const all = { STR: 16, DEX: 18, CON: 14, INT: 10, WIS: 16, CHA: 16, ...scores };
    return armorClass({
        pack, document: { sheet: {}, feats },
        character: {
            class_type: 'Fighter', armor_class: 10, armor_light: 1, armor_medium: 1, armor_heavy: 1, armor_shields: 1,
            ...Object.fromEntries(Object.entries(all).map(([stat, score]) => [KEYS[stat], score === null ? null : percentileFromScore(score)])),
            gear: gear.map(item => (Array.isArray(item) ? { item_name: item[0], is_equipped: 1, ...item[1] } : { item_name: item, is_equipped: 1 })),
            ...character
        }
    });
}

test('every SRD armor gives its AC with its DEX cap', () => {
    // [name, AC at DEX 18 (+4), AC at DEX 12 (+1), AC at DEX 8 (-1)]
    const table = [
        ['Padded Armor', 15, 12, 10], ['Leather Armor', 15, 12, 10], ['Studded Leather Armor', 16, 13, 11],
        ['Hide Armor', 14, 13, 11], ['Chain Shirt', 15, 14, 12], ['Scale Mail', 16, 15, 13],
        ['Breastplate', 16, 15, 13], ['Half Plate Armor', 17, 16, 14],
        ['Ring Mail', 14, 14, 14], ['Chain Mail', 16, 16, 16], ['Splint Armor', 17, 17, 17], ['Plate Armor', 18, 18, 18]
    ];
    for (const [name, ...expected] of table) {
        assert.deepStrictEqual([18, 12, 8].map(DEX => ac({ gear: [name], scores: { DEX } }).value), expected, name);
    }
    assert.deepStrictEqual(pack.options.filter(option => option.kind === 'armor').map(option => option.name).sort(),
        [...table.map(([name]) => name), 'Shield'].sort(), 'the whole SRD table is covered');
});

test('no armor is 10 + DEX; carried armor does not count', () => {
    assert.strictEqual(ac({ scores: { DEX: 15 } }).value, 12, 'the Shorven sample');
    assert.strictEqual(ac({ gear: [['Plate Armor', { is_equipped: 0 }]] }).value, 14);
    assert.strictEqual(ac({ scores: { DEX: null } }).value, null, 'a missing score is blank, not 10');
    assert.strictEqual(ac({ scores: { DEX: null }, gear: ['Chain Mail'] }).value, 16, 'heavy armor needs no DEX');
});

test('a shield adds 2 only with training', () => {
    assert.strictEqual(ac({ gear: ['Leather Armor', 'Shield'] }).value, 17);
    const untrained = ac({ gear: ['Shield'], armor_shields: 0 });
    assert.strictEqual(untrained.value, 14);
    assert.match(untrained.notes.join(' '), /No training with shields/);
});

test('Unarmored Defense and Draconic Resilience', () => {
    assert.strictEqual(ac({ class_type: 'Barbarian' }).value, 16);
    assert.strictEqual(ac({ class_type: 'Barbarian', gear: ['Shield'] }).value, 18, 'a Barbarian keeps it with a shield');
    assert.strictEqual(ac({ class_type: 'Barbarian', gear: ['Leather Armor'] }).value, 15, 'not while wearing armor');
    assert.strictEqual(ac({ class_type: 'Barbarian', scores: { CON: 8 } }).value, 14, 'the better base AC is used');
    assert.strictEqual(ac({ class_type: 'Monk' }).value, 17);
    assert.strictEqual(ac({ class_type: 'Monk', gear: ['Shield'], armor_shields: 0 }).value, 14, 'a Monk loses it while wielding a shield');
    assert.strictEqual(ac({ class_type: 'Sorcerer', subclass: 'Draconic Sorcery' }).value, 17);
    assert.strictEqual(ac({ class_type: 'Sorcerer' }).value, 14);
});

test('the Defense fighting style adds 1 only in armor', () => {
    const feats = [{ feat_name: 'Defense', content_id: 'srd:feat:defense' }];
    assert.strictEqual(ac({ gear: ['Chain Mail'], feats }).value, 17);
    assert.strictEqual(ac({ gear: ['Shield'], feats }).value, 16, 'a shield alone is not armor');
});

test('names match loosely; stored and named bonuses count once', () => {
    for (const name of ['leather', 'LEATHER ARMOUR', 'Leather-Armor']) assert.strictEqual(ac({ gear: [name] }).value, 15, name);
    assert.strictEqual(ac({ gear: ['+1 Leather Armor', 'Shield, +2'] }).value, 20);
    assert.strictEqual(ac({ gear: [['+1 Leather Armor', { ac_bonus: 1 }]] }).value, 16);
    assert.strictEqual(ac({ gear: [['Ring of Protection', { ac_bonus: 1 }]] }).value, 15);
    assert.strictEqual(ac({ gear: ['Longsword +1'] }).value, 14, 'other items need a stored bonus');
});

test('only the best armor and shield count, and limits are noted', () => {
    const two = ac({ gear: ['Leather Armor', 'Plate Armor', 'Shield', 'Shield +1'] });
    assert.strictEqual(two.value, 21);
    assert.match(two.notes.join(' '), /More than one suit.*More than one shield/);
    const weak = ac({ gear: ['Plate Armor'], scores: { STR: 10 }, armor_heavy: 0 });
    assert.match(weak.notes.join(' '), /No training with Heavy armor.*needs STR 15.*Stealth/);
    const unknown = ac({ gear: [['Mithral Coat', { item_type: 'Armor' }]] });
    assert.strictEqual(unknown.value, 14);
    assert.match(unknown.notes.join(' '), /Mithral Coat is not in the rules content/);
});

test('a typed AC wins and is marked manual', () => {
    const pick = result => [result.value, result.manual, result.computed];
    assert.deepStrictEqual(pick(ac({ armor_class: 19, armor_class_manual: 1 })), [19, true, 14]);
    assert.deepStrictEqual(pick(ac({ armor_class: 10, armor_class_manual: 1 })), [10, true, 14], 'a typed 10 is honoured');
    assert.deepStrictEqual(pick(ac({ armor_class: 17 })), [17, true, 14], 'typed before the flag existed');
    assert.deepStrictEqual(pick(ac({ armor_class: 10 })), [14, false, 14], 'the old default is not typed');
    assert.deepStrictEqual(pick(ac({ armor_class: null, armor_class_manual: 0 })), [14, false, 14]);
    assert.deepStrictEqual(pick(ac({ armor_class: 14, armor_class_manual: 1 })), [14, false, 14], 'equal values are not marked');
});

test('malformed armor content is rejected', () => {
    const broken = structuredClone(assemblePack());
    broken.options.find(option => option.id === 'srd:armor:chain-shirt').baseAc = null;
    assert.throws(() => validatePack(broken), /Invalid armor entry/);
});
