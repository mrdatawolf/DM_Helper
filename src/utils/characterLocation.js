// Where a character is now. The campaign link holds it, so a character played in
// two campaigns has a location in each (TASK-069). characters.current_shadow_id
// is an unused leftover; withLocation() replaces it in everything sent out.
function withLocation(db, campaignId, character) {
    const link = db.prepare(`
        SELECT s.id, s.name FROM campaign_characters cc
        JOIN shadows s ON s.id = cc.current_shadow_id
        WHERE cc.campaign_id = ? AND cc.character_id = ?
    `).get(campaignId, character.id);
    return { ...character, current_shadow_id: link?.id ?? null, current_shadow_name: link?.name ?? null };
}

// Reads a location from a request: null clears it, otherwise it must be a shadow
// in this campaign.
function parseLocation(db, campaignId, value) {
    if (value === null || value === '') return null;
    const id = typeof value === 'number' || (typeof value === 'string' && /^\d+$/.test(value)) ? Number(value) : NaN;
    const found = Number.isInteger(id)
        && db.prepare('SELECT 1 FROM shadows WHERE id = ? AND campaign_id = ?').get(id, campaignId);
    if (!found) throw Object.assign(new Error('That location is not a shadow in this campaign'), { status: 400 });
    return id;
}

function saveLocation(db, campaignId, characterId, shadowId) {
    db.prepare('UPDATE campaign_characters SET current_shadow_id = ? WHERE campaign_id = ? AND character_id = ?')
        .run(shadowId, campaignId, characterId);
    db.prepare('UPDATE characters SET updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(characterId);
}

module.exports = { parseLocation, saveLocation, withLocation };
