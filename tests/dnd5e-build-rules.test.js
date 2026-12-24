// TASK-053: the shared level-1 build evaluator (CONTRACT-004, CONTRACT-005).
const test = require('node:test');
const assert = require('node:assert');
const rules = require('../public/js/dnd5e-build-rules');
const { assemblePack } = require('../src/systems/dnd5e/content');

const pack = assemblePack();
const SAGE_MI = 'srd:background:sage/srd:grant:sage-feat-srd-feat-magic-initiate';
const HUMAN = 'srd:species:human';

function humanSageWizard(overrides = {}) {
    return {
        version: 1, contentRevision: rules.revisionOf(pack),
        classId: 'srd:class:wizard', backgroundId: 'srd:background:sage', speciesId: HUMAN,
        baseScores: { STR: 8, DEX: 14, CON: 13, INT: 15, WIS: 12, CHA: 10 },
        backgroundIncreases: { INT: 2, WIS: 1 },
        selections: {
            [`${SAGE_MI}/srd:choice:magic-initiate-casting-ability`]: ['srd:ability:int'],
            [`${HUMAN}/srd:choice:human-size`]: ['srd:size:medium'],
            [`${HUMAN}/srd:choice:human-skillful`]: ['srd:skill:perception'],
            [`${HUMAN}/srd:choice:human-versatile`]: ['srd:feat:skilled'],
            [`${HUMAN}/srd:choice:human-versatile=srd:feat:skilled/srd:choice:skilled-proficiencies`]:
                ['srd:skill:insight', 'srd:skill:stealth', 'srd:tool:thieves-tools'],
            'origin/srd:choice:origin-languages': ['srd:language:elvish', 'srd:language:dwarvish'],
            'srd:class:wizard/srd:choice:wizard-skill-proficiencies': ['srd:skill:investigation', 'srd:skill:medicine'],
            'srd:class:wizard/srd:choice:wizard-1-spellbook': ['srd:spell:magic-missile', 'srd:spell:shield', 'srd:spell:mage-armor',
                'srd:spell:detect-magic', 'srd:spell:sleep', 'srd:spell:feather-fall'],
            'srd:class:wizard/srd:choice:wizard-1-prepared-spells': ['srd:spell:magic-missile', 'srd:spell:shield', 'srd:spell:mage-armor', 'srd:spell:sleep'],
            'srd:class:wizard/srd:choice:wizard-1-cantrips': ['srd:spell:fire-bolt', 'srd:spell:mage-hand', 'srd:spell:light'],
            [`${SAGE_MI}/srd:choice:magic-initiate-wizard-cantrips`]: ['srd:spell:prestidigitation', 'srd:spell:minor-illusion'],
            [`${SAGE_MI}/srd:choice:magic-initiate-wizard-level-1-spell`]: ['srd:spell:find-familiar']
        },
        ...overrides
    };
}

function withSelections(changes) {
    const build = humanSageWizard();
    build.selections = { ...build.selections, ...changes };
    for (const [key, value] of Object.entries(changes)) if (value === undefined) delete build.selections[key];
    return build;
}

function firstError(build, options) {
    return rules.evaluateBuild(pack, build, options).errors[0];
}

test('the Human Sage Wizard worked example resolves as CONTRACT-004/005 state', () => {
    const { errors, result } = rules.evaluateBuild(pack, humanSageWizard());
    assert.deepStrictEqual(errors, []);
    assert.deepStrictEqual(result.scores, { STR: 8, DEX: 14, CON: 13, INT: 17, WIS: 13, CHA: 10 });
    assert.strictEqual(result.maxHp, 7, 'd6 + CON modifier 1');
    assert.strictEqual(result.hitDice, '1d6');
    assert.strictEqual(result.size, 'Medium');
    assert.strictEqual(result.speed, 30);
    assert.deepStrictEqual(result.skills.sort(), ['srd:skill:arcana', 'srd:skill:history', 'srd:skill:insight',
        'srd:skill:investigation', 'srd:skill:medicine', 'srd:skill:perception', 'srd:skill:stealth']);
    assert.deepStrictEqual(result.tools.sort(), ['srd:tool:calligrapher-s-supplies', 'srd:tool:thieves-tools']);
    assert.deepStrictEqual(result.languages, ['srd:language:common', 'srd:language:elvish', 'srd:language:dwarvish']);
    const magicInitiate = result.feats.find(feat => feat.featId === 'srd:feat:magic-initiate');
    assert.strictEqual(magicInitiate.spellListId, 'srd:spell-list:wizard', 'Sage fixes the Wizard list');
    assert.strictEqual(magicInitiate.castingAbilityId, 'srd:ability:int');
    assert.ok(result.feats.some(feat => feat.featId === 'srd:feat:skilled' && feat.viaLabel === 'Human (Versatile)'));
    assert.deepStrictEqual(result.deferred, [], 'nothing waits for a later task any more');
    assert.deepStrictEqual(result.pendingLater, []);
    assert.deepStrictEqual(result.spellcasting, { classId: 'srd:class:wizard', ability: 'INT', slots: { 1: 2 }, pactMagic: null });
    const byGroup = group => result.spells.filter(spell => spell.group === group).map(spell => spell.name);
    assert.deepStrictEqual(byGroup('class').sort(), ['Detect Magic', 'Feather Fall', 'Fire Bolt', 'Light', 'Mage Armor',
        'Mage Hand', 'Magic Missile', 'Shield', 'Sleep']);
    assert.deepStrictEqual(result.spells.filter(spell => spell.book && !spell.prepared).map(spell => spell.name).sort(),
        ['Detect Magic', 'Feather Fall'], 'two book spells stay unprepared');
    const feat = result.spells.filter(spell => spell.group !== 'class');
    assert.deepStrictEqual(feat.map(spell => spell.name).sort(), ['Find Familiar', 'Minor Illusion', 'Prestidigitation']);
    assert.ok(feat.every(spell => spell.castingAbility === 'INT' && spell.sourceLabel === 'Sage (Magic Initiate)'));
});

test('universe modifiers are added after the D&D cap and are never clipped (Q2)', () => {
    const { result } = rules.evaluateBuild(pack, humanSageWizard(), { universeModifiers: { STR: 1, INT: 1 } });
    assert.deepStrictEqual(result.scores, { STR: 9, DEX: 14, CON: 13, INT: 18, WIS: 13, CHA: 10 });
    assert.strictEqual(result.maxHp, 7);
    assert.deepStrictEqual(result.components.universe, { STR: 1, DEX: 0, CON: 0, INT: 1, WIS: 0, CHA: 0 });

    const above20 = rules.evaluateBuild(pack, humanSageWizard(), { universeModifiers: { INT: 5 } });
    assert.strictEqual(above20.result.scores.INT, 22, 'a universe modifier may take a score above 20');
    const above30 = firstError(humanSageWizard(), { universeModifiers: { INT: 14 } });
    assert.strictEqual(above30.code, 'score_range');
});

test('scores must use the standard array exactly once', () => {
    const duplicate = firstError(humanSageWizard({ baseScores: { STR: 15, DEX: 15, CON: 13, INT: 12, WIS: 10, CHA: 8 } }));
    assert.deepStrictEqual([duplicate.code, duplicate.choiceId], ['invalid_scores', 'baseScores']);
    const missing = firstError(humanSageWizard({ baseScores: { STR: 15, DEX: 14 } }));
    assert.deepStrictEqual([missing.code, missing.choiceId], ['missing_choice', 'baseScores']);
});

test('background increases follow the background\'s abilities, patterns and cap', () => {
    assert.strictEqual(firstError(humanSageWizard({ backgroundIncreases: { STR: 2, INT: 1 } })).code, 'invalid_increase');
    assert.strictEqual(firstError(humanSageWizard({ backgroundIncreases: { INT: 2, WIS: 2 } })).code, 'invalid_increase');
    assert.strictEqual(firstError(humanSageWizard({ backgroundIncreases: {} })).code, 'missing_choice');
    const even = rules.evaluateBuild(pack, humanSageWizard({ backgroundIncreases: { CON: 1, INT: 1, WIS: 1 } }));
    assert.deepStrictEqual(even.errors, []);
    assert.deepStrictEqual([even.result.scores.CON, even.result.scores.INT, even.result.scores.WIS], [14, 16, 13]);

    const capped = structuredClone(pack);
    capped.backgrounds.find(b => b.id === 'srd:background:sage').maximum = 16;
    const error = rules.evaluateBuild(capped, humanSageWizard()).errors[0];
    assert.deepStrictEqual([error.code, error.choiceId], ['score_cap', 'backgroundIncreases']);
});

test('choice counts, eligibility and unknown keys produce the contract\'s messages', () => {
    const skillful = `${HUMAN}/srd:choice:human-skillful`;
    const tooMany = firstError(withSelections({ [skillful]: ['srd:skill:perception', 'srd:skill:nature'] }));
    assert.deepStrictEqual([tooMany.code, tooMany.choiceId, tooMany.message],
        ['choice_count', skillful, 'Choose exactly 1 distinct option for Skillful.']);
    const wrong = firstError(withSelections({ [skillful]: ['srd:tool:thieves-tools'] }));
    assert.deepStrictEqual([wrong.code, wrong.message], ['ineligible_option', 'Thieves’ Tools is not available for Skillful.']);
    const missing = firstError(withSelections({ [skillful]: undefined }));
    assert.deepStrictEqual([missing.code, missing.message], ['missing_choice', 'Complete Skillful before continuing.']);
    const unknown = firstError(withSelections({ 'srd:species:elf/srd:choice:elf-keen-senses': ['srd:skill:insight'] }));
    assert.deepStrictEqual([unknown.code, unknown.choiceId], ['unknown_choice', 'srd:species:elf/srd:choice:elf-keen-senses']);
    const spell = firstError(withSelections({ [`${SAGE_MI}/srd:choice:magic-initiate-wizard-cantrips`]: ['srd:spell:light', 'srd:spell:bless'] }));
    assert.deepStrictEqual([spell.code, spell.message], ['ineligible_option', 'Bless is not available for Magic Initiate (Wizard): Cantrips.']);
    const fixed = firstError(withSelections({ [`${SAGE_MI}/srd:choice:magic-initiate-spell-list`]: ['srd:spell-list:wizard'] }));
    assert.strictEqual(fixed.code, 'unknown_choice', 'a choice the background fixes is not sent');
});

test('skills already owned are excluded from later choices', () => {
    const skillful = `${HUMAN}/srd:choice:human-skillful`;
    const error = firstError(withSelections({ [skillful]: ['srd:skill:arcana'] }));
    assert.deepStrictEqual([error.code, error.message], ['duplicate', 'Already granted by Sage; choose another option.']);
    const { instances } = rules.evaluateBuild(pack, humanSageWizard());
    const arcana = instances.find(i => i.instanceId === skillful).options.find(o => o.id === 'srd:skill:arcana');
    assert.deepStrictEqual([arcana.available, arcana.reason], [false, 'Already granted by Sage']);
});

test('feats follow the SRD Repeatable rule; Magic Initiate repeats only with another list', () => {
    const soldier = humanSageWizard({ backgroundId: 'srd:background:soldier', backgroundIncreases: { STR: 2, CON: 1 } });
    soldier.selections = {
        'srd:background:soldier/srd:choice:soldier-gaming-set': ['srd:tool:dice'],
        [`${HUMAN}/srd:choice:human-size`]: ['srd:size:medium'],
        [`${HUMAN}/srd:choice:human-skillful`]: ['srd:skill:perception'],
        [`${HUMAN}/srd:choice:human-versatile`]: ['srd:feat:savage-attacker'],
        'origin/srd:choice:origin-languages': ['srd:language:elvish', 'srd:language:dwarvish']
    };
    const savage = firstError(soldier);
    assert.deepStrictEqual([savage.code, savage.message], ['duplicate', 'Already granted by Soldier; choose another option.']);

    const versatile = `${HUMAN}/srd:choice:human-versatile`;
    const secondInitiate = `${versatile}=srd:feat:magic-initiate`;
    const changes = {
        [versatile]: ['srd:feat:magic-initiate'],
        [`${versatile}=srd:feat:skilled/srd:choice:skilled-proficiencies`]: undefined,
        [`${secondInitiate}/srd:choice:magic-initiate-casting-ability`]: ['srd:ability:wis']
    };
    const sameList = firstError(withSelections({ ...changes, [`${secondInitiate}/srd:choice:magic-initiate-spell-list`]: ['srd:spell-list:wizard'] }));
    assert.deepStrictEqual([sameList.code, sameList.message], ['duplicate', 'Already granted by Sage; choose another option.']);
    const cleric = rules.evaluateBuild(pack, withSelections({ ...changes, [`${secondInitiate}/srd:choice:magic-initiate-spell-list`]: ['srd:spell-list:cleric'],
        [`${secondInitiate}/srd:choice:magic-initiate-cleric-cantrips`]: ['srd:spell:guidance', 'srd:spell:light'],
        [`${secondInitiate}/srd:choice:magic-initiate-cleric-level-1-spell`]: ['srd:spell:bless'] }));
    assert.deepStrictEqual(cleric.errors, []);
    assert.deepStrictEqual(cleric.result.feats.map(f => f.spellListId), ['srd:spell-list:wizard', 'srd:spell-list:cleric']);
    assert.ok(cleric.instances.some(i => i.label === 'Magic Initiate (Cleric): Cantrips' && i.step === 'spells'));
});

test('a fixed grant that duplicates a proficiency asks for a labelled house-rule replacement (Q4)', () => {
    const custom = structuredClone(pack);
    custom.species.find(s => s.id === HUMAN).grants.push({ id: 'custom:grant:human-arcana', kind: 'skill', targetId: 'srd:skill:arcana', value: null });
    const replacementId = `${HUMAN}/replace:custom:grant:human-arcana`;
    const evaluation = rules.evaluateBuild(custom, humanSageWizard());
    const replacement = evaluation.instances.find(i => i.instanceId === replacementId);
    assert.ok(replacement.houseRule);
    assert.match(replacement.label, /Replacement for Arcana \(house rule\)/);
    assert.strictEqual(evaluation.errors[0].choiceId, replacementId);
    const fixed = rules.evaluateBuild(custom, withSelections({ [replacementId]: ['srd:skill:nature'] }));
    assert.deepStrictEqual(fixed.errors, []);
    assert.ok(fixed.result.skills.includes('srd:skill:nature'));
});

test('species lineage options bring their own grants; speed follows the lineage', () => {
    const woodElf = humanSageWizard({ speciesId: 'srd:species:elf' });
    woodElf.selections = {
        [`${SAGE_MI}/srd:choice:magic-initiate-casting-ability`]: ['srd:ability:int'],
        'srd:species:elf/srd:choice:elf-keen-senses': ['srd:skill:survival'],
        'srd:species:elf/srd:choice:elf-elven-lineage': ['srd:feature:wood-elf'],
        'srd:species:elf/srd:choice:elf-casting-ability': ['srd:ability:wis'],
        'origin/srd:choice:origin-languages': ['srd:language:elvish', 'srd:language:giant'],
        'srd:class:wizard/srd:choice:wizard-skill-proficiencies': ['srd:skill:investigation', 'srd:skill:medicine'],
        ...Object.fromEntries(Object.entries(humanSageWizard().selections).filter(([key]) => /spell|cantrip/.test(key)))
    };
    const { errors, result } = rules.evaluateBuild(pack, woodElf);
    assert.deepStrictEqual(errors, []);
    assert.strictEqual(result.speed, 35);
    assert.strictEqual(result.size, 'Medium');
    assert.ok(result.features.some(f => f.text === 'Elven Lineage: Wood Elf'));
    assert.ok(result.features.some(f => f.text === 'Darkvision 60 feet'));
    const druidcraft = result.spells.find(spell => spell.spellId === 'srd:spell:druidcraft');
    assert.deepStrictEqual([druidcraft.group, druidcraft.castingAbility], ['species', 'WIS'], 'a species cantrip casts with the chosen ability');
    assert.ok(!result.spells.some(spell => spell.name === 'Longstrider'), 'level-3 species spells wait for level 3');
    assert.strictEqual(result.speciesCastingAbilityId, 'srd:ability:wis');
});

test('changing species prunes selections the new species does not offer', () => {
    const build = humanSageWizard({ speciesId: 'srd:species:dwarf' });
    const pruned = rules.pruneSelections(pack, build);
    assert.deepStrictEqual(Object.keys(pruned).sort(), [
        'origin/srd:choice:origin-languages', `${SAGE_MI}/srd:choice:magic-initiate-casting-ability`,
        'srd:class:wizard/srd:choice:wizard-skill-proficiencies',
        'srd:class:wizard/srd:choice:wizard-1-spellbook', 'srd:class:wizard/srd:choice:wizard-1-prepared-spells',
        'srd:class:wizard/srd:choice:wizard-1-cantrips',
        `${SAGE_MI}/srd:choice:magic-initiate-wizard-cantrips`, `${SAGE_MI}/srd:choice:magic-initiate-wizard-level-1-spell`
    ].sort(), 'spell picks that do not depend on species are kept');
});

test('persistence maps results to sheet fields, feat rows and a build record', () => {
    const { result } = rules.evaluateBuild(pack, humanSageWizard(), { universeModifiers: { STR: 1, INT: 1 } });
    const saved = rules.persistenceFor(pack, result, { actorUserId: 4, at: '2026-12-23T00:00:00.000Z' });
    assert.deepStrictEqual(saved.characterFields, {
        species: 'Human', class_type: 'Wizard', level: 1, background: 'Sage', size: 'Medium',
        languages: 'Common, Elvish, Dwarvish'
    });
    assert.deepStrictEqual(saved.abilityScores, { strength: 9, dexterity: 14, constitution: 13, intelligence: 18, wisdom: 13, charisma: 10 });
    assert.strictEqual(saved.sheet.max_hp, 7);
    assert.strictEqual(saved.sheet.skill_arcana, 1);
    assert.strictEqual(saved.sheet.skill_sleight_of_hand, undefined);
    assert.strictEqual(saved.sheet.feats, 'Magic Initiate, Skilled');
    assert.deepStrictEqual(saved.featRows.map(row => [row.feat_name, row.source, row.acquired_at_level]),
        [['Magic Initiate', 'Sage', 1], ['Skilled', 'Human (Versatile)', 1]]);
    assert.deepStrictEqual(saved.build.baseScores, { STR: 8, DEX: 14, CON: 13, INT: 15, WIS: 12, CHA: 10 });
    assert.deepStrictEqual(saved.build.backgroundIncreases, { INT: 2, WIS: 1 });
    assert.strictEqual(saved.build.history[0].hp.result, 7);
    assert.strictEqual(saved.build.history[0].actorUserId, 4);
    assert.ok(saved.build.grants.every(grant => grant.source && grant.source.label), 'every grant keeps provenance');
    assert.strictEqual(saved.sheet.spellcasting_ability, 'INT');
    assert.strictEqual(saved.sheet.spell_slots_1_total, 2);
    assert.strictEqual(saved.sheet.spell_slots_2_total, undefined);
    const row = name => saved.spellRows.find(entry => entry.spell_name === name);
    assert.strictEqual(saved.spellRows.length, 12, '3 cantrips + 6 book spells + 3 Magic Initiate spells');
    assert.deepStrictEqual([row('Magic Missile').spell_level, row('Magic Missile').is_prepared, row('Magic Missile').notes],
        [1, 1, 'Wizard; In spellbook']);
    assert.deepStrictEqual([row('Feather Fall').is_prepared, row('Feather Fall').notes], [0, 'Wizard; In spellbook']);
    assert.deepStrictEqual([row('Fire Bolt').is_prepared, row('Fire Bolt').casting_time, row('Fire Bolt').components],
        [1, 'Action', 'V, S']);
    assert.strictEqual(row('Find Familiar').ritual, 1);
    assert.strictEqual(row('Find Familiar').notes,
        'Sage (Magic Initiate); casts with INT; Cast 1 time without a spell slot per Long Rest');
    assert.strictEqual(row('Prestidigitation').content_id, 'srd:spell:prestidigitation');
    assert.ok(saved.build.spells.every(spell => spell.spellId && spell.group && spell.source));
    assert.deepStrictEqual(saved.build.spellcasting.slots, { 1: 2 });
});
