const test = require('node:test');
const assert = require('node:assert/strict');
const { assemblePack, validatePack } = require('../src/systems/dnd5e/content');
const { fillSheet } = require('../public/js/dnd5e-sheet-fill');
const { renderLiminalSheet } = require('../public/js/dnd5e-liminal-sheet');
const { JSDOM } = require('jsdom');
const pack = assemblePack();
const options = pack.options.filter(option => option.kind === 'condition');

test('all 15 SRD conditions have complete, separate rules text, summaries and pages', () => {
    const expected = [
        ['Blinded', 177, 'Can’t See.', 'Attacks Affected.'],
        ['Charmed', 178, 'Can’t Harm the Charmer.', 'Social Advantage.'],
        ['Deafened', 181, 'Can’t Hear.'],
        ['Exhaustion', 181, 'Exhaustion Levels.', 'D20 Tests Affected.', 'Speed Reduced.', 'Removing Exhaustion Levels.'],
        ['Frightened', 182, 'Ability Checks and Attacks Affected.', 'Can’t Approach.'],
        ['Grappled', 182, 'Speed 0.', 'Attacks Affected.', 'Movable.'],
        ['Incapacitated', 184, 'Inactive.', 'No Concentration.', 'Speechless.', 'Surprised.'],
        ['Invisible', 184, 'Surprise.', 'Concealed.', 'Attacks Affected.'],
        ['Paralyzed', 186, 'Incapacitated.', 'Speed 0.', 'Saving Throws Affected.', 'Attacks Affected.', 'Automatic Critical Hits.'],
        ['Petrified', 186, 'Turned to Inanimate Substance.', 'Incapacitated.', 'Speed 0.', 'Attacks Affected.', 'Saving Throws Affected.', 'Resist Damage.', 'Poison Immunity.'],
        ['Poisoned', 186, 'Ability Checks and Attacks Affected.'],
        ['Prone', 186, 'Restricted Movement.', 'Attacks Affected.'],
        ['Restrained', 187, 'Speed 0.', 'Attacks Affected.', 'Saving Throws Affected.'],
        ['Stunned', 189, 'Incapacitated.', 'Saving Throws Affected.', 'Attacks Affected.'],
        ['Unconscious', 191, 'Inert.', 'Speed 0.', 'Attacks Affected.', 'Saving Throws Affected.', 'Automatic Critical Hits.', 'Unaware.']
    ];
    assert.equal(options.length, 15);
    expected.forEach(([name, page, ...headings]) => {
        const entry = options.find(option => option.name === name);
        assert.equal(entry.source.page, page);
        assert.ok(entry.description.startsWith(`While you have the ${name} condition,`));
        headings.forEach(heading => assert.ok(entry.description.includes(heading), `${name}: ${heading}`));
        assert.equal((entry.description.match(/While you have the/g) || []).length, 1);
        assert.doesNotMatch(entry.description, /\[Condition\]|\[Hazard\]|Passive Perception|Indifferent|Grappling|Disengage/);
        assert.ok(entry.summary.trim());
    });
    assert.doesNotMatch(options.find(o => o.name === 'Paralyzed').description, /Poison|Resistance|inanimate/);
    assert.doesNotMatch(options.find(o => o.name === 'Poisoned').description, /Incapacitated|Speed|Critical/);
    for (const [key, value] of [['summary', ''], ['summary', 'two\nlines'], ['description', ''], ['source', { page: '181' }]]) {
        const broken = structuredClone(pack);
        broken.options.find(o => o.kind === 'condition')[key] = value;
        assert.throws(() => validatePack(broken), /Invalid (condition|option) entry/);
    }
});

test('fills all rows in insertion order, first two fields, overrides and missing content without other changes', () => {
    const character = { name: 'Test', level: 3, speed: 30, armor_class: 16 };
    const before = fillSheet({ character, pack });
    const rows = [
        { id: 9, condition_id: 'srd:condition:poisoned', name: 'Poisoned', effect: '', until: 'Save ends (CON 13)' },
        { id: 2, condition_id: 'srd:condition:exhaustion', name: 'Exhaustion', level: 2, effect: 'Tired', until: 'Long Rest' },
        { id: 3, condition_id: 'missing:condition', name: '<img src=x onerror=alert(1)>', effect: '<script>bad</script>', until: '"<end>' },
        { id: 4, condition_id: '', name: 'Blessing', effect: 'Own effect' }
    ];
    const document = { conditions: structuredClone(rows) };
    const filled = fillSheet({ character, document, pack });
    assert.deepEqual(document.conditions, rows, 'fill never writes');
    assert.deepEqual(filled.lists.conditions.map(row => row.id), [9, 2, 3, 4]);
    assert.equal(filled.fields.condition_0_1, options.find(o => o.name === 'Poisoned').summary);
    assert.equal(filled.fields.condition_1_0, 'Exhaustion 2');
    assert.equal(filled.fields.condition_1_1, 'Tired');
    assert.equal(filled.fields.condition_1_2, 'Long Rest');
    const withoutConditions = fields => Object.fromEntries(Object.entries(fields).filter(([key]) => !key.startsWith('condition_')));
    assert.deepEqual(withoutConditions(filled.fields), withoutConditions(before.fields));
    assert.deepEqual({ ...filled.lists, conditions: [] }, before.lists);
    assert.deepEqual(before.lists.conditions, []);
    assert.equal(before.fields.condition_0_0, '');
    const fallback = fillSheet({ character: { ...character, conditions: rows } });
    assert.equal(fallback.lists.conditions.length, 4);
    assert.equal(fallback.lists.conditions[0].name, 'Poisoned');
    assert.equal(fallback.lists.conditions[0].effect, '');
    assert.equal(fallback.lists.conditions[1].name, 'Exhaustion 2');
    for (const editable of [false, true]) {
        const dom = new JSDOM(renderLiminalSheet(filled, { editable }));
        const box = dom.window.document.querySelector('[data-list="conditions"]');
        assert.equal(box.querySelectorAll('tbody tr').length, 4);
        assert.equal(box.querySelector('img, script'), null);
        assert.ok(box.textContent.includes(rows[2].name));
        assert.equal(Boolean(box.querySelector('button')), editable);
    }
});

const tick = () => new Promise(resolve => setImmediate(resolve));
test('condition form adds, edits, cancels, removes, shows Exhaustion level and preserves input on error', async () => {
    const dom = new JSDOM('<main></main>', { url: 'http://localhost' });
    global.window = dom.window; global.document = dom.window.document; global.localStorage = dom.window.localStorage;
    require('../public/js/dnd-computed-character');
    const { bindConditions } = await import('../public/js/player/player-character-sheet.js');
    const main = document.querySelector('main');
    const character = { id: 1, conditions: [{ id: 5, condition_id: '', name: '<unsafe>', effect: 'old', until: 'later' }] };
    main.innerHTML = renderLiminalSheet(fillSheet({ character, pack }), { editable: true });
    const box = main.querySelector('[data-list="conditions"]');
    const requests = []; let refreshed = 0; let failure = false;
    global.apiFetch = async (url, request) => { requests.push({ url, ...request }); if (failure) throw new Error('<bad input>'); };
    global.showToast = message => assert.fail(message);
    bindConditions(box, character, options, async () => { refreshed++; });
    const click = selector => box.querySelector(selector).click();
    click('[data-list-action="add"]');
    let form = box.querySelector('form');
    const input = name => form.elements.namedItem(name);
    assert.equal(input('condition_id').options.length, 16);
    assert.equal(input('name').required, true);
    input('name').value = '<custom>'; input('effect').value = 'effect'; input('until').value = 'end';
    form.requestSubmit(); await tick();
    assert.deepEqual(JSON.parse(requests.at(-1).body), { condition_id: '', name: '<custom>', effect: 'effect', until: 'end', level: null });
    assert.equal(requests.at(-1).method, 'POST');
    assert.equal(refreshed, 1);
    input('condition_id').value = 'srd:condition:exhaustion';
    input('condition_id').dispatchEvent(new dom.window.Event('change'));
    assert.equal(input('level').disabled, false);
    assert.equal(input('level').min, '1'); assert.equal(input('level').max, '6');
    input('level').value = '7'; assert.equal(form.checkValidity(), false);
    input('level').value = '2'; assert.equal(form.checkValidity(), true);
    click('[data-condition-cancel]'); assert.equal(box.querySelector('form'), null);
    click('[data-list-action="edit"]'); form = box.querySelector('form');
    assert.equal(input('name').value, '<unsafe>');
    assert.equal(form.querySelector('unsafe'), null);
    input('condition_id').value = 'srd:condition:poisoned';
    input('condition_id').dispatchEvent(new dom.window.Event('change'));
    assert.equal(input('level').disabled, true);
    assert.ok(form.querySelector('[data-condition-summary]').textContent.includes('Disadvantage'));
    failure = true; form.requestSubmit(); await tick();
    assert.equal(form.querySelector('[data-condition-error]').textContent, '<bad input>');
    assert.equal(input('effect').value, 'old');
    assert.equal(form.querySelector('[type="submit"]').disabled, false);
    failure = false; form.requestSubmit(); await tick();
    assert.equal(requests.at(-1).method, 'PUT'); assert.match(requests.at(-1).url, /conditions\/5$/);
    click('[data-list-action="delete"]'); await tick();
    assert.equal(requests.at(-1).method, 'DELETE'); assert.equal(refreshed, 3);
    dom.window.close();
});

test('legacy documents hydrate empty conditions; stored rows reach the initial read-only full sheet', () => {
    const Database = require('better-sqlite3');
    const fs = require('node:fs');
    const path = require('node:path');
    const system = require('../src/systems/dnd5e');
    const { writeProfile } = require('../src/capabilities/profile');
    const { profileFromScores } = require('../src/systems/dnd5e/capability-projection');
    const resource = require('../src/routes/characters/system-resource');
    const { renderDndFullSheet } = require('../public/js/dnd-full-sheet');
    const db = new Database(':memory:');
    try {
        db.exec(fs.readFileSync(path.join(__dirname, '../src/database/schema.sql'), 'utf8'));
        db.exec("INSERT INTO characters (id, name, species, class_type) VALUES (1, 'Legacy', 'Human', 'Fighter')");
        db.exec("INSERT INTO campaigns (id, name, system_id) VALUES (1, 'Test', 'dnd5e')");
        require('../src/database/migrations/019-character-capabilities').up(db);
        writeProfile(db, 1, profileFromScores({ strength: 12, dexterity: 14, constitution: 13, intelligence: 10, wisdom: 8, charisma: 15 }));
        const legacy = system.sheet.createDocument();
        assert.deepEqual(legacy.conditions, []); delete legacy.conditions;
        system.sheet.writeDocument(db, 1, legacy);
        const core = db.prepare('SELECT * FROM characters WHERE id = 1').get();
        assert.deepEqual(system.sheet.hydrateSheet(db, core).conditions, []);
        assert.deepEqual(system.sheet.hydrateCharacter(db, core).conditions, []);
        const req = { params: { id: '1' }, campaign: { id: 1 } };
        const row = resource.create(db, req, 'conditions', { condition_id: 'srd:condition:exhaustion', name: 'Exhaustion', level: 2, effect: 'Tired', until: 'Rest' });
        resource.update(db, req, 'conditions', row.id, { level: 3 });
        for (const hydrate of [system.sheet.hydrateSheet, system.sheet.hydrateCharacter]) {
            const character = hydrate(db, core);
            assert.equal(character.conditions[0].level, 3);
            const html = renderDndFullSheet(character);
            assert.match(html, /Exhaustion 3/); assert.match(html, /Tired/); assert.match(html, /Rest/);
        }
        const after = system.sheet.readDocument(db, 1); delete after.conditions;
        assert.deepEqual(after, legacy);
        assert.equal(resource.remove(db, req, 'conditions', row.id), true);
        assert.deepEqual(system.sheet.hydrateCharacter(db, core).conditions, []);
    } finally { db.close(); }
});
