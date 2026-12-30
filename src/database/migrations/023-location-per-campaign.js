// A character's current location belongs to its campaign link (ADR-005,
// TASK-069). The DM has been editing characters.current_shadow_id, so that value
// wins when it names a shadow in the link's campaign. The old column is left as
// it was and is no longer used.
function up(db) {
    db.prepare(`
        UPDATE campaign_characters SET current_shadow_id = (
            SELECT s.id FROM characters c
            JOIN shadows s ON s.id = c.current_shadow_id
            WHERE c.id = campaign_characters.character_id
              AND s.campaign_id = campaign_characters.campaign_id
        )
    `).run();
}

module.exports = { up };
