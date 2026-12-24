// TASK-056: every SRD class levels from 1 to 20 through the shared evaluator,
// making each level's choices, with the representative levels checked:
// 1→2, the subclass at 3, the ability score improvement or feat at 4, and the
// first new spell level for casters.
const test = require('node:test');
const assert = require('node:assert');
const rules = require('../public/js/dnd5e-build-rules');
const { assemblePack } = require('../src/systems/dnd5e/content');

const pack = assemblePack();

function baseBuild(classId) {
    return {
        version: 1, contentRevision: rules.revisionOf(pack), classId,
        backgroundId: 'srd:background:soldier', speciesId: 'srd:species:dwarf',
        baseScores: { STR: 15, DEX: 14, CON: 13, INT: 12, WIS: 10, CHA: 8 }, backgroundIncreases: { STR: 2, CON: 1 },
        selections: {
            'srd:background:soldier/srd:choice:soldier-gaming-set': ['srd:tool:dice'],
            'origin/srd:choice:origin-languages': ['srd:language:elvish', 'srd:language:giant']
        },
        levels: []
    };
}

const abilityOf = id => pack.options.find(option => option.id === id)?.name;

/** Makes the first available picks for every open choice until none remain. */
function settle(build) {
    for (let pass = 0; pass < 400; pass += 1) {
        const evaluation = rules.evaluateBuild(pack, build);
        const open = evaluation.errors.filter(error => error.code === 'missing_choice');
        if (!open.length) return evaluation;
        const error = open[0];
        const instance = evaluation.instances.find(i => i.instanceId === error.choiceId && i.level === error.level);
        assert.ok(instance, `the missing choice ${error.choiceId} at level ${error.level} is offered`);
        let picks;
        if (instance.kind === 'abilityIncrease') {
            const lowest = instance.options.map(option => option.id)
                .sort((a, b) => evaluation.scores[abilityOf(a)] - evaluation.scores[abilityOf(b)])[0];
            picks = Array(instance.count).fill(lowest);
        } else {
            picks = instance.options.filter(option => option.available).slice(0, instance.count).map(option => option.id);
        }
        const target = error.level === 1 ? build.selections : build.levels[error.level - 2].selections;
        target[instance.instanceId] = picks;
    }
    throw new Error('choices never settled');
}

const FULL_CASTERS = new Set(['srd:class:bard', 'srd:class:cleric', 'srd:class:druid', 'srd:class:sorcerer', 'srd:class:wizard']);
const HALF_CASTERS = new Set(['srd:class:paladin', 'srd:class:ranger']);

for (const cls of pack.classes) {
    test(`${cls.name} levels from 1 to 20 with each level's choices`, () => {
        const build = baseBuild(cls.id);
        const byLevel = [null, settle(build)];
        assert.deepStrictEqual(byLevel[1].errors, []);
        for (let level = 2; level <= 20; level += 1) {
            build.levels.push({ selections: {} });
            const evaluation = settle(build);
            assert.deepStrictEqual(evaluation.errors, [], `${cls.name} level ${level}`);
            assert.strictEqual(evaluation.result.level, level);
            byLevel[level] = evaluation.result;
        }
        byLevel[1] = byLevel[1].result;

        // 1→2: one more hit die and more HP.
        assert.strictEqual(byLevel[2].hitDice, `2d${cls.hitDie}`);
        assert.ok(byLevel[2].maxHp > byLevel[1].maxHp);
        // 2→3: the subclass.
        assert.strictEqual(byLevel[2].subclassId, null);
        assert.ok(byLevel[3].subclassId, `${cls.name} has a subclass at 3`);
        assert.ok(pack.subclasses.some(sub => sub.id === byLevel[3].subclassId && sub.classId === cls.id));
        // 3→4: an ability score improvement or feat.
        assert.ok(byLevel[4].feats.length > byLevel[3].feats.length, `${cls.name} gains a feat at 4`);
        // Proficiency bonus and hit dice at 20.
        assert.strictEqual(byLevel[5].proficiencyBonus, 3);
        assert.strictEqual(byLevel[20].proficiencyBonus, 6);
        assert.strictEqual(byLevel[20].hitDice, `20d${cls.hitDie}`);
        const con = rules.modifier(byLevel[20].scores.CON);
        assert.strictEqual(byLevel[20].maxHp, cls.hitDie + con + 19 * Math.max(1, cls.hitDie / 2 + 1 + con), 'fixed HP');
        // The first new spell level.
        const slots = level => byLevel[level].spellcasting?.slots || {};
        if (FULL_CASTERS.has(cls.id)) {
            assert.ok(!slots(2)[2] && slots(3)[2] > 0, `${cls.name} gets level-2 slots at 3`);
            assert.ok(byLevel[3].spells.length > byLevel[2].spells.length, `${cls.name} adds spells at 3`);
        }
        if (HALF_CASTERS.has(cls.id)) {
            assert.ok(!slots(4)[2] && slots(5)[2] > 0, `${cls.name} gets level-2 slots at 5`);
        }
        if (cls.id === 'srd:class:warlock') {
            assert.ok(byLevel[3].spells.length > byLevel[2].spells.length, 'Warlock adds spells at 3');
        }
    });
}
