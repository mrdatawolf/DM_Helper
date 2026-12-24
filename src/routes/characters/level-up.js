// Level-up routes for D&D characters (TASK-056, CONTRACT-004 "Advancement").
// Owner or DM, honor system (CONTRACT-004 Q7): no "level available" gate.
const express = require('express');
const router = express.Router();
const { getDatabase } = require('../../database/connection');
const { asyncHandler } = require('../../middleware/errorHandler');
const { canModifyCharacter } = require('./shared');
const { getSystemForCampaign } = require('../../systems/registry');
const { getUniverseForCampaign, hydrateCharacterForCampaign } = require('../../universes/registry');
const { SubmissionError } = require('../../systems/submission');
const levelUp = require('../../systems/dnd5e/level-up');

function load(req, res) {
    const db = getDatabase();
    const character = db.prepare('SELECT * FROM characters WHERE id = ?').get(req.params.id);
    const system = getSystemForCampaign(db, req.campaign.id);
    if (system.id !== 'dnd5e') {
        res.status(400).json({ error: 'Level-up is only available for D&D 5e characters.', code: 'unsupported_system' });
        return null;
    }
    return { db, character, system, universe: getUniverseForCampaign(db, req.campaign.id) };
}

function editable(req, res, loaded) {
    if (!canModifyCharacter(req.user, loaded.character)) {
        res.status(403).json({ error: 'You do not have permission to level up this character' });
        return false;
    }
    return true;
}

function sendError(res, error) {
    if (error instanceof SubmissionError) return res.status(error.status).json(error.toBody());
    throw error;
}

function hydrated(loaded) {
    const { db, system, character } = loaded;
    return system.sheet.hydrateSheet(db, db.prepare('SELECT * FROM characters WHERE id = ?').get(character.id), system);
}

router.get('/:id/level-up', asyncHandler((req, res) => {
    const loaded = load(req, res);
    if (!loaded || !editable(req, res, loaded)) return;
    res.json(levelUp.context(loaded.db, loaded.character, loaded.system, loaded.universe));
}));

router.post('/:id/level-up/confirm', asyncHandler((req, res) => {
    const loaded = load(req, res);
    if (!loaded || !editable(req, res, loaded)) return;
    try {
        res.json(levelUp.confirmLegacy(loaded.db, loaded.character, loaded.system, loaded.universe, req.body,
            { userId: req.user.userId, at: new Date().toISOString() }));
    } catch (error) {
        sendError(res, error);
    }
}));

router.post('/:id/level-up', asyncHandler((req, res) => {
    const loaded = load(req, res);
    if (!loaded || !editable(req, res, loaded)) return;
    try {
        levelUp.levelUp(loaded.db, loaded.character, loaded.system, loaded.universe, req.body,
            { userId: req.user.userId, at: new Date().toISOString() });
    } catch (error) {
        return sendError(res, error);
    }
    res.json(hydrateCharacterForCampaign(loaded.db, req.campaign.id, hydrated(loaded)));
}));

module.exports = router;
