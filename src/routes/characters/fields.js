// Columns a client may set via PUT /api/characters/:id. Pulled out of
// index.js purely to keep that file's actual route logic readable — this
// array carries no behavior of its own. The current location is not here: it is
// saved to the campaign link (src/utils/characterLocation.js).
const UNIVERSAL_CHARACTER_UPDATE_FIELDS = [
    // Basic Info
    'name', 'player_name', 'species', 'class_type', 'subclass', 'level', 'background', 'alignment', 'size',

    // Character Details
    'languages', 'appearance', 'personality', 'backstory', 'character_notes',
    'age', 'height', 'weight', 'eyes', 'skin', 'hair', 'desires', 'fears',
    'allies_organizations',

    // Other
    'feat_pool', 'total_feats_earned', 'experience_points', 'points_to_next_level',
    'current_story_timestamp', 'is_active'
];

module.exports = { UNIVERSAL_CHARACTER_UPDATE_FIELDS };
