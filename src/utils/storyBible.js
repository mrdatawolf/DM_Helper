// Story Bible files and who may read them (ADR-009). Every route goes through
// filesFor(), so there is one place that decides access.
const fs = require('node:fs');
const path = require('node:path');

function directory(campaignId) {
    const root = process.env.STORY_BIBLE_DIR || path.join(__dirname, '../../story_bible');
    return path.resolve(root, String(Number(campaignId)));
}

// The first "# Heading" is the title, so renaming a document is a text edit.
function titleOf(file, content) {
    const heading = content.match(/^#[ \t]+(.+?)[ \t#]*$/m);
    return heading ? heading[1].replace(/[*_`]/g, '') : file.replace(/\.md$/i, '');
}

// Only regular .md files directly in the campaign's folder. Symbolic links are
// not regular files here, so nothing outside the folder can be listed.
function allFiles(campaignId) {
    const folder = directory(campaignId);
    let entries;
    try {
        if (!fs.lstatSync(folder).isDirectory()) return [];
        entries = fs.readdirSync(folder, { withFileTypes: true });
    } catch (error) {
        if (error.code === 'ENOENT') return [];
        throw error;
    }
    return entries
        .filter(entry => entry.isFile() && /^[^.].*\.md$/i.test(entry.name))
        .map(entry => entry.name)
        .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
        .map(file => {
            const content = fs.readFileSync(path.join(folder, file), 'utf8')
                .replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
            return { file, title: titleOf(file, content), content };
        });
}

function isOwner(db, campaignId, userId) {
    const campaign = db.prepare('SELECT owner_user_id FROM campaigns WHERE id = ?').get(campaignId);
    return !!campaign && campaign.owner_user_id !== null && campaign.owner_user_id === userId;
}

// The files this person may read. Roles are deliberately not considered.
function filesFor(db, campaignId, userId) {
    const files = allFiles(campaignId);
    if (isOwner(db, campaignId, userId)) return files;
    const shared = new Set(db.prepare('SELECT file FROM story_bible_shares WHERE campaign_id = ? AND user_id = ?')
        .all(campaignId, userId).map(row => row.file));
    return files.filter(({ file }) => shared.has(file));
}

module.exports = { allFiles, filesFor, isOwner };
