// TASK-054: level-1 class grants and choices for every SRD class.
// Expected values are the SRD 5.2.1 class tables (pp. 28–82), written out
// here independently of the content pack so the pack is checked, not echoed.
const test = require('node:test');
const assert = require('node:assert');
const rules = require('../public/js/dnd5e-build-rules');
const { assemblePack } = require('../src/systems/dnd5e/content');

const pack = assemblePack();
const SOLDIER = 'srd:background:soldier';

const SRD_LEVEL_1 = {
    barbarian: { hitDie: 12, saves: ['STR', 'CON'], armor: ['Light', 'Medium', 'Shields'], weapons: ['Simple', 'Martial'], features: ['Rage', 'Unarmored Defense', 'Weapon Mastery'], masteries: 2 },
    bard: { hitDie: 8, saves: ['DEX', 'CHA'], armor: ['Light'], weapons: ['Simple'], features: ['Bardic Inspiration', 'Spellcasting'], masteries: 0 },
    cleric: { hitDie: 8, saves: ['WIS', 'CHA'], armor: ['Light', 'Medium', 'Shields'], weapons: ['Simple'], features: ['Spellcasting', 'Divine Order'], masteries: 0,
        picks: { 'cleric-1-divine-order': ['srd:option:cleric-thaumaturge'] } },
    druid: { hitDie: 8, saves: ['INT', 'WIS'], armor: ['Light', 'Shields'], weapons: ['Simple'], features: ['Spellcasting', 'Druidic', 'Primal Order'], masteries: 0,
        picks: { 'druid-1-primal-order': ['srd:option:druid-magician'] } },
    fighter: { hitDie: 10, saves: ['STR', 'CON'], armor: ['Light', 'Medium', 'Heavy', 'Shields'], weapons: ['Simple', 'Martial'], features: ['Fighting Style', 'Second Wind', 'Weapon Mastery'], masteries: 3 },
    monk: { hitDie: 8, saves: ['STR', 'DEX'], armor: [], weapons: ['Simple', 'Martial weapons that have the Light property'], features: ['Martial Arts', 'Unarmored Defense'], masteries: 0 },
    paladin: { hitDie: 10, saves: ['WIS', 'CHA'], armor: ['Light', 'Medium', 'Heavy', 'Shields'], weapons: ['Simple', 'Martial'], features: ['Lay On Hands', 'Spellcasting', 'Weapon Mastery'], masteries: 2 },
    ranger: { hitDie: 10, saves: ['STR', 'DEX'], armor: ['Light', 'Medium', 'Shields'], weapons: ['Simple', 'Martial'], features: ['Spellcasting', 'Favored Enemy', 'Weapon Mastery'], masteries: 2 },
    rogue: { hitDie: 8, saves: ['DEX', 'INT'], armor: ['Light'], weapons: ['Simple', 'Martial weapons that have the Finesse or Light property'], features: ['Expertise', 'Sneak Attack', 'Thieves’ Cant', 'Weapon Mastery'], masteries: 2 },
    sorcerer: { hitDie: 6, saves: ['CON', 'CHA'], armor: [], weapons: ['Simple'], features: ['Spellcasting', 'Innate Sorcery'], masteries: 0 },
    warlock: { hitDie: 8, saves: ['WIS', 'CHA'], armor: ['Light'], weapons: ['Simple'], features: ['Eldritch Invocations', 'Pact Magic'], masteries: 0 },
    wizard: { hitDie: 6, saves: ['INT', 'WIS'], armor: [], weapons: ['Simple'], features: ['Spellcasting', 'Ritual Adept', 'Arcane Recovery'], masteries: 0 }
};

function baseBuild(classId, selections = {}) {
    return {
        version: 1, contentRevision: rules.revisionOf(pack),
        classId, backgroundId: SOLDIER, speciesId: 'srd:species:dwarf',
        baseScores: { STR: 15, DEX: 14, CON: 13, INT: 12, WIS: 10, CHA: 8 },
        backgroundIncreases: { STR: 2, CON: 1 },
        selections: {
            'srd:background:soldier/srd:choice:soldier-gaming-set': ['srd:tool:dice'],
            'origin/srd:choice:origin-languages': ['srd:language:elvish', 'srd:language:giant'],
            ...selections
        }
    };
}

/** Completes every open choice with its first available options, as a player clicking down the list would. */
function completed(build) {
    let current = build;
    for (let pass = 0; pass < 20; pass += 1) {
        const evaluation = rules.evaluateBuild(pack, current);
        const open = evaluation.errors.filter(error => error.code === 'missing_choice');
        if (!open.length) return { build: current, evaluation };
        const instance = evaluation.instances.find(i => i.instanceId === open[0].choiceId);
        assert.ok(instance, `open choice ${open[0].choiceId} is offered`);
        const picks = instance.options.filter(o => o.available).slice(0, instance.count).map(o => o.id);
        current = { ...current, selections: { ...current.selections, [instance.instanceId]: picks } };
    }
    throw new Error('choices did not settle');
}

for (const [slug, expected] of Object.entries(SRD_LEVEL_1)) {
    test(`a level-1 ${slug} gets the SRD saves, proficiencies, HP and features`, () => {
        // Orders that add armor or weapons are pinned to the option that adds none.
        const picks = Object.fromEntries(Object.entries(expected.picks || {})
            .map(([choice, ids]) => [`srd:class:${slug}/srd:choice:${choice}`, ids]));
        const { evaluation } = completed(baseBuild(`srd:class:${slug}`, picks));
        assert.deepStrictEqual(evaluation.errors, []);
        const result = evaluation.result;
        assert.strictEqual(result.hitDice, `1d${expected.hitDie}`);
        assert.strictEqual(result.maxHp, expected.hitDie + 2, 'hit die + CON 14 modifier');
        assert.deepStrictEqual([...result.saves].sort(), [...expected.saves].sort());
        assert.deepStrictEqual([...result.armor].sort(), [...expected.armor].sort());
        assert.deepStrictEqual([...result.weapons].sort(), [...expected.weapons].sort());
        const classFeatures = result.features.filter(f => f.area === 'class').map(f => f.text);
        for (const feature of expected.features) assert.ok(classFeatures.includes(feature), `${slug} has ${feature}`);
        assert.strictEqual(result.masteries.length, expected.masteries);

        const saved = rules.persistenceFor(pack, result);
        for (const stat of ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']) {
            assert.strictEqual(saved.sheet[`save_${rules.FULL_NAMES[stat]}`] || 0, expected.saves.includes(stat) ? 1 : 0, `${slug} ${stat} save`);
        }
        assert.strictEqual(saved.sheet.armor_heavy || 0, expected.armor.includes('Heavy') ? 1 : 0);
        assert.strictEqual(saved.sheet.weapons_martial || 0, expected.weapons.includes('Martial') ? 1 : 0);
        assert.strictEqual(saved.sheet.weapons_simple, 1);
        assert.ok(saved.sheet.class_features.split('\n').includes(expected.features[0]));
        assert.strictEqual(saved.sheet.species_traits.includes(expected.features[0]), false, 'class features stay out of species traits');
    });
}

const instanceId = (classSlug, choice) => `srd:class:${classSlug}/srd:choice:${choice}`;

test('class skill choices exclude skills the background already gives (Q4)', () => {
    const build = baseBuild('srd:class:fighter', { [instanceId('fighter', 'fighter-skill-proficiencies')]: ['srd:skill:athletics', 'srd:skill:perception'] });
    const error = rules.evaluateBuild(pack, build).errors.find(e => e.choiceId === instanceId('fighter', 'fighter-skill-proficiencies'));
    assert.deepStrictEqual([error.code, error.message], ['duplicate', 'Already granted by Soldier; choose another option.']);
});

test('Rogue Expertise needs the skill; Weapon Mastery needs weapon proficiency', () => {
    const skills = instanceId('rogue', 'rogue-skill-proficiencies');
    const base = { [skills]: ['srd:skill:acrobatics', 'srd:skill:deception', 'srd:skill:insight', 'srd:skill:stealth'] };
    const expertiseError = rules.evaluateBuild(pack, baseBuild('srd:class:rogue', {
        ...base, [instanceId('rogue', 'rogue-1-expertise')]: ['srd:expertise:stealth', 'srd:expertise:arcana']
    })).errors.find(e => e.choiceId === instanceId('rogue', 'rogue-1-expertise'));
    assert.deepStrictEqual([expertiseError.code, expertiseError.message], ['ineligible_option', 'Arcana Expertise is not available for Expertise.']);

    const masteryError = rules.evaluateBuild(pack, baseBuild('srd:class:rogue', {
        ...base, [instanceId('rogue', 'rogue-1-weapon-mastery')]: ['srd:weapon:shortsword', 'srd:weapon:greatsword']
    })).errors.find(e => e.choiceId === instanceId('rogue', 'rogue-1-weapon-mastery'));
    assert.strictEqual(masteryError.code, 'ineligible_option', 'a Rogue is not proficient with a Greatsword');

    const { evaluation } = completed(baseBuild('srd:class:rogue', {
        ...base,
        [instanceId('rogue', 'rogue-1-expertise')]: ['srd:expertise:stealth', 'srd:expertise:athletics'],
        [instanceId('rogue', 'rogue-1-weapon-mastery')]: ['srd:weapon:shortsword', 'srd:weapon:dagger']
    }));
    assert.deepStrictEqual(evaluation.errors, []);
    const saved = rules.persistenceFor(pack, evaluation.result);
    assert.strictEqual(saved.sheet.skill_stealth, 2, 'Expertise doubles a proficiency');
    assert.strictEqual(saved.sheet.skill_athletics, 2, 'Expertise can use a background skill');
    assert.strictEqual(saved.sheet.skill_acrobatics, 1);
    assert.match(saved.sheet.class_features, /Weapon Mastery: Shortsword \(Vex\), Dagger \(Nick\)/);
    assert.match(saved.sheet.class_features, /Weapon proficiency: Martial weapons that have the Finesse or Light property/);
    assert.deepStrictEqual(saved.build.masteries.map(m => m.weaponId), ['srd:weapon:shortsword', 'srd:weapon:dagger']);
    assert.ok(evaluation.result.languages.includes('srd:language:thieves-cant'));
    assert.ok(evaluation.result.tools.includes('srd:tool:thieves-tools'));
});

test('a background tool the class already gives asks for a house-rule replacement', () => {
    const build = baseBuild('srd:class:rogue');
    build.backgroundId = 'srd:background:criminal';
    build.backgroundIncreases = { DEX: 2, CON: 1 };
    delete build.selections['srd:background:soldier/srd:choice:soldier-gaming-set'];
    const evaluation = rules.evaluateBuild(pack, build);
    const replacement = evaluation.instances.find(i => i.houseRule);
    assert.strictEqual(replacement.step, 'background');
    assert.match(replacement.label, /Replacement for Thieves’ Tools \(house rule\)/);
    assert.match(replacement.note, /^Rogue already gives Thieves’ Tools/);
});

test('Divine and Primal Order options apply their own grants', () => {
    const protector = completed(baseBuild('srd:class:cleric', { [instanceId('cleric', 'cleric-1-divine-order')]: ['srd:option:cleric-protector'] }));
    assert.ok(protector.evaluation.result.armor.includes('Heavy'));
    assert.ok(protector.evaluation.result.weapons.includes('Martial'));
    const sheet = rules.persistenceFor(pack, protector.evaluation.result).sheet;
    assert.deepStrictEqual([sheet.armor_heavy, sheet.weapons_martial], [1, 1]);
    assert.match(sheet.class_features, /Divine Order: Protector/);

    const magician = rules.evaluateBuild(pack, completed(baseBuild('srd:class:druid', {
        [instanceId('druid', 'druid-1-primal-order')]: ['srd:option:druid-magician']
    })).build);
    assert.ok(magician.instances.some(i => i.instanceId.endsWith('srd:choice:druid-magician-cantrip') && i.step === 'spells'),
        'the Magician cantrip is chosen on the spells step');
});

test('Fighting Style feats need the Fighter feature and land in the feat list', () => {
    const { evaluation } = completed(baseBuild('srd:class:fighter', { [instanceId('fighter', 'fighter-1-fighting-style')]: ['srd:feat:defense'] }));
    assert.deepStrictEqual(evaluation.errors, []);
    assert.ok(evaluation.result.feats.some(f => f.featId === 'srd:feat:defense' && f.viaLabel === 'Fighter (Fighting Style)'));
    const archery = pack.feats.find(f => f.id === 'srd:feat:archery');
    assert.deepStrictEqual(archery.prerequisites, [{ kind: 'option', targetId: 'srd:feature:fighting-style' }]);
});

test('Warlock invocations respect level prerequisites and bring nested choices', () => {
    const invocations = instanceId('warlock', 'warlock-1-eldritch-invocations');
    const instance = rules.evaluateBuild(pack, baseBuild('srd:class:warlock')).instances.find(i => i.instanceId === invocations);
    const available = instance.options.filter(o => o.available).map(o => o.name).sort();
    assert.deepStrictEqual(available, ['Armor of Shadows', 'Eldritch Mind', 'Pact of the Blade', 'Pact of the Chain', 'Pact of the Tome']);
    assert.strictEqual(instance.options.find(o => o.name === 'Agonizing Blast').available, false);

    const tome = rules.evaluateBuild(pack, completed(baseBuild('srd:class:warlock', {
        [invocations]: [instance.options.find(o => o.name === 'Pact of the Tome').id]
    })).build);
    assert.deepStrictEqual(tome.errors, []);
    assert.ok(tome.instances.some(i => i.sourceLabel === 'Warlock' && i.label === 'Book of Shadows cantrips' && i.step === 'spells'),
        'Pact of the Tome spells are chosen on the spells step');
    assert.match(rules.persistenceFor(pack, tome.result).sheet.class_features, /Eldritch Invocations: Pact of the Tome/);
});
