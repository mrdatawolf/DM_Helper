const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');
const { getDatabase } = require('../database/connection');
const { authenticate, isDMOrAdmin, requireCampaignMembership } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');
const { buildUpdateQuery } = require('../utils/buildUpdateQuery');
const { getUniverseForCampaign, hydrateCharacterForCampaign } = require('../universes/registry');

const LORE_DIR = path.join(__dirname, '..', '..', 'Shadow Lore');

router.use(authenticate, requireCampaignMembership);

// Get a shadow's deep lore markdown, if a file matching its name exists
router.get('/:id/lore', asyncHandler((req, res) => {
    const db = getDatabase();
    const shadow = db.prepare('SELECT name FROM shadows WHERE id = ? AND campaign_id = ?')
        .get(req.params.id, req.campaign.id);
    if (!shadow) {
        return res.status(404).json({ error: 'Shadow not found' });
    }

    const lorePath = path.resolve(LORE_DIR, `${shadow.name}.md`);
    if (!lorePath.startsWith(LORE_DIR) || !fs.existsSync(lorePath)) {
        return res.status(404).json({ error: 'No lore file for this shadow' });
    }

    const content = fs.readFileSync(lorePath, 'utf8');
    res.json({ name: shadow.name, content });
}));

// Get all shadows
router.get('/', asyncHandler((req, res) => {
    const db = getDatabase();
    const startingOnly = req.query.startingOnly === 'true';
    const sql = startingOnly
        ? 'SELECT * FROM shadows WHERE campaign_id = ? AND is_starting_shadow = 1 AND is_spoiler = 0 ORDER BY name'
        : 'SELECT * FROM shadows WHERE campaign_id = ? ORDER BY name';
    const shadows = db.prepare(sql)
        .all(req.campaign.id);
    res.json(shadows);
}));

// The shadow fields the player-facing cards show.
const PLAYER_SHADOW_FIELDS = ['id', 'name', 'description', 'order_level', 'chaos_level', 'dream_level',
    'pattern_influence', 'corruption_status', 'is_starting_shadow', 'is_spoiler'];
const playerShadowColumns = PLAYER_SHADOW_FIELDS.map(field => `s.${field}`).join(', ');

/** The campaign's character if this user may see its shadows; otherwise sends the error and returns null. */
function requireViewableCharacter(req, res, db) {
    const character = db.prepare(`
        SELECT c.*
        FROM characters c
        JOIN campaign_characters cc ON cc.character_id = c.id
        WHERE c.id = ? AND cc.campaign_id = ?
    `).get(parseInt(req.params.characterId, 10), req.campaign.id);
    if (!character) {
        res.status(404).json({ error: 'Character not found' });
        return null;
    }
    if (character.user_id !== req.user.userId && !isDMOrAdmin(req.user)) {
        res.status(403).json({ error: 'Access denied' });
        return null;
    }
    return character;
}

// Only counts completed or in-progress sessions — enough time to truly feel the world.
function visitedShadows(db, characterId, campaignId) {
    return db.prepare(`
        SELECT
            ${playerShadowColumns},
            COUNT(DISTINCT cp.session_id)  AS visit_count,
            MIN(cs.session_date)           AS first_visit_date,
            MAX(cs.session_date)           AS last_visit_date,
            MIN(cs.session_number)         AS first_session_number,
            MAX(cs.session_number)         AS last_session_number
        FROM shadows s
        JOIN character_progress cp ON cp.shadow_id = s.id
        JOIN campaign_sessions cs  ON cs.id = cp.session_id
        WHERE cp.character_id = ?
          AND cp.campaign_id = ?
          AND s.campaign_id = ?
          AND cs.campaign_id = ?
          AND cs.session_status IN ('completed', 'in-progress')
        GROUP BY s.id
        ORDER BY MIN(cs.session_date) ASC
    `).all(characterId, campaignId, campaignId, campaignId);
}

// Shadows a character has visited (player-facing)
router.get('/character/:characterId/visited', asyncHandler((req, res) => {
    const db = getDatabase();
    const character = requireViewableCharacter(req, res, db);
    if (!character) return;
    res.json(visitedShadows(db, character.id, req.campaign.id));
}));

// Everything the Known Shadows tab shows: home, current location and visited.
// Each shadow appears once; home wins over current, and both over visited.
router.get('/character/:characterId/known', asyncHandler((req, res) => {
    const db = getDatabase();
    const character = requireViewableCharacter(req, res, db);
    if (!character) return;

    const find = id => (id == null ? null : db.prepare(
        `SELECT ${playerShadowColumns} FROM shadows s WHERE s.id = ? AND s.campaign_id = ?`
    ).get(id, req.campaign.id) || null);
    // The universe document holds the home shadow; the legacy column can be empty.
    const { shadow_origin_id: homeId, current_shadow_id: hereId } = hydrateCharacterForCampaign(db, req.campaign.id, character);
    const home = find(homeId);
    const here = find(hereId);
    const current = here && here.id !== home?.id ? here : null;
    const pinned = [home?.id, current?.id];
    const visited = visitedShadows(db, character.id, req.campaign.id)
        .filter(shadow => !pinned.includes(shadow.id));

    res.json({ home, current, visited });
}));

// Get single shadow by ID
router.get('/:id', asyncHandler((req, res) => {
    const db = getDatabase();
    const shadow = db.prepare('SELECT * FROM shadows WHERE id = ? AND campaign_id = ?')
        .get(req.params.id, req.campaign.id);

    if (!shadow) {
        return res.status(404).json({ error: 'Shadow not found' });
    }

    // Get characters currently in this shadow
    const characters = db.prepare(`
        SELECT c.id, c.name, c.player_name, c.species, c.class_type, c.level
        FROM characters c
        JOIN campaign_characters cc ON cc.character_id = c.id
        WHERE cc.current_shadow_id = ? AND cc.campaign_id = ?
    `).all(req.params.id, req.campaign.id);

    // Get NPCs in this shadow
    const npcs = db.prepare(`
        SELECT * FROM npcs WHERE shadow_id = ? AND campaign_id = ?
    `).all(req.params.id, req.campaign.id);

    res.json({
        ...shadow,
        characters,
        npcs
    });
}));

// Create new shadow (players may create one for their home shadow)
router.post('/', asyncHandler((req, res) => {
    const db = getDatabase();
    const {
        name,
        description = '',
        order_level = 50,
        chaos_level = 50,
        dream_level = 0,
        pattern_influence = 'None',
        corruption_status = '',
        is_starting_shadow = 0
    } = req.body;

    if (!name) {
        return res.status(400).json({ error: 'Shadow name is required' });
    }
    getUniverseForCampaign(db, req.campaign.id)?.shadows?.validate(req.body);

    const stmt = db.prepare(`
        INSERT INTO shadows (name, description, order_level, chaos_level, dream_level, pattern_influence, corruption_status, is_starting_shadow, created_by, campaign_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(name, description, order_level, chaos_level, dream_level, pattern_influence, corruption_status, is_starting_shadow ? 1 : 0, req.user.userId, req.campaign.id);
    const newShadow = db.prepare('SELECT * FROM shadows WHERE id = ? AND campaign_id = ?')
        .get(result.lastInsertRowid, req.campaign.id);

    res.status(201).json(newShadow);
}));

// Update shadow
router.put('/:id', asyncHandler((req, res) => {
    const db = getDatabase();
    const shadowId = req.params.id;

    const existing = db.prepare('SELECT id, created_by, campaign_id FROM shadows WHERE id = ? AND campaign_id = ?')
        .get(shadowId, req.campaign.id);
    if (!existing) {
        return res.status(404).json({ error: 'Shadow not found' });
    }

    if (existing.created_by !== req.user.userId && !req.user.isSuperAdmin) {
        return res.status(403).json({ error: 'Only this shadow\'s creator or a super admin can edit it' });
    }

    const allowedFields = ['name', 'description', 'order_level', 'chaos_level', 'dream_level', 'pattern_influence', 'corruption_status', 'is_starting_shadow', 'is_spoiler'];
    getUniverseForCampaign(db, existing.campaign_id)?.shadows?.validate(req.body);

    const query = buildUpdateQuery('shadows', allowedFields, req.body, shadowId);
    if (!query) {
        return res.status(400).json({ error: 'No valid fields to update' });
    }

    db.prepare(query.sql.replace('WHERE id = ?', 'WHERE id = ? AND campaign_id = ?'))
        .run(...query.values, req.campaign.id);

    const updated = db.prepare('SELECT * FROM shadows WHERE id = ? AND campaign_id = ?')
        .get(shadowId, req.campaign.id);
    res.json(updated);
}));

// Delete shadow
router.delete('/:id', asyncHandler((req, res) => {
    const db = getDatabase();

    const existing = db.prepare('SELECT id, created_by FROM shadows WHERE id = ? AND campaign_id = ?')
        .get(req.params.id, req.campaign.id);
    if (!existing) {
        return res.status(404).json({ error: 'Shadow not found' });
    }

    if (existing.created_by !== req.user.userId && !req.user.isSuperAdmin) {
        return res.status(403).json({ error: 'Only this shadow\'s creator or a super admin can delete it' });
    }

    const result = db.transaction(() => {
        // The unused characters.current_shadow_id can still point here and would
        // block the delete. Real locations are cleared by the campaign link.
        db.prepare('UPDATE characters SET current_shadow_id = NULL WHERE current_shadow_id = ?').run(existing.id);
        return db.prepare('DELETE FROM shadows WHERE id = ? AND campaign_id = ?')
            .run(req.params.id, req.campaign.id);
    })();

    if (result.changes === 0) {
        return res.status(404).json({ error: 'Shadow not found' });
    }

    res.json({ message: 'Shadow deleted successfully' });
}));

module.exports = router;
