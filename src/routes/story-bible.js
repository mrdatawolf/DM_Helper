const express = require('express');
const router = express.Router();
const { getDatabase } = require('../database/connection');
const { authenticate, requireCampaignMembership } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');
const { allFiles, filesFor, isOwner } = require('../utils/storyBible');

// Rules (ADR-009): the campaign owner reads everything and decides who else may
// read each file. Nobody else, whatever their role, learns that a file exists
// unless it is shared with them.

router.use(authenticate, requireCampaignMembership);
router.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    req.isBibleOwner = isOwner(getDatabase(), req.campaign.id, req.user.userId);
    next();
});

function requireOwner(req, res, next) {
    if (req.isBibleOwner) return next();
    res.status(403).json({ error: 'Only the campaign owner can do this' });
}

function memberRow(campaignId, userId) {
    return getDatabase().prepare('SELECT user_id FROM campaign_members WHERE campaign_id = ? AND user_id = ?')
        .get(campaignId, userId);
}

const listing = files => files.map(({ file, title }) => ({ file, title }));

function sendFile(res, files, name) {
    const found = files.find(({ file }) => file === name);
    if (!found) return res.status(404).json({ error: 'Document not found' });
    res.json(found);
}

router.get('/', asyncHandler((req, res) => {
    const files = filesFor(getDatabase(), req.campaign.id, req.user.userId);
    res.json({ is_owner: req.isBibleOwner, files: listing(files) });
}));

router.get('/files/:file', asyncHandler((req, res) => {
    sendFile(res, filesFor(getDatabase(), req.campaign.id, req.user.userId), req.params.file);
}));

// "View as": the same access function, asked about somebody else.
router.param('userId', (req, res, next, value) => {
    if (!req.isBibleOwner) return requireOwner(req, res, next);
    if (!memberRow(req.campaign.id, Number(value))) return res.status(404).json({ error: 'Member not found' });
    next();
});

router.get('/as/:userId', requireOwner, asyncHandler((req, res) => {
    res.json({ files: listing(filesFor(getDatabase(), req.campaign.id, Number(req.params.userId))) });
}));

router.get('/as/:userId/files/:file', requireOwner, asyncHandler((req, res) => {
    sendFile(res, filesFor(getDatabase(), req.campaign.id, Number(req.params.userId)), req.params.file);
}));

// Shares for files that no longer exist are included, so they can be removed.
router.get('/shares', requireOwner, asyncHandler((req, res) => {
    const db = getDatabase();
    const present = new Set(allFiles(req.campaign.id).map(({ file }) => file));
    const members = db.prepare(`
        SELECT u.id, u.username FROM campaign_members cm JOIN users u ON u.id = cm.user_id
        WHERE cm.campaign_id = ? AND u.id != ? AND COALESCE(u.is_archived, 0) = 0
        ORDER BY u.username COLLATE NOCASE
    `).all(req.campaign.id, req.user.userId);
    const shares = db.prepare('SELECT file, user_id FROM story_bible_shares WHERE campaign_id = ? ORDER BY file, user_id')
        .all(req.campaign.id);
    res.json({
        members,
        shares,
        missing_files: [...new Set(shares.map(({ file }) => file))].filter(file => !present.has(file))
    });
}));

router.put('/shares', requireOwner, asyncHandler((req, res) => {
    const db = getDatabase();
    const { file, user_id, shared } = req.body || {};
    if (typeof file !== 'string' || !Number.isInteger(user_id) || typeof shared !== 'boolean') {
        return res.status(400).json({ error: 'file, user_id and shared are required' });
    }
    if (!shared) {
        db.prepare('DELETE FROM story_bible_shares WHERE campaign_id = ? AND file = ? AND user_id = ?')
            .run(req.campaign.id, file, user_id);
        return res.json({ file, user_id, shared });
    }
    if (!allFiles(req.campaign.id).some(item => item.file === file)) {
        return res.status(404).json({ error: 'Document not found' });
    }
    if (!memberRow(req.campaign.id, user_id)) {
        return res.status(400).json({ error: 'That person is not a member of this campaign' });
    }
    db.prepare('INSERT OR IGNORE INTO story_bible_shares (campaign_id, file, user_id) VALUES (?, ?, ?)')
        .run(req.campaign.id, file, user_id);
    res.json({ file, user_id, shared });
}));

// Removes every share left behind by a renamed or deleted file.
router.delete('/shares/:file', requireOwner, asyncHandler((req, res) => {
    getDatabase().prepare('DELETE FROM story_bible_shares WHERE campaign_id = ? AND file = ?')
        .run(req.campaign.id, req.params.file);
    res.json({ file: req.params.file });
}));

module.exports = router;
