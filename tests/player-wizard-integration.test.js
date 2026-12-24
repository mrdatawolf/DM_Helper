const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { JSDOM } = require('jsdom');
const dnd5eContent = require('../src/systems/dnd5e/content/player-wizard-data');
const amberContent = require('../src/universes/amber/content/player-wizard-data');
const { AMBER_CHARACTER_COLUMNS } = require('../src/database/migrations/015-amber-universe-extension-data');

const { wizardPack } = require('../src/systems/dnd5e/build');
// What the content endpoints serve: legacy wizard data plus the structured field names.
const systemContent = { ...dnd5eContent, submission: { fields: ['dnd5e_build'], derivedFields: require('../src/systems/dnd5e/build').DERIVED_FIELDS } };
const universeContent = { ...amberContent, submission: { fields: ['amber_build'], derivedFields: [] } };

global.fetch = async url => ({
    ok: true, status: 200,
    async json() {
        if (url === '/api/system/content/wizard') return systemContent;
        if (url === '/api/universe/content/wizard') return universeContent;
        if (url === '/api/system/content/build-pack') return wizardPack();
        throw new Error(`Unexpected fetch: ${url}`);
    }
});

const hostModule = import('../public/js/player/player-wizard-host.js');
const integrationModule = import('../public/js/player/player-wizard-integration.js');

function browserImporter(requested = []) {
    return specifier => {
        requested.push(specifier);
        return import(pathToFileURL(path.join(__dirname, '..', 'public', specifier)).href);
    };
}

function input(window, control, value) {
    control.value = String(value);
    control.dispatchEvent(new window.Event('input', { bubbles: true }));
}

function change(window, control, value) {
    control.value = String(value);
    control.dispatchEvent(new window.Event(control.type === 'range' ? 'input' : 'change', { bubbles: true }));
}

function assignStandardArray(window, document) {
    [15, 14, 13, 12, 10, 8].forEach((score, index) => {
        document.querySelector(`[data-score="${score}"]`).dispatchEvent(new window.Event('click', { bubbles: true }));
        document.querySelectorAll('[data-stat]')[index].dispatchEvent(new window.Event('click', { bubbles: true }));
    });
}

const SAGE_MI = 'srd:background:sage/srd:grant:sage-feat-srd-feat-magic-initiate';
const HUMAN = 'srd:species:human';

function click(window, node) {
    assert.ok(node, 'element to click exists');
    node.dispatchEvent(new window.Event('click', { bubbles: true }));
}

function choose(window, document, instanceId, optionId) {
    const control = [...document.querySelectorAll('input')].find(node => node.name === instanceId && node.value === optionId);
    assert.ok(control, `option ${optionId} for ${instanceId}`);
    control.checked = true;
    control.dispatchEvent(new window.Event('change', { bubbles: true }));
}

/** Class, background and species steps for the Human Sage Wizard example. */
function chooseOrigin(window, document, host) {
    assert.strictEqual(host.currentStep.id, 'system:dnd5e:class-selection');
    click(window, document.querySelector('[data-class="srd:class:wizard"]'));
    host.next();
    click(window, document.querySelector('[data-background="srd:background:sage"]'));
    choose(window, document, 'increase_pattern', '2-1');
    for (const [name, value] of [['increase_2', 'INT'], ['increase_1', 'WIS']]) {
        const select = document.querySelector(`[name="${name}"]`);
        select.value = value;
        select.dispatchEvent(new window.Event('change', { bubbles: true }));
    }
    choose(window, document, `${SAGE_MI}/srd:choice:magic-initiate-casting-ability`, 'srd:ability:int');
    host.next();
    click(window, document.querySelector(`[data-species="${HUMAN}"]`));
    choose(window, document, `${HUMAN}/srd:choice:human-size`, 'srd:size:medium');
    choose(window, document, `${HUMAN}/srd:choice:human-skillful`, 'srd:skill:perception');
    choose(window, document, `${HUMAN}/srd:choice:human-versatile`, 'srd:feat:alert');
    choose(window, document, 'origin/srd:choice:origin-languages', 'srd:language:elvish');
    choose(window, document, 'origin/srd:choice:origin-languages', 'srd:language:dwarvish');
    assert.deepStrictEqual(host.next(), { advanced: true, error: null });
}

/** The spells step for the Human Sage Wizard: spellbook, prepared, cantrips, then Magic Initiate. */
function chooseSpells(window, document, host) {
    assert.strictEqual(host.currentStep.id, 'system:dnd5e:spells');
    const picks = [
        ['srd:class:wizard/srd:choice:wizard-1-spellbook', ['magic-missile', 'shield', 'mage-armor', 'detect-magic', 'sleep', 'feather-fall']],
        ['srd:class:wizard/srd:choice:wizard-1-prepared-spells', ['magic-missile', 'shield', 'mage-armor', 'sleep']],
        ['srd:class:wizard/srd:choice:wizard-1-cantrips', ['fire-bolt', 'mage-hand', 'light']],
        [`${SAGE_MI}/srd:choice:magic-initiate-wizard-cantrips`, ['prestidigitation', 'minor-illusion']],
        [`${SAGE_MI}/srd:choice:magic-initiate-wizard-level-1-spell`, ['find-familiar']]
    ];
    for (const [instanceId, slugs] of picks) for (const slug of slugs) choose(window, document, instanceId, `srd:spell:${slug}`);
    assert.deepStrictEqual(host.next(), { advanced: true, error: null });
}

function assignScores(window, document) {
    [[8, 'STR'], [14, 'DEX'], [13, 'CON'], [15, 'INT'], [12, 'WIS'], [10, 'CHA']].forEach(([score, stat]) => {
        click(window, document.querySelector(`[data-score="${score}"]`));
        click(window, document.querySelector(`[data-stat="${stat}"]`));
    });
}

/** Resolves a payload exactly as POST /api/characters would, without a database. */
function resolveOnServer(payload, universe) {
    const { checkStructuredFields, resolveStructuredFields } = require('../src/systems/submission');
    const system = require('../src/systems/dnd5e');
    const found = checkStructuredFields(payload, system, universe);
    return resolveStructuredFields(found, { body: payload, system, universe, userId: 1, at: null });
}

test('dnd5e plus amber sends the same flat fields plus the structured builds through dynamic imports', async () => {
    const { createWizardHost } = await hostModule;
    const { filterWizardPayload, loadWizardModules } = await integrationModule;
    const campaign = { system_id: 'dnd5e', universe_id: 'amber' };
    const requested = [];
    const modules = await loadWizardModules(campaign, browserImporter(requested));
    assert.deepStrictEqual(requested, ['/js/systems/dnd5e/wizard-steps.js', '/js/universes/amber/wizard-steps.js']);

    const dom = new JSDOM('<main></main>');
    const { document, Event } = dom.window;
    const host = createWizardHost({
        ...modules,
        container: document.querySelector('main'),
        wizardState: { shadows: [{
            id: 7, name: 'Amber', description: 'The eternal city.', order_level: 90, chaos_level: 0, dream_level: 10
        }] },
        filterForReview: wizardState => filterWizardPayload(wizardState, campaign, systemContent, universeContent, { forReview: true }),
    });
    host.render();
    input(dom.window, document.querySelector('[name="name"]'), 'Parity Hero');
    input(dom.window, document.querySelector('[name="backstory"]'), 'A representative backstory.');
    host.next();
    document.querySelector('[data-shadow-id="7"]').dispatchEvent(new Event('click', { bubbles: true }));
    host.next();
    change(dom.window, document.querySelector('[name="order_chaos_value"]'), 75);
    for (const [name, value] of [['blood_purity', 'Pure'], ['imprint', 'FirstPattern']]) {
        const radio = document.querySelector(`[name="${name}"][value="${value}"]`);
        radio.checked = true;
        radio.dispatchEvent(new Event('change', { bubbles: true }));
    }
    host.next();
    chooseOrigin(dom.window, document, host);
    assignScores(dom.window, document);
    host.next();
    document.querySelectorAll('input[type="checkbox"]')[0].dispatchEvent(new Event('change', { bubbles: true }));
    host.next();
    assert.strictEqual(host.currentStep.id, 'system:dnd5e:class-options');
    assert.match(document.querySelector('main').textContent, /Characters with your imprint and abilities often lean toward/);
    choose(dom.window, document, 'srd:class:wizard/srd:choice:wizard-skill-proficiencies', 'srd:skill:investigation');
    choose(dom.window, document, 'srd:class:wizard/srd:choice:wizard-skill-proficiencies', 'srd:skill:medicine');
    assert.deepStrictEqual(host.next(), { advanced: true, error: null });
    chooseSpells(dom.window, document, host);
    // Sage's INT/WIS increases make this character Trump-eligible (INT+WIS 35).
    assert.strictEqual(host.currentStep.id, 'universe:amber:trump-artist');
    host.next();
    assert.strictEqual(host.currentStep.id, 'host:review');

    const payload = filterWizardPayload(host.wizardState, campaign, systemContent, universeContent);
    // The flat fields are the same as before CONTRACT-005; the derived ones
    // (species, class, scores, HP, level) now come from dnd5e_build instead.
    const { dnd5e_build: build, amber_build: amberStructured, ...flat } = payload;
    assert.deepStrictEqual(flat, {
        name: 'Parity Hero', backstory: 'A representative backstory.',
        shadow_origin_id: 7, order_chaos_value: 75, blood_purity: 'Pure', pattern_imprint: 1,
        pattern_type: 'Pattern', logrus_imprint: null, broken_imprint: 0,
        amber_flaws: [], amber_traits: [], trump_artist: 0
    });
    assert.deepStrictEqual(amberStructured, { version: 1, noImprintBonus: null, penaltyShift: null, penaltyJustification: null });
    assert.strictEqual(build.classId, 'srd:class:wizard');
    assert.ok(!('abilityScoreModifiers' in payload));
    assert.ok(!('shadows' in payload));

    const server = resolveOnServer(payload, require('../src/universes/amber'));
    const dnd = server.systemResults.dnd5e_build;
    // Pattern +2 WIS +1 CON, order 75 +1 INT +1 WIS, Pure +1 WIS, on top of 8/14/13/17/13/10.
    assert.deepStrictEqual(dnd.abilityScores, { strength: 8, dexterity: 14, constitution: 14, intelligence: 18, wisdom: 17, charisma: 10 });
    assert.strictEqual(host.wizardState.intelligence, 18, 'the browser preview matches the server');
    assert.strictEqual(host.wizardState.wisdom, 17);
    assert.strictEqual(dnd.sheet.max_hp, 8);

    const review = document.querySelector('main').textContent;
    assert.match(review, /Blood PurityPure/);
    assert.match(review, /Amber Flaws/);
    assert.match(review, /SpeciesHuman/);
    assert.match(review, /Class TypeWizard/);
    assert.match(review, /BackgroundSage/);
    assert.doesNotMatch(review, /abilityScoreModifiers|Ability Score Modifiers|shadows|Shadows|Dnd5e Build|Amber Build/);
});

test('dnd5e without a universe dynamically loads only its system and submits no Amber fields', async () => {
    const { createWizardHost } = await hostModule;
    const { filterWizardPayload, loadWizardModules } = await integrationModule;
    const campaign = { system_id: 'dnd5e', universe_id: null };
    const requested = [];
    const modules = await loadWizardModules(campaign, browserImporter(requested));
    assert.deepStrictEqual(requested, ['/js/systems/dnd5e/wizard-steps.js']);
    const dom = new JSDOM('<main></main>');
    const { document } = dom.window;
    const host = createWizardHost({ ...modules, container: document.querySelector('main') });
    host.render();
    input(dom.window, document.querySelector('[name="name"]'), 'Homebrew Hero');
    host.next();
    chooseOrigin(dom.window, document, host);
    assignScores(dom.window, document);
    host.next();
    choose(dom.window, document, 'srd:class:wizard/srd:choice:wizard-skill-proficiencies', 'srd:skill:investigation');
    choose(dom.window, document, 'srd:class:wizard/srd:choice:wizard-skill-proficiencies', 'srd:skill:medicine');
    host.next();
    chooseSpells(dom.window, document, host);
    assert.strictEqual(host.currentStep.id, 'host:review');
    const payload = filterWizardPayload(host.wizardState, campaign, systemContent, universeContent);
    assert.deepStrictEqual(Object.keys(payload).sort(), ['backstory', 'dnd5e_build', 'name']);
    assert.ok(AMBER_CHARACTER_COLUMNS.every(field => !(field in payload)));
    const server = resolveOnServer(payload, undefined);
    assert.deepStrictEqual(server.systemResults.dnd5e_build.abilityScores,
        { strength: 8, dexterity: 14, constitution: 13, intelligence: 17, wisdom: 13, charisma: 10 });
    assert.deepStrictEqual(server.systemResults.dnd5e_build.featRows.map(row => row.feat_name), ['Magic Initiate', 'Alert']);
});

test('the legacy filter path still computes HP when no structured field is present', async () => {
    const { filterWizardPayload } = await integrationModule;
    const payload = filterWizardPayload({ name: 'Old', species: 'Human', class_type: 'Fighter', constitution: 14, level: 1 },
        { system_id: 'dnd5e', universe_id: null }, dnd5eContent);
    assert.deepStrictEqual([payload.max_hp, payload.current_hp], [12, 12]);
});

test('a failed dynamic step-module load surfaces a clear error', async () => {
    const { loadWizardModules } = await integrationModule;
    await assert.rejects(
        loadWizardModules({ system_id: 'missing', universe_id: null }, async () => { throw new Error('404 Not Found'); }),
        /Unable to load character wizard for this campaign: 404 Not Found/
    );
});
