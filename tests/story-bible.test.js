// TASK-070 / ADR-009: who can read Story Bible files, and the tab that shows them.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'story-bible-'));
process.env.DB_PATH = ':memory:';
process.env.JWT_SECRET = 'test-secret';
process.env.NODE_ENV = 'test';
process.env.STORY_BIBLE_DIR = root;

const test = require('node:test');
const assert = require('node:assert');
const { JSDOM } = require('jsdom');
const { getDatabase, closeDatabase } = require('../src/database/connection');
const db = getDatabase();
db.exec(fs.readFileSync(path.join(__dirname, '../src/database/schema.sql'), 'utf8'));
const { app } = require('../src/server');
const nodeFetch = global.fetch;

let server, base, campaignId;
const people = {};
const file = name => path.join(root, String(campaignId), name);

async function api(method, route, who, body) {
    const res = await nodeFetch(base + route, {
        method,
        headers: { 'Content-Type': 'application/json', ...(who ? { Authorization: `Bearer ${people[who].token}` } : {}) },
        body: body ? JSON.stringify(body) : undefined
    });
    return { status: res.status, body: await res.json().catch(() => null) };
}

async function account(username, { dm = false } = {}) {
    const send = route => nodeFetch(base + route, { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password: 'testpass123' }) });
    assert.strictEqual((await send('/api/auth/register')).status, 201);
    if (dm) db.prepare('UPDATE users SET is_dm = 1 WHERE username = ?').run(username);
    const { token } = await (await send('/api/auth/login')).json();
    people[username] = { token, id: db.prepare('SELECT id FROM users WHERE username = ?').get(username).id };
}

const share = (name, who, shared = true) => api('PUT', '/api/story-bible/shares', 'owner',
    { file: name, user_id: people[who].id, shared });
const names = async who => (await api('GET', '/api/story-bible', who)).body.files.map(f => f.file);

test.before(async () => {
    server = app.listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
    await account('owner', { dm: true });
    await account('otherdm', { dm: true });
    await account('red');
    await account('blue');
    await account('nobody');
    campaignId = db.prepare('SELECT campaign_id FROM campaign_members WHERE user_id = ?').get(people.owner.id).campaign_id;
    db.prepare('UPDATE campaigns SET owner_user_id = ? WHERE id = ?').run(people.owner.id, campaignId);
    fs.mkdirSync(file('.'), { recursive: true });
    fs.writeFileSync(file('bible.md'), '\uFEFF# The Shared Story\r\n\r\nEveryone knows.\r\n');
    fs.writeFileSync(file('red.md'), '# Red Notes\n\nRed secret.\n');
    fs.writeFileSync(file('blue.md'), 'No heading. Blue secret.\n');
    fs.writeFileSync(file('.hidden.md'), '# Hidden\n');
    fs.writeFileSync(file('notes.txt'), 'not markdown');
    fs.writeFileSync(path.join(root, 'outside.md'), '# Outside\n');
    fs.symlinkSync(path.join(root, 'outside.md'), file('link.md'));
    for (const [name, who] of [['bible.md', 'red'], ['bible.md', 'blue'], ['red.md', 'red'], ['blue.md', 'blue']]) {
        assert.strictEqual((await share(name, who)).status, 200);
    }
});

test.after(() => {
    server.close();
    closeDatabase();
    fs.rmSync(root, { recursive: true, force: true });
});

test('each person sees only what is shared with them', async () => {
    assert.deepStrictEqual(await names('owner'), ['bible.md', 'blue.md', 'red.md']);
    assert.deepStrictEqual(await names('red'), ['bible.md', 'red.md']);
    assert.deepStrictEqual(await names('blue'), ['bible.md', 'blue.md']);
    const doc = await api('GET', '/api/story-bible/files/bible.md', 'red');
    assert.deepStrictEqual(doc.body, { file: 'bible.md', title: 'The Shared Story', content: '# The Shared Story\n\nEveryone knows.\n' });
    assert.strictEqual((await api('GET', '/api/story-bible/files/blue.md', 'blue')).body.title, 'blue');
});

test('nothing tells a reader that other files exist', async () => {
    const list = await api('GET', '/api/story-bible', 'red');
    assert.deepStrictEqual(Object.keys(list.body).sort(), ['files', 'is_owner']);
    assert.ok(!JSON.stringify(list.body).toLowerCase().includes('blue'));
    const hidden = await api('GET', '/api/story-bible/files/blue.md', 'red');
    const missing = await api('GET', '/api/story-bible/files/no-such-file.md', 'red');
    assert.strictEqual(hidden.status, 404);
    assert.deepStrictEqual(hidden, missing);
});

test('a DM or admin role grants nothing', async () => {
    assert.strictEqual(db.prepare('SELECT role FROM campaign_members WHERE user_id = ?').get(people.otherdm.id).role, 'dm');
    db.prepare('UPDATE users SET is_super_admin = 1 WHERE id = ?').run(people.otherdm.id);
    const { generateToken } = require('../src/middleware/auth');
    people.superdm = { id: people.otherdm.id, token: generateToken(
        db.prepare('SELECT * FROM users WHERE id = ?').get(people.otherdm.id), campaignId) };
    people.admin = { id: people.nobody.id, token: generateToken(
        { id: people.nobody.id, username: 'admin', is_dm: 0 }, campaignId) };
    for (const who of ['otherdm', 'superdm', 'admin', 'nobody']) {
        assert.deepStrictEqual((await api('GET', '/api/story-bible', who)).body, { is_owner: false, files: [] }, who);
        assert.strictEqual((await api('GET', '/api/story-bible/files/bible.md', who)).status, 404, who);
    }
    assert.strictEqual((await nodeFetch(`${base}/api/story-bible`)).status, 401);
});

test('only the owner can manage shares or view as someone', async () => {
    for (const who of ['red', 'superdm', 'admin']) {
        const answers = await Promise.all([
            api('GET', '/api/story-bible/shares', who),
            api('PUT', '/api/story-bible/shares', who, { file: 'blue.md', user_id: people[who].id, shared: true }),
            api('DELETE', '/api/story-bible/shares/bible.md', who),
            api('GET', `/api/story-bible/as/${people.blue.id}`, who),
            api('GET', '/api/story-bible/as/99999', who),
            api('GET', `/api/story-bible/as/${people.blue.id}/files/blue.md`, who)
        ]);
        assert.deepStrictEqual(answers.map(a => a.status), Array(6).fill(403), who);
        assert.ok(!JSON.stringify(answers).includes('secret'));
    }
    assert.deepStrictEqual(await names('blue'), ['bible.md', 'blue.md']);
});

test('"View as" matches what that person receives', async () => {
    for (const who of ['red', 'blue', 'nobody', 'otherdm']) {
        const seen = await api('GET', `/api/story-bible/as/${people[who].id}`, 'owner');
        assert.deepStrictEqual(seen.body.files, (await api('GET', '/api/story-bible', who)).body.files, who);
        for (const name of ['bible.md', 'red.md', 'blue.md']) {
            assert.deepStrictEqual(await api('GET', `/api/story-bible/as/${people[who].id}/files/${name}`, 'owner'),
                await api('GET', `/api/story-bible/files/${name}`, who), `${who} ${name}`);
        }
    }
    assert.strictEqual((await api('GET', '/api/story-bible/as/99999', 'owner')).status, 404);
});

test('shares take effect at once, and new or renamed files are private', async () => {
    fs.writeFileSync(file('new.md'), '# New\n');
    assert.ok((await names('owner')).includes('new.md'));
    assert.ok(!(await names('red')).includes('new.md'));
    await share('new.md', 'red');
    await share('new.md', 'red');
    assert.ok((await names('red')).includes('new.md'));
    fs.renameSync(file('new.md'), file('renamed.md'));
    assert.deepStrictEqual(await names('red'), ['bible.md', 'red.md']);
    let shares = (await api('GET', '/api/story-bible/shares', 'owner')).body;
    assert.deepStrictEqual(shares.missing_files, ['new.md']);
    assert.ok(!shares.members.some(m => m.username === 'owner'));
    await api('DELETE', '/api/story-bible/shares/new.md', 'owner');
    shares = (await api('GET', '/api/story-bible/shares', 'owner')).body;
    assert.deepStrictEqual(shares.missing_files, []);
    fs.rmSync(file('renamed.md'));
    await share('red.md', 'blue');
    assert.ok((await names('blue')).includes('red.md'));
    await share('red.md', 'blue', false);
    assert.ok(!(await names('blue')).includes('red.md'));
});

test('bad share requests are refused', async () => {
    const put = body => api('PUT', '/api/story-bible/shares', 'owner', body);
    assert.strictEqual((await put({ file: 'bible.md' })).status, 400);
    assert.strictEqual((await put({ file: 'nope.md', user_id: people.red.id, shared: true })).status, 404);
    assert.strictEqual((await put({ file: 'bible.md', user_id: 99999, shared: true })).status, 400);
});

test('nothing outside the campaign folder can be read', async () => {
    for (const name of ['../outside.md', '..\\outside.md', 'link.md', '.hidden.md', 'notes.txt', '/etc/passwd']) {
        const res = await api('GET', `/api/story-bible/files/${encodeURIComponent(name)}`, 'owner');
        assert.strictEqual(res.status, 404, name);
    }
});

test('a share in one campaign has no effect in another', async () => {
    const other = Number(db.prepare("INSERT INTO campaigns (name, owner_user_id, system_id) VALUES ('Other', ?, 'dnd5e')")
        .run(people.otherdm.id).lastInsertRowid);
    db.prepare("INSERT INTO campaign_members (campaign_id, user_id, role) VALUES (?, ?, 'player')").run(other, people.red.id);
    fs.mkdirSync(path.join(root, String(other)));
    fs.writeFileSync(path.join(root, String(other), 'bible.md'), '# Other Campaign\n');
    const { token } = (await api('POST', '/api/auth/campaigns/switch', 'red', { campaign_id: other })).body;
    people.redElsewhere = { id: people.red.id, token };
    assert.deepStrictEqual(await names('redElsewhere'), []);
    assert.strictEqual((await api('GET', '/api/story-bible/files/bible.md', 'redElsewhere')).status, 404);
});

test('leaving the campaign removes shares', async () => {
    await share('bible.md', 'nobody');
    db.prepare('DELETE FROM campaign_members WHERE campaign_id = ? AND user_id = ?').run(campaignId, people.nobody.id);
    assert.strictEqual(db.prepare('SELECT COUNT(*) AS n FROM story_bible_shares WHERE user_id = ?').get(people.nobody.id).n, 0);
    assert.strictEqual((await api('GET', '/api/story-bible', 'nobody')).status, 403);
});

test('a campaign without a folder or an owner shows nothing', async () => {
    const { allFiles, isOwner } = require('../src/utils/storyBible');
    assert.deepStrictEqual(allFiles(98765), []);
    const id = Number(db.prepare("INSERT INTO campaigns (name, system_id) VALUES ('Unowned', 'dnd5e')").run().lastInsertRowid);
    assert.strictEqual(isOwner(db, id, null), false);
    assert.strictEqual(isOwner(db, id, undefined), false);
});

async function openTab(who) {
    const dom = new JSDOM(`<nav><button class="tab-btn" data-tab="story-bible" hidden></button></nav>
        <div id="story-bible-owner"></div><nav id="story-bible-list"></nav><article id="story-bible-document"></article>`,
    { url: 'http://localhost/' });
    global.window = dom.window;
    global.document = dom.window.document;
    global.localStorage = dom.window.localStorage;
    localStorage.setItem('token', people[who].token);
    window.apiFetch = async (url, options) => {
        const res = await nodeFetch(base + url, options);
        const body = await res.json();
        if (!res.ok) throw new Error(body.error);
        return body;
    };
    window.marked = { parse: text => `<p>${text}</p>` };
    const module = await import('../public/js/story-bible/story-bible.js');
    await module.initStoryBibleTab();
    return { ...module, button: document.querySelector('.tab-btn') };
}
const until = async check => {
    for (let i = 0; i < 100 && !check(); i += 1) await new Promise(resolve => setTimeout(resolve, 20));
    assert.ok(check());
};
const listed = () => [...document.querySelectorAll('.bible-file')].map(b => b.firstChild.textContent);

test('the tab appears only for people with something to read', async () => {
    assert.strictEqual((await openTab('otherdm')).button.hidden, true);
    assert.strictEqual((await openTab('nobody')).button.hidden, true);
    const { button, loadStoryBible } = await openTab('red');
    assert.strictEqual(button.hidden, false);
    await loadStoryBible();
    assert.deepStrictEqual(listed(), ['The Shared Story', 'Red Notes']);
    assert.strictEqual(document.getElementById('story-bible-owner').textContent, '');
    assert.strictEqual(document.querySelector('.bible-sharing'), null);
    assert.ok(!document.body.textContent.includes('Shared with'));
});

test('the owner shares with a checkbox and can view as someone', async () => {
    const { button, loadStoryBible } = await openTab('owner');
    assert.strictEqual(button.hidden, false);
    await loadStoryBible();
    document.querySelectorAll('.bible-file')[2].click();
    await until(() => document.getElementById('story-bible-document').textContent.includes('Red secret'));
    const box = [...document.querySelectorAll('.bible-sharing label')].find(l => l.textContent.trim() === 'blue');
    box.querySelector('input').click();
    await until(() => document.querySelectorAll('.bible-file small')[2]?.textContent === 'Shared with blue, red');
    assert.ok((await names('blue')).includes('red.md'));
    await share('red.md', 'blue', false);
    const select = document.getElementById('story-bible-as');
    select.value = String(people.blue.id);
    select.dispatchEvent(new window.Event('change'));
    await until(() => listed().join() === 'The Shared Story,blue');
    assert.strictEqual(document.querySelector('.bible-sharing'), null);
});

test('scripts and unsafe links in a document are removed', async () => {
    await openTab('red');
    const { renderMarkdown } = await import('../public/js/story-bible/render-markdown.js');
    window.marked.parse = text => text;
    const html = renderMarkdown(`<p onclick="x()">Hi <b>there</b></p><script>bad()</script><img src=x onerror="x()">
        <a href="javascript:x()">one</a><a href="https://example.com/">two</a><svg><a href="https://e.com">s</a></svg>
        <table style="x"><tr><td>cell</td></tr></table>`);
    assert.strictEqual(html.querySelector('script, img, svg, b'), null);
    assert.ok(!/onclick|onerror|javascript|style=|bad\(/.test(html.innerHTML));
    assert.ok(html.textContent.includes('Hi there'));
    assert.deepStrictEqual([...html.querySelectorAll('a')].map(a => a.getAttribute('href')), [null, 'https://example.com/']);
    assert.strictEqual(html.querySelector('.bible-table td').textContent, 'cell');
});
