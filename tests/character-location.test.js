// TASK-069: one current location per character and campaign.
process.env.DB_PATH = ':memory:';
process.env.JWT_SECRET = 'test-secret';
process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const Database = require('better-sqlite3');
const { JSDOM } = require('jsdom');
const { getDatabase, closeDatabase } = require('../src/database/connection');
const db = getDatabase();
db.exec(fs.readFileSync(path.join(__dirname, '../src/database/schema.sql'), 'utf8'));
const { app } = require('../src/server');
const nodeFetch = global.fetch;

let server, base, dm, dmElsewhere, elsewhere, home, wood, coast, foreign, hero;

async function api(method, route, body, token = dm) {
    const res = await nodeFetch(base + route, {
        method,
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: body ? JSON.stringify(body) : undefined
    });
    return { status: res.status, body: await res.json().catch(() => null) };
}
const ok = async (...args) => {
    const res = await api(...args);
    assert.ok(res.status < 300, `${args[1]} ${JSON.stringify(res.body)}`);
    return res.body;
};
const shadow = (name, campaign) => Number(db.prepare('INSERT INTO shadows (name, campaign_id, created_by) VALUES (?, ?, 1)')
    .run(name, campaign).lastInsertRowid);
const link = (campaign, id = hero) => db.prepare(
    'SELECT current_shadow_id FROM campaign_characters WHERE campaign_id = ? AND character_id = ?').get(campaign, id).current_shadow_id;
const occupants = async (id, token) => (await ok('GET', `/api/shadows/${id}`, null, token)).characters.map(c => c.id);

/** What each part of the app says the hero's location is. */
async function everywhere(token = dm) {
    const list = (await ok('GET', '/api/characters', null, token)).find(c => c.id === hero);
    const details = await ok('GET', `/api/characters/${hero}`, null, token);
    const { character, fields } = await ok('GET', `/api/characters/${hero}/sheet`, null, token);
    const mine = (await ok('GET', '/api/auth/characters', null, token)).characters.find(c => c.id === hero);
    const known = await ok('GET', `/api/shadows/character/${hero}/known`, null, token);
    const story = await ok('PUT', `/api/characters/${hero}/story`, { story: 'x' }, token);
    return {
        ids: [list, details, character, mine, story].map(c => c.current_shadow_id).concat(known.current?.id ?? null),
        names: [list, details, character, story].map(c => c.current_shadow_name).concat(fields.current_shadow || null)
    };
}
async function assertLocation(id, name, token) {
    const { ids, names } = await everywhere(token);
    assert.deepStrictEqual(ids, Array(6).fill(id));
    assert.deepStrictEqual(names, Array(5).fill(name));
}

test.before(async () => {
    server = app.listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
    const credentials = { username: 'location_dm', password: 'testpass123' };
    await ok('POST', '/api/auth/register', credentials, null);
    db.prepare("UPDATE users SET is_dm = 1 WHERE username = 'location_dm'").run();
    dm = (await ok('POST', '/api/auth/login', credentials, null)).token;
    const other = await ok('POST', '/api/auth/campaigns', { name: 'Elsewhere' });
    [elsewhere, dmElsewhere] = [other.id, other.token];
    [home, wood, coast] = ['Home', 'Wood', 'Coast'].map(name => shadow(name, 1));
    foreign = shadow('Foreign', elsewhere);
    hero = (await ok('POST', '/api/characters', { name: 'Hero', species: 'Human', class_type: 'Ranger', shadow_origin_id: home })).id;
});

test.after(() => {
    server.close();
    closeDatabase();
});

test('every part of the app agrees on the location', async () => {
    const saved = await ok('PUT', `/api/characters/${hero}`, { current_shadow_id: wood });
    assert.deepStrictEqual([saved.current_shadow_id, saved.current_shadow_name], [wood, 'Wood']);
    await assertLocation(wood, 'Wood');
    assert.deepStrictEqual(await occupants(wood), [hero]);
});

test('moving a character takes them out of the old shadow', async () => {
    await ok('PUT', `/api/characters/${hero}`, { name: 'Hero II', current_shadow_id: String(coast) });
    await assertLocation(coast, 'Coast');
    assert.deepStrictEqual(await occupants(wood), []);
    assert.deepStrictEqual(await occupants(coast), [hero]);
});

test('an unrelated edit changes nothing, and null clears', async () => {
    const edited = await ok('PUT', `/api/characters/${hero}`, { name: 'Hero III' });
    assert.deepStrictEqual([edited.current_shadow_id, edited.shadow_origin_id], [coast, home]);
    const cleared = await ok('PUT', `/api/characters/${hero}`, { current_shadow_id: null, shadow_origin_id: null });
    assert.deepStrictEqual([cleared.current_shadow_id, cleared.shadow_origin_id], [null, null]);
    await assertLocation(null, null);
    await ok('PUT', `/api/characters/${hero}`, { shadow_origin_id: home });
});

test('a location outside this campaign is refused and nothing else is saved', async () => {
    await ok('PUT', `/api/characters/${hero}`, { name: 'Before', current_shadow_id: wood });
    for (const bad of [foreign, 99999, 'abc', 1.5, true, [wood], {}]) {
        const res = await api('PUT', `/api/characters/${hero}`, { name: 'After', current_shadow_id: bad });
        assert.strictEqual(res.status, 400, JSON.stringify(bad));
        assert.match(res.body.error, /not a shadow in this campaign/);
    }
    assert.strictEqual((await ok('GET', `/api/characters/${hero}`)).name, 'Before');
    await assertLocation(wood, 'Wood');
});

test('each campaign has its own location', async () => {
    db.prepare('INSERT INTO campaign_characters (campaign_id, character_id) VALUES (?, ?)').run(elsewhere, hero);
    await assertLocation(null, null, dmElsewhere);
    await ok('PUT', `/api/characters/${hero}`, { current_shadow_id: foreign }, dmElsewhere);
    await assertLocation(foreign, 'Foreign', dmElsewhere);
    await assertLocation(wood, 'Wood');
    assert.deepStrictEqual([link(1), link(elsewhere)], [wood, foreign]);
});

test('a leftover value in the old column is never shown and does not block deleting a shadow', async () => {
    db.prepare('UPDATE characters SET current_shadow_id = ? WHERE id = ?').run(coast, hero);
    await assertLocation(wood, 'Wood');
    await ok('DELETE', `/api/shadows/${coast}`);
    await assertLocation(wood, 'Wood');
    await ok('DELETE', `/api/shadows/${wood}`);
    await assertLocation(null, null);
});

test('023 keeps the location the DM has been editing', () => {
    const old = new Database(':memory:');
    old.exec(`
        CREATE TABLE shadows (id INTEGER PRIMARY KEY, campaign_id INTEGER);
        CREATE TABLE characters (id INTEGER PRIMARY KEY, current_shadow_id INTEGER);
        CREATE TABLE campaign_characters (campaign_id INTEGER, character_id INTEGER, current_shadow_id INTEGER);
        INSERT INTO shadows VALUES (1, 1), (2, 1), (3, 2);
        INSERT INTO characters VALUES (1, 1), (2, 2), (3, 3), (4, NULL);
        INSERT INTO campaign_characters VALUES (1, 1, 1), (1, 2, 1), (1, 3, 1), (2, 3, NULL), (1, 4, 1);
    `);
    require('../src/database/migrations/023-location-per-campaign').up(old);
    assert.deepStrictEqual(old.prepare('SELECT current_shadow_id AS at FROM campaign_characters').all().map(r => r.at),
        [1, 2, null, 3, null], 'matching, differing, from another campaign, its own campaign, cleared');
    assert.deepStrictEqual(old.prepare('SELECT current_shadow_id AS at FROM characters').all().map(r => r.at), [1, 2, 3, null]);
    old.close();
});

test('the DM form sends null for "Unknown" and keeps untouched values', async () => {
    const dom = new JSDOM('<div id="modal-overlay"><h2 id="modal-title"></h2><div id="modal-body"></div></div>', { url: 'http://localhost/' });
    dom.window.fetch = async () => { throw new Error('no network in this test'); };
    dom.window.localStorage.setItem('token', 'test');
    dom.window.localStorage.setItem('user', JSON.stringify({ id: 1, is_dm: 1 }));
    require('../public/js/imprint-labels');
    let sent;
    Object.assign(global, {
        window: dom.window, document: dom.window.document, localStorage: dom.window.localStorage, FormData: dom.window.FormData,
        patternImprint: require('../public/js/imprint-labels').patternImprint,
        showToast: message => { throw new Error(message); }, escHtml: value => String(value ?? ''),
        apiFetch: async (url, options = {}) => {
            if (options.method) sent = JSON.parse(options.body);
            return { id: 5, name: 'Hero', shadow_origin_id: 7, shadow_origin_name: 'Home', current_shadow_id: 8, current_shadow_name: 'Not in the list' };
        }
    });
    const { state } = await import('../public/js/dm/dm-state.js');
    await import('../public/js/dm/dm-character-editor.js');
    state.shadows = [{ id: 7, name: 'Home' }, { id: 9, name: 'Coast' }];
    const submit = async change => {
        await dom.window.editCharacter(5);
        const form = document.querySelector('form');
        change(form.elements);
        await dom.window.handleEditCharacter({ preventDefault() {}, target: form }, 5).catch(() => {});
        return [sent.shadow_origin_id, sent.current_shadow_id];
    };
    assert.deepStrictEqual(await submit(fields => { fields.name.value = 'Renamed'; }), [7, 8]);
    assert.deepStrictEqual(await submit(fields => { fields.current_shadow_id.value = ''; }), [7, null]);
    assert.deepStrictEqual(await submit(fields => { fields.shadow_origin_id.value = ''; }), [null, 8]);
    assert.deepStrictEqual(await submit(fields => { fields.current_shadow_id.value = '9'; }), [7, 9]);
});
