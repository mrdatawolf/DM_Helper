const express = require('express');
const fs = require('fs');
const { authenticate, requireCampaignMembership } = require('../middleware/auth');
const { getSystemForCampaign } = require('../systems/registry');
const { getUniverseForCampaign } = require('../universes/registry');
const { getDatabase } = require('../database/connection');

const router = express.Router();

// Structured creation fields this plugin accepts, and the flat fields each
// replaces, so the browser can pass them through without a per-system list.
function submissionSummary(plugin) {
    const entries = Object.entries(plugin?.submission || {});
    return {
        fields: entries.map(([name]) => name),
        derivedFields: [...new Set(entries.flatMap(([, declaration]) => declaration.derivedFields || []))]
    };
}
router.use(authenticate, requireCampaignMembership);

router.get('/wizard', (req, res) => {
    const system = getSystemForCampaign(getDatabase(), req.campaign.id);
    if (!system?.content?.wizard) {
        return res.status(404).json({ error: 'No system wizard content is available for this campaign' });
    }
    res.json({ ...system.content.wizard, submission: submissionSummary(system) });
});

// The campaign's content pack as the character wizard needs it (CONTRACT-004).
router.get('/build-pack', (req, res) => {
    const db = getDatabase();
    const system = getSystemForCampaign(db, req.campaign.id);
    if (!system?.content?.wizardPack) {
        return res.status(404).json({ error: 'No character build content is available for this campaign' });
    }
    // ?levels=all adds every level, subclasses and Wild Shape beasts, for level-up.
    res.json(system.content.wizardPack(getUniverseForCampaign(db, req.campaign.id), { allLevels: req.query.levels === 'all' }));
});

router.get('/guide', (req, res) => {
    const system = getSystemForCampaign(getDatabase(), req.campaign.id);
    if (!system?.content?.guidePath) {
        return res.status(404).json({ error: 'No system player guide is available for this campaign' });
    }
    res.type('text/markdown').send(fs.readFileSync(system.content.guidePath, 'utf8'));
});

module.exports = router;
