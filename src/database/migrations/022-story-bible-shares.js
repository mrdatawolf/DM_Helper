// Who may read each Story Bible file (ADR-009). The text itself stays in
// story_bible/. The link to campaign_members removes a person's shares when they
// leave the campaign or are deleted.
function up(db) {
    db.exec(`
        CREATE TABLE IF NOT EXISTS story_bible_shares (
            campaign_id INTEGER NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
            file        TEXT NOT NULL,
            user_id     INTEGER NOT NULL,
            created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (campaign_id, file, user_id),
            FOREIGN KEY (campaign_id, user_id)
                REFERENCES campaign_members(campaign_id, user_id) ON DELETE CASCADE
        );
    `);
}

module.exports = { up };
