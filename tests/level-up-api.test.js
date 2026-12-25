// TASK-056: levelling D&D characters up, and confirming older characters.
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
const rules = require('../public/js/dnd5e-build-rules');
const { assemblePack } = require('../src/systems/dnd5e/content');

const pack = assemblePack();
const revision = rules.revisionOf(pack);
let server;
let base;
let dm;
let other;

const SAGE_MI = 'srd:background:sage/srd:grant:sage-feat-srd-feat-magic-initiate';
const HUMAN = 'srd:species:human';

test.before(async () => {
    server = app.listen(0);
    await new Promise(resolve => server.once('listening', resolve));
    base = `http://127.0.0.1:${server.address().port}`;
});

test.after(() => {
    server.close();
    closeDatabase();
});

async function api(method, route, { token, body } = {}) {
    const res = await fetch(base + route, {
        method,
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: body ? JSON.stringify(body) : undefined
    });
    let json = null;
    try { json = await res.json(); } catch {}
    return { status: res.status, body: json };
}

function wizardBuild() {
    return {
        version: 1, contentRevision: revision,
        classId: 'srd:class:wizard', backgroundId: 'srd:background:sage', speciesId: HUMAN,
        baseScores: { STR: 8, DEX: 14, CON: 13, INT: 15, WIS: 12, CHA: 10 },
        backgroundIncreases: { INT: 2, WIS: 1 },
        selections: {
            [`${SAGE_MI}/srd:choice:magic-initiate-casting-ability`]: ['srd:ability:int'],
            [`${HUMAN}/srd:choice:human-size`]: ['srd:size:medium'],
            [`${HUMAN}/srd:choice:human-skillful`]: ['srd:skill:perception'],
            [`${HUMAN}/srd:choice:human-versatile`]: ['srd:feat:alert'],
            'origin/srd:choice:origin-languages': ['srd:language:elvish', 'srd:language:dwarvish'],
            'srd:class:wizard/srd:choice:wizard-skill-proficiencies': ['srd:skill:investigation', 'srd:skill:medicine'],
            'srd:class:wizard/srd:choice:wizard-1-spellbook': ['srd:spell:magic-missile', 'srd:spell:shield', 'srd:spell:mage-armor',
                'srd:spell:detect-magic', 'srd:spell:sleep', 'srd:spell:feather-fall'],
            'srd:class:wizard/srd:choice:wizard-1-prepared-spells': ['srd:spell:magic-missile', 'srd:spell:shield', 'srd:spell:mage-armor', 'srd:spell:sleep'],
            'srd:class:wizard/srd:choice:wizard-1-cantrips': ['srd:spell:fire-bolt', 'srd:spell:mage-hand', 'srd:spell:light'],
            [`${SAGE_MI}/srd:choice:magic-initiate-wizard-cantrips`]: ['srd:spell:prestidigitation', 'srd:spell:minor-illusion'],
            [`${SAGE_MI}/srd:choice:magic-initiate-wizard-level-1-spell`]: ['srd:spell:find-familiar']
        }
    };
}

function fighterBuild() {
    return {
        version: 1, contentRevision: revision,
        classId: 'srd:class:fighter', backgroundId: 'srd:background:soldier', speciesId: 'srd:species:dwarf',
        baseScores: { STR: 15, DEX: 14, CON: 13, INT: 12, WIS: 10, CHA: 8 },
        backgroundIncreases: { STR: 2, CON: 1 },
        selections: {
            'srd:background:soldier/srd:choice:soldier-gaming-set': ['srd:tool:dice'],
            'origin/srd:choice:origin-languages': ['srd:language:elvish', 'srd:language:giant'],
            'srd:class:fighter/srd:choice:fighter-skill-proficiencies': ['srd:skill:acrobatics', 'srd:skill:perception'],
            'srd:class:fighter/srd:choice:fighter-1-weapon-mastery': ['srd:weapon:longsword', 'srd:weapon:greatsword', 'srd:weapon:handaxe'],
            'srd:class:fighter/srd:choice:fighter-1-fighting-style': ['srd:feat:defense']
        }
    };
}

/**
 * Picks the next level's choices the way a player clicking down each list
 * would, except where `wanted` names a pick. Ability increases go to `stat`.
 */
function selectionsFor(envelope, universeModifiers = {}, wanted = {}, stat = 'srd:ability:int') {
    const levels = [...(envelope.levels || []), { selections: {} }];
    const selections = levels.at(-1).selections;
    Object.assign(selections, wanted);
    for (let pass = 0; pass < 100; pass += 1) {
        const evaluation = rules.evaluateBuild(pack, { ...envelope, levels }, { universeModifiers });
        const open = evaluation.errors.filter(error => error.code === 'missing_choice');
        if (!open.length) {
            assert.deepStrictEqual(evaluation.errors, [], 'the picked level is valid');
            return selections;
        }
        const instance = evaluation.instances.find(i => i.instanceId === open[0].choiceId && i.level === open[0].level);
        assert.ok(instance, `open choice ${open[0].choiceId}`);
        selections[instance.instanceId] = instance.kind === 'abilityIncrease'
            ? Array(instance.count).fill(stat)
            : instance.options.filter(o => o.available).slice(0, instance.count).map(o => o.id);
    }
    throw new Error('choices did not settle');
}

async function levelUpOnce(token, id, wanted = {}, stat) {
    const context = await api('GET', `/api/characters/${id}/level-up`, { token });
    assert.strictEqual(context.status, 200, JSON.stringify(context.body));
    const selections = selectionsFor(context.body.build, context.body.universeModifiers, wanted, stat);
    const res = await api('POST', `/api/characters/${id}/level-up`, {
        token, body: { version: 1, expectedLevel: context.body.level, contentRevision: context.body.contentRevision, selections }
    });
    assert.strictEqual(res.status, 200, JSON.stringify(res.body));
    return { character: res.body, selections };
}

function document(id) {
    return JSON.parse(db.prepare("SELECT data FROM character_extension_data WHERE character_id = ? AND namespace = 'system:dnd5e'").get(id).data);
}

test('setup: a DM-run campaign with no universe, and a second player', async () => {
    await api('POST', '/api/auth/register', { body: { username: 'levelmaster', password: 'testpass123' } });
    db.prepare("UPDATE users SET is_dm = 1 WHERE username = 'levelmaster'").run();
    const login = await api('POST', '/api/auth/login', { body: { username: 'levelmaster', password: 'testpass123' } });
    const created = await api('POST', '/api/auth/campaigns', {
        token: login.body.token, body: { name: 'Level Homebrew', system_id: 'dnd5e', universe_id: null }
    });
    assert.strictEqual(created.status, 201, JSON.stringify(created.body));
    dm = created.body;
    const registered = await api('POST', '/api/auth/register', { body: { username: 'bystander', password: 'testpass123' } });
    other = registered.body;
});

test('a Wizard levelled 1 → 5 matches the same build replayed to level 5', async () => {
    const created = await api('POST', '/api/characters', { token: dm.token, body: { name: 'Elowen', dnd5e_build: wizardBuild() } });
    assert.strictEqual(created.status, 201, JSON.stringify(created.body));
    const id = created.body.id;
    const picks = [];
    let character;
    for (let level = 2; level <= 5; level += 1) {
        const step = await levelUpOnce(dm.token, id, {}, 'srd:ability:int');
        character = step.character;
        picks.push({ selections: step.selections });
    }
    assert.strictEqual(character.level, 5);
    assert.strictEqual(character.subclass, 'Evoker');

    const replay = rules.evaluateBuild(pack, { ...wizardBuild(), levels: picks });
    assert.deepStrictEqual(replay.errors, []);
    const expected = rules.persistenceFor(pack, replay.result);
    // HP: 6 + 1, then 4 levels of (4 + 1); hit dice 5d6; proficiency +3.
    assert.strictEqual(replay.result.maxHp, 27);
    assert.deepStrictEqual([character.max_hp, character.current_hp, character.hit_dice_total, character.proficiency_bonus],
        [27, 27, '5d6', 3]);
    for (const field of ['spell_slots_1_total', 'spell_slots_2_total', 'spell_slots_3_total']) {
        assert.strictEqual(character[field], expected.sheet[field], field);
    }
    assert.deepStrictEqual([character.spell_slots_1_total, character.spell_slots_2_total, character.spell_slots_3_total], [4, 3, 2]);
    assert.strictEqual(character.intelligence, require('../public/js/ability-conversion').percentileFromScore(19),
        'the level-4 Ability Score Improvement raised INT 17 → 19');
    const stored = document(id);
    const rows = list => list.map(row => [row.spell_name, row.is_prepared]).sort((a, b) => a[0].localeCompare(b[0]));
    assert.deepStrictEqual(rows(stored.spells), rows(expected.spellRows), 'the same spells, prepared the same way');
    assert.deepStrictEqual(stored.feats.map(row => row.feat_name).sort(), expected.featRows.map(row => row.feat_name).sort());
    assert.ok(stored.feats.some(row => row.feat_name === 'Ability Score Improvement' && row.acquired_at_level === 4));
    assert.strictEqual(stored.build.levels.length, 4);
    assert.deepStrictEqual(stored.build.history.map(entry => [entry.level, entry.event]),
        [[1, 'create'], [2, 'level-up'], [3, 'level-up'], [4, 'level-up'], [5, 'level-up']]);
    assert.match(stored.sheet.class_features, /Scholar/);
    assert.match(stored.sheet.class_features, /Subclass: Evoker/);
    assert.match(stored.sheet.class_features, /Memorize Spell/);
});

test('a Fighter levels 1 → 4: subclass, more Weapon Mastery and +2 STR; hand edits survive', async () => {
    const created = await api('POST', '/api/characters', { token: dm.token, body: { name: 'Brann', dnd5e_build: fighterBuild() } });
    assert.strictEqual(created.status, 201, JSON.stringify(created.body));
    const id = created.body.id;
    assert.strictEqual(created.body.max_hp, 12);
    // Hand edits: some damage taken and a manual note.
    await api('PUT', `/api/characters/${id}`, { token: dm.token, body: { current_hp: 5, treasure: 'A silver locket' } });
    await levelUpOnce(dm.token, id);
    await levelUpOnce(dm.token, id);
    const { character } = await levelUpOnce(dm.token, id, {}, 'srd:ability:str');
    assert.strictEqual(character.level, 4);
    assert.strictEqual(character.subclass, 'Champion');
    // 10 + 2, then three levels of 6 + 2.
    assert.strictEqual(character.max_hp, 36);
    assert.strictEqual(character.current_hp, 5 + 24, 'damage taken stays taken; each level adds its HP');
    assert.strictEqual(character.treasure, 'A silver locket');
    assert.strictEqual(character.strength, require('../public/js/ability-conversion').percentileFromScore(19));
    const stored = document(id);
    assert.strictEqual(stored.build.masteries.length, 4, 'a fourth Weapon Mastery at level 4');
    assert.match(stored.sheet.class_features, /Weapon Mastery \(level 4\): /);
    assert.match(stored.sheet.class_features, /Action Surge/);
    assert.match(stored.sheet.class_features, /Improved Critical/);
});

test('level-up requests are checked before anything is written', async () => {
    const created = await api('POST', '/api/characters', { token: dm.token, body: { name: 'Checked', dnd5e_build: fighterBuild() } });
    const id = created.body.id;
    const send = body => api('POST', `/api/characters/${id}/level-up`, { token: dm.token, body });
    const stale = await send({ version: 1, expectedLevel: 2, contentRevision: revision, selections: {} });
    assert.deepStrictEqual([stale.status, stale.body.code], [409, 'stale_level']);
    const oldContent = await send({ version: 1, expectedLevel: 1, contentRevision: 'old', selections: {} });
    assert.deepStrictEqual([oldContent.status, oldContent.body.code], [409, 'stale_content']);
    const extra = await send({ version: 1, expectedLevel: 1, contentRevision: revision, selections: {}, hp: 99 });
    assert.deepStrictEqual([extra.status, extra.body.code], [400, 'unknown_key']);
    const wrong = await send({ version: 1, expectedLevel: 1, contentRevision: revision,
        selections: { 'srd:class:fighter/srd:choice:fighter-3-subclass': ['srd:subclass:champion'] } });
    assert.deepStrictEqual([wrong.status, wrong.body.code], [400, 'unknown_choice'], 'a level-3 choice is not offered at level 2');
    const two = await send({ version: 1, expectedLevel: 1, contentRevision: revision, selections: {} });
    assert.strictEqual(two.status, 200, 'level 2 brings no new Fighter choices');
    const missing = await send({ version: 1, expectedLevel: 2, contentRevision: revision, selections: {} });
    assert.deepStrictEqual([missing.status, missing.body.code, missing.body.choiceId],
        [400, 'missing_choice', 'srd:class:fighter/srd:choice:fighter-3-subclass']);
    assert.strictEqual(document(id).build.levels.length, 1);
    assert.strictEqual(db.prepare('SELECT level FROM characters WHERE id = ?').get(id).level, 2, 'the failed level wrote nothing');
});

test('ability increases follow the pattern and the 20 cap', async () => {
    const envelope = { ...fighterBuild(), levels: [] };
    for (let level = 2; level <= 3; level += 1) envelope.levels.push({ selections: selectionsFor(envelope) });
    const asi = 'srd:class:fighter/srd:choice:fighter-4-ability-score-improvement';
    const increase = `${asi}=srd:feat:ability-score-improvement/increase:srd:grant:ability-score-improvement-abilityincrease-none-0`;
    const at4 = selections => rules.evaluateBuild(pack, { ...envelope, levels: [...envelope.levels, { selections: {
        'srd:class:fighter/srd:choice:fighter-4-weapon-mastery': ['srd:weapon:dagger'], [asi]: ['srd:feat:ability-score-improvement'], ...selections } }] });
    const three = at4({ [increase]: ['srd:ability:str', 'srd:ability:dex'] }).errors;
    assert.deepStrictEqual(three, []);
    const wrongShape = at4({ [increase]: ['srd:ability:str'] }).errors[0];
    assert.strictEqual(wrongShape.code, 'choice_count');
    const capped = at4({ [increase]: ['srd:ability:str', 'srd:ability:str'] });
    assert.deepStrictEqual(capped.errors, [], 'STR 17 + 2 = 19');
    const grappler = at4({ [asi]: ['srd:feat:grappler'] });
    assert.ok(grappler.errors.some(e => e.code === 'missing_choice'), 'Grappler asks which of STR or DEX');
});

test('a character made before builds were recorded is confirmed once, then levels up', async () => {
    const created = await api('POST', '/api/characters', {
        token: dm.token, body: { name: 'Old Timer', species: 'Human', class_type: 'Fighter', level: 3, subclass: 'Champion', strength: 16 }
    });
    assert.strictEqual(created.status, 201, JSON.stringify(created.body));
    const id = created.body.id;
    db.prepare('UPDATE characters SET subclass = ? WHERE id = ?').run('Champion', id);
    const context = await api('GET', `/api/characters/${id}/level-up`, { token: dm.token });
    assert.deepStrictEqual([context.body.legacy, context.body.suggestion],
        [true, { classId: 'srd:class:fighter', subclassId: 'srd:subclass:champion' }]);
    const blocked = await api('POST', `/api/characters/${id}/level-up`, {
        token: dm.token, body: { version: 1, expectedLevel: 3, contentRevision: revision, selections: {} }
    });
    assert.deepStrictEqual([blocked.status, blocked.body.code], [409, 'legacy_unconfirmed']);
    const noSubclass = await api('POST', `/api/characters/${id}/level-up/confirm`, { token: dm.token, body: { classId: 'srd:class:fighter' } });
    assert.deepStrictEqual([noSubclass.status, noSubclass.body.choiceId], [400, 'subclassId']);
    const before = await api('GET', `/api/characters/${id}`, { token: dm.token });
    const confirmed = await api('POST', `/api/characters/${id}/level-up/confirm`, {
        token: dm.token, body: { classId: 'srd:class:fighter', subclassId: 'srd:subclass:champion' }
    });
    assert.strictEqual(confirmed.status, 200, JSON.stringify(confirmed.body));
    assert.strictEqual(confirmed.body.legacy, false);
    const after = await api('GET', `/api/characters/${id}`, { token: dm.token });
    assert.deepStrictEqual([after.body.max_hp, after.body.strength], [before.body.max_hp, before.body.strength],
        'confirming changes nothing on the sheet');
    const { character } = await levelUpOnce(dm.token, id);
    assert.strictEqual(character.level, 4);
    assert.ok(character.max_hp > before.body.max_hp);
    assert.strictEqual(character.hit_dice_total, '2d8', 'one more hit die on the stored value');
    const again = await api('POST', `/api/characters/${id}/level-up/confirm`, {
        token: dm.token, body: { classId: 'srd:class:fighter', subclassId: 'srd:subclass:champion' }
    });
    assert.deepStrictEqual([again.status, again.body.code], [409, 'already_confirmed']);
});

test('only the owner or a DM can level a character up', async () => {
    const created = await api('POST', '/api/characters', { token: dm.token, body: { name: 'Guarded', dnd5e_build: fighterBuild() } });
    const id = created.body.id;
    db.prepare('INSERT INTO campaign_members (campaign_id, user_id, role) VALUES (?, ?, ?)').run(dm.campaign?.id ?? dm.id, other.user.id, 'player');
    const login = await api('POST', '/api/auth/login', { body: { username: 'bystander', password: 'testpass123' } });
    const switched = await api('POST', '/api/auth/campaigns/switch', { token: login.body.token, body: { campaign_id: dm.campaign?.id ?? dm.id } });
    assert.strictEqual(switched.status, 200);
    const token = switched.body.token;
    const res = await api('GET', `/api/characters/${id}/level-up`, { token });
    assert.strictEqual(res.status, 403);
});

// The browser panel (public/js/systems/dnd5e/level-up-panel.js), against the
// real server: the Fighter walk-through of TASK-056's validation, 1 → 4.
const { JSDOM } = require('jsdom');
const panelModule = import('../public/js/systems/dnd5e/level-up-panel.js');

function settled(window) {
    return new Promise(resolve => window.setTimeout(resolve, 0));
}

async function waitFor(window, predicate, label) {
    for (let tries = 0; tries < 200; tries += 1) {
        if (predicate()) return;
        await new Promise(resolve => setTimeout(resolve, 5));
    }
    throw new Error(`timed out waiting for ${label}`);
}

/** Fills the first unfinished choice on the panel the way a player would: first options, ability increases to STR. */
function fillOne(window, mount) {
    for (const fieldset of mount.querySelectorAll('fieldset.build-choice')) {
        const selects = [...fieldset.querySelectorAll('select')];
        const empty = selects.find(select => !select.value);
        if (empty) {
            empty.value = [...empty.options].some(o => o.value === 'srd:ability:str') ? 'srd:ability:str' : empty.options[1].value;
            empty.dispatchEvent(new window.Event('change'));
            return true;
        }
        const want = Number((fieldset.querySelector('legend')?.textContent.match(/choose (\d+)/) || [])[1] || 0);
        const boxes = [...fieldset.querySelectorAll('input')];
        if (want && boxes.filter(box => box.checked).length < want) {
            const next = boxes.find(box => !box.checked && !box.disabled);
            if (!next) return false;
            next.checked = true;
            next.dispatchEvent(new window.Event('change'));
            return true;
        }
    }
    return false;
}

test('the level-up panel takes a Fighter from 1 to 4 in the browser', async () => {
    const created = await api('POST', '/api/characters', { token: dm.token, body: { name: 'Panel Fighter', dnd5e_build: fighterBuild() } });
    assert.strictEqual(created.status, 201, JSON.stringify(created.body));
    const id = created.body.id;
    const dom = new JSDOM('<!doctype html><div id="mount"></div>');
    const { window } = dom;
    const mount = window.document.getElementById('mount');
    const { openLevelUp } = await panelModule;
    let levels = 0;
    let done = false;
    await openLevelUp({
        characterId: id, token: dm.token, mount,
        fetchImpl: (url, options) => fetch(base + url, options),
        onLevel: () => { levels += 1; }, onDone: () => { done = true; }
    });
    for (const target of [2, 3, 4]) {
        await waitFor(window, () => mount.querySelector('[data-level-up-submit]'), `level ${target} choices`);
        assert.match(mount.querySelector('h4').textContent, new RegExp(`→ ${target}`));
        if (target === 3) assert.ok(mount.querySelector('input[value="srd:subclass:champion"]'), 'the subclass is offered at 3');
        if (target === 4) assert.ok(mount.querySelector('input[value="srd:feat:ability-score-improvement"]'), 'the feat is offered at 4');
        for (let pass = 0; pass < 40 && fillOne(window, mount); pass += 1) await settled(window);
        if (target === 4) {
            const selects = mount.querySelectorAll('fieldset.build-choice select');
            assert.strictEqual(selects.length, 2, 'two ability increases');
            assert.match(mount.querySelector('.level-up-preview').textContent, /STR: 17 → 19/);
        }
        const submit = mount.querySelector('[data-level-up-submit]');
        assert.strictEqual(submit.disabled, false, mount.textContent);
        submit.click();
        await waitFor(window, () => mount.querySelector(`[data-leveled="${target}"]`), `level ${target} saved`);
    }
    assert.strictEqual(levels, 3);
    assert.match(mount.querySelector('[data-level-up-submit]').textContent, /again \(to 5\)/);
    const saved = await api('GET', `/api/characters/${id}`, { token: dm.token });
    assert.deepStrictEqual([saved.body.level, saved.body.subclass, saved.body.strength], [4, 'Champion', require('../public/js/ability-conversion').percentileFromScore(19)]);
    mount.querySelector('[data-level-up-done]').click();
    assert.ok(done);
});

test('the panel asks an older character to confirm its class first', async () => {
    const created = await api('POST', '/api/characters', {
        token: dm.token, body: { name: 'Panel Old Timer', species: 'Human', class_type: 'Wizard', level: 2, intelligence: 16 }
    });
    const id = created.body.id;
    const dom = new JSDOM('<!doctype html><div id="mount"></div>');
    const mount = dom.window.document.getElementById('mount');
    const { openLevelUp } = await panelModule;
    await openLevelUp({ characterId: id, token: dm.token, mount, fetchImpl: (url, options) => fetch(base + url, options) });
    const form = mount.querySelector('form.level-up-confirm');
    assert.ok(form, 'confirm form first');
    assert.strictEqual(form.querySelector('select[name="classId"]').value, 'srd:class:wizard', 'class suggested from the sheet');
    assert.ok(form.querySelector('select[name="subclassId"]').closest('label').hidden, 'no subclass below level 3');
    form.dispatchEvent(new dom.window.Event('submit', { cancelable: true }));
    await waitFor(dom.window, () => mount.querySelector('[data-level-up-submit]'), 'level 3 choices after confirming');
    assert.match(mount.querySelector('h4').textContent, /2 → 3/);
});

// TASK-060: the filled sheet endpoint and CONTRACT-006's new hand-entered values.
test('GET /sheet fills the CONTRACT-006 fields from the build; hand-entered values are checked', async () => {
    const created = await api('POST', '/api/characters', { token: dm.token, body: { name: 'Sheet Fighter', dnd5e_build: fighterBuild() } });
    const id = created.body.id;
    await api('POST', `/api/characters/${id}/weapons`, { token: dm.token, body: { name: 'Longsword', attack_bonus: 0, damage_type: '' } });
    const before = document(id);
    const sheet = await api('GET', `/api/characters/${id}/sheet`, { token: dm.token });
    assert.strictEqual(sheet.status, 200, JSON.stringify(sheet.body));
    const f = sheet.body.fields;
    assert.deepStrictEqual([f.character_class, f.character_level, f.STR_score, f.STR_save, f.prof, f.max_hp],
        ['Fighter', '1', '17', '+5', '+2', '12']);
    assert.deepStrictEqual([f.weapon_0_name, f.weapon_0_hit, f.weapon_0_dmg, f.weapon_0_mastery], ['Longsword', '+5', '1d8+3 S', 'Sap']);
    assert.strictEqual(sheet.body.lists.classBox.title, 'Second Wind');
    assert.strictEqual(sheet.body.sections.universe, false, 'no universe in this campaign (R1)');
    assert.deepStrictEqual(document(id), before, 'filling the sheet writes nothing');

    const bad = await api('PUT', `/api/characters/${id}`, { token: dm.token, body: { ledger_feats_spent: { abc: 'two' } } });
    assert.strictEqual(bad.status, 400);
    const good = await api('PUT', `/api/characters/${id}`, { token: dm.token, body: { field_notes: 'Owes the ferryman', ledger_feats_spent: { 5: 1 } } });
    assert.strictEqual(good.status, 200, JSON.stringify(good.body));
    assert.deepStrictEqual([document(id).sheet.field_notes, document(id).sheet.ledger_feats_spent], ['Owes the ferryman', { 5: 1 }]);
    const again = await api('GET', `/api/characters/${id}/sheet`, { token: dm.token });
    assert.strictEqual(again.body.fields.field_notes, 'Owes the ferryman');
});

test('equipping armor changes AC; a typed AC wins until it is cleared (TASK-061)', async () => {
    const token = dm.token;
    const created = await api('POST', '/api/characters', { token, body: { name: 'Armored Fighter', dnd5e_build: fighterBuild() } });
    const id = created.body.id;
    const ac = async () => (await api('GET', `/api/characters/${id}/sheet`, { token })).body.lists.ac;
    const unarmored = (await ac()).computed;
    const mail = await api('POST', `/api/characters/${id}/gear`, { token, body: { item_name: 'Chain Mail', item_type: 'Armor' } });
    assert.strictEqual((await ac()).computed, unarmored, 'carried armor does not count');
    await api('PUT', `/api/characters/${id}/gear/${mail.body.id}`, { token, body: { is_equipped: 1 } });
    await api('POST', `/api/characters/${id}/gear`, { token, body: { item_name: 'Shield', item_type: 'Armor', is_equipped: 1, ac_bonus: 1 } });
    const base = (await ac()).computed;
    const defense = document(id).feats.some(row => row.feat_name === 'Defense') ? 1 : 0;
    assert.strictEqual(base, 16 + 3 + defense);

    const typed = await api('PUT', `/api/characters/${id}`, { token, body: { armor_class: 10 } });
    assert.deepStrictEqual([typed.body.ac.value, typed.body.ac.manual, typed.body.ac.computed], [10, true, base], 'even a typed 10 wins');
    assert.strictEqual((await api('GET', `/api/characters/${id}/sheet`, { token })).body.fields.ac, '10 (manual)');
    const cleared = await api('PUT', `/api/characters/${id}`, { token, body: { armor_class: '' } });
    assert.deepStrictEqual([cleared.body.ac.value, cleared.body.ac.manual], [base, false]);

    const listed = await api('GET', '/api/characters', { token });
    assert.strictEqual(listed.body.find(row => row.id === id).ac.value, base, 'lists show the same AC as the sheet');
    assert.strictEqual((await api('PUT', `/api/characters/${id}`, { token, body: { armor_class: 'high' } })).status, 400);
    assert.strictEqual((await api('PUT', `/api/characters/${id}/gear/${mail.body.id}`, { token, body: { ac_bonus: 1.5 } })).status, 400);
});

// TASK-065: conditions persist in the D&D document without affecting play values.
test('conditions CRUD, validation, isolation and owner/DM permissions', async () => {
    const campaignId = dm.campaign?.id ?? dm.id;
    const login = await api('POST', '/api/auth/login', { body: { username: 'bystander', password: 'testpass123' } });
    const switched = await api('POST', '/api/auth/campaigns/switch', { token: login.body.token, body: { campaign_id: campaignId } });
    assert.equal(switched.status, 200);
    const ownerToken = switched.body.token;
    const created = await api('POST', '/api/characters', { token: ownerToken, body: { name: 'Conditions owner', dnd5e_build: fighterBuild() } });
    assert.equal(created.status, 201);
    const id = created.body.id;
    const route = `/api/characters/${id}/conditions`;
    // Simulate an existing pre-TASK-065 document with no conditions key.
    const old = document(id); delete old.conditions;
    db.prepare("UPDATE character_extension_data SET data = ? WHERE character_id = ? AND namespace = 'system:dnd5e'").run(JSON.stringify(old), id);
    const snapshot = document(id);
    const combatants = db.prepare('SELECT * FROM combatants').all();
    const core = db.prepare('SELECT * FROM characters WHERE id = ?').get(id);
    const before = await api('GET', `/api/characters/${id}/sheet`, { token: ownerToken });
    assert.deepEqual(before.body.lists.conditions, []);
    assert.deepEqual((await api('GET', `/api/characters/${id}`, { token: ownerToken })).body.conditions, []);
    const post = body => api('POST', route, { token: ownerToken, body });
    for (const body of [
        {}, { name: '  ' }, { name: 7 }, { condition_id: 'not-in-pack' },
        { condition_id: 'srd:weapon:longsword' }, { name: 'Other', level: 1 },
        { name: 'Other', effect: {} }, { name: 'Other', until: [] },
        ...[undefined, null, 0, 7, 1.5, '2', true].map(level => ({ condition_id: 'srd:condition:exhaustion', level }))
    ]) {
        assert.equal((await post(body)).status, 400, JSON.stringify(body));
        assert.deepEqual(document(id), snapshot, 'invalid input writes nothing');
    }
    const poisoned = await post({ condition_id: 'srd:condition:poisoned', name: 'forged name', until: 'Save ends (CON 13)' });
    assert.equal(poisoned.status, 201); assert.equal(poisoned.body.name, 'Poisoned');
    assert.equal((await post({ condition_id: 'srd:condition:poisoned', until: 'Another source' })).status, 201);
    const own = await post({ name: '<Blessing>', effect: '<effect>', until: '<until>' });
    assert.equal(own.status, 201);
    const exhausted = await post({ condition_id: 'srd:condition:exhaustion', level: 1 });
    assert.equal(exhausted.status, 201);
    assert.equal((await post({ condition_id: 'srd:condition:exhaustion', level: 2 })).status, 400);
    assert.equal((await api('PUT', `${route}/${own.body.id}`, { token: ownerToken, body: { condition_id: 'srd:condition:exhaustion', level: 3 } })).status, 400);
    const raised = await api('PUT', `${route}/${exhausted.body.id}`, { token: dm.token, body: { level: 6 } });
    assert.equal(raised.status, 200); assert.equal(raised.body.level, 6);
    assert.equal((await api('PUT', `${route}/${exhausted.body.id}`, { token: dm.token, body: { level: 7 } })).status, 400);
    const patched = await api('PUT', `${route}/${own.body.id}`, { token: ownerToken, body: { effect: 'Changed effect' } });
    assert.equal(patched.status, 200); assert.equal(patched.body.until, '<until>');
    const after = await api('GET', `/api/characters/${id}/sheet`, { token: ownerToken });
    assert.equal(after.body.lists.conditions.length, 4);
    assert.equal(after.body.fields.condition_0_0, 'Poisoned');
    assert.equal(after.body.fields.condition_0_1, pack.options.find(o => o.id === 'srd:condition:poisoned').summary);
    assert.equal(after.body.fields.condition_1_2, 'Another source');
    assert.equal(after.body.lists.conditions[3].name, 'Exhaustion 6');
    assert.equal(after.body.conditionOptions.length, 15);
    const exclude = fields => Object.fromEntries(Object.entries(fields).filter(([key]) => !key.startsWith('condition_')));
    assert.deepEqual(exclude(after.body.fields), exclude(before.body.fields));
    const saved = document(id); delete saved.conditions;
    assert.deepEqual(saved, snapshot);
    assert.deepEqual(db.prepare('SELECT * FROM combatants').all(), combatants);
    assert.deepEqual(db.prepare('SELECT * FROM characters WHERE id = ?').get(id), core);
    assert.equal((await api('GET', '/api/characters', { token: ownerToken })).body.find(c => c.id === id).conditions.length, 4);
    // A different campaign member is forbidden on all three mutation routes.
    const bystander = await api('POST', '/api/auth/register', { body: { username: 'condition-bystander', password: 'testpass123' } });
    db.prepare('INSERT INTO campaign_members (campaign_id, user_id, role) VALUES (?, ?, ?)').run(campaignId, bystander.body.user.id, 'player');
    const otherSession = await api('POST', '/api/auth/campaigns/switch', { token: bystander.body.token, body: { campaign_id: campaignId } });
    assert.equal(otherSession.status, 200);
    for (const [method, path] of [['POST', route], ['PUT', `${route}/${own.body.id}`], ['DELETE', `${route}/${own.body.id}`]]) {
        assert.equal((await api(method, path, { token: otherSession.body.token, body: { name: 'No' } })).status, 403);
    }
    assert.equal((await api('POST', route, { body: { name: 'No auth' } })).status, 401);
    for (const method of ['PUT', 'DELETE']) assert.equal((await api(method, `${route}/999999`, { token: ownerToken, body: { name: 'Missing' } })).status, 404);
    assert.equal((await api('DELETE', `${route}/${poisoned.body.id}`, { token: dm.token })).status, 200);
    assert.equal((await api('DELETE', `${route}/${exhausted.body.id}`, { token: ownerToken })).status, 200);
    assert.equal((await post({ condition_id: 'srd:condition:exhaustion', level: 2 })).status, 201);
    assert.equal((await api('POST', route, { token: dm.token, body: { name: 'DM effect' } })).status, 201);
    assert.equal((await api('PUT', `${route}/${own.body.id}`, { token: dm.token, body: { condition_id: 'srd:condition:blinded' } })).status, 200);
});

// TASK-066: Save & Level Up uses these same create/context/advance requests.
test('player-owned adjusted Rogue survives creation and advancement by owner and DM', async () => {
    const registered = await api('POST', '/api/auth/register', { body: { username: 'skill-owner', password: 'testpass123' } });
    assert.equal(registered.status, 201);
    const campaignId = dm.campaign?.id ?? dm.id;
    db.prepare('INSERT INTO campaign_members (campaign_id, user_id, role) VALUES (?, ?, ?)').run(campaignId, registered.body.user.id, 'player');
    const switched = await api('POST', '/api/auth/campaigns/switch', {
        token: registered.body.token, body: { campaign_id: campaignId }
    });
    assert.equal(switched.status, 200);
    const token = switched.body.token;
    const build = { ...fighterBuild(), classId: 'srd:class:rogue', selections: {},
        skillAdjustments: { add: ['srd:skill:arcana'], remove: ['srd:skill:athletics'] } };
    build.selections['srd:class:rogue/srd:choice:rogue-1-expertise'] = ['srd:expertise:arcana', 'srd:expertise:intimidation'];
    for (let pass = 0; pass < 30; pass++) {
        const evaluated = rules.evaluateBuild(pack, build);
        const missing = evaluated.errors.find(e => e.code === 'missing_choice');
        if (!missing) { assert.deepEqual(evaluated.errors, []); break; }
        const choice = evaluated.instances.find(i => i.instanceId === missing.choiceId);
        build.selections[choice.instanceId] = choice.options.filter(o => o.available).slice(0, choice.count).map(o => o.id);
    }
    const beforeInvalidCreate = db.prepare('SELECT * FROM character_extension_data').all();
    const characterCount = db.prepare('SELECT COUNT(*) AS n FROM characters').get().n;
    const droppedExpertise = structuredClone(build);
    droppedExpertise.skillAdjustments.remove.push('srd:skill:intimidation');
    const invalidCreate = await api('POST', '/api/characters', { token, body: { name: 'Invalid Expertise', dnd5e_build: droppedExpertise } });
    assert.equal(invalidCreate.status, 400, JSON.stringify(invalidCreate.body));
    assert.equal(invalidCreate.body.choiceId, 'srd:class:rogue/srd:choice:rogue-1-expertise');
    assert.equal(db.prepare('SELECT COUNT(*) AS n FROM characters').get().n, characterCount);
    assert.deepEqual(db.prepare('SELECT * FROM character_extension_data').all(), beforeInvalidCreate);
    const created = await api('POST', '/api/characters', { token, body: { name: 'Adjusted Rogue', dnd5e_build: build } });
    assert.equal(created.status, 201, JSON.stringify(created.body));
    const id = created.body.id;
    assert.equal(document(id).sheet.skill_arcana, 2);
    assert.equal(Number(document(id).sheet.skill_athletics) || 0, 0);
    const beforeInvalid = document(id);
    const invalid = await api('POST', `/api/characters/${id}/level-up`, { token, body: {
        version: 1, expectedLevel: 1, contentRevision: revision, selections: {},
        skillAdjustments: { add: ['srd:skill:athletics'], remove: [] }
    } });
    assert.equal(invalid.status, 400, 'level-up cannot redefine level-1 adjustments');
    assert.deepEqual(document(id), beforeInvalid);
    const levels = [];
    for (const actor of [token, dm.token]) {
        const context = await api('GET', `/api/characters/${id}/level-up`, { token: actor });
        assert.equal(context.status, 200);
        assert.deepEqual(context.body.build.skillAdjustments, build.skillAdjustments);
        const advanced = await levelUpOnce(actor, id);
        levels.push({ selections: advanced.selections });
        assert.equal(document(id).sheet.skill_arcana, 2);
        assert.equal(Number(document(id).sheet.skill_athletics) || 0, 0);
        assert.deepEqual(document(id).build.skillAdjustments, build.skillAdjustments);
    }
    const replay = rules.persistenceFor(pack, rules.evaluateBuild(pack, { ...build, levels }).result);
    assert.deepEqual(document(id).build.expertise, replay.build.expertise);
    assert.equal(document(id).sheet.max_hp, replay.sheet.max_hp);
});

test('a recorded build predating skillAdjustments still levels up', async () => {
    const created = await api('POST', '/api/characters', { token: dm.token, body: { name: 'Old recorded build', dnd5e_build: fighterBuild() } });
    assert.equal(created.status, 201);
    const id = created.body.id;
    const stored = document(id);
    delete stored.build.skillAdjustments;
    db.prepare("UPDATE character_extension_data SET data = ? WHERE character_id = ? AND namespace = 'system:dnd5e'").run(JSON.stringify(stored), id);
    const advanced = await levelUpOnce(dm.token, id);
    assert.equal(advanced.character.level, 2);
    assert.equal(document(id).sheet.skill_athletics, 1);
});
