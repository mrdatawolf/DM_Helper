// Storage for uploaded map images. They live outside public/ because an
// unshared map is a spoiler: only the authenticated route may serve them
// (ADR-007).
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const multer = require('multer');

const MAX_BYTES = 20 * 1024 * 1024;
const TYPES = {
    'image/jpeg': { extension: '.jpg', matches: b => b.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff])) },
    'image/png': { extension: '.png', matches: b => b.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex')) },
    'image/webp': {
        extension: '.webp',
        matches: b => b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP',
    },
};
const TYPE_MESSAGE = 'Map must be a JPEG, PNG, or WebP image';

// Defaults to a folder beside the database, so whatever keeps the database
// safe between deployments can keep the maps safe too.
function directory() {
    if (process.env.MAP_UPLOAD_DIR) return path.resolve(process.env.MAP_UPLOAD_DIR);
    const databasePath = process.env.DB_PATH || './dm_helper.db';
    return path.resolve(path.dirname(databasePath), 'map_uploads');
}

const filePath = filename => path.join(directory(), path.basename(filename));

function badRequest(message) {
    return Object.assign(new Error(message), { status: 400 });
}

const upload = multer({
    storage: multer.diskStorage({
        destination(req, file, callback) {
            fs.mkdir(directory(), { recursive: true }, error => callback(error, directory()));
        },
        filename(req, file, callback) {
            callback(null, `${crypto.randomUUID()}${TYPES[file.mimetype].extension}`);
        },
    }),
    limits: { fileSize: MAX_BYTES, files: 1 },
    fileFilter(req, file, callback) {
        if (!TYPES[file.mimetype]) return callback(badRequest(TYPE_MESSAGE));
        callback(null, true);
    },
}).single('image');

function remove(filename) {
    fs.rmSync(filePath(filename), { force: true });
}

// The browser states the type; the first bytes have to agree with it.
function contentMatches(file) {
    const head = Buffer.alloc(12);
    const handle = fs.openSync(file.path, 'r');
    try {
        fs.readSync(handle, head, 0, head.length, 0);
    } finally {
        fs.closeSync(handle);
    }
    return TYPES[file.mimetype].matches(head);
}

function parseUpload(req, res, next) {
    upload(req, res, error => {
        if (error) {
            if (error.code === 'LIMIT_FILE_SIZE') return next(badRequest('Map must be 20 MB or smaller'));
            if (error instanceof multer.MulterError) error.status = 400;
            return next(error);
        }
        if (!req.file) return next(badRequest('Choose an image file for the map'));
        try {
            if (!contentMatches(req.file)) {
                remove(req.file.filename);
                return next(badRequest(TYPE_MESSAGE));
            }
        } catch (readError) {
            return next(readError);
        }
        next();
    });
}

module.exports = { filePath, parseUpload, remove };
