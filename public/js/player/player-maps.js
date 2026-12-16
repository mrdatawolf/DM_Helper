// Player Maps tab: the maps the DM has shared (TASK-050).
import { openMapViewer } from '../maps/map-viewer.js';

async function loadPlayerMaps() {
    const list = document.getElementById('player-maps-list');
    list.innerHTML = '<div class="loading">Loading maps…</div>';
    try {
        const maps = await apiFetch('/api/maps', {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        });
        list.innerHTML = maps.length ? maps.map(map => `
            <div class="shadow-player-card">
                <h3>${escHtml(map.name)}</h3>
                ${map.link ? `<p class="shadow-desc">${escHtml(map.link.label)}</p>` : ''}
                ${map.players_can_mark ? '<p class="shadow-desc">You can add pins, drawings, and labels.</p>' : ''}
                <button class="btn-primary" onclick="openPlayerMap(${map.id})">Open map</button>
            </div>`).join('')
            : '<div class="info-message"><p>Your DM has not shared any maps yet.</p></div>';
    } catch (err) {
        list.innerHTML = `<div class="info-message"><p>Could not load maps: ${escHtml(err.message)}</p></div>`;
    }
}

Object.assign(window, { openPlayerMap: mapId => openMapViewer(mapId) });
export { loadPlayerMaps };
