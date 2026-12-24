const express = require('express');
const fs = require('fs');
const { systems } = require('../systems/registry');
const { universes } = require('../universes/registry');

const router = express.Router();
const registries = new Map([['system', systems], ['universe', universes]]);

router.get('/', (req, res) => {
    const guides = [];
    for (const [kind, registry] of registries) {
        for (const [id, plugin] of registry) {
            if (plugin.content?.guidePath) guides.push({ kind, id, name: plugin.label });
        }
    }
    res.json(guides);
});

router.get('/:kind/:id', (req, res) => {
    const guidePath = registries.get(req.params.kind)?.get(req.params.id)?.content?.guidePath;
    if (!guidePath) return res.status(404).json({ error: 'Player guide not found' });
    // The path comes exclusively from a registered plugin, never from the request.
    res.type('text/markdown').send(fs.readFileSync(guidePath, 'utf8'));
});

module.exports = router;
