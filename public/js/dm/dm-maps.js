// DM Maps tab: upload, attach, share, and open campaign maps (TASK-050).
import { state } from './dm-state.js';
import { closeModal, showModal } from './dm-modal-utils.js';
import { linkBody, linkSelect, openMapViewer } from '../maps/map-viewer.js';

const chapterItems = () => state.storyArcs.flatMap(arc =>
    (arc.chapters || []).map(ch => ({ id: ch.id, label: `${arc.title} — ${ch.title}` })));

const shadowGroup = () => ({ type: 'shadow', label: 'Shadows', items: state.shadows.map(s => ({ id: s.id, label: s.name })) });
const chapterGroup = () => ({ type: 'chapter', label: 'Chapters', items: chapterItems() });

const attachOptions = () => [
    { type: 'arc', label: 'Story arcs', items: state.storyArcs.map(a => ({ id: a.id, label: a.title })) },
    chapterGroup(),
    shadowGroup(),
];

async function refreshMaps() {
    state.maps = await apiFetch('/api/maps');
}

async function loadMaps() {
    const list = document.getElementById('maps-list');
    try {
        // Arcs and beats fill the link menus; other tabs may have changed them.
        [state.maps, state.storyArcs, state.beats] = await Promise.all([
            apiFetch('/api/maps'), apiFetch('/api/arcs'), apiFetch('/api/beats'),
        ]);
        renderMaps();
    } catch (err) {
        list.innerHTML = `<p class="arc-empty">Could not load maps: ${escHtml(err.message)}</p>`;
    }
}

function renderMaps() {
    const list = document.getElementById('maps-list');
    list.innerHTML = state.maps.length ? state.maps.map(map => `
        <div class="card map-card">
            <h3>${escHtml(map.name)}</h3>
            <p class="map-card-link">${map.link ? `Attached to ${escHtml(map.link.type)}: ${escHtml(map.link.label)}` : 'Not attached to the story yet'}</p>
            <p class="map-card-status">${map.is_shared ? 'Shared with players' : 'Hidden from players'}${map.players_can_mark ? ' · Players can mark' : ''}</p>
            <div class="map-card-actions">
                <button class="btn-primary btn-sm" onclick="openMap(${map.id})">Open</button>
                <button class="btn-secondary btn-sm" onclick="toggleMapShared(${map.id})">${map.is_shared ? 'Hide' : 'Share'}</button>
                <button class="btn-secondary btn-sm" onclick="openMapForm(${map.id})">Edit</button>
                <button class="btn-danger btn-sm" onclick="deleteMap(${map.id})">Delete</button>
            </div>
        </div>`).join('') : '<p class="arc-empty">No maps yet. Upload one to pin it into the story.</p>';
}

// Maps belonging to an arc or any of its chapters, for the arc detail view.
function renderArcMaps(arcId) {
    const maps = state.maps.filter(map => map.link?.arc_id === arcId);
    return `
        <div class="arc-section">
            <h4>Maps <button class="btn-secondary btn-sm" onclick="openMapForm(null, 'arc', ${arcId})">+ Map</button></h4>
            ${maps.length ? maps.map(map => `
                <button class="btn-secondary btn-sm" onclick="openMap(${map.id})">${escHtml(map.name)}${
                    map.link.type === 'chapter' ? ` <small>(${escHtml(map.link.title)})</small>` : ''}</button>`).join(' ')
                : '<div class="arc-empty-small">No maps attached to this arc or its chapters.</div>'}
        </div>`;
}

// ── Create and edit ────────────────────────────────────────────

function openMapForm(mapId = null, attachType = null, attachId = null) {
    const map = state.maps.find(m => m.id === mapId);
    const link = map ? map.link : attachType && { type: attachType, id: attachId };
    showModal(map ? 'Edit Map' : 'Upload Map', `
        <form id="map-form">
            <div class="form-group"><label>Name *
                <input name="name" maxlength="120" required value="${escHtml(map?.name)}"></label></div>
            ${map ? '' : `<div class="form-group"><label>Image * (JPEG, PNG, or WebP, up to 20 MB)
                <input type="file" name="image" accept="image/jpeg,image/png,image/webp" required></label></div>`}
            <div class="form-group"><label>Attached to ${linkSelect(attachOptions(), link)}</label></div>
            <label class="map-form-check"><input type="checkbox" name="is_shared" ${map?.is_shared ? 'checked' : ''}> Share with players</label>
            <label class="map-form-check"><input type="checkbox" name="players_can_mark" ${map?.players_can_mark ? 'checked' : ''}> Players can mark it up</label>
            <button type="submit" class="btn-primary" style="width:100%;margin-top:12px;">${map ? 'Save Changes' : 'Upload Map'}</button>
        </form>`, { guardUnsaved: true });
    document.getElementById('map-form').onsubmit = event => {
        event.preventDefault();
        saveMapForm(event.target, map);
    };
}

async function saveMapForm(form, map) {
    const fields = form.elements;
    const button = form.querySelector('[type="submit"]');
    const body = {
        name: fields.name.value,
        is_shared: fields.is_shared.checked,
        players_can_mark: fields.players_can_mark.checked,
        ...linkBody(fields.link.value, ['shadow', 'arc', 'chapter']),
    };
    button.disabled = true;
    try {
        if (map) {
            await updateMap(map.id, body);
        } else {
            const upload = new FormData();
            for (const [key, value] of Object.entries(body)) upload.append(key, value ?? '');
            upload.append('image', fields.image.files[0]);
            await apiFetch('/api/maps', { method: 'POST', body: upload });
        }
        closeModal();
        await afterChange();
    } catch (err) {
        button.disabled = false;
        showToast('Failed to save map: ' + err.message);
    }
}

function updateMap(mapId, body) {
    return apiFetch(`/api/maps/${mapId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
}

async function afterChange() {
    await refreshMaps();
    renderMaps();
    const arcMaps = document.getElementById('arc-maps');
    if (arcMaps) arcMaps.innerHTML = renderArcMaps(state.activeArcId);
}

async function toggleMapShared(mapId) {
    const map = state.maps.find(m => m.id === mapId);
    try {
        await updateMap(mapId, { is_shared: !map.is_shared });
        await afterChange();
    } catch (err) {
        showToast('Failed to update map: ' + err.message);
    }
}

async function deleteMap(mapId) {
    const map = state.maps.find(m => m.id === mapId);
    if (!confirm(`Delete the map "${map.name}" and everything marked on it? This cannot be undone.`)) return;
    try {
        await apiFetch(`/api/maps/${mapId}`, { method: 'DELETE' });
        await afterChange();
    } catch (err) {
        showToast('Failed to delete map: ' + err.message);
    }
}

// ── Viewing ────────────────────────────────────────────────────

function openMap(mapId) {
    openMapViewer(mapId, {
        isDM: true,
        linkOptions: [
            chapterGroup(),
            { type: 'beat', label: 'Beats', items: state.beats.map(b => ({ id: b.id, label: b.title })) },
            shadowGroup(),
        ],
        onFollowLink: followLink,
    });
}

const showTab = name => document.querySelector(`.tab-btn[data-tab="${name}"]`).click();

function followLink(link) {
    if (link.type === 'shadow') {
        showTab('shadows');
        const search = document.getElementById('shadow-search');
        search.value = link.label;
        search.dispatchEvent(new Event('input'));
        return;
    }
    showTab('story-arcs');
    if (link.arc_id) window.selectArc(link.arc_id, true);
    else document.getElementById('beats-pool-section').scrollIntoView({ behavior: 'smooth' });
}

Object.assign(window, { deleteMap, openMap, openMapForm, toggleMapShared });
export { loadMaps, refreshMaps, renderArcMaps };
