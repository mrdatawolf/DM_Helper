const test = require('node:test');
const assert = require('node:assert');
const { JSDOM } = require('jsdom');
const dnd5eContent = require('../src/systems/dnd5e/content/player-wizard-data');
const { wizardPack } = require('../src/systems/dnd5e/build');
const rules = require('../public/js/dnd5e-build-rules');
const { AMBER_CHARACTER_COLUMNS } = require('../src/database/migrations/015-amber-universe-extension-data');
const { assemblePack } = require('../src/systems/dnd5e/content');

const pack = wizardPack();
const hostModule = import('../public/js/player/player-wizard-host.js');
global.fetch = async url => ({
    ok: true, status: 200,
    async json() {
        if (url === '/api/system/content/wizard') return dnd5eContent;
        if (url === '/api/system/content/build-pack') return pack;
        throw new Error(`Unexpected fetch: ${url}`);
    }
});
const dnd5eModule = import('../public/js/systems/dnd5e/wizard-steps.js');

const SAGE_MI = 'srd:background:sage/srd:grant:sage-feat-srd-feat-magic-initiate';
const HUMAN = 'srd:species:human';
const WIZARD_SKILLS = 'srd:class:wizard/srd:choice:wizard-skill-proficiencies';
const BOOK = 'srd:class:wizard/srd:choice:wizard-1-spellbook';
const PREPARED = 'srd:class:wizard/srd:choice:wizard-1-prepared-spells';
const CANTRIPS = 'srd:class:wizard/srd:choice:wizard-1-cantrips';
const MI_CANTRIPS = `${SAGE_MI}/srd:choice:magic-initiate-wizard-cantrips`;
const MI_SPELL = `${SAGE_MI}/srd:choice:magic-initiate-wizard-level-1-spell`;
const SPELL_PICKS = {
    [BOOK]: ['magic-missile', 'shield', 'mage-armor', 'detect-magic', 'sleep', 'feather-fall'],
    [PREPARED]: ['magic-missile', 'shield', 'mage-armor', 'sleep'],
    [CANTRIPS]: ['fire-bolt', 'mage-hand', 'light'],
    [MI_CANTRIPS]: ['prestidigitation', 'minor-illusion'],
    [MI_SPELL]: ['find-familiar']
};
const SPELL_SELECTIONS = Object.fromEntries(Object.entries(SPELL_PICKS)
    .map(([key, slugs]) => [key, slugs.map(slug => `srd:spell:${slug}`)]));

function input(window, control, value) {
    control.value = String(value);
    control.dispatchEvent(new window.Event('input', { bubbles: true }));
}

function click(window, node) {
    assert.ok(node, 'element to click exists');
    node.dispatchEvent(new window.Event('click', { bubbles: true }));
}

function choose(window, document, instanceId, optionId) {
    const control = [...document.querySelectorAll('input')].find(node => node.name === instanceId && node.value === optionId);
    assert.ok(control, `option ${optionId} for ${instanceId}`);
    assert.strictEqual(control.disabled, false, `${optionId} is selectable`);
    control.checked = true;
    control.dispatchEvent(new window.Event('change', { bubbles: true }));
}

function assignScore(window, document, score, stat) {
    click(window, document.querySelector(`[data-score="${score}"]`));
    click(window, document.querySelector(`[data-stat="${stat}"]`));
}

/** Drives the D&D-only wizard through the Human Sage Wizard worked example. */
function humanSageWizardRun(window, document, host, expectedFinalInt = 17) {
    host.render();
    input(window, document.querySelector('[name="name"]'), 'Elowen');
    input(window, document.querySelector('[name="backstory"]'), 'A sage from the river towns.');
    assert.deepStrictEqual(host.next(), { advanced: true, error: null });

    assert.strictEqual(host.currentStep.id, 'system:dnd5e:class-selection');
    assert.match(host.next().error, /Choose a class/);
    click(window, document.querySelector('[data-class="srd:class:wizard"]'));
    assert.deepStrictEqual(host.next(), { advanced: true, error: null });

    assert.strictEqual(host.currentStep.id, 'system:dnd5e:background');
    click(window, document.querySelector('[data-background="srd:background:sage"]'));
    assert.match(host.next().error, /ability score increases/);
    const pattern = document.querySelector('[name="increase_pattern"][value="2-1"]');
    pattern.checked = true;
    pattern.dispatchEvent(new window.Event('change', { bubbles: true }));
    for (const [name, value] of [['increase_2', 'INT'], ['increase_1', 'WIS']]) {
        const select = document.querySelector(`[name="${name}"]`);
        select.value = value;
        select.dispatchEvent(new window.Event('change', { bubbles: true }));
    }
    assert.match(document.querySelector(`[data-choice="${SAGE_MI}/srd:choice:magic-initiate-spell-list"]`).textContent,
        /Wizard \(set by Sage \(Magic Initiate\)\)/);
    assert.match(host.next().error, /Complete Casting ability/);
    choose(window, document, `${SAGE_MI}/srd:choice:magic-initiate-casting-ability`, 'srd:ability:int');
    assert.strictEqual(document.querySelector(`[data-choice="${MI_CANTRIPS}"]`), null, 'feat spells wait for the spells step');
    assert.deepStrictEqual(host.next(), { advanced: true, error: null });

    assert.strictEqual(host.currentStep.id, 'system:dnd5e:species');
    click(window, document.querySelector(`[data-species="${HUMAN}"]`));
    choose(window, document, `${HUMAN}/srd:choice:human-size`, 'srd:size:medium');
    const arcana = [...document.querySelectorAll('input')].find(node => node.name === `${HUMAN}/srd:choice:human-skillful` && node.value === 'srd:skill:arcana');
    assert.strictEqual(arcana.disabled, true, 'Arcana is already granted by Sage');
    choose(window, document, `${HUMAN}/srd:choice:human-skillful`, 'srd:skill:perception');
    choose(window, document, `${HUMAN}/srd:choice:human-versatile`, 'srd:feat:skilled');
    const skilled = `${HUMAN}/srd:choice:human-versatile=srd:feat:skilled/srd:choice:skilled-proficiencies`;
    for (const option of ['srd:skill:insight', 'srd:skill:stealth', 'srd:tool:thieves-tools']) choose(window, document, skilled, option);
    choose(window, document, 'origin/srd:choice:origin-languages', 'srd:language:elvish');
    choose(window, document, 'origin/srd:choice:origin-languages', 'srd:language:dwarvish');
    assert.deepStrictEqual(host.next(), { advanced: true, error: null });

    assert.strictEqual(host.currentStep.id, 'system:dnd5e:ability-scores');
    [[8, 'STR'], [14, 'DEX'], [13, 'CON'], [15, 'INT'], [12, 'WIS'], [10, 'CHA']]
        .forEach(([score, stat]) => assignScore(window, document, score, stat));
    assert.strictEqual(document.querySelector('[data-stat="INT"] .ssc-final').textContent, `Final: ${expectedFinalInt}`);
    assert.strictEqual(document.querySelector('[data-stat="INT"] .ssc-bg-mod').textContent, '+2 background');
    assert.deepStrictEqual(host.next(), { advanced: true, error: null });
    assert.strictEqual(host.currentStep.id, 'system:dnd5e:class-options');
    assert.match(host.next().error, /Complete Skill Proficiencies/);
    const insight = [...document.querySelectorAll('input')].find(node => node.name === WIZARD_SKILLS && node.value === 'srd:skill:insight');
    assert.strictEqual(insight.disabled, true, 'Insight is already granted by Skilled');
    choose(window, document, WIZARD_SKILLS, 'srd:skill:investigation');
    choose(window, document, WIZARD_SKILLS, 'srd:skill:medicine');
    assert.deepStrictEqual(host.next(), { advanced: true, error: null });

    assert.strictEqual(host.currentStep.id, 'system:dnd5e:spells');
    assert.match(document.querySelector('.spell-casting-summary').textContent, /Wizard spellcasting ability: INT\. Spell slots: 2 level-1\./);
    assert.match(host.next().error, /Complete Spellbook Spells/);
    const unbooked = [...document.querySelectorAll('input')].find(node => node.name === PREPARED && node.value === 'srd:spell:shield');
    assert.strictEqual(unbooked.disabled, true, 'a spell must be in the spellbook before it can be prepared');
    for (const [instanceId, ids] of Object.entries(SPELL_SELECTIONS)) {
        for (const id of ids) choose(window, document, instanceId, id);
    }
    const thunderwave = [...document.querySelectorAll('input')].find(node => node.name === PREPARED && node.value === 'srd:spell:thunderwave');
    assert.strictEqual(thunderwave.disabled, true);
    assert.match(document.querySelector(`[data-choice="${CANTRIPS}"]`).textContent, /Fire Bolt.*Cantrip · Evocation/s);
    assert.deepStrictEqual(host.next(), { advanced: true, error: null });
    assert.strictEqual(host.currentStep.id, 'host:review');
}

test('dnd5e contributes the CONTRACT-004 steps in order', async () => {
    const dnd5e = await dnd5eModule;
    assert.deepStrictEqual(dnd5e.steps.map(step => [step.id, step.order]), [
        ['system:dnd5e:identity', 10], ['system:dnd5e:class-selection', 21], ['system:dnd5e:background', 22],
        ['system:dnd5e:species', 23], ['system:dnd5e:ability-scores', 30], ['system:dnd5e:class-options', 50],
        ['system:dnd5e:spells', 55]
    ]);
    for (const step of dnd5e.steps) {
        for (const method of ['render', 'validate', 'collect']) assert.strictEqual(typeof step[method], 'function');
    }
});

test('a dnd5e-only run collects the Human Sage Wizard build the server accepts', async () => {
    const { createWizardHost } = await hostModule;
    const dnd5e = await dnd5eModule;
    const dom = new JSDOM('<!doctype html><main id="step"></main>');
    const host = createWizardHost({ systemSteps: dnd5e.steps, container: dom.window.document.querySelector('#step') });
    humanSageWizardRun(dom.window, dom.window.document, host);

    const state = host.wizardState;
    assert.deepStrictEqual(state.dnd5e_build, {
        version: 1, contentRevision: pack.contentRevision,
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
            [WIZARD_SKILLS]: ['srd:skill:investigation', 'srd:skill:medicine'],
            ...SPELL_SELECTIONS
        }
    });
    // Preview values for the review, matching what the server will compute.
    assert.deepStrictEqual(
        [state.name, state.class_type, state.background, state.species, state.size, state.intelligence, state.max_hp],
        ['Elowen', 'Wizard', 'Sage', 'Human', 'Medium', 17, 7]);
    const server = rules.evaluateBuild(assemblePack(), state.dnd5e_build);
    assert.deepStrictEqual(server.errors, [], 'the full server pack accepts the browser build');
    assert.strictEqual(server.result.scores.INT, state.intelligence);
    assert.ok(AMBER_CHARACTER_COLUMNS.every(field => !(field in state)));
    assert.ok(!('species' in state.dnd5e_build), 'no free-text species');
    assert.doesNotMatch(dom.window.document.querySelector('main').textContent, /Not yet chosen in the wizard/);
});

test('ability scores show base, background and shared universe modifiers separately', async () => {
    const { createWizardHost } = await hostModule;
    const dnd5e = await dnd5eModule;
    const dom = new JSDOM('<main></main>');
    const { document } = dom.window;
    const host = createWizardHost({
        systemSteps: dnd5e.steps, container: document.querySelector('main'),
        wizardState: { abilityScoreModifiers: { STR: -3, DEX: -3, INT: 5 } }
    });
    humanSageWizardRun(dom.window, document, host, 22);
    assert.strictEqual(host.wizardState.strength, 5);
    assert.strictEqual(host.wizardState.dexterity, 11);
    assert.strictEqual(host.wizardState.intelligence, 22, 'universe modifiers are not clipped at 20');
    host.back();
    host.back();
    host.back();
    assert.strictEqual(document.querySelector('[data-stat="STR"] .ssc-amber-mod').textContent, '-3');
    assert.ok(document.querySelector('[data-stat="STR"] .ssc-amber-mod').classList.contains('neg'));
    host.next();
    const wizard = document.querySelector('[data-class="srd:class:wizard"]');
    assert.ok(!wizard.classList.contains('soft-warn'), 'INT 22 meets the Wizard suggestion');
});

test('ability-score chips prevent duplicate assignment and are freed by clearing their stat', async () => {
    const dnd5e = await dnd5eModule;
    const step = dnd5e.steps.find(candidate => candidate.id === 'system:dnd5e:ability-scores');
    const state = {};
    const dom = new JSDOM('<main></main>');
    const { document } = dom.window;
    step.render(document.querySelector('main'), state);

    assignScore(dom.window, document, 15, 'STR');
    const chip = document.querySelector('[data-score="15"]');
    assert.strictEqual(chip.disabled, true);
    assert.ok(chip.classList.contains('used'));
    click(dom.window, chip);
    click(dom.window, document.querySelector('[data-stat="DEX"]'));
    assert.strictEqual(document.querySelector('[data-stat="DEX"] .ssc-base').textContent, '—');
    click(dom.window, document.querySelector('[data-stat="STR"]'));
    assert.strictEqual(chip.disabled, false);
    assignScore(dom.window, document, 15, 'DEX');
    assert.strictEqual(document.querySelector('[data-stat="DEX"] .ssc-base').textContent, '15');
    assert.match(step.validate(state), /Missing:/);
});

test('changing species drops the old species\' choices; changing background resets its increases', async () => {
    const { createWizardHost } = await hostModule;
    const dnd5e = await dnd5eModule;
    const dom = new JSDOM('<main></main>');
    const { document } = dom.window;
    const host = createWizardHost({ systemSteps: dnd5e.steps, container: document.querySelector('main') });
    humanSageWizardRun(dom.window, document, host);
    host.back(); host.back(); host.back(); host.back();
    assert.strictEqual(host.currentStep.id, 'system:dnd5e:species');
    click(dom.window, document.querySelector('[data-species="srd:species:dwarf"]'));
    assert.deepStrictEqual(host.next(), { advanced: true, error: null });
    const kept = Object.keys(host.wizardState.dnd5e_build.selections).sort();
    assert.deepStrictEqual(kept, ['origin/srd:choice:origin-languages', `${SAGE_MI}/srd:choice:magic-initiate-casting-ability`,
        WIZARD_SKILLS, ...Object.keys(SPELL_SELECTIONS)].sort());
    assert.strictEqual(host.wizardState.species, 'Dwarf');

    host.back(); host.back();
    assert.strictEqual(host.currentStep.id, 'system:dnd5e:background');
    click(dom.window, document.querySelector('[data-background="srd:background:soldier"]'));
    assert.match(host.next().error, /Soldier's ability score increases/);
});

test('a server error on a choice routes the player to the step that owns it', async () => {
    const { createWizardHost } = await hostModule;
    const dnd5e = await dnd5eModule;
    const dom = new JSDOM('<main></main>');
    const { document } = dom.window;
    const messages = [];
    const host = createWizardHost({
        systemSteps: dnd5e.steps, container: document.querySelector('main'), onValidationError: m => messages.push(m)
    });
    humanSageWizardRun(dom.window, document, host);
    messages.length = 0;
    const species = host.showSubmissionError({
        error: 'Choose exactly 1 distinct option for Skillful.', code: 'choice_count',
        field: 'dnd5e_build', choiceId: `${HUMAN}/srd:choice:human-skillful`
    });
    assert.strictEqual(species.id, 'system:dnd5e:species');
    assert.deepStrictEqual(messages, ['Choose exactly 1 distinct option for Skillful.']);
    assert.strictEqual(host.showSubmissionError({ error: 'x', field: 'dnd5e_build', choiceId: 'backgroundIncreases' }).id, 'system:dnd5e:background');
    assert.strictEqual(host.showSubmissionError({ error: 'x', field: 'dnd5e_build', choiceId: 'baseScores' }).id, 'system:dnd5e:ability-scores');
    assert.strictEqual(host.showSubmissionError({ error: 'x', field: 'dnd5e_build', choiceId: MI_SPELL }).id, 'system:dnd5e:spells');
    assert.strictEqual(host.showSubmissionError({ error: 'x', field: 'dnd5e_build', choiceId: 'contentRevision' }).id, 'host:review');
    assert.strictEqual(host.showSubmissionError({ error: 'Server error' }).id, 'host:review');
    assert.ok(host.wizardState.dnd5e_build.selections[`${HUMAN}/srd:choice:human-skillful`], 'collected values are kept');
});

// TASK-066: exercise the actual controls, draft pruning, collection and review.
test('Adjust skills preserves normal Rogue choices, restores focus, and repairs dropped Expertise', async () => {
    const { steps } = await dnd5eModule;
    const dom = new JSDOM('<main></main>');
    const { window } = dom;
    const document = window.document;
    const mount = document.querySelector('main');
    const state = {};
    const step = suffix => steps.find(s => s.id === `system:dnd5e:${suffix}`);
    const render = suffix => { mount.replaceChildren(); step(suffix).render(mount, state); };
    render('class-selection'); click(window, document.querySelector('[data-class="srd:class:rogue"]'));
    render('background'); click(window, document.querySelector('[data-background="srd:background:criminal"]'));
    render('species'); click(window, document.querySelector('[data-species="srd:species:dwarf"]'));
    render('class-options');
    const skills = 'srd:class:rogue/srd:choice:rogue-skill-proficiencies';
    for (const id of ['acrobatics', 'deception', 'insight', 'investigation']) choose(window, document, skills, `srd:skill:${id}`);
    const adjustment = id => [...document.querySelectorAll('input[name="skillAdjustments"]')].find(c => c.value === `srd:skill:${id}`);
    assert.equal(document.querySelectorAll('input[name="skillAdjustments"]').length, 18);
    assert.equal(adjustment('stealth').checked, true);
    assert.equal(adjustment('arcana').checked, false);
    adjustment('arcana').click();
    assert.equal(document.activeElement, adjustment('arcana'), 'focus survives rerender for keyboard use');
    const expertise = 'srd:class:rogue/srd:choice:rogue-1-expertise';
    choose(window, document, expertise, 'srd:expertise:arcana');
    choose(window, document, expertise, 'srd:expertise:stealth');
    adjustment('stealth').click();
    assert.match(document.querySelector('[role="status"]').textContent, /Expertise selection was cleared.*Choose another/);
    const collected = step('class-options').collect(state).dnd5e_build;
    assert.deepEqual(collected.skillAdjustments, { add: ['srd:skill:arcana'], remove: ['srd:skill:stealth'] });
    assert.deepEqual(collected.selections[expertise], ['srd:expertise:arcana']);
    assert.equal(collected.selections[skills].length, 4, 'dropping skills does not change the class count');
    assert.equal([...document.querySelectorAll('input')].find(c => c.name === expertise && c.value === 'srd:expertise:stealth').disabled, true);
    choose(window, document, expertise, 'srd:expertise:acrobatics');
    assert.equal(step('class-options').collect(state).dnd5e_build.selections[expertise].length, 2);
    assert.match(step('class-options').footnote(state), /Final skills:.*Arcana.*added: Arcana; dropped: Stealth/s);
    // Every upstream identity change keeps the person's adjustments.
    for (const [suffix, selector] of [
        ['class-selection', '[data-class="srd:class:ranger"]'],
        ['background', '[data-background="srd:background:soldier"]'],
        ['species', '[data-species="srd:species:orc"]']
    ]) {
        render(suffix); click(window, document.querySelector(selector));
        assert.deepEqual(step(suffix).collect(state).dnd5e_build.skillAdjustments, collected.skillAdjustments);
    }
});

test('review shows final skills and adjustments as escaped text', async () => {
    const { createWizardHost } = await hostModule;
    const dnd5e = await dnd5eModule;
    const dom = new JSDOM('<main></main>');
    const host = createWizardHost({ systemSteps: dnd5e.steps, container: dom.window.document.querySelector('main') });
    humanSageWizardRun(dom.window, dom.window.document, host);
    host.back(); host.back();
    const adjustment = [...dom.window.document.querySelectorAll('input[name="skillAdjustments"]')].find(c => c.value === 'srd:skill:survival');
    adjustment.click();
    assert.equal(host.next().advanced, true);
    assert.equal(host.next().advanced, true);
    assert.match(dom.window.document.querySelector('.wizard-review-notes').textContent, /Final skills:.*Survival.*added: Survival/s);
    const option = pack.options.find(o => o.id === 'srd:skill:survival');
    const oldName = option.name;
    try {
        option.name = '<img src=x onerror=alert(1)>';
        host.back(); host.back();
        assert.ok(dom.window.document.querySelector('.skill-adjustments').textContent.includes(option.name));
        assert.equal(dom.window.document.querySelector('.skill-adjustments img'), null);
    } finally { option.name = oldName; }
});
