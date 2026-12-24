const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { JSDOM } = require('jsdom');
const html = fs.readFileSync(require.resolve('../public/guide.html'), 'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
const settle = () => new Promise(resolve => setImmediate(resolve));

async function page(responses) {
    const dom = new JSDOM(html, { runScripts: 'outside-only' });
    const calls = [];
    dom.window.fetch = async url => {
        calls.push(url);
        const [status, body] = responses[url] || [500, 'Unexpected request'];
        return { status, ok: status === 200, text: async () => body, json: async () => body };
    };
    dom.window.marked = { setOptions() {}, parse: text => `<h1>${text}</h1>` };
    dom.window.console.error = () => {};
    dom.window.eval(script);
    await settle();
    return { dom, calls, document: dom.window.document };
}

for (const status of [401, 403]) {
    test(`unauthorized (${status}) shows picker and renders selected guide`, async () => {
        const { dom, document, calls } = await page({
            '/api/system/content/guide': [status, ''],
            '/api/universe/content/guide': [status, ''],
            '/api/public/guides': [200, [{ kind: 'system', id: 'dnd5e', name: 'D&D 5e' }]],
            '/api/public/guides/system/dnd5e': [200, 'Public guide']
        });
        assert.equal(document.getElementById('public-guide-picker').hidden, false);
        const select = document.getElementById('public-guide-select');
        assert.equal(select.options[1].textContent, 'D&D 5e (system)');
        select.value = '0';
        select.dispatchEvent(new dom.window.Event('change'));
        await settle();
        assert.ok(calls.includes('/api/public/guides/system/dnd5e'));
        assert.equal(document.querySelector('#guide-content h1').id, 'public-guide');
        dom.window.close();
    });
}

test('campaign guides retain system-first rendering without public requests', async () => {
    const { dom, document, calls } = await page({
        '/api/system/content/guide': [200, 'Rules'],
        '/api/universe/content/guide': [200, 'Setting']
    });
    assert.equal(document.getElementById('public-guide-picker').hidden, true);
    assert.equal(document.getElementById('guide-content').textContent, 'Rules\n\n---\n\nSetting');
    assert.equal(calls.length, 2);
    dom.window.close();
});

test('missing setting still renders the campaign system guide', async () => {
    const { dom, document, calls } = await page({
        '/api/system/content/guide': [200, 'Rules'],
        '/api/universe/content/guide': [404, '']
    });
    assert.equal(document.getElementById('guide-content').textContent, 'Rules');
    assert.equal(calls.length, 2);
    dom.window.close();
});

test('home guide link has no role visibility restriction', () => {
    const dom = new JSDOM(fs.readFileSync(require.resolve('../public/index.html'), 'utf8'));
    const link = dom.window.document.querySelector('a[href="/guide.html"]');
    assert.ok(link);
    assert.equal(link.closest('.nav-dm-only, .nav-player-only'), null);
    dom.window.close();
});
