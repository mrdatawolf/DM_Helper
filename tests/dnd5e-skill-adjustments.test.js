const test = require('node:test');
const assert = require('node:assert/strict');
const rules = require('../public/js/dnd5e-build-rules');
const { assemblePack } = require('../src/systems/dnd5e/content');
const { resolve } = require('../src/systems/dnd5e/build');
const { envelopeOf } = require('../src/systems/dnd5e/level-up');
const pack = assemblePack();
const skill = name => `srd:skill:${name}`;
const expertise = 'srd:class:rogue/srd:choice:rogue-1-expertise';
function draft(className = 'rogue') {
    return {
        version: 1, contentRevision: rules.revisionOf(pack), classId: `srd:class:${className}`,
        backgroundId: 'srd:background:criminal', speciesId: 'srd:species:dwarf',
        baseScores: { STR: 8, DEX: 15, CON: 14, INT: 10, WIS: 13, CHA: 12 },
        backgroundIncreases: { DEX: 2, CON: 1 }, selections: {}
    };
}
function complete(build, content = pack) {
    for (let n = 0; n < 100; n++) {
        const evaluation = rules.evaluateBuild(content, build);
        const missing = evaluation.errors.find(e => e.code === 'missing_choice');
        if (!missing) { assert.deepEqual(evaluation.errors, []); return evaluation; }
        const choice = evaluation.instances.find(i => i.instanceId === missing.choiceId && i.level === missing.level);
        const selections = missing.level === 1 ? build.selections : build.levels[missing.level - 2].selections;
        selections[choice.instanceId] = choice.options.filter(o => o.available).slice(0, choice.count).map(o => o.id);
    }
    assert.fail('Choices did not settle');
}

test('Shorven: normal Ranger picks stay available and counts unchanged; exactly seven final skills', () => {
    const build = draft('ranger');
    build.selections['srd:class:ranger/srd:choice:ranger-skill-proficiencies'] = ['animal-handling', 'insight', 'investigation'].map(skill);
    const original = complete(build);
    build.skillAdjustments = { add: ['medicine', 'perception', 'survival'].map(skill), remove: [skill('sleight-of-hand')] };
    const adjusted = rules.evaluateBuild(pack, build);
    assert.deepEqual(adjusted.errors, []);
    assert.deepEqual(adjusted.instances, original.instances, 'adjustments do not alter normal choices');
    assert.deepEqual(adjusted.result.skills.sort(), ['animal-handling', 'insight', 'investigation', 'medicine', 'perception', 'stealth', 'survival'].map(skill).sort());
    const saved = resolve({}, build);
    assert.equal(saved.sheet.skill_medicine, 1);
    assert.equal(saved.sheet.skill_sleight_of_hand, undefined);
    assert.deepEqual(saved.build.skillAdjustments, build.skillAdjustments);
    assert.equal(saved.build.grants.find(g => g.targetId === skill('medicine')).source.label, 'Adjusted by hand');
});

test('omitted and empty adjustments give identical results; redundant add/remove are no-ops', () => {
    const build = draft('fighter');
    const original = complete(build);
    assert.deepEqual(rules.evaluateBuild(pack, { ...build, skillAdjustments: { add: [], remove: [] } }), original);
    const redundant = rules.evaluateBuild(pack, { ...build, skillAdjustments: { add: [skill('stealth')], remove: [skill('arcana')] } });
    assert.deepEqual(redundant.result.skills, original.result.skills);
    assert.deepEqual(redundant.result.grants, original.result.grants);
    const skillsChoice = original.instances.find(i => i.kind === 'skill');
    build.skillAdjustments = { add: [skillsChoice.selected[0]], remove: [] };
    assert.deepEqual(rules.evaluateBuild(pack, build).instances, original.instances);
});

test('Rogue Expertise uses additions, rejects drops, and pruning preserves other picks', () => {
    const build = draft();
    build.skillAdjustments = { add: [skill('arcana')], remove: [skill('sleight-of-hand')] };
    build.selections[expertise] = ['srd:expertise:arcana', 'srd:expertise:stealth'];
    const evaluation = complete(build);
    assert.equal(rules.persistenceFor(pack, evaluation.result).sheet.skill_arcana, 2);
    build.skillAdjustments.remove.push(skill('stealth'));
    const rejected = rules.evaluateBuild(pack, build);
    assert.ok(rejected.errors.some(e => e.choiceId === expertise && e.code === 'ineligible_option'));
    const other = { ...build.selections }; delete other[expertise];
    build.selections = rules.pruneSelections(pack, build);
    assert.deepEqual(build.selections[expertise], ['srd:expertise:arcana']);
    for (const [key, value] of Object.entries(other)) assert.deepEqual(build.selections[key], value);
    build.selections[expertise].push('srd:expertise:acrobatics');
    assert.deepEqual(rules.evaluateBuild(pack, build).errors, []);
});

test('skills from Human and Skilled resolve before adjustments and Expertise', () => {
    const build = draft();
    build.speciesId = 'srd:species:human';
    build.selections['srd:species:human/srd:choice:human-skillful'] = [skill('medicine')];
    build.selections['srd:species:human/srd:choice:human-versatile'] = ['srd:feat:skilled'];
    build.selections['srd:species:human/srd:choice:human-versatile=srd:feat:skilled/srd:choice:skilled-proficiencies'] = ['arcana', 'history', 'nature'].map(skill);
    build.skillAdjustments = { add: [skill('survival')], remove: ['medicine', 'arcana'].map(skill) };
    const evaluation = complete(build);
    assert.ok(evaluation.suggestedSkills.includes(skill('medicine')) && evaluation.suggestedSkills.includes(skill('arcana')));
    assert.ok(!evaluation.result.skills.includes(skill('medicine')) && !evaluation.result.skills.includes(skill('arcana')));
    const choices = evaluation.instances.find(i => i.instanceId === expertise).options;
    assert.equal(choices.find(o => o.id === 'srd:expertise:arcana').available, false);
    assert.equal(choices.find(o => o.id === 'srd:expertise:survival').available, true);
});

for (const invalid of [null, [], {}, { add: [] }, { add: [], remove: [], extra: [] },
    { add: 'arcana', remove: [] }, { add: [42], remove: [] }, { add: ['srd:tool:dice'], remove: [] },
    { add: ['srd:skill:invented'], remove: [] }, { add: [skill('arcana'), skill('arcana')], remove: [] },
    { add: [], remove: [skill('arcana'), skill('arcana')] }, { add: [skill('arcana')], remove: [skill('arcana')] }]) {
    test(`server rejects malformed adjustments: ${JSON.stringify(invalid)}`, () => {
        const build = draft('fighter'); complete(build);
        assert.throws(() => resolve({}, { ...build, skillAdjustments: invalid }), error => error.status === 400 && error.choiceId === 'skillAdjustments');
    });
}

test('adjustments survive stored-envelope replay; later fixed grants and prerequisites see the proper skills', () => {
    const content = structuredClone(pack);
    const cls = content.classes.find(c => c.id === 'srd:class:rogue');
    (cls.progression.find(r => r.level === 2).grants ||= []).push({ id: 'test:later-stealth', kind: 'skill', targetId: skill('stealth') });
    const build = draft();
    build.skillAdjustments = { add: [skill('arcana')], remove: [skill('stealth')] };
    build.selections[expertise] = ['srd:expertise:arcana', 'srd:expertise:sleight-of-hand'];
    const initial = complete(build, content);
    const stored = rules.persistenceFor(content, initial.result).build;
    const envelope = envelopeOf(stored);
    assert.deepEqual(envelope.skillAdjustments, build.skillAdjustments);
    envelope.levels.push({ selections: {} });
    const later = complete(envelope, content);
    assert.ok(later.result.skills.includes(skill('stealth')), 'later grants are not removed again');
    assert.deepEqual(later.result, rules.evaluateBuild(content, { ...build, levels: envelope.levels }).result);
    const old = draft('fighter'); complete(old);
    assert.deepEqual(rules.evaluateBuild(pack, { ...envelopeOf(old), levels: [{ selections: {} }] }).errors, []);
});

test('skill prerequisites at level 1 run after adjustments', () => {
    const content = structuredClone(pack);
    const cls = content.classes.find(c => c.id === 'srd:class:fighter');
    cls.progression[0].choices.push({ id: 'test:skill-dependent', label: 'Skill dependent', kind: 'feature', count: 1,
        optionIds: ['test:arcana-feature'], prerequisites: [] });
    content.options.push({ id: 'test:arcana-feature', name: 'Arcana feature', kind: 'feature', grants: [], choices: [],
        prerequisites: [{ kind: 'proficiency', targetId: skill('arcana') }] });
    const build = draft('fighter');
    build.skillAdjustments = { add: [skill('arcana')], remove: [] };
    assert.ok(complete(build, content).result.features.some(f => f.text.includes('Arcana feature')));
    build.skillAdjustments = { add: [], remove: [skill('arcana')] };
    assert.ok(rules.evaluateBuild(content, build).errors.some(e => e.code === 'ineligible_option' && e.choiceId.endsWith('test:skill-dependent')));
});

test('confirmed older character seeds keep their confirmed skills and Expertise on replay', () => {
    const build = { classId: 'srd:class:rogue', seed: { level: 1,
        scores: { STR: 8, DEX: 15, CON: 14, INT: 10, WIS: 13, CHA: 12 },
        skills: [skill('arcana')], expertise: [skill('arcana')] }, levels: [] };
    const envelope = envelopeOf(build);
    envelope.levels.push({ selections: {} });
    const evaluation = rules.evaluateBuild(pack, envelope);
    assert.deepEqual(evaluation.errors, []);
    assert.deepEqual(evaluation.result.expertise, [skill('arcana')]);
    assert.deepEqual(evaluation.result.skills, [skill('arcana')]);
});

test('level-up panel replays adjustments before offering Ranger Expertise', async () => {
    const { JSDOM } = require('jsdom');
    const { openLevelUp } = await import('../public/js/systems/dnd5e/level-up-panel.js');
    const build = draft('ranger');
    build.skillAdjustments = { add: [skill('medicine')], remove: [skill('stealth')] };
    const initial = complete(build);
    const context = { level: 1, maxLevel: 20, legacy: false, contentRevision: rules.revisionOf(pack),
        build: envelopeOf(rules.persistenceFor(pack, initial.result).build), universeModifiers: {} };
    const dom = new JSDOM('<main></main>');
    const mount = dom.window.document.querySelector('main');
    await openLevelUp({ characterId: 42, token: 'test-token', mount, fetchImpl: async (url, options) => {
        assert.equal(options.headers.Authorization, 'Bearer test-token');
        assert.ok(['/api/system/content/build-pack?levels=all', '/api/characters/42/level-up'].includes(url));
        return { ok: true, json: async () => url.includes('build-pack') ? pack : context };
    } });
    const added = mount.querySelector('input[value="srd:expertise:medicine"]');
    const removed = mount.querySelector('input[value="srd:expertise:stealth"]');
    assert.ok(added && removed, 'Ranger level 2 offers Expertise');
    assert.equal(added.disabled, false);
    assert.equal(removed.disabled, true);
    added.click();
    assert.equal(mount.querySelector('input[value="srd:expertise:medicine"]').checked, true);
});


test('all 18 skills can be added or dropped without replacing or changing normal choices', () => {
    const build = draft('fighter');
    const original = complete(build);
    const ids = pack.options.filter(o => o.kind === 'skill').map(o => o.id);
    for (const adjustments of [{ add: ids, remove: [] }, { add: [], remove: ids }]) {
        const evaluation = rules.evaluateBuild(pack, { ...build, skillAdjustments: adjustments });
        assert.deepEqual(evaluation.errors, []);
        assert.deepEqual(evaluation.instances, original.instances);
        assert.equal(evaluation.result.skills.length, adjustments.add.length ? 18 : 0);
    }
});
