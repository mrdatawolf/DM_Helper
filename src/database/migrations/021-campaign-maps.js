// Campaign maps and their marks (ADR-007). Links to story content are cleared,
// not cascaded, when that content is deleted, so maps and pins outlive it.
function up(db) {
    db.exec(`
        CREATE TABLE IF NOT EXISTS maps (
            id               INTEGER PRIMARY KEY AUTOINCREMENT,
            campaign_id      INTEGER NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
            name             TEXT NOT NULL,
            image_file       TEXT NOT NULL,
            image_type       TEXT NOT NULL,
            shadow_id        INTEGER REFERENCES shadows(id) ON DELETE SET NULL,
            arc_id           INTEGER REFERENCES story_arcs(id) ON DELETE SET NULL,
            chapter_id       INTEGER REFERENCES chapters(id) ON DELETE SET NULL,
            is_shared        INTEGER NOT NULL DEFAULT 0 CHECK(is_shared IN (0, 1)),
            players_can_mark INTEGER NOT NULL DEFAULT 0 CHECK(players_can_mark IN (0, 1)),
            created_by       INTEGER REFERENCES users(id) ON DELETE SET NULL,
            created_at       DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at       DATETIME DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_maps_campaign ON maps(campaign_id);

        CREATE TABLE IF NOT EXISTS map_marks (
            id          INTEGER PRIMARY KEY AUTOINCREMENT,
            map_id      INTEGER NOT NULL REFERENCES maps(id) ON DELETE CASCADE,
            campaign_id INTEGER NOT NULL REFERENCES campaigns(id) ON DELETE CASCADE,
            kind        TEXT NOT NULL CHECK(kind IN ('pin', 'line', 'label')),
            points      TEXT NOT NULL, -- JSON [[x, y], ...] as fractions of the image size
            title       TEXT,
            note        TEXT,
            color       TEXT NOT NULL DEFAULT '#e74c3c',
            is_shared   INTEGER NOT NULL DEFAULT 0 CHECK(is_shared IN (0, 1)),
            shadow_id   INTEGER REFERENCES shadows(id) ON DELETE SET NULL,
            chapter_id  INTEGER REFERENCES chapters(id) ON DELETE SET NULL,
            beat_id     INTEGER REFERENCES beats(id) ON DELETE SET NULL,
            created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
            created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_map_marks_map ON map_marks(map_id);
    `);
}

module.exports = { up };
