// Sheet conditions are descriptive rows only; combatant conditions are separate.
const express = require('express');
const router = express.Router();
const { getDatabase } = require('../../database/connection');
const { authenticate } = require('../../middleware/auth');
const { asyncHandler } = require('../../middleware/errorHandler');
const { canModifyCharacter } = require('./shared');
const { packFor } = require('../../systems/dnd5e/build');
const resource = require('./system-resource');

const exhaustionId = 'srd:condition:exhaustion';
const fail = message => { throw Object.assign(new Error(message), { status: 400 }); };

function valuesOf(body, existing, rows) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) fail('Condition must be an object');
    const values = {};
    for (const key of ['condition_id', 'name', 'effect', 'until']) {
        const value = Object.hasOwn(body, key) ? body[key] : existing?.[key];
        if (value != null && typeof value !== 'string') fail(`${key} must be text`);
        values[key] = (value || '').trim();
    }
    if (values.condition_id) {
        const content = packFor(null).options.find(option => option.kind === 'condition' && option.id === values.condition_id);
        if (!content) fail('Unknown condition_id');
        values.name = content.name;
    } else if (!values.name) fail('Condition name is required');
    const level = Object.hasOwn(body, 'level') ? body.level : existing?.level;
    if (values.condition_id === exhaustionId) {
        if (!Number.isInteger(level) || level < 1 || level > 6) fail('Exhaustion level must be a whole number from 1 to 6');
        if (rows.some(row => row.condition_id === exhaustionId && row.id !== existing?.id)) fail('Exhaustion is already present; edit its level');
        values.level = level;
    } else {
        if (level !== null && level !== undefined && level !== '') fail('Only Exhaustion has a level');
        values.level = null;
    }
    return values;
}

// The parent router enforces campaign membership and character membership.
router.use('/:id/conditions', authenticate, asyncHandler((req, res, next) => {
    const db = getDatabase();
    const character = db.prepare('SELECT id, user_id FROM characters WHERE id = ?').get(req.params.id);
    if (!character) return res.status(404).json({ error: 'Character not found' });
    if (!canModifyCharacter(req.user, character)) return res.status(403).json({ error: 'You do not have permission to modify this character' });
    if (resource.activeSystem(req, db).id !== 'dnd5e') return res.status(400).json({ error: 'Conditions are only available for D&D 5e characters' });
    next();
}));

router.post('/:id/conditions', asyncHandler((req, res) => {
    const db = getDatabase();
    const values = valuesOf(req.body, null, resource.list(db, req, 'conditions'));
    res.status(201).json(resource.create(db, req, 'conditions', values));
}));

router.put('/:id/conditions/:conditionId', asyncHandler((req, res) => {
    const db = getDatabase();
    const rows = resource.list(db, req, 'conditions');
    const row = rows.find(item => String(item.id) === req.params.conditionId);
    if (!row) return res.status(404).json({ error: 'Condition not found' });
    res.json(resource.update(db, req, 'conditions', row.id, valuesOf(req.body, row, rows)));
}));

router.delete('/:id/conditions/:conditionId', asyncHandler((req, res) => {
    if (!resource.remove(getDatabase(), req, 'conditions', req.params.conditionId)) return res.status(404).json({ error: 'Condition not found' });
    res.json({ message: 'Condition deleted' });
}));

module.exports = router;
