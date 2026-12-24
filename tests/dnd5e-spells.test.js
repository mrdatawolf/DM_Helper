// TASK-055: level-1 spell selection. Expected counts, abilities and slots are
// the SRD 5.2.1 class tables (pp. 28–82), written out here independently of
// the content pack so the pack is checked, not echoed.
const test = require('node:test');
const assert = require('node:assert');
const rules = require('../public/js/dnd5e-build-rules');
// The computed module reads AbilityConversion from the global, as in the browser.
const { percentileFromScore } = require('../public/js/ability-conversion');
const { computedCharacter } = require('../public/js/dnd-computed-character');
const { assemblePack } = require('../src/systems/dnd5e/content');

const pack = assemblePack();

const SRD_CASTERS = {
    bard: { ability: 'CHA', cantrips: 2, prepared: 4, slots: { 1: 2 } },
    cleric: { ability: 'WIS', cantrips: 3, prepared: 4, slots: { 1: 2 } },
    // Warden adds no cantrip, so the class's own count is what is checked.
    druid: { ability: 'WIS', cantrips: 2, prepared: 4, slots: { 1: 2 }, picks: { 'druid-1-primal-order': ['srd:option:druid-warden'] } },
    paladin: { ability: 'CHA', cantrips: 0, prepared: 2, slots: { 1: 2 } },
    ranger: { ability: 'WIS', cantrips: 0, prepared: 2, slots: { 1: 2 } },
    sorcerer: { ability: 'CHA', cantrips: 4, prepared: 2, slots: { 1: 2 } },
    warlock: { ability: 'CHA', cantrips: 2, prepared: 2, slots: { 1: 1 }, pact: true },
    wizard: { ability: 'INT', cantrips: 3, prepared: 4, book: 6, slots: { 1: 2 } }
};
const NON_CASTERS = ['barbarian', 'fighter', 'monk', 'rogue'];

// Spot checks from the SRD spell lists (pp. 107–113): in and out of each list.
const LIST_CHECKS = {
    bard: { cantrip: 'vicious-mockery', spell: 'healing-word', notSpell: 'magic-missile' },
    cleric: { cantrip: 'sacred-flame', notCantrip: 'fire-bolt', spell: 'bless', notSpell: 'magic-missile' },
    druid: { cantrip: 'druidcraft', spell: 'entangle', notSpell: 'bless' },
    paladin: { spell: 'divine-smite', notSpell: 'magic-missile' },
    ranger: { spell: 'ensnaring-strike', notSpell: 'bless' },
    sorcerer: { cantrip: 'fire-bolt', notCantrip: 'sacred-flame', spell: 'magic-missile', notSpell: 'cure-wounds' },
    warlock: { cantrip: 'eldritch-blast', spell: 'hex', notSpell: 'cure-wounds' },
    wizard: { cantrip: 'fire-bolt', spell: 'magic-missile', notSpell: 'cure-wounds' }
};

const instanceId = (slug, choice) => `srd:class:${slug}/srd:choice:${choice}`;

function baseBuild(classId, selections = {}, overrides = {}) {
    return {
        version: 1, contentRevision: rules.revisionOf(pack),
        classId, backgroundId: 'srd:background:soldier', speciesId: 'srd:species:dwarf',
        baseScores: { STR: 15, DEX: 14, CON: 13, INT: 12, WIS: 10, CHA: 8 },
        backgroundIncreases: { STR: 2, CON: 1 },
        selections: {
            'srd:background:soldier/srd:choice:soldier-gaming-set': ['srd:tool:dice'],
            'origin/srd:choice:origin-languages': ['srd:language:elvish', 'srd:language:giant'],
            ...selections
        },
        ...overrides
    };
}

/** Completes every open choice with its first available options, as a player clicking down the list would. */
function completed(build) {
    let current = build;
    for (let pass = 0; pass < 30; pass += 1) {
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

function spellInstances(evaluation, slug) {
    // The class's own choices, not ones nested under a class option.
    return evaluation.instances.filter(i => i.step === 'spells' && i.instanceId.startsWith(`srd:class:${slug}/srd:choice:`) && !i.instanceId.includes('='));
}

for (const [slug, expected] of Object.entries(SRD_CASTERS)) {
    test(`a level-1 ${slug} chooses the SRD's cantrips and spells and gets its slots`, () => {
        const picks = Object.fromEntries(Object.entries(expected.picks || {}).map(([choice, ids]) => [instanceId(slug, choice), ids]));
        const { evaluation } = completed(baseBuild(`srd:class:${slug}`, picks));
        assert.deepStrictEqual(evaluation.errors, []);
        const own = spellInstances(evaluation, slug);
        const count = label => own.find(i => i.label === label)?.count ?? 0;
        assert.strictEqual(count('Cantrips'), expected.cantrips, `${slug} cantrips`);
        assert.strictEqual(count('Prepared Spells'), expected.prepared, `${slug} prepared spells`);
        assert.strictEqual(count('Spellbook Spells'), expected.book ?? 0, `${slug} spellbook`);

        const offered = label => own.find(i => i.label === label)?.options.map(o => o.id) || [];
        const checks = LIST_CHECKS[slug];
        if (checks.cantrip) assert.ok(offered('Cantrips').includes(`srd:spell:${checks.cantrip}`), `${checks.cantrip} is a ${slug} cantrip`);
        if (checks.notCantrip) assert.ok(!offered('Cantrips').includes(`srd:spell:${checks.notCantrip}`));
        const levelOneList = offered(expected.book ? 'Spellbook Spells' : 'Prepared Spells');
        assert.ok(levelOneList.includes(`srd:spell:${checks.spell}`), `${checks.spell} is a ${slug} spell`);
        assert.ok(!levelOneList.includes(`srd:spell:${checks.notSpell}`), `${checks.notSpell} is not a ${slug} spell`);
        for (const instance of own) {
            for (const option of instance.options) {
                const spell = pack.spells.find(s => s.id === option.id);
                assert.strictEqual(spell.level, instance.label === 'Cantrips' ? 0 : 1, `${option.name} is the right level`);
            }
        }

        const result = evaluation.result;
        assert.strictEqual(result.spellcasting.ability, expected.ability);
        assert.deepStrictEqual(result.spellcasting.slots, expected.slots);
        const saved = rules.persistenceFor(pack, result);
        assert.strictEqual(saved.sheet.spellcasting_ability, expected.ability);
        for (let level = 1; level <= 9; level += 1) {
            assert.strictEqual(saved.sheet[`spell_slots_${level}_total`], expected.slots[level], `${slug} level-${level} slots`);
        }
        if (expected.pact) assert.match(saved.sheet.class_features, /Pact Magic: 1 level-1 slot, regained on a Short or Long Rest/);
        const classRows = saved.spellRows.filter(row => row.source === result.className);
        assert.strictEqual(classRows.filter(row => row.spell_level === 0).length, expected.cantrips);
        assert.strictEqual(classRows.filter(row => row.spell_level === 1 && row.is_prepared && !/Always prepared/.test(row.notes)).length,
            expected.prepared);
    });
}

for (const slug of NON_CASTERS) {
    test(`a level-1 ${slug} has no spell choices, so the spells step is skipped`, () => {
        const { evaluation } = completed(baseBuild(`srd:class:${slug}`));
        assert.deepStrictEqual(evaluation.errors, []);
        assert.ok(!evaluation.instances.some(i => i.step === 'spells'));
        assert.strictEqual(evaluation.result.spellcasting, null);
        const saved = rules.persistenceFor(pack, evaluation.result);
        assert.strictEqual(saved.sheet.spellcasting_ability, undefined);
        assert.deepStrictEqual(saved.spellRows, []);
    });
}

test('a Wizard prepares only from the spellbook, and unprepared book spells are kept', () => {
    const book = instanceId('wizard', 'wizard-1-spellbook');
    const prepared = instanceId('wizard', 'wizard-1-prepared-spells');
    const before = rules.evaluateBuild(pack, baseBuild('srd:class:wizard'));
    assert.ok(!before.errors.some(e => e.code === 'content_unsatisfiable'), 'an empty spellbook is a missing choice, not a content error');
    assert.ok(before.instances.find(i => i.instanceId === prepared).options.every(o => !o.available && o.reason === 'Not in your spellbook'));

    const spells = ['magic-missile', 'shield', 'mage-armor', 'detect-magic', 'sleep', 'feather-fall'].map(s => `srd:spell:${s}`);
    const notInBook = rules.evaluateBuild(pack, completed(baseBuild('srd:class:wizard', {
        [book]: spells, [prepared]: [...spells.slice(0, 3), 'srd:spell:thunderwave']
    })).build);
    assert.deepStrictEqual(notInBook.errors.map(e => [e.code, e.choiceId]), [['ineligible_option', prepared]]);

    const { evaluation } = completed(baseBuild('srd:class:wizard', { [book]: spells, [prepared]: spells.slice(0, 4) }));
    const rows = rules.persistenceFor(pack, evaluation.result).spellRows;
    assert.deepStrictEqual(rows.filter(r => r.spell_level === 1).map(r => [r.spell_name, r.is_prepared]).sort(),
        [['Detect Magic', 1], ['Feather Fall', 0], ['Mage Armor', 1], ['Magic Missile', 1], ['Shield', 1], ['Sleep', 0]]);
    assert.ok(rows.filter(r => r.spell_level === 1).every(r => /In spellbook/.test(r.notes)));
});

test('a Ranger\'s Hunter\'s Mark is always prepared and cannot be picked again', () => {
    const { evaluation } = completed(baseBuild('srd:class:ranger'));
    const prepared = evaluation.instances.find(i => i.instanceId === instanceId('ranger', 'ranger-1-prepared-spells'));
    const mark = prepared.options.find(o => o.id === 'srd:spell:hunters-mark');
    assert.deepStrictEqual([mark.available, mark.reason], [false, 'Already granted by Ranger']);
    const row = rules.persistenceFor(pack, evaluation.result).spellRows.find(r => r.content_id === 'srd:spell:hunters-mark');
    assert.strictEqual(row.is_prepared, 1);
    assert.match(row.notes, /Always prepared; Cast 2 times without a spell slot per Long Rest/);
});

test('a Thaumaturge\'s extra cantrip cannot repeat a Cleric cantrip', () => {
    const cantrips = instanceId('cleric', 'cleric-1-cantrips');
    const { evaluation } = completed(baseBuild('srd:class:cleric', {
        [instanceId('cleric', 'cleric-1-divine-order')]: ['srd:option:cleric-thaumaturge'],
        [cantrips]: ['srd:spell:guidance', 'srd:spell:light', 'srd:spell:sacred-flame']
    }));
    assert.deepStrictEqual(evaluation.errors, []);
    const extra = evaluation.instances.find(i => i.instanceId.endsWith('srd:choice:cleric-thaumaturge-cantrip'));
    assert.strictEqual(extra.step, 'spells');
    assert.deepStrictEqual(extra.options.filter(o => !o.available).map(o => o.id).sort(),
        ['srd:spell:guidance', 'srd:spell:light', 'srd:spell:sacred-flame']);
    assert.strictEqual(evaluation.result.spells.filter(s => s.level === 0).length, 4);
});

test('Pact of the Tome adds Book of Shadows spells that cannot repeat prepared ones', () => {
    const invocations = instanceId('warlock', 'warlock-1-eldritch-invocations');
    const prepared = instanceId('warlock', 'warlock-1-prepared-spells');
    const tome = pack.options.find(o => o.name === 'Pact of the Tome').id;
    const { evaluation } = completed(baseBuild('srd:class:warlock', {
        [invocations]: [tome], [prepared]: ['srd:spell:hex', 'srd:spell:detect-magic']
    }));
    assert.deepStrictEqual(evaluation.errors, []);
    const rituals = evaluation.instances.find(i => i.label === 'Book of Shadows ritual spells');
    assert.ok(rituals.options.every(o => pack.spells.find(s => s.id === o.id).ritual), 'rituals only');
    assert.ok(rituals.options.some(o => o.id === 'srd:spell:alarm'), 'from any class list (Alarm is a Wizard ritual)');
    const detect = rituals.options.find(o => o.id === 'srd:spell:detect-magic');
    assert.deepStrictEqual([detect.available, detect.reason], [false, 'Already granted by Warlock'], 'a prepared spell is excluded');
    const tomeSpells = evaluation.result.spells.filter(s => s.grantKey.includes('pact-of-the-tome'));
    assert.strictEqual(tomeSpells.length, 5, '3 cantrips and 2 rituals');
    assert.ok(tomeSpells.every(s => s.castingAbility === 'CHA'));
    const row = rules.persistenceFor(pack, evaluation.result).spellRows.find(r => r.content_id === tomeSpells.find(s => s.level === 1).spellId);
    assert.match(row.notes, /Always prepared; While the Book of Shadows is on your person/);
});

test('a feat-only caster keeps each spell\'s own ability and leaves the class ability empty', () => {
    const versatile = 'srd:species:human/srd:choice:human-versatile';
    const initiate = `${versatile}=srd:feat:magic-initiate`;
    const { evaluation } = completed(baseBuild('srd:class:fighter', {
        [versatile]: ['srd:feat:magic-initiate'],
        [`${initiate}/srd:choice:magic-initiate-spell-list`]: ['srd:spell-list:cleric'],
        [`${initiate}/srd:choice:magic-initiate-casting-ability`]: ['srd:ability:wis']
    }, { speciesId: 'srd:species:human' }));
    assert.deepStrictEqual(evaluation.errors, []);
    assert.strictEqual(evaluation.result.spellcasting, null);
    const saved = rules.persistenceFor(pack, evaluation.result);
    assert.strictEqual(saved.sheet.spellcasting_ability, undefined, 'a feat never sets the class spellcasting ability');
    assert.strictEqual(saved.spellRows.length, 3);
    assert.ok(saved.spellRows.every(row => /^Human \(Magic Initiate\); casts with WIS/.test(row.notes) && row.casting_ability === 'WIS'));
    assert.ok(saved.spellRows.some(row => row.spell_level === 1 && /once|1 time/i.test(row.notes)));
});

test('a species cantrip casts with the ability chosen for the species', () => {
    const { evaluation } = completed(baseBuild('srd:class:fighter', {
        'srd:species:tiefling/srd:choice:tiefling-fiendish-legacy': ['srd:feature:infernal'],
        'srd:species:tiefling/srd:choice:tiefling-casting-ability': ['srd:ability:cha']
    }, { speciesId: 'srd:species:tiefling' }));
    assert.deepStrictEqual(evaluation.errors, []);
    const names = evaluation.result.spells.map(s => [s.name, s.castingAbility, s.group]).sort();
    assert.deepStrictEqual(names, [['Fire Bolt', 'CHA', 'species'], ['Thaumaturgy', 'CHA', 'species']],
        'level-3 Hellish Rebuke waits for level 3');
});

test('the sheet derives the spell save DC and attack bonus from the stored ability', () => {
    // CONTRACT-004 worked example: proficiency 2 and INT 17 (+3) give DC 13 and +5.
    const sheet = computedCharacter({ intelligence: percentileFromScore(17), proficiency_bonus: 2, spellcasting_ability: 'INT' });
    assert.deepStrictEqual([sheet.spellAbility, sheet.spellSaveDc, sheet.spellAttackBonus], ['intelligence', 13, 5]);
});
