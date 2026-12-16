// The original table allowed a single row (CHECK(id = 1)), so only one campaign
// could ever store a grand narrative. Rebuild it with one row per campaign.
// Nothing references grand_narrative, so the rebuild needs no foreign-key pause.
function up(db) {
    const sql = db.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'grand_narrative'").get()?.sql || '';
    if (!/CHECK\s*\(\s*id\s*=\s*1\s*\)/i.test(sql)) return;

    db.exec(`
        CREATE TABLE grand_narrative_campaign_migration (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            campaign_id INTEGER NOT NULL UNIQUE REFERENCES campaigns(id) ON DELETE CASCADE,
            title       TEXT DEFAULT 'The Grand Narrative',
            summary     TEXT,
            factions    TEXT,
            dm_notes    TEXT,
            updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP
        );
        INSERT INTO grand_narrative_campaign_migration
            (id, campaign_id, title, summary, factions, dm_notes, updated_at)
        SELECT id, COALESCE(campaign_id, 1), title, summary, factions, dm_notes, updated_at
        FROM grand_narrative;
        DROP TABLE grand_narrative;
        ALTER TABLE grand_narrative_campaign_migration RENAME TO grand_narrative;
    `);
}

module.exports = { up };
