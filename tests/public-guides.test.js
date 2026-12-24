const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const express = require('express');
const { systems } = require('../src/systems/registry');
const { universes } = require('../src/universes/registry');

let server;
let base;
before(async () => {
    const app = express();
    app.use('/api/public/guides', require('../src/routes/public-guides'));
    await new Promise((resolve, reject) => {
        server = app.listen(0, '127.0.0.1', error => error ? reject(error) : resolve());
        server.once('error', reject);
    });
    base = `http://127.0.0.1:${server.address().port}/api/public/guides`;
});
after(() => new Promise(resolve => server ? server.close(resolve) : resolve()));

test('lists only registered guides without credentials or file paths', async () => {
    const response = await fetch(base);
    assert.equal(response.status, 200);
    const expected = [['system', systems], ['universe', universes]].flatMap(([kind, registry]) =>
        [...registry].filter(([, plugin]) => plugin.content?.guidePath)
            .map(([id, plugin]) => ({ kind, id, name: plugin.label })));
    assert.deepEqual(await response.json(), expected);
});

for (const [kind, registry] of [['system', systems], ['universe', universes]]) {
    for (const [id, plugin] of registry) {
        if (!plugin.content?.guidePath) continue;
        test(`serves registered ${kind} ${id} markdown without credentials`, async () => {
            const response = await fetch(`${base}/${kind}/${id}`);
            assert.equal(response.status, 200);
            assert.match(response.headers.get('content-type'), /^text\/markdown/);
            assert.equal(await response.text(), fs.readFileSync(plugin.content.guidePath, 'utf8'));
        });
    }
}

for (const suffix of [
    '/system/unknown', '/universe/unknown', '/unknown/dnd5e',
    '/system/amber', '/universe/dnd5e', '/__proto__/dnd5e', '/system/constructor',
    '/system/..%2F..%2Fpackage.json', '/system/..%5C..%5Cpackage.json',
    '/system/%2Fetc%2Fpasswd', '/system/..%252F..%252Fpackage.json',
    '/system/dnd5e/content/PLAYER_GUIDE.md', '/docs/notes'
]) {
    test(`rejects unregistered path ${suffix}`, async () => {
        const response = await fetch(base + suffix);
        assert.equal(response.status, 404);
    });
}

test('request query cannot override the registered path', async () => {
    const response = await fetch(`${base}/system/dnd5e?path=package.json&guidePath=docs/notes`);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), fs.readFileSync(systems.get('dnd5e').content.guidePath, 'utf8'));
});
