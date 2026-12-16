const express = require('express');
const router = express.Router();
const { getDatabase } = require('../database/connection');
const { authenticate, requireCampaignMembership, requireCampaignRole } = require('../middleware/auth');
const { asyncHandler } = require('../middleware/errorHandler');
const { isDM } = require('./tracker-shared');
const mapImages = require('../utils/mapImages');

// Rules (ADR-007): players only ever see shared maps and shared marks, and may
// add marks only while the map's players_can_mark switch is on. Everything a
// player must not see is left out of the response, not hidden in the browser.

router.use(authenticate, requireCampaignMembership);

const requireDM = requireCampaignRole('dm');
const LINK_TABLES = { shadow_id: 'shadows', arc_id: 'story_arcs', chapter_id: 'chapters', beat_id: 'beats' };
const MAP_LINKS = ['shadow_id', 'arc_id', 'chapter_id'];
const MARK_LINKS = ['shadow_id', 'chapter_id', 'beat_id'];
const MAX_LINE_POINTS = 2000;

function fail(status, message) {
    return Object.assign(new Error(message), { status });
}

// Form uploads send text, JSON sends booleans or numbers.
const flag = value => ([true, 1, '1', 'true', 'on'].includes(value) ? 1 : 0);

function cleanText(value, label, maxLength) {
    if (value === undefined || value === null) return null;
    if (typeof value !== 'string') throw fail(400, `${label} must be text`);
    const text = value.trim();
    if (text.length > maxLength) throw fail(400, `${label} must be ${maxLength} characters or fewer`);
    return text || null;
}

// A map or pin links to at most one thing. Returns null when the body does not
// mention links, meaning "leave them as they are".
function readLinks(db, campaignId, body, columns) {
    if (!columns.some(column => body[column] !== undefined)) return null;
    const links = Object.fromEntries(columns.map(column => [column, body[column] ? Number(body[column]) : null]));
    const chosen = columns.filter(column => links[column] !== null);
    if (chosen.length > 1) throw fail(400, 'Link to only one thing');
    for (const column of chosen) {
        const found = db.prepare(`SELECT 1 FROM ${LINK_TABLES[column]} WHERE id = ? AND campaign_id = ?`)
            .get(links[column], campaignId);
        if (!found) throw fail(400, 'The linked item was not found in this campaign');
    }
    return links;
}

// Describes the link for display. Players are only told about shadows that are
// not marked as spoilers; arcs, chapters, and beats are DM material.
function describeLink(db, row, dm) {
    if (row.shadow_id) {
        const shadow = db.prepare('SELECT name, is_spoiler FROM shadows WHERE id = ?').get(row.shadow_id);
        if (!shadow || (!dm && shadow.is_spoiler)) return null;
        return { type: 'shadow', id: row.shadow_id, label: shadow.name };
    }
    if (!dm) return null;
    if (row.arc_id) {
        const arc = db.prepare('SELECT title FROM story_arcs WHERE id = ?').get(row.arc_id);
        return { type: 'arc', id: row.arc_id, arc_id: row.arc_id, label: arc.title };
    }
    if (row.chapter_id) {
        const chapter = db.prepare(`
            SELECT ch.title, ch.arc_id, a.title AS arc_title
            FROM chapters ch JOIN story_arcs a ON a.id = ch.arc_id WHERE ch.id = ?
        `).get(row.chapter_id);
        return { type: 'chapter', id: row.chapter_id, arc_id: chapter.arc_id, title: chapter.title, label: `${chapter.arc_title} — ${chapter.title}` };
    }
    if (row.beat_id) {
        const beat = db.prepare('SELECT title FROM beats WHERE id = ?').get(row.beat_id);
        return { type: 'beat', id: row.beat_id, label: beat.title };
    }
    return null;
}

function presentMap(db, map, dm) {
    return {
        id: map.id,
        name: map.name,
        players_can_mark: map.players_can_mark,
        link: describeLink(db, map, dm),
        ...(dm ? { is_shared: map.is_shared } : {}),
    };
}

function presentMark(db, req, map, mark) {
    const dm = isDM(req.user, req.campaign);
    const mine = mark.created_by === req.user.userId;
    return {
        id: mark.id,
        kind: mark.kind,
        points: JSON.parse(mark.points),
        title: mark.title,
        note: mark.note,
        color: mark.color,
        author: mark.author,
        link: describeLink(db, mark, dm),
        can_edit: dm || (mine && Boolean(map.players_can_mark)),
        ...(dm ? { is_shared: mark.is_shared } : {}),
    };
}

const MARK_SQL = 'SELECT m.*, u.username AS author FROM map_marks m LEFT JOIN users u ON u.id = m.created_by';

function presentMarkById(db, req, map, id) {
    return presentMark(db, req, map, db.prepare(`${MARK_SQL} WHERE m.id = ?`).get(id));
}

// An unshared map answers a player exactly as a missing one does.
function loadMap(req, res, next) {
    const map = getDatabase().prepare('SELECT * FROM maps WHERE id = ? AND campaign_id = ?')
        .get(req.params.id, req.campaign.id);
    if (!map || (!map.is_shared && !isDM(req.user, req.campaign))) {
        return res.status(404).json({ error: 'Map not found' });
    }
    req.map = map;
    next();
}

function loadEditableMark(req, res, next) {
    const dm = isDM(req.user, req.campaign);
    const mark = getDatabase().prepare('SELECT * FROM map_marks WHERE id = ? AND map_id = ?')
        .get(req.params.markId, req.map.id);
    const mine = mark?.created_by === req.user.userId;
    if (!mark || (!dm && !mine && !mark.is_shared)) return res.status(404).json({ error: 'Mark not found' });
    if (!dm && !mine) return res.status(403).json({ error: 'You can only change your own marks' });
    if (!dm && !req.map.players_can_mark) {
        return res.status(403).json({ error: 'The DM has turned off player markup on this map' });
    }
    req.mark = mark;
    next();
}

// ── Maps ───────────────────────────────────────────────────────

router.get('/', asyncHandler((req, res) => {
    const db = getDatabase();
    const dm = isDM(req.user, req.campaign);
    const maps = db.prepare(`
        SELECT * FROM maps WHERE campaign_id = ? ${dm ? '' : 'AND is_shared = 1'} ORDER BY name COLLATE NOCASE, id
    `).all(req.campaign.id);
    res.json(maps.map(map => presentMap(db, map, dm)));
}));

router.post('/', requireDM, mapImages.parseUpload, asyncHandler((req, res) => {
    const db = getDatabase();
    try {
        const name = cleanText(req.body.name, 'Name', 120);
        if (!name) throw fail(400, 'Name is required');
        const links = readLinks(db, req.campaign.id, req.body, MAP_LINKS) || {};
        const result = db.prepare(`
            INSERT INTO maps (campaign_id, name, image_file, image_type, shadow_id, arc_id, chapter_id,
                              is_shared, players_can_mark, created_by)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(req.campaign.id, name, req.file.filename, req.file.mimetype,
            links.shadow_id ?? null, links.arc_id ?? null, links.chapter_id ?? null,
            flag(req.body.is_shared), flag(req.body.players_can_mark), req.user.userId);
        const map = db.prepare('SELECT * FROM maps WHERE id = ?').get(result.lastInsertRowid);
        res.status(201).json(presentMap(db, map, true));
    } catch (error) {
        mapImages.remove(req.file.filename);
        throw error;
    }
}));

router.get('/:id', loadMap, asyncHandler((req, res) => {
    const db = getDatabase();
    const dm = isDM(req.user, req.campaign);
    const marks = db.prepare(`${MARK_SQL} WHERE m.map_id = ? ORDER BY m.id`).all(req.map.id)
        .filter(mark => dm || mark.is_shared || mark.created_by === req.user.userId)
        .map(mark => presentMark(db, req, req.map, mark));
    res.json({ ...presentMap(db, req.map, dm), can_mark: dm || Boolean(req.map.players_can_mark), marks });
}));

router.get('/:id/image', loadMap, (req, res, next) => {
    res.sendFile(mapImages.filePath(req.map.image_file), {
        dotfiles: 'allow', // the storage path may itself sit under a dot folder
        cacheControl: false,
        headers: {
            'Content-Type': req.map.image_type,
            'Cache-Control': 'private, no-cache',
            'X-Content-Type-Options': 'nosniff',
        },
    }, error => {
        if (!error || res.headersSent) return;
        if (error.code === 'ENOENT') return res.status(404).json({ error: 'The image file for this map is missing' });
        next(error);
    });
});

router.put('/:id', requireDM, loadMap, asyncHandler((req, res) => {
    const db = getDatabase();
    const { body, map } = req;
    const name = body.name === undefined ? map.name : cleanText(body.name, 'Name', 120);
    if (!name) throw fail(400, 'Name is required');
    const links = readLinks(db, req.campaign.id, body, MAP_LINKS) || map;
    db.prepare(`
        UPDATE maps SET name = ?, shadow_id = ?, arc_id = ?, chapter_id = ?, is_shared = ?, players_can_mark = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    `).run(name, links.shadow_id, links.arc_id, links.chapter_id,
        body.is_shared === undefined ? map.is_shared : flag(body.is_shared),
        body.players_can_mark === undefined ? map.players_can_mark : flag(body.players_can_mark),
        map.id);
    res.json(presentMap(db, db.prepare('SELECT * FROM maps WHERE id = ?').get(map.id), true));
}));

router.delete('/:id', requireDM, loadMap, asyncHandler((req, res) => {
    getDatabase().prepare('DELETE FROM maps WHERE id = ?').run(req.map.id);
    mapImages.remove(req.map.image_file);
    res.json({ message: 'Map deleted' });
}));

// ── Marks ──────────────────────────────────────────────────────

function readPoints(points, kind) {
    const isPoint = p => Array.isArray(p) && p.length === 2
        && p.every(n => typeof n === 'number' && n >= 0 && n <= 1);
    if (!Array.isArray(points) || !points.every(isPoint)) throw fail(400, 'Mark position is invalid');
    const validCount = kind === 'line' ? points.length >= 2 && points.length <= MAX_LINE_POINTS : points.length === 1;
    if (!validCount) throw fail(400, 'Mark has the wrong number of points');
    return JSON.stringify(points.map(p => p.map(n => Number(n.toFixed(5)))));
}

// Merge the request onto `current` (an existing mark, or the defaults).
function readMark(db, req, kind, current) {
    const { body } = req;
    const mark = {
        points: body.points === undefined && current.points ? current.points : readPoints(body.points, kind),
        title: body.title === undefined ? current.title : cleanText(body.title, 'Title', 120),
        note: body.note === undefined ? current.note : cleanText(body.note, 'Note', 5000),
        color: body.color === undefined ? current.color : body.color,
        is_shared: current.is_shared,
        shadow_id: current.shadow_id, chapter_id: current.chapter_id, beat_id: current.beat_id,
    };
    if (typeof mark.color !== 'string' || !/^#[0-9a-f]{6}$/i.test(mark.color)) throw fail(400, 'Color is invalid');
    if (kind !== 'line' && !mark.title) throw fail(400, kind === 'pin' ? 'Give the pin a title' : 'Type the label text');

    // Story links and hidden marks are DM tools; a player's values are ignored.
    if (isDM(req.user, req.campaign)) {
        if (body.is_shared !== undefined) mark.is_shared = flag(body.is_shared);
        Object.assign(mark, readLinks(db, req.campaign.id, body, MARK_LINKS));
    }
    return mark;
}

router.post('/:id/marks', loadMap, asyncHandler((req, res) => {
    const db = getDatabase();
    const dm = isDM(req.user, req.campaign);
    if (!dm && !req.map.players_can_mark) throw fail(403, 'The DM has not turned on player markup for this map');
    const { kind } = req.body;
    if (!['pin', 'line', 'label'].includes(kind)) throw fail(400, 'Mark type is invalid');

    const mark = readMark(db, req, kind, {
        title: null, note: null, color: '#e74c3c', is_shared: dm ? 0 : 1,
        shadow_id: null, chapter_id: null, beat_id: null,
    });
    const result = db.prepare(`
        INSERT INTO map_marks (map_id, campaign_id, kind, points, title, note, color, is_shared,
                               shadow_id, chapter_id, beat_id, created_by)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(req.map.id, req.campaign.id, kind, mark.points, mark.title, mark.note, mark.color, mark.is_shared,
        mark.shadow_id, mark.chapter_id, mark.beat_id, req.user.userId);
    res.status(201).json(presentMarkById(db, req, req.map, result.lastInsertRowid));
}));

router.put('/:id/marks/:markId', loadMap, loadEditableMark, asyncHandler((req, res) => {
    const db = getDatabase();
    const mark = readMark(db, req, req.mark.kind, req.mark);
    db.prepare(`
        UPDATE map_marks SET points = ?, title = ?, note = ?, color = ?, is_shared = ?,
            shadow_id = ?, chapter_id = ?, beat_id = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
    `).run(mark.points, mark.title, mark.note, mark.color, mark.is_shared,
        mark.shadow_id, mark.chapter_id, mark.beat_id, req.mark.id);
    res.json(presentMarkById(db, req, req.map, req.mark.id));
}));

router.delete('/:id/marks/:markId', loadMap, loadEditableMark, asyncHandler((req, res) => {
    getDatabase().prepare('DELETE FROM map_marks WHERE id = ?').run(req.mark.id);
    res.json({ message: 'Mark deleted' });
}));

module.exports = router;
