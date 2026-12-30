// TASK-068: Pattern, Dream (the Argent Refrain) or an imprint with no type.
process.env.DB_PATH = ':memory:';
process.env.JWT_SECRET = 'test-secret';
process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const { getDatabase, closeDatabase } = require('../src/database/connection');
const db = getDatabase();
db.exec(fs.readFileSync(path.join(__dirname, '../src/database/schema.sql'), 'utf8'));
const { app } = require('../src/server');
const nodeFetch = global.fetch;
const { patternImprint } = require('../public/js/imprint-labels');
const { fillSheet } = require('../public/js/dnd5e-sheet-fill');

const PRIMAL = { pattern_imprint: 1, pattern_type: 'Pattern' };
const DREAM = { pattern_imprint: 1, pattern_type: 'Argent Refrain' };
const UNSET = { pattern_imprint: 1, pattern_type: null };
const NONE = { pattern_imprint: 0, pattern_type: null };

let server;
let base;
let dm;

const dom = new JSDOM('<div id="characters-list"></div><div id="modal-overlay"><h2 id="modal-title"></h2><div id="modal-body"></div></div>', { url: 'http://localhost/' });
// The DM pages check for a signed-in DM as they load; nothing here reaches the network.
dom.window.fetch = async () => { throw new Error('no network in this test'); };
dom.window.localStorage.setItem('token', 'test');
dom.window.localStorage.setItem('user', JSON.stringify({ id: 1, is_dm: 1 }));
Object.assign(global, {
    window: dom.window, document: dom.window.document, localStorage: dom.window.localStorage, FormData: dom.window.FormData,
    showToast: message => { throw new Error(message); },
    escHtml: value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
});

test.before(async () => {
    server = app.listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
    const credentials = { username: 'imprint_dm', password: 'testpass123' };
    await api('POST', '/api/auth/register', credentials);
    db.prepare("UPDATE users SET is_dm = 1 WHERE username = 'imprint_dm'").run();
    dm = (await api('POST', '/api/auth/login', credentials)).body.token;
});

test.after(() => {
    server.close();
    closeDatabase();
});

async function api(method, route, body) {
    const res = await nodeFetch(base + route, {
        method,
        headers: { 'Content-Type': 'application/json', ...(dm ? { Authorization: `Bearer ${dm}` } : {}) },
        body: body ? JSON.stringify(body) : undefined
    });
    return { status: res.status, body: await res.json().catch(() => null) };
}

test('the short label for each stored imprint', () => {
    assert.deepStrictEqual([PRIMAL, DREAM, UNSET, NONE].map(c => patternImprint(c)?.label ?? null),
        ['Pattern', 'Dream', 'Pattern (type not set)', null]);
    assert.strictEqual(patternImprint(DREAM).title, 'The Argent Refrain');
    assert.strictEqual(patternImprint({ pattern_imprint: 'Basic' }).label, 'Pattern (type not set)', 'an older text value counts');
});

test('the DM badge names the imprint in its text', async () => {
    const { patternBadge } = await import('../public/js/dm/dm-imprint-fields.js');
    assert.strictEqual(patternBadge(DREAM), '<span class="badge badge-argent" title="The Argent Refrain">Dream</span>');
    assert.match(patternBadge(PRIMAL), />Pattern</);
    assert.match(patternBadge(UNSET), />Pattern \(type not set\)</);
    assert.strictEqual(patternBadge(NONE), '');
});

test('the D&D sheet uses the short name for mastery and the full name in the pattern row (CONTRACT-006)', () => {
    const fields = imprint => fillSheet({
        character: { level: 1, pattern_mastery_level: 1, order_chaos_value: 50, blood_purity: 'None', ...imprint },
        universe: { id: 'amber' }
    }).fields;
    assert.strictEqual(fields(DREAM).imprint_mastery___broken_status, 'Dream mastery 1');
    assert.strictEqual(fields(DREAM).pattern, 'Argent Refrain, mastery 1');
    assert.strictEqual(fields(DREAM).argent_refrain, '');
    assert.strictEqual(fields(PRIMAL).imprint_mastery___broken_status, 'Pattern mastery 1');
    assert.strictEqual(fields(UNSET).imprint_mastery___broken_status, 'Pattern mastery 1');
    assert.strictEqual(fields({ ...NONE, logrus_imprint: 1, logrus_mastery_level: 1 }).imprint_mastery___broken_status, 'Logrus mastery 1');
});

/** Opens a DM form, picks `choice` (or leaves the select alone) and returns what it sends. */
async function submitForm(character, choice) {
    const sent = [];
    global.apiFetch = async (url, options = {}) => {
        if (options.method) { sent.push(JSON.parse(options.body)); return {}; }
        return character && url.endsWith(`/${character.id}`) ? character : [];
    };
    await import('../public/js/dm/dm-character-editor.js');
    await import('../public/js/dm/dm-character-modals.js');
    if (character) await dom.window.editCharacter(character.id);
    else dom.window.showCreateCharacterModal();
    const form = document.querySelector('form');
    const select = form.elements.pattern_type;
    const shown = select.selectedOptions[0].textContent;
    if (choice !== undefined) select.value = choice;
    const event = { preventDefault() {}, target: form };
    // Reloading the list afterwards is not under test.
    await (character ? dom.window.handleEditCharacter(event, character.id) : dom.window.createCharacter(event)).catch(() => {});
    return { shown, body: sent[0], options: [...select.options].map(o => o.textContent) };
}

const imprintOf = body => [body.pattern_imprint, body.pattern_type];

test('the DM create form sends the imprint and its type together', async () => {
    const plain = await submitForm(null);
    assert.deepStrictEqual(plain.options, ['None', 'Pattern (primal)', 'Dream (Argent Refrain)']);
    assert.deepStrictEqual(imprintOf(plain.body), [0, null]);
    assert.deepStrictEqual(imprintOf((await submitForm(null, 'Argent Refrain')).body), [1, 'Argent Refrain']);
});

test('the DM edit form shows, keeps, changes and clears the type', async () => {
    const edit = (imprint, choice) => submitForm({ id: 5, name: 'Lilly', ...imprint }, choice);
    const kept = await edit(DREAM);
    assert.strictEqual(kept.shown, 'Dream (Argent Refrain)');
    assert.deepStrictEqual(imprintOf(kept.body), [1, 'Argent Refrain']);
    assert.deepStrictEqual(imprintOf((await edit(DREAM, 'Pattern')).body), [1, 'Pattern']);
    assert.deepStrictEqual(imprintOf((await edit(DREAM, '')).body), [0, null]);
    const unset = await edit(UNSET);
    assert.strictEqual(unset.shown, 'Pattern (type not set)');
    assert.ok(!('pattern_imprint' in unset.body) && !('pattern_type' in unset.body), 'an unset type is left as it is');
    assert.deepStrictEqual(imprintOf((await edit(UNSET, 'Argent Refrain')).body), [1, 'Argent Refrain']);
});

test('the server saves and returns the type from the DM create and edit', async () => {
    const created = await api('POST', '/api/characters', { name: 'Lilly', species: 'Human', class_type: 'Ranger', ...DREAM });
    assert.strictEqual(created.status, 201, JSON.stringify(created.body));
    const route = `/api/characters/${created.body.id}`;
    const stored = async () => imprintOf((await api('GET', route)).body);
    assert.deepStrictEqual(await stored(), [1, 'Argent Refrain']);
    assert.strictEqual(imprintOf((await api('GET', '/api/characters')).body.find(c => c.id === created.body.id))[1], 'Argent Refrain');
    await api('PUT', route, { name: 'Lilly L' });
    assert.deepStrictEqual(await stored(), [1, 'Argent Refrain'], 'an unrelated edit changes nothing');
    await api('PUT', route, PRIMAL);
    assert.deepStrictEqual(await stored(), [1, 'Pattern']);
    await api('PUT', route, NONE);
    assert.deepStrictEqual(await stored(), [0, null]);
});
