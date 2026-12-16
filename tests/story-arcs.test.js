// Story Arcs saving: grand narrative per campaign and partial arc updates.
process.env.DB_PATH = ':memory:';
process.env.JWT_SECRET = 'test-secret';
process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const { getDatabase, closeDatabase } = require('../src/database/connection');
const db = getDatabase();
db.exec(fs.readFileSync(path.join(__dirname, '../src/database/schema.sql'), 'utf8'));
const { app } = require('../src/server');

let server;
let base;
let first;
let second;

async function api(method, route, token, body) {
    const response = await fetch(base + route, {
        method,
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: body ? JSON.stringify(body) : undefined,
    });
    return { status: response.status, body: await response.json().catch(() => null) };
}

test.before(async () => {
    server = app.listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
    const credentials = { username: 'arc_dm', password: 'testpass123' };
    await api('POST', '/api/auth/register', null, credentials);
    db.prepare("UPDATE users SET is_dm = 1 WHERE username = 'arc_dm'").run();
    first = (await api('POST', '/api/auth/login', null, credentials)).body.token;
    second = (await api('POST', '/api/auth/campaigns', first, { name: 'Second' })).body.token;
});

test.after(() => {
    server.close();
    closeDatabase();
});

test('each campaign saves and reloads its own grand narrative on a fresh database', async () => {
    assert.deepStrictEqual((await api('GET', '/api/arcs/grand-narrative', first)).body, {});
    const route = '/api/arcs/grand-narrative';
    assert.strictEqual((await api('PUT', route, first, { title: 'A', summary: 'first story' })).body.summary, 'first story');
    assert.strictEqual((await api('PUT', route, second, { title: 'B', summary: 'second story' })).body.summary, 'second story');
    await api('PUT', route, first, { title: 'A', summary: 'first, edited' });
    assert.strictEqual((await api('GET', route, first)).body.summary, 'first, edited');
    assert.strictEqual((await api('GET', route, second)).body.summary, 'second story');
});

test('updating one arc field leaves the others alone, and an empty value clears it', async () => {
    const arc = (await api('POST', '/api/arcs', first, { title: 'Arc', theme: 'T', description: 'D', dm_notes: 'N' })).body;
    const route = `/api/arcs/${arc.id}`;
    const updated = (await api('PUT', route, first, { description: 'D2' })).body;
    assert.deepStrictEqual(
        [updated.title, updated.theme, updated.description, updated.dm_notes, updated.status],
        ['Arc', 'T', 'D2', 'N', 'planned']
    );
    assert.strictEqual((await api('PUT', route, first, { theme: '' })).body.theme, null);
    assert.strictEqual((await api('PUT', route, first, { title: '' })).status, 400);
    assert.strictEqual((await api('PUT', route, second, { title: 'x' })).status, 404);
});

test('players cannot read arcs, beats, or the grand narrative, directly or through sessions', async () => {
    const player = (await api('POST', '/api/auth/register', null, { username: 'arc_player', password: 'testpass123' })).body.token;
    const arc = (await api('POST', '/api/arcs', first, { title: 'SECRET arc', dm_notes: 'SECRET' })).body;
    const chapter = (await api('POST', `/api/arcs/${arc.id}/chapters`, first, { title: 'SECRET chapter' })).body;
    const beat = (await api('POST', '/api/beats', first, { title: 'SECRET beat', dm_notes: 'SECRET' })).body;
    const session = (await api('POST', '/api/sessions', first, {
        session_number: 70, session_date: '2026-12-16', chapter_ids: [chapter.id],
    })).body;
    await api('POST', `/api/sessions/${session.id}/beats`, first, { beat_id: beat.id });

    for (const route of ['/api/arcs', `/api/arcs/${arc.id}`, '/api/arcs/grand-narrative', '/api/beats']) {
        assert.strictEqual((await api('GET', route, player)).status, 403, route);
        assert.strictEqual((await api('GET', route, first)).status, 200, route);
    }
    for (const route of ['/api/sessions', `/api/sessions/${session.id}`]) {
        const seen = await api('GET', route, player);
        assert.strictEqual(seen.status, 200);
        assert.doesNotMatch(JSON.stringify(seen.body), /SECRET/, route);
    }
    const forDm = (await api('GET', `/api/sessions/${session.id}`, first)).body;
    assert.strictEqual(forDm.beats[0].title, 'SECRET beat');
    assert.strictEqual(forDm.session_chapters[0].chapter_title, 'SECRET chapter');
});
