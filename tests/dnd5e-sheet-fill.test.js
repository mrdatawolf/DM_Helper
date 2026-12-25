// TASK-060: the CONTRACT-006 sheet fill, checked against the Shorven sample
// (Samples/Liminal_Ranger_Woodland_Depth_v1.1.pdf) and the contract's rules.
const test = require('node:test');
const assert = require('node:assert');
const { fillSheet } = require('../public/js/dnd5e-sheet-fill');
const { percentileFromScore } = require('../public/js/ability-conversion');
const { assemblePack } = require('../src/systems/dnd5e/content');
const { FLAW_TRAIT_PAIRS } = require('../src/universes/amber/content/player-wizard-data');

const pack = assemblePack();

function shorven(overrides = {}) {
    const scores = { strength: 8, dexterity: 15, constitution: 14, intelligence: 10, wisdom: 17, charisma: 12 };
    const character = {
        id: 7, name: 'Shorven', level: 1, class_type: 'Ranger', subclass: null, species: '', background: '',
        languages: 'Common, Elvish',
        ...Object.fromEntries(Object.entries(scores).map(([key, score]) => [key, percentileFromScore(score)])),
        armor_class: 12, speed: 30, max_hp: 12, current_hp: 12, temp_hit_points: 0, hit_dice_total: '1d10', hit_dice_current: '1d10',
        initiative_bonus: 0, heroic_inspiration: 1, death_save_successes: 1, death_save_failures: 2,
        save_strength: 1, save_dexterity: 1,
        skill_animal_handling: 1, skill_insight: 1, skill_investigation: 1, skill_medicine: 1,
        skill_perception: 1, skill_stealth: 1, skill_survival: 1,
        armor_light: 1, armor_medium: 1, armor_shields: 1, weapons_simple: 1, weapons_martial: 1,
        tools_proficiency: '', spellcasting_ability: 'WIS', spell_slots_1_total: 2, spell_slots_1_expended: 0,
        gold_pieces: 10, electrum_pieces: 3,
        weapons: [
            { id: 1, name: 'Longbow', attack_bonus: 0, damage_type: '', sort_order: 0 },
            { id: 2, name: 'Short Sword', attack_bonus: 0, damage_type: '', sort_order: 1 },
            { id: 3, name: 'Dagger', attack_bonus: 0, damage_type: '', sort_order: 2 }
        ],
        spells: [
            { id: 11, spell_name: "Hunter's Mark", spell_level: 1, casting_time: 'Bonus Action', range: '90 feet', concentration: 1,
                is_prepared: 1, notes: 'Ranger; Always prepared', content_id: 'srd:spell:hunters-mark', source: 'Ranger' },
            { id: 12, spell_name: 'Cure Wounds', spell_level: 1, casting_time: 'Action', range: 'Touch', concentration: 0,
                is_prepared: 1, notes: 'Ranger', content_id: 'srd:spell:cure-wounds', source: 'Ranger' },
            { id: 13, spell_name: 'Ensnaring Strike', spell_level: 1, casting_time: 'Bonus Action', range: 'Self', concentration: 1,
                is_prepared: 1, notes: 'Ranger', content_id: 'srd:spell:ensnaring-strike', source: 'Ranger' }
        ],
        gear: [
            { id: 21, item_name: 'Arrows', quantity: 20, item_type: 'Ammunition', is_equipped: 0 },
            { id: 22, item_name: 'Leather Armor', quantity: 1, item_type: 'Armor', is_equipped: 1 }
        ],
        powers: [],
        ...overrides
    };
    const document = {
        sheet: {},
        feats: [{ feat_name: 'Alert', source: 'Human (Versatile)' }],
        build: {
            classId: 'srd:class:ranger',
            weaponProficiencies: ['Simple', 'Martial'],
            masteries: [
                { weaponId: 'srd:weapon:longbow', weapon: 'Longbow' },
                { weaponId: 'srd:weapon:shortsword', weapon: 'Shortsword' }
            ],
            spells: [{ spellId: 'srd:spell:hunters-mark', group: 'class', alwaysPrepared: true, grantKey: 'x' }]
        }
    };
    return { character, document };
}

test('the Shorven sample is reproduced', () => {
    // The sample wears no armor and has no typed AC, so its AC 12 is 10 + DEX (TASK-061).
    const { fields, lists } = fillSheet({ ...shorven({ armor_class: 10, gear: [] }), pack });
    const pick = names => names.map(name => fields[name]);
    assert.deepStrictEqual(pick(['STR_score', 'DEX_score', 'CON_score', 'INT_score', 'WIS_score', 'CHA_score']), ['8', '15', '14', '10', '17', '12']);
    assert.deepStrictEqual(pick(['STR_modifier', 'DEX_modifier', 'CON_modifier', 'INT_modifier', 'WIS_modifier', 'CHA_modifier']),
        ['-1', '+2', '+2', '+0', '+3', '+1']);
    assert.deepStrictEqual(pick(['STR_save', 'DEX_save', 'CON_save', 'INT_save', 'WIS_save', 'CHA_save']), ['+1', '+4', '+2', '+0', '+3', '+1']);
    for (const skill of ['Perception', 'Survival', 'Insight', 'Medicine', 'Animal_Handling']) {
        assert.deepStrictEqual([fields[`skill_${skill}`], fields[`training_${skill}`]], ['+5', '1x'], skill);
    }
    assert.deepStrictEqual(pick(['skill_Stealth', 'skill_Investigation', 'skill_Athletics', 'skill_Arcana']), ['+4', '+2', '-1', '+0']);
    assert.strictEqual(fields.training_Athletics, '');
    assert.deepStrictEqual(pick(['ac', 'init', 'speed_ft', 'prof', 'passive_perception', 'max_hp', 'hit_dice']),
        ['12', '+2', '30', '+2', '15', '12', '1d10']);
    assert.deepStrictEqual(pick(['weapon_0_name', 'weapon_0_hit', 'weapon_0_dmg', 'weapon_0_mastery']), ['Longbow', '+4', '1d8+2 P', 'Slow']);
    assert.deepStrictEqual(pick(['weapon_1_name', 'weapon_1_hit', 'weapon_1_dmg', 'weapon_1_mastery']), ['Short Sword', '+4', '1d6+2 P', 'Vex']);
    assert.deepStrictEqual(pick(['weapon_2_name', 'weapon_2_hit', 'weapon_2_dmg', 'weapon_2_mastery']), ['Dagger', '+4', '1d4+2 P', ''],
        'two masteries at level 1, so the third is blank (decision D1)');
    assert.deepStrictEqual(pick(['spell_ability', 'save_dc', 'spell_attack', 'level_1_slots', 'hunter_mark_spell']),
        ['WIS', '13', '+5', '2 total / used:', "Hunter's Mark (always)"]);
    assert.strictEqual(lists.freeCasts, 2, 'two free casts of Hunter\'s Mark at level 1');
    assert.deepStrictEqual([fields.hunter_mark_free_1, fields.hunter_mark_free_2], [false, false], 'uses are not stored (Q6)');
    assert.deepStrictEqual(lists.spells.map(spell => spell.name), ['Cure Wounds', 'Ensnaring Strike'],
        'the two prepared level-1 spells, without the always-prepared row (decision D2)');
    assert.match(fields.spell_1_effect, /^Bonus Action \/ Self \/ Conc\. \/ .+/);
    assert.deepStrictEqual(lists.classBox && [lists.classBox.title, lists.classBox.uses], ["Hunter's Mark", '2 free casts']);
    assert.deepStrictEqual([fields.character_class, fields.character_level], ['Ranger', '1']);
});

test('formats, hand-entered values and empty values follow the contract', () => {
    const { fields, lists } = fillSheet({ ...shorven(), pack });
    assert.deepStrictEqual([fields.checkbox_68, fields.checkbox_69, fields.checkbox_71, fields.checkbox_70, fields.checkbox_72, fields.checkbox_74],
        [true, true, false, true, true, false], 'inspiration and death saves, left to right');
    assert.strictEqual(fields.temp_hp, '', 'F6: zero temp HP is blank');
    assert.strictEqual(fields.ammo___special_arrows, 'Arrows × 20', 'ammo from gear (decision Q4)');
    assert.deepStrictEqual(lists.gear[1], { id: 22, name: 'Leather Armor', qty: '1', type: 'Armor; equipped' });
    assert.deepStrictEqual([fields.gold, fields.copper, lists.electrum], ['10', '', '3'], 'electrum only on screen (decision Q9)');
    assert.strictEqual(fields.tools___other_proficiencies, 'Armor: Light, Medium, Shields; Weapons: Simple, Martial');
    assert.strictEqual(fields['d&d_feats___origin_feat'], 'Alert (Human (Versatile))');
    for (const [name, value] of Object.entries(fields)) {
        assert.ok(!['null', 'undefined', 'NaN'].includes(String(value)), `${name} is never ${value}`);
    }
    assert.strictEqual(fields.blood_purity, '', 'no universe: universe fields are blank (R1)');
});

test('a hand-entered weapon bonus wins and is marked manual (O2); unmatched weapons use the stored row', () => {
    const { character, document } = shorven();
    character.weapons = [
        { id: 1, name: 'Longbow', attack_bonus: 6, damage_type: '', sort_order: 0 },
        { id: 2, name: 'Starfall Whip', attack_bonus: 3, damage_type: '1d4 cold', sort_order: 1 }
    ];
    const { fields } = fillSheet({ character, document, pack });
    assert.deepStrictEqual([fields.weapon_0_hit, fields.weapon_1_hit, fields.weapon_1_dmg, fields.weapon_1_mastery],
        ['+6 (manual)', '+3', '1d4 cold', '']);
});

test('proficiency, class box and slots follow the level', () => {
    const { character, document } = shorven({ level: 5, spell_slots_2_total: 2, spell_slots_2_expended: 1 });
    const { fields, lists } = fillSheet({ character, document, pack });
    assert.strictEqual(fields.prof, '+3');
    assert.deepStrictEqual(lists.slots.map(slot => slot.text), ['2 total / used:', '2 total / used: 1']);
    assert.strictEqual(lists.classBox.uses, `${pack.classes.find(c => c.id === 'srd:class:ranger').progression[4].columns.favoredEnemy} free casts`);
});

test('a character with no pack still fills, using the stored rows', () => {
    const { character, document } = shorven();
    const { fields } = fillSheet({ character, document });
    assert.deepStrictEqual([fields.weapon_0_hit, fields.STR_score, fields.spell_ability], ['+0', '8', 'WIS']);
});

test('the Amber universe fills page 2', () => {
    const { character, document } = shorven({
        blood_purity: 'Half', pattern_imprint: 1, pattern_type: 'Pattern', pattern_mastery_level: 1, logrus_imprint: 0,
        trump_artist: 0, shadow_origin_name: 'Xan-Time', current_shadow_name: 'Shelvar', broken_imprint: 0,
        order_chaos_value: 62, experience_points: 4, points_to_next_level: 10, feat_pool: 2,
        amber_traits: JSON.stringify(["Order's Eye"]),
        amber_flaws: JSON.stringify([{ id: 'mark', flaw: 'Pattern Burned', trait: "Order's Eye" }]),
        powers: [{ power_name: 'Shadow Step', description: 'Step between shadows', uses_per_day: 1 }]
    });
    document.sheet.ledger_feats_spent = { 31: 1 };
    const universe = {
        id: 'amber', flawTraitPairs: FLAW_TRAIT_PAIRS,
        pool: { available_points: 3, spent_points: 7 },
        claims: [{ attribute_name: 'Warfare', points_spent: 2 }, { attribute_name: 'Psyche', points_spent: 5 }],
        progress: [
            { id: 30, session_id: 1, session_number: 1, is_solo_session: 0, experience_gained: 2, feats_earned: 1, order_chaos_shift: 3 },
            { id: 31, session_id: 2, session_number: 2, is_solo_session: 1, experience_gained: 2, feats_earned: 0, order_chaos_shift: -2 }
        ],
        claimHistory: [{ session_id: 2, points_change: 2 }, { session_id: 2, points_change: 1 }, { session_id: null, points_change: 5 }]
    };
    const { fields, lists, sections } = fillSheet({ character, document, pack, universe });
    assert.ok(sections.universe);
    assert.deepStrictEqual([fields.blood_purity, fields.pattern, fields.logrus, fields.trump_artist, fields.argent_refrain],
        ['Half', 'Pattern, mastery 1', 'None', 'No', '']);
    assert.deepStrictEqual([fields.origin_shadow, fields.current_shadow, fields.imprint_mastery___broken_status, fields.current_balance],
        ['Xan-Time', 'Shelvar', 'Pattern mastery 1', '62']);
    assert.deepStrictEqual([fields['level_points_(xp)'], fields.next_level_target, fields.session_balance_change, fields.feat_points_available],
        ['4', '10', '-2', '2']);
    assert.deepStrictEqual([fields.available, fields.invested, fields.claim_0_name, fields.claim_0_points, fields.claim_1_name],
        ['3', '7', 'Psyche', '5', 'Warfare']);
    assert.deepStrictEqual(lists.features.map(feature => feature.name), ["Order's Eye", 'Pattern Burned (flaw)', 'Shadow Step']);
    assert.match(fields.feature_0_effect, /Order\/Chaos balance/);
    assert.deepStrictEqual(lists.ledger.map(row => row.cells), [
        ['2', 'Solo', '+2', '+0', '+1', '+3', '-2'],
        ['1', 'Group', '+2', '+1', '', '+0', '+3']
    ], 'newest first; feats spent is hand-entered (Q10)');
});
