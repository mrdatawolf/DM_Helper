// TASK-067: the Known Shadows tab and the route behind it.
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

let server;
let base;
let alice;
let mallory;
let dm;
let elsewhere;
let campaignId;

async function api(method, route, token, body) {
    const res = await nodeFetch(base + route, {
        method,
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: body ? JSON.stringify(body) : undefined
    });
    return { status: res.status, body: await res.json().catch(() => null) };
}

async function account(username, isDm = false) {
    const credentials = { username, password: 'testpass123' };
    assert.strictEqual((await api('POST', '/api/auth/register', null, credentials)).status, 201);
    if (isDm) db.prepare('UPDATE users SET is_dm = 1 WHERE username = ?').run(username);
    return (await api('POST', '/api/auth/login', null, credentials)).body.token;
}

async function newCharacter(fields = {}) {
    const res = await api('POST', '/api/characters', alice, { name: 'Lilly', species: 'Human', class_type: 'Ranger', ...fields });
    assert.strictEqual(res.status, 201, JSON.stringify(res.body));
    return res.body.id;
}

const newShadow = (name, campaign = campaignId) => Number(db.prepare(
    'INSERT INTO shadows (name, description, campaign_id) VALUES (?, ?, ?)').run(name, `${name} description`, campaign).lastInsertRowid);
const setCurrent = (id, shadowId) => db.prepare(
    'UPDATE campaign_characters SET current_shadow_id = ? WHERE character_id = ? AND campaign_id = ?').run(shadowId, id, campaignId);
const known = async (id, token = alice) => {
    const res = await api('GET', `/api/shadows/character/${id}/known`, token);
    assert.strictEqual(res.status, 200, JSON.stringify(res.body));
    return res.body;
};

let sessionNumber = 0;
function visit(characterId, shadowId, status = 'completed') {
    sessionNumber += 1;
    const session = db.prepare(`INSERT INTO campaign_sessions (session_number, session_date, session_status, campaign_id)
        VALUES (?, '2026-01-01', ?, ?)`).run(sessionNumber, status, campaignId).lastInsertRowid;
    db.prepare('INSERT INTO character_progress (character_id, session_id, shadow_id, campaign_id, summary) VALUES (?, ?, ?, ?, ?)')
        .run(characterId, session, shadowId, campaignId, 'x');
}

test.before(async () => {
    server = app.listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
    dm = await account('shadow_dm', true);
    alice = await account('shadow_alice');
    mallory = await account('shadow_mallory');
    const probe = await newCharacter({ name: 'Probe' });
    campaignId = db.prepare('SELECT campaign_id FROM campaign_characters WHERE character_id = ?').get(probe).campaign_id;
    assert.strictEqual((await api('POST', '/api/auth/campaigns', dm, { name: 'Elsewhere' })).status, 201);
    elsewhere = db.prepare("SELECT id FROM campaigns WHERE name = 'Elsewhere'").get().id;
});

test.after(() => {
    server.close();
    closeDatabase();
});

test('home comes from the universe document and needs no session visit', async () => {
    const home = newShadow('Midkemia');
    const id = await newCharacter({ shadow_origin_id: home });
    db.prepare('UPDATE characters SET shadow_origin_id = NULL WHERE id = ?').run(id);
    const result = await known(id);
    assert.strictEqual(result.home.name, 'Midkemia');
    assert.strictEqual(result.current, null);
    assert.deepStrictEqual(result.visited, []);
    assert.ok(!('campaign_id' in result.home), 'only the card fields are sent');
});

test('a current shadow without a home is current, not home', async () => {
    const id = await newCharacter();
    setCurrent(id, newShadow('Greenwood'));
    const result = await known(id);
    assert.strictEqual(result.home, null);
    assert.strictEqual(result.current.name, 'Greenwood');
});

test('each shadow appears once, and planned sessions do not count', async () => {
    const [home, here, seen, planned] = ['Home A', 'Here A', 'Seen A', 'Planned A'].map(name => newShadow(name));
    const id = await newCharacter({ shadow_origin_id: home });
    setCurrent(id, here);
    for (const shadow of [home, here, seen, seen]) visit(id, shadow);
    visit(id, planned, 'planned');
    let result = await known(id);
    assert.deepStrictEqual([result.home.id, result.current.id], [home, here]);
    assert.deepStrictEqual(result.visited.map(s => [s.id, s.visit_count]), [[seen, 2]]);
    setCurrent(id, home);
    result = await known(id);
    assert.strictEqual(result.current, null, 'home and current are the same shadow');
    assert.strictEqual((await api('GET', `/api/shadows/character/${id}/visited`, alice)).body.length, 3, 'the older route is unchanged');
});

test('missing shadows and those of another campaign are left out', async () => {
    const id = await newCharacter({ shadow_origin_id: newShadow('Foreign', elsewhere) });
    assert.strictEqual((await known(id)).home, null);
    assert.strictEqual((await api('PUT', `/api/characters/${id}`, alice, { shadow_origin_id: 999999 })).status, 200);
    assert.strictEqual((await known(id)).home, null);
});

test('only the owner and the DM may read known shadows', async () => {
    const id = await newCharacter();
    const route = `/api/shadows/character/${id}/known`;
    assert.strictEqual((await api('GET', route, mallory)).status, 403);
    assert.strictEqual((await api('GET', route, dm)).status, 200);
    assert.strictEqual((await api('GET', route)).status, 401);
    assert.strictEqual((await api('GET', '/api/shadows/character/999999/known', alice)).status, 404);
});

// ── The tab ──────────────────────────────────────────────────────────────────

const shadow = (id, name) => ({ id, name, description: '', order_level: 50, chaos_level: 50, dream_level: 0 });
const homeOf = id => ({ home: shadow(id * 10, `Home ${id}`), current: null, visited: [] });

/** Loads the tab's module in a page; `respond(url, options)` answers requests. */
async function tab(respond, characters, remembered) {
    const dom = new JSDOM('<div id="player-shadows-list"></div><button id="spoilers-toggle-btn"></button>', { url: 'http://localhost/' });
    const calls = [];
    Object.assign(global, {
        window: dom.window, document: dom.window.document, localStorage: dom.window.localStorage,
        showToast: message => calls.push({ toast: message })
    });
    global.escHtml = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    global.apiFetch = async (url, options = {}) => { calls.push({ url, options }); return respond(url, options); };
    global.fetch = async (url, options = {}) => { calls.push({ url, options }); return { ok: true, json: async () => [shadow(7, 'Seven')] }; };
    localStorage.setItem('token', 'stored-token');
    if (remembered) localStorage.setItem('knownShadowsCharacter:1', remembered);
    const { state } = await import('../public/js/player/player-state.js');
    const module = await import(`../public/js/player/player-shadows.js?${Math.random()}`);
    Object.assign(state, { currentUser: { id: 1 }, currentCharacter: null, userCharacters: characters });
    const list = document.getElementById('player-shadows-list');
    return { module, state, calls, list, page: dom.window, text: () => list.textContent };
}

const PAIR = [{ id: 1, name: 'Lilly' }, { id: 2, name: '<b>Max</b>' }];
const byCharacter = async url => homeOf(Number(url.match(/character\/(\d+)\//)[1]));

test('the tab works with no sheet open and sends the stored token', async () => {
    const { module, calls, text, list } = await tab(byCharacter, [PAIR[0]]);
    await module.loadVisitedShadows({ opening: true });
    assert.match(text(), /Home 1/);
    assert.match(text(), /Home Shadow/);
    assert.deepStrictEqual(calls.map(c => c.url), ['/api/shadows/character/1/known']);
    assert.strictEqual(calls[0].options.headers.Authorization, 'Bearer stored-token');
    assert.strictEqual(list.querySelector('select'), null, 'no picker for one character');
});

test('the picker switches character, is remembered, and leaves the open sheet alone', async () => {
    const { module, state, list, page, text } = await tab(byCharacter, PAIR);
    state.currentCharacter = { id: 1 };
    await module.loadVisitedShadows({ opening: true });
    const picker = list.querySelector('select');
    assert.strictEqual(list.querySelector('label').htmlFor, picker.id);
    assert.strictEqual(picker.options[1].textContent, '<b>Max</b>', 'names are escaped');
    picker.focus();
    await page.selectShadowsCharacter('2');
    assert.match(text(), /Home 2/);
    assert.strictEqual(document.activeElement.id, 'known-shadows-character', 'focus stays on the picker');
    assert.strictEqual(state.currentCharacter.id, 1);
    page.toggleSpoilers();
    await new Promise(setImmediate);
    assert.match(text(), /Home 2/, 'the spoiler toggle keeps the choice');
    state.currentCharacter = null;
    await module.loadVisitedShadows({ opening: true });
    assert.match(text(), /Home 2/, 'closing the sheet keeps the choice');
    state.currentCharacter = { id: 1 };
    await module.loadVisitedShadows({ opening: true });
    assert.match(text(), /Home 1/, 'opening the tab prefers the open sheet');
});

test('a remembered character is used, and an unknown one is ignored', async () => {
    let page = await tab(byCharacter, PAIR, '2');
    await page.module.loadVisitedShadows({ opening: true });
    assert.match(page.text(), /Home 2/);
    page = await tab(byCharacter, PAIR, '99');
    await page.module.loadVisitedShadows({ opening: true });
    assert.match(page.text(), /Home 1/);
});

test('with no characters the tab says so and asks for nothing', async () => {
    const { module, calls, text } = await tab(byCharacter, []);
    await module.loadVisitedShadows({ opening: true });
    assert.match(text(), /no characters here yet/);
    assert.deepStrictEqual(calls, []);
});

test('a current shadow without a home is labelled correctly, and a home can be set', async () => {
    let home = null;
    const { module, state, calls, list, page, text } = await tab(async (url, options) => {
        if (options.method === 'PUT') { home = shadow(7, 'Seven'); return {}; }
        return { home, current: shadow(5, 'Greenwood'), visited: [] };
    }, PAIR);
    state.currentCharacter = { id: 1, name: 'Lilly' };
    await module.loadVisitedShadows({ opening: true });
    assert.match(text(), /Greenwood\s+Current Location/);
    assert.match(text(), /Set Home Shadow/);
    assert.doesNotMatch(text(), /This is where your story began/);

    await page.showSetHomeShadowPanel();
    assert.strictEqual(calls.at(-1).options.headers.Authorization, 'Bearer stored-token');
    list.querySelector('#existing-shadow-select').value = '7';
    await page.setExistingHomeShadow();
    const put = calls.find(c => c.options?.method === 'PUT');
    assert.strictEqual(put.url, '/api/characters/1');
    assert.deepStrictEqual(JSON.parse(put.options.body), { shadow_origin_id: 7 });
    assert.strictEqual(state.currentCharacter.shadow_origin_id, 7);
    assert.match(text(), /This is where your story began/);
    assert.doesNotMatch(text(), /Set Home Shadow/);
});

test('a slow answer for another character is dropped', async () => {
    const waiting = {};
    const { module, page, text } = await tab(url => new Promise(resolve => {
        waiting[url.match(/character\/(\d+)\//)[1]] = resolve;
    }), PAIR);
    const first = module.loadVisitedShadows({ opening: true });
    const second = page.selectShadowsCharacter('2');
    waiting[2](homeOf(2));
    await second;
    waiting[1](homeOf(1));
    await first;
    assert.match(text(), /Home 2/);
    assert.doesNotMatch(text(), /Home 1/);
});

test('a failure offers another try', async t => {
    t.mock.method(console, 'error', () => {});
    let fail = true;
    const { module, list, page, text } = await tab(async url => {
        if (fail) throw new Error('down');
        return byCharacter(url);
    }, PAIR);
    await module.loadVisitedShadows({ opening: true });
    assert.match(text(), /Could not load shadow data/);
    assert.ok(list.querySelector('select'), 'the picker stays');
    assert.match(list.querySelector('button').getAttribute('onclick'), /loadVisitedShadows\(\)/);
    fail = false;
    await page.loadVisitedShadows();
    assert.match(text(), /Home 1/);
});
