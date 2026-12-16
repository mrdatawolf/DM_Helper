// Campaign maps (TASK-050, ADR-007): permissions, visibility, links, cleanup.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const uploads = fs.mkdtempSync(path.join(os.tmpdir(), 'dm-helper-maps-'));
process.env.DB_PATH = ':memory:';
process.env.MAP_UPLOAD_DIR = uploads;
process.env.JWT_SECRET = 'test-secret';
process.env.NODE_ENV = 'test';

const test = require('node:test');
const assert = require('node:assert');
const { getDatabase, closeDatabase } = require('../src/database/connection');
const db = getDatabase();
db.exec(fs.readFileSync(path.join(__dirname, '../src/database/schema.sql'), 'utf8'));
const { app } = require('../src/server');

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
let server, base, dm, dmElsewhere, alice, bob;

async function api(method, route, token, body) {
    const response = await fetch(base + route, {
        method,
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: body ? JSON.stringify(body) : undefined,
    });
    return { status: response.status, body: await response.json().catch(() => null) };
}

async function uploadMap(token, fields = {}, bytes = PNG, type = 'image/png') {
    const form = new FormData();
    for (const [key, value] of Object.entries({ name: 'Kissimmee', ...fields })) form.append(key, value);
    if (bytes) form.append('image', new Blob([bytes], { type }), 'map.png');
    const response = await fetch(`${base}/api/maps`, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: form });
    return { status: response.status, body: await response.json() };
}

const image = (id, token) => fetch(`${base}/api/maps/${id}/image`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
const pin = (extra = {}) => ({ kind: 'pin', points: [[0.25, 0.5]], title: 'Pin', ...extra });

async function account(username, isDm = false) {
    const credentials = { username, password: 'testpass123' };
    await api('POST', '/api/auth/register', null, credentials);
    if (isDm) db.prepare('UPDATE users SET is_dm = 1 WHERE username = ?').run(username);
    return (await api('POST', '/api/auth/login', null, credentials)).body.token;
}

test.before(async () => {
    server = app.listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
    dm = await account('map_dm', true);
    alice = await account('map_alice');
    bob = await account('map_bob');
    dmElsewhere = (await api('POST', '/api/auth/campaigns', dm, { name: 'Elsewhere' })).body.token;
});

test.after(() => {
    server.close();
    closeDatabase();
    fs.rmSync(uploads, { recursive: true, force: true });
});

test('only a DM can upload, and bad files leave nothing behind', async () => {
    assert.strictEqual((await uploadMap(alice)).status, 403);
    const wrongType = await uploadMap(dm, {}, Buffer.from('<svg/>'), 'image/svg+xml');
    assert.strictEqual(wrongType.status, 400);
    assert.match(wrongType.body.error, /JPEG, PNG, or WebP/);
    assert.strictEqual((await uploadMap(dm, {}, Buffer.from('<script>not an image'))).status, 400, 'content must match its type');
    const tooBig = await uploadMap(dm, {}, Buffer.concat([PNG, Buffer.alloc(20 * 1024 * 1024)]));
    assert.strictEqual(tooBig.status, 400);
    assert.match(tooBig.body.error, /20 MB/);
    assert.strictEqual((await uploadMap(dm, {}, null)).status, 400);
    assert.strictEqual((await uploadMap(dm, { name: ' ' })).status, 400);
    assert.strictEqual((await uploadMap(dm, { arc_id: '9999' })).status, 400);
    assert.deepStrictEqual(fs.readdirSync(uploads), []);
});

test('an unshared map and its image are invisible to players and other campaigns', async () => {
    const map = (await uploadMap(dm)).body;
    assert.strictEqual(map.is_shared, 0);
    for (const token of [alice, dmElsewhere]) {
        assert.deepStrictEqual((await api('GET', '/api/maps', token)).body, []);
        assert.strictEqual((await api('GET', `/api/maps/${map.id}`, token)).status, 404);
        assert.strictEqual((await image(map.id, token)).status, 404);
    }
    assert.strictEqual((await image(map.id)).status, 401);
    const served = await image(map.id, dm);
    assert.strictEqual(served.headers.get('content-type'), 'image/png');
    assert.deepStrictEqual(Buffer.from(await served.arrayBuffer()), PNG);

    await api('PUT', `/api/maps/${map.id}`, dm, { is_shared: true });
    assert.strictEqual((await image(map.id, alice)).status, 200);
    assert.strictEqual((await image(map.id, dmElsewhere)).status, 404);
    for (const [method, route] of [['PUT', ''], ['DELETE', '']]) {
        assert.strictEqual((await api(method, `/api/maps/${map.id}${route}`, alice, { name: 'Mine' })).status, 403);
    }
});

test('players never receive private marks or the names of hidden links', async () => {
    const arc = (await api('POST', '/api/arcs', dm, { title: 'SECRET ARC' })).body;
    const chapter = (await api('POST', `/api/arcs/${arc.id}/chapters`, dm, { title: 'SECRET CHAPTER' })).body;
    const beat = (await api('POST', '/api/beats', dm, { title: 'SECRET BEAT' })).body;
    const open = (await api('POST', '/api/shadows', dm, { name: 'Open Shadow' })).body;
    const spoiler = (await api('POST', '/api/shadows', dm, { name: 'SECRET SHADOW' })).body;
    await api('PUT', `/api/shadows/${spoiler.id}`, dm, { is_spoiler: 1 });

    const map = (await uploadMap(dm, { chapter_id: String(chapter.id), is_shared: '1' })).body;
    assert.deepStrictEqual([map.link.type, map.link.arc_id], ['chapter', arc.id]);
    const route = `/api/maps/${map.id}/marks`;
    const hidden = (await api('POST', route, dm, pin({ title: 'SECRET PIN' }))).body;
    assert.strictEqual(hidden.is_shared, 0, 'DM marks start private');
    for (const link of [{ chapter_id: chapter.id }, { beat_id: beat.id }, { shadow_id: spoiler.id }, { shadow_id: open.id }]) {
        assert.strictEqual((await api('POST', route, dm, pin({ is_shared: true, ...link }))).status, 201);
    }
    assert.strictEqual((await api('POST', route, dm, pin({ beat_id: beat.id, shadow_id: open.id }))).status, 400);

    for (const response of [await api('GET', `/api/maps/${map.id}`, alice), await api('GET', '/api/maps', alice)]) {
        assert.doesNotMatch(JSON.stringify(response.body), /SECRET|is_shared|_id"/);
    }
    const seen = (await api('GET', `/api/maps/${map.id}`, alice)).body;
    assert.strictEqual(seen.marks.length, 4);
    assert.deepStrictEqual(seen.marks.map(mark => mark.link?.label).filter(Boolean), ['Open Shadow']);
    assert.strictEqual((await api('PUT', `${route}/${hidden.id}`, alice, { title: 'x' })).status, 404);
});

test('player markup follows the switch and ownership', async () => {
    const map = (await uploadMap(dm, { is_shared: '1' })).body;
    const route = `/api/maps/${map.id}/marks`;
    assert.strictEqual((await api('POST', route, alice, pin())).status, 403);
    await api('PUT', `/api/maps/${map.id}`, dm, { players_can_mark: true });

    const [a, b] = (await Promise.all([
        api('POST', route, alice, pin({ title: 'A', is_shared: false, shadow_id: 1 })),
        api('POST', route, bob, pin({ title: 'B' })),
    ])).map(response => response.body);
    assert.strictEqual(a.link, null, 'players cannot set story links');
    const seenByBob = (await api('GET', `/api/maps/${map.id}`, bob)).body.marks;
    assert.deepStrictEqual(seenByBob.map(m => [m.title, m.author, m.can_edit]).sort(),
        [['A', 'map_alice', false], ['B', 'map_bob', true]]);

    assert.strictEqual((await api('PUT', `${route}/${a.id}`, bob, { title: 'x' })).status, 403);
    assert.strictEqual((await api('DELETE', `${route}/${a.id}`, bob)).status, 403);
    assert.strictEqual((await api('PUT', `${route}/${a.id}`, alice, { note: 'two shadows' })).body.title, 'A');
    assert.strictEqual((await api('DELETE', `${route}/${a.id}`, alice)).status, 200);

    await api('PUT', `/api/maps/${map.id}`, dm, { players_can_mark: false });
    assert.strictEqual((await api('DELETE', `${route}/${b.id}`, bob)).status, 403);
    assert.strictEqual((await api('DELETE', `${route}/${b.id}`, dm)).status, 200);
});

test('marks are validated', async () => {
    const route = `/api/maps/${(await uploadMap(dm)).body.id}/marks`;
    const bad = [
        pin({ points: [[1.2, 0]] }), pin({ points: [['0', 0]] }), pin({ points: [] }), pin({ points: undefined }),
        pin({ title: '' }), pin({ color: 'red" onload="x' }), pin({ kind: 'token' }),
        { kind: 'line', points: [[0, 0]] }, { kind: 'line', points: Array(2001).fill([0, 0]) },
    ];
    for (const body of bad) assert.strictEqual((await api('POST', route, dm, body)).status, 400, JSON.stringify(body).slice(0, 80));
    assert.strictEqual((await api('POST', route, dm, { kind: 'line', points: Array(2000).fill([1 / 3, 2 / 3]) })).status, 201);
});

test('deleting linked content unlinks it; deleting a map removes marks and file', async () => {
    const arc = (await api('POST', '/api/arcs', dm, { title: 'Doomed' })).body;
    const chapter = (await api('POST', `/api/arcs/${arc.id}/chapters`, dm, { title: 'Doomed too' })).body;
    const map = (await uploadMap(dm, { arc_id: String(arc.id) })).body;
    await api('POST', `/api/maps/${map.id}/marks`, dm, pin({ chapter_id: chapter.id }));
    assert.strictEqual((await api('DELETE', `/api/arcs/${arc.id}`, dm)).status, 200);
    const after = (await api('GET', `/api/maps/${map.id}`, dm)).body;
    assert.strictEqual(after.link, null);
    assert.deepStrictEqual(after.marks.map(mark => mark.link), [null]);

    const { image_file: file } = db.prepare('SELECT image_file FROM maps WHERE id = ?').get(map.id);
    assert.ok(fs.existsSync(path.join(uploads, file)));
    assert.strictEqual((await api('DELETE', `/api/maps/${map.id}`, dm)).status, 200);
    assert.ok(!fs.existsSync(path.join(uploads, file)));
    assert.strictEqual(db.prepare('SELECT COUNT(*) AS n FROM map_marks WHERE map_id = ?').get(map.id).n, 0);
});
