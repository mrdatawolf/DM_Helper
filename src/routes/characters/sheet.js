// The filled D&D 5E character sheet (CONTRACT-006, TASK-060). Read-only:
// filling the sheet never writes. The browser renders the result; the same
// fill (public/js/dnd5e-sheet-fill.js) runs here with the content pack and the
// universe tables, which the browser does not have.
const express = require('express');
const router = express.Router();
const { getDatabase } = require('../../database/connection');
const { asyncHandler } = require('../../middleware/errorHandler');
const { getSystemForCampaign } = require('../../systems/registry');
const { getUniverseForCampaign, hydrateCharacterForCampaign } = require('../../universes/registry');
const { packFor } = require('../../systems/dnd5e/build');
const { fillSheet } = require('../../../public/js/dnd5e-sheet-fill');

function universeData(db, universe, characterId) {
    if (!universe) return null;
    const data = { id: universe.id, flawTraitPairs: universe.content?.wizard?.FLAW_TRAIT_PAIRS || null };
    if (universe.id !== 'amber') return data;
    data.pool = db.prepare('SELECT available_points, spent_points FROM claim_point_pools WHERE character_id = ?').get(characterId) || null;
    data.claims = db.prepare('SELECT attribute_name, points_spent FROM attribute_claims WHERE character_id = ?').all(characterId);
    data.progress = db.prepare(`
        SELECT cp.id, cp.session_id, cp.is_solo_session, cp.experience_gained, cp.feats_earned, cp.order_chaos_shift,
               cs.session_number
        FROM character_progress cp LEFT JOIN campaign_sessions cs ON cs.id = cp.session_id
        WHERE cp.character_id = ?
    `).all(characterId);
    data.claimHistory = db.prepare('SELECT session_id, points_change FROM claim_history WHERE character_id = ?').all(characterId);
    return data;
}

router.get('/:id/sheet', asyncHandler((req, res) => {
    const db = getDatabase();
    const system = getSystemForCampaign(db, req.campaign.id);
    if (system.id !== 'dnd5e') {
        return res.status(400).json({ error: 'This sheet is only available for D&D 5e characters.', code: 'unsupported_system' });
    }
    const row = db.prepare(`
        SELECT c.*, so.name AS shadow_origin_name, cs.name AS current_shadow_name, u.username AS owner_username
        FROM characters c
        LEFT JOIN users u ON c.user_id = u.id
        LEFT JOIN shadows so ON c.shadow_origin_id = so.id
        LEFT JOIN shadows cs ON c.current_shadow_id = cs.id
        WHERE c.id = ?
    `).get(req.params.id);
    const universe = getUniverseForCampaign(db, req.campaign.id);
    const character = hydrateCharacterForCampaign(db, req.campaign.id, system.sheet.hydrateCharacter(db, row, system));
    const document = system.sheet.readDocument(db, row.id);
    const pack = packFor(universe);
    const filled = fillSheet({ character, document, pack, universe: universeData(db, universe, row.id) });
    res.json({ character, ...filled, conditionOptions: pack.options
        .filter(option => option.kind === 'condition')
        .map(({ id, name, summary }) => ({ id, name, summary })) });
}));

module.exports = router;
