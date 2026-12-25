// TASK-053: creating characters from structured builds (CONTRACT-005).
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
const { percentileFromScore } = require('../public/js/ability-conversion');

let server;
let base;
let player;
let homebrew;
let dmUserId;
let revision;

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

function build(overrides = {}) {
    return {
        version: 1, contentRevision: revision,
        classId: 'srd:class:wizard', backgroundId: 'srd:background:sage', speciesId: HUMAN,
        baseScores: { STR: 8, DEX: 14, CON: 13, INT: 15, WIS: 12, CHA: 10 },
        backgroundIncreases: { INT: 2, WIS: 1 },
        selections: {
            [`${SAGE_MI}/srd:choice:magic-initiate-casting-ability`]: ['srd:ability:int'],
            [`${HUMAN}/srd:choice:human-size`]: ['srd:size:medium'],
            [`${HUMAN}/srd:choice:human-skillful`]: ['srd:skill:perception'],
            [`${HUMAN}/srd:choice:human-versatile`]: ['srd:feat:skilled'],
            [`${HUMAN}/srd:choice:human-versatile=srd:feat:skilled/srd:choice:skilled-proficiencies`]:
                ['srd:skill:insight', 'srd:skill:stealth', 'srd:tool:thieves-tools'],
            'origin/srd:choice:origin-languages': ['srd:language:elvish', 'srd:language:dwarvish'],
            'srd:class:wizard/srd:choice:wizard-skill-proficiencies': ['srd:skill:investigation', 'srd:skill:medicine'],
            'srd:class:wizard/srd:choice:wizard-1-spellbook': ['srd:spell:magic-missile', 'srd:spell:shield', 'srd:spell:mage-armor',
                'srd:spell:detect-magic', 'srd:spell:sleep', 'srd:spell:feather-fall'],
            'srd:class:wizard/srd:choice:wizard-1-prepared-spells': ['srd:spell:magic-missile', 'srd:spell:shield', 'srd:spell:mage-armor', 'srd:spell:sleep'],
            'srd:class:wizard/srd:choice:wizard-1-cantrips': ['srd:spell:fire-bolt', 'srd:spell:mage-hand', 'srd:spell:light'],
            [`${SAGE_MI}/srd:choice:magic-initiate-wizard-cantrips`]: ['srd:spell:prestidigitation', 'srd:spell:minor-illusion'],
            [`${SAGE_MI}/srd:choice:magic-initiate-wizard-level-1-spell`]: ['srd:spell:find-familiar']
        },
        ...overrides
    };
}

const amberFlat = {
    order_chaos_value: 50, blood_purity: 'None', pattern_imprint: 0,
    logrus_imprint: null, broken_imprint: 0, shadow_origin_id: null
};

function characterCount() {
    return db.prepare('SELECT count(*) AS count FROM characters').get().count;
}

function extension(characterId, namespace) {
    return JSON.parse(db.prepare('SELECT data FROM character_extension_data WHERE character_id = ? AND namespace = ?')
        .get(characterId, namespace).data);
}

async function rejected(token, body, expected, method = 'POST', route = '/api/characters') {
    const before = characterCount();
    const res = await api(method, route, { token, body });
    assert.strictEqual(res.status, expected.status || 400, JSON.stringify(res.body));
    for (const [key, value] of Object.entries(expected)) {
        if (key !== 'status') assert.strictEqual(res.body[key], value, `${key} in ${JSON.stringify(res.body)}`);
    }
    assert.strictEqual(characterCount(), before, 'a failed submission writes nothing');
    return res.body;
}

test('setup: a player in the Amber campaign and a DM-run campaign with no universe', async () => {
    const registered = await api('POST', '/api/auth/register', { body: { username: 'builder', password: 'testpass123' } });
    assert.strictEqual(registered.status, 201);
    player = registered.body;
    await api('POST', '/api/auth/register', { body: { username: 'buildmaster', password: 'testpass123' } });
    db.prepare("UPDATE users SET is_dm = 1 WHERE username = 'buildmaster'").run();
    const login = await api('POST', '/api/auth/login', { body: { username: 'buildmaster', password: 'testpass123' } });
    dmUserId = login.body.user.id;
    const created = await api('POST', '/api/auth/campaigns', {
        token: login.body.token, body: { name: 'Build Homebrew', system_id: 'dnd5e', universe_id: null }
    });
    assert.strictEqual(created.status, 201, JSON.stringify(created.body));
    homebrew = created.body;
});

test('content endpoints name the structured fields and serve the build pack', async () => {
    const systemContent = await api('GET', '/api/system/content/wizard', { token: homebrew.token });
    assert.deepStrictEqual(systemContent.body.submission.fields, ['dnd5e_build']);
    assert.ok(systemContent.body.submission.derivedFields.includes('intelligence'));
    assert.ok(Array.isArray(systemContent.body.CLASSES_5E), 'legacy wizard content is still served');
    const universeContent = await api('GET', '/api/universe/content/wizard', { token: player.token });
    assert.deepStrictEqual(universeContent.body.submission.fields, ['amber_build']);
    const pack = await api('GET', '/api/system/content/build-pack', { token: homebrew.token });
    assert.strictEqual(pack.status, 200);
    revision = pack.body.contentRevision;
    assert.ok(revision);
    assert.ok(pack.body.backgrounds.some(entry => entry.id === 'srd:background:sage'));
    const missile = pack.body.spells.find(spell => spell.id === 'srd:spell:magic-missile');
    assert.deepStrictEqual([missile.level, missile.school], [1, 'Evocation'], 'spells are served for the spell step');
    assert.ok(missile.description.length <= 220, 'spells carry a short summary, not their full text');
    assert.ok(pack.body.classes.every(cls => cls.progression.length === 1 && cls.progression[0].level === 1),
        'only the level-1 progression row is sent');
});

test('the Human Sage Wizard is created from its build with no universe (CONTRACT-005 example)', async () => {
    const res = await api('POST', '/api/characters', {
        token: homebrew.token, body: { name: 'Elowen', backstory: 'A sage from the river towns.', dnd5e_build: build() }
    });
    assert.strictEqual(res.status, 201, JSON.stringify(res.body));
    const character = res.body;
    assert.deepStrictEqual(
        [character.species, character.class_type, character.background, character.size, character.level],
        ['Human', 'Wizard', 'Sage', 'Medium', 1]);
    assert.strictEqual(character.languages, 'Common, Elvish, Dwarvish');
    assert.strictEqual(character.intelligence, percentileFromScore(17));
    assert.strictEqual(character.wisdom, percentileFromScore(13));
    assert.strictEqual(character.max_hp, 7);
    assert.strictEqual(character.current_hp, 7);
    assert.strictEqual(character.hit_dice_total, '1d6');
    assert.strictEqual(character.skill_arcana, 1);
    assert.strictEqual(character.skill_perception, 1);
    assert.strictEqual(character.skill_religion, 0);
    assert.strictEqual(character.tools_proficiency, 'Calligrapher’s Supplies, Thieves’ Tools');
    assert.ok(!('order_chaos_value' in character), 'no Amber fields without a universe');

    const document = extension(character.id, 'system:dnd5e');
    assert.deepStrictEqual(document.feats.map(row => [row.id, row.feat_name, row.source]),
        [[1, 'Magic Initiate', 'Sage'], [2, 'Skilled', 'Human (Versatile)']]);
    assert.strictEqual(document.build.classId, 'srd:class:wizard');
    assert.strictEqual(document.build.contentRevision, revision);
    assert.strictEqual(character.spellcasting_ability, 'INT');
    assert.strictEqual(character.spell_slots_1_total, 2);
    assert.strictEqual(character.spell_slots_1_expended, 0);
    assert.strictEqual(document.spells.length, 12);
    assert.ok(document.spells.every((row, index) => row.id === index + 1 && row.character_id === character.id));
    assert.deepStrictEqual(document.spells.filter(row => !row.is_prepared).map(row => row.spell_name).sort(), ['Detect Magic', 'Feather Fall']);
    const spells = await api('GET', `/api/characters/${character.id}`, { token: homebrew.token });
    assert.ok((spells.body.spells || []).some(row => row.spell_name === 'Find Familiar'), 'the sheet reads the created spells');
    assert.deepStrictEqual(document.build.universeModifiers, { STR: 0, DEX: 0, CON: 0, INT: 0, WIS: 0, CHA: 0 });
    assert.strictEqual(document.build.history[0].actorUserId, dmUserId);
    assert.strictEqual(character.user_id, dmUserId);
    assert.strictEqual(db.prepare("SELECT count(*) count FROM character_extension_data WHERE character_id = ? AND namespace = 'universe:amber'")
        .get(character.id).count, 0);
});

test('a derived flat field next to the build is rejected even when it matches (decision 1)', async () => {
    await rejected(homebrew.token, { name: 'Elowen', intelligence: 17, dnd5e_build: build() },
        { code: 'derived_field', field: 'intelligence' });
    await rejected(homebrew.token, { name: 'Elowen', species: 'Human', dnd5e_build: build() },
        { code: 'derived_field', field: 'species' });
    await rejected(homebrew.token, { name: 'Elowen', max_hp: 99, dnd5e_build: build() },
        { code: 'derived_field', field: 'max_hp' });
});

test('undeclared structured fields and unknown keys are rejected', async () => {
    await rejected(homebrew.token, { name: 'Elowen', dnd5e_build: build(), amber_build: { version: 1 } },
        { code: 'undeclared_field', field: 'amber_build' });
    await rejected(homebrew.token, { name: 'Elowen', dnd5e_build: build(), custom_build: {} },
        { code: 'undeclared_field', field: 'custom_build' });
    await rejected(homebrew.token, { name: 'Elowen', dnd5e_build: { ...build(), finalScores: { INT: 20 } } },
        { code: 'unknown_key', field: 'dnd5e_build', choiceId: 'finalScores' });
    await rejected(homebrew.token, { name: 'Elowen', dnd5e_build: build({ baseScores: { STR: 8, DEX: 14, CON: 13, INT: 15, WIS: 12, CHA: 10, LUCK: 18 } }) },
        { code: 'unknown_key', choiceId: 'baseScores' });
});

test('forged or invalid choices are rejected with the choice that needs repair', async () => {
    const forged = build();
    forged.selections[`${HUMAN}/srd:choice:human-skillful`] = ['srd:skill:perception', 'srd:skill:nature'];
    await rejected(homebrew.token, { name: 'Elowen', dnd5e_build: forged }, {
        code: 'choice_count', field: 'dnd5e_build', choiceId: `${HUMAN}/srd:choice:human-skillful`,
        error: 'Choose exactly 1 distinct option for Skillful.'
    });
    await rejected(homebrew.token, { name: 'Elowen', dnd5e_build: build({ classId: 'srd:class:archmage' }) },
        { code: 'unknown_id', choiceId: 'classId' });
    await rejected(homebrew.token, { name: 'Elowen', dnd5e_build: build({ baseScores: { STR: 15, DEX: 15, CON: 15, INT: 15, WIS: 15, CHA: 15 } }) },
        { code: 'invalid_scores', choiceId: 'baseScores' });
    await rejected(homebrew.token, { name: 'Elowen', dnd5e_build: build({ contentRevision: 'old' }) },
        { code: 'stale_content', choiceId: 'contentRevision' });
    await rejected(homebrew.token, { dnd5e_build: build() }, { code: 'missing_field', field: 'name' });
});

test('spells come only from the build: off-list picks are rejected and sent spell rows are ignored', async () => {
    const cantrips = 'srd:class:wizard/srd:choice:wizard-1-cantrips';
    const prepared = 'srd:class:wizard/srd:choice:wizard-1-prepared-spells';
    const offList = build();
    offList.selections[cantrips] = ['srd:spell:fire-bolt', 'srd:spell:mage-hand', 'srd:spell:sacred-flame'];
    await rejected(homebrew.token, { name: 'Elowen', dnd5e_build: offList },
        { code: 'ineligible_option', choiceId: cantrips, error: 'Sacred Flame is not available for Cantrips.' });
    const tooFew = build();
    tooFew.selections[cantrips] = ['srd:spell:fire-bolt', 'srd:spell:mage-hand'];
    await rejected(homebrew.token, { name: 'Elowen', dnd5e_build: tooFew }, { code: 'choice_count', choiceId: cantrips });
    const notInBook = build();
    notInBook.selections[prepared] = ['srd:spell:magic-missile', 'srd:spell:shield', 'srd:spell:mage-armor', 'srd:spell:thunderwave'];
    await rejected(homebrew.token, { name: 'Elowen', dnd5e_build: notInBook },
        { code: 'ineligible_option', choiceId: prepared, error: 'Thunderwave is not available for Prepared Spells.' });

    const res = await api('POST', '/api/characters', {
        token: homebrew.token,
        body: { name: 'Elowen', dnd5e_build: build(), spells: [{ spell_name: 'Wish', spell_level: 9 }], spellcasting_ability: 'CHA' }
    });
    assert.strictEqual(res.status, 201, JSON.stringify(res.body));
    const document = extension(res.body.id, 'system:dnd5e');
    assert.ok(!document.spells.some(row => row.spell_name === 'Wish'), 'client-sent spell rows are not authoritative');
    assert.strictEqual(res.body.spellcasting_ability, 'INT');
});

test('PUT does not accept structured fields', async () => {
    const created = await api('POST', '/api/characters', { token: homebrew.token, body: { name: 'Second', dnd5e_build: build() } });
    assert.strictEqual(created.status, 201);
    const res = await api('PUT', `/api/characters/${created.body.id}`, { token: homebrew.token, body: { dnd5e_build: build() } });
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.body.field, 'dnd5e_build');
});

test('the same build with Amber stacks the universe modifiers after the D&D caps', async () => {
    const res = await api('POST', '/api/characters', {
        token: player.token,
        body: { name: 'Elowen of Amber', ...amberFlat, amber_build: { version: 1, noImprintBonus: 'INT', penaltyShift: null, penaltyJustification: null }, dnd5e_build: build() }
    });
    assert.strictEqual(res.status, 201, JSON.stringify(res.body));
    assert.strictEqual(res.body.strength, percentileFromScore(9));
    assert.strictEqual(res.body.intelligence, percentileFromScore(18));
    assert.strictEqual(res.body.max_hp, 7);
    assert.strictEqual(res.body.blood_purity, 'None');
    const amber = extension(res.body.id, 'universe:amber');
    assert.deepStrictEqual(amber.build, { version: 1, noImprintBonus: 'INT', penaltyShift: null, penaltyJustification: null });
    assert.deepStrictEqual(extension(res.body.id, 'system:dnd5e').build.universeModifiers,
        { STR: 1, DEX: 0, CON: 0, INT: 1, WIS: 0, CHA: 0 });
});

test('inconsistent amber_build values are rejected on the amber_build field', async () => {
    const amber = overrides => ({ version: 1, noImprintBonus: null, penaltyShift: null, penaltyJustification: null, ...overrides });
    await rejected(player.token, { name: 'X', ...amberFlat, amber_build: amber(), dnd5e_build: build() },
        { code: 'missing_choice', field: 'amber_build', error: 'Choose which stat receives your +1 bonus.' });
    await rejected(player.token, { name: 'X', ...amberFlat, pattern_imprint: 1, pattern_type: 'Pattern',
        amber_build: amber({ noImprintBonus: 'INT' }), dnd5e_build: build() }, { field: 'amber_build' });
    await rejected(player.token, { name: 'X', ...amberFlat, logrus_imprint: 'Advanced',
        amber_build: amber({ penaltyShift: 'STR' }), dnd5e_build: build() },
    { field: 'amber_build', error: 'Please provide a justification for your penalty shift.' });
    await rejected(player.token, { name: 'X', ...amberFlat, pattern_imprint: 1, pattern_type: 'Pattern',
        amber_build: amber({ penaltyShift: 'STR', penaltyJustification: 'Because' }), dnd5e_build: build() }, { field: 'amber_build' });
    await rejected(player.token, { name: 'X', ...amberFlat, amber_build: amber({ noImprintBonus: 'INT', bonus: 2 }), dnd5e_build: build() },
        { code: 'unknown_key', field: 'amber_build' });
    await rejected(player.token, { name: 'X', ...amberFlat, amber_build: amber({ noImprintBonus: 'INT' }) },
        { code: 'requires_system_build', field: 'amber_build' });
    // Leaving amber_build out would skip the Amber modifiers, Logrus penalties included.
    await rejected(player.token, { name: 'X', ...amberFlat, logrus_imprint: 'Master', dnd5e_build: build() },
        { code: 'missing_field', field: 'amber_build' });
});

test('a valid Logrus penalty shift is applied and stored with its justification', async () => {
    const res = await api('POST', '/api/characters', {
        token: player.token,
        body: { name: 'Shifted', ...amberFlat, logrus_imprint: 'Advanced',
            amber_build: { version: 1, noImprintBonus: null, penaltyShift: 'CHA', penaltyJustification: ' Raised among the Courts. ' },
            dnd5e_build: build() }
    });
    assert.strictEqual(res.status, 201, JSON.stringify(res.body));
    // Logrus Advanced: CON+1 STR+1 INT-1 WIS-1, shift moves one INT point to CHA; blood None: STR+1.
    assert.strictEqual(res.body.strength, percentileFromScore(10));
    assert.strictEqual(res.body.intelligence, percentileFromScore(17));
    assert.strictEqual(res.body.charisma, percentileFromScore(9));
    assert.strictEqual(res.body.max_hp, 8, 'CON 14 raises HP');
    assert.strictEqual(extension(res.body.id, 'universe:amber').build.penaltyJustification, 'Raised among the Courts.');
});

test('flat-field creation without a build still works as before', async () => {
    const res = await api('POST', '/api/characters', {
        token: homebrew.token, body: { name: 'Legacy', species: 'Human', class_type: 'Fighter', strength: 16, max_hp: 12, current_hp: 12 }
    });
    assert.strictEqual(res.status, 201, JSON.stringify(res.body));
    assert.strictEqual(res.body.max_hp, 12);
    assert.strictEqual(extension(res.body.id, 'system:dnd5e').build, undefined);
});

// TASK-066: these requests use the same resolved campaign build as creation above.
test('player and DM creation store freely adjusted skills, including species and feat skills', async () => {
    const skillAdjustments = { add: ['srd:skill:survival'], remove: ['srd:skill:arcana', 'srd:skill:perception', 'srd:skill:stealth'] };
    for (const [token, extra] of [[homebrew.token, {}], [player.token, { ...amberFlat, amber_build: { version: 1, noImprintBonus: 'INT', penaltyShift: null, penaltyJustification: null } }]]) {
        const created = await api('POST', '/api/characters', {
            token, body: { name: 'Adjusted skills', ...extra, dnd5e_build: build({ skillAdjustments }) }
        });
        assert.equal(created.status, 201, JSON.stringify(created.body));
        const stored = extension(created.body.id, 'system:dnd5e');
        assert.deepEqual(stored.build.skillAdjustments, skillAdjustments);
        assert.equal(stored.sheet.skill_survival, 1);
        for (const field of ['skill_arcana', 'skill_perception', 'skill_stealth']) assert.equal(Number(stored.sheet[field]) || 0, 0);
    }
});

test('invalid skill adjustments return 400 without writing character, extension or campaign records', async () => {
    const snapshot = () => ['characters', 'character_extension_data', 'campaign_characters', 'claim_point_pools']
        .map(table => db.prepare(`SELECT * FROM ${table}`).all());
    const before = snapshot();
    for (const skillAdjustments of [null, [], {}, { add: [], remove: 'stealth' },
        { add: ['srd:tool:dice'], remove: [] }, { add: ['srd:skill:unknown'], remove: [] },
        { add: ['srd:skill:survival', 'srd:skill:survival'], remove: [] },
        { add: [], remove: ['srd:skill:stealth', 'srd:skill:stealth'] },
        { add: ['srd:skill:survival'], remove: ['srd:skill:survival'] }]) {
        await rejected(homebrew.token, { name: 'Invalid adjustments', dnd5e_build: build({ skillAdjustments }) },
            { field: 'dnd5e_build', choiceId: 'skillAdjustments' });
        assert.deepEqual(snapshot(), before);
    }
});
