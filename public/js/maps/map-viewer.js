// Full-screen map viewer shared by the DM and player dashboards (ADR-007).
// The server decides what a user may see and change; this only follows the
// can_mark / can_edit flags it sends.
import { fitView, isOnImage, keepInFrame, thinLine, toFraction, zoomAt } from './map-geometry.js';

const COLORS = [
    ['#e74c3c', 'Red'], ['#f1c40f', 'Yellow'], ['#2ecc71', 'Green'],
    ['#3498db', 'Blue'], ['#ffffff', 'White'], ['#111111', 'Black'],
];
const TOOLS = { move: 'Move', pin: 'Pin', line: 'Draw', label: 'Label' };
const HINTS = {
    move: 'Drag to move, scroll or pinch to zoom. Tap a mark to read it.',
    pin: 'Tap the map to place a pin.',
    line: 'Drag on the map to draw. Use two fingers to move or zoom.',
    label: 'Tap the map to place text.',
    reposition: 'Tap the new position for this mark.',
};
const REFRESH_MS = 4000;
const TAP_SLOP = 6;

let closeCurrent = null;

const authHeaders = () => ({ Authorization: `Bearer ${localStorage.getItem('token')}` });

function request(method, url, body) {
    return apiFetch(url, {
        method,
        headers: { ...authHeaders(), ...(body ? { 'Content-Type': 'application/json' } : {}) },
        body: body ? JSON.stringify(body) : undefined,
    });
}

// <img src> cannot send the Authorization header, so fetch the bytes instead.
async function loadImage(mapId, img) {
    const response = await fetch(`/api/maps/${mapId}/image`, { headers: authHeaders() });
    if (!response.ok) throw new Error((await response.json().catch(() => null))?.error || 'Could not load the map image');
    const url = URL.createObjectURL(await response.blob());
    img.src = url;
    await img.decode();
    return url;
}

function linkSelect(linkOptions, link) {
    const current = link ? `${link.type}:${link.id}` : '';
    return `
        <select name="link">
            <option value="">— nothing —</option>
            ${linkOptions.map(group => `<optgroup label="${escHtml(group.label)}">
                ${group.items.map(item => {
                    const value = `${group.type}:${item.id}`;
                    return `<option value="${value}"${value === current ? ' selected' : ''}>${escHtml(item.label)}</option>`;
                }).join('')}
            </optgroup>`).join('')}
        </select>`;
}

// Turns a linkSelect value into the API's one-id-set, others-null form.
function linkBody(value, types) {
    const [type, id] = value.split(':');
    return Object.fromEntries(types.map(t => [`${t}_id`, t === type ? Number(id) : null]));
}

/**
 * Open a map full screen.
 * @param {number} mapId
 * @param {object} options
 * @param {boolean} [options.isDM] show DM-only controls
 * @param {Array}  [options.linkOptions] [{ type, label, items: [{ id, label }] }] for pins
 * @param {(link: object) => void} [options.onFollowLink] open linked story content
 */
async function openMapViewer(mapId, { isDM = false, linkOptions = [], onFollowLink } = {}) {
    if (closeCurrent && !closeCurrent()) return;

    const overlay = document.createElement('div');
    overlay.className = 'map-viewer';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = `
        <div class="map-toolbar">
            <strong class="map-title">Loading map…</strong>
            <div class="map-tools" hidden>
                ${Object.entries(TOOLS).map(([tool, label]) =>
                    `<button type="button" data-tool="${tool}" aria-pressed="false">${label}</button>`).join('')}
                <span class="map-colors">
                    ${COLORS.map(([color, name]) =>
                        `<button type="button" class="map-color" data-color="${color}" style="background-color:${color}" aria-label="${name}" aria-pressed="false"></button>`).join('')}
                </span>
                ${isDM ? '<label class="map-share"><input type="checkbox" data-share-new> Players see new marks</label>' : ''}
            </div>
            <div class="map-zoom">
                <button type="button" data-zoom="0.7" aria-label="Zoom out">−</button>
                <button type="button" data-zoom="1.4" aria-label="Zoom in">+</button>
                <button type="button" data-fit>Fit</button>
                <button type="button" data-close aria-label="Close map">✕</button>
            </div>
        </div>
        <div class="map-hint" aria-live="polite"></div>
        <div class="map-body">
            <div class="map-frame">
                <img class="map-image" alt="" draggable="false">
                <svg class="map-marks"></svg>
            </div>
            <aside class="map-panel" hidden></aside>
        </div>`;
    document.body.appendChild(overlay);
    const returnFocus = document.activeElement;

    const $ = selector => overlay.querySelector(selector);
    const frame = $('.map-frame');
    const img = $('.map-image');
    const svg = $('.map-marks');
    const panel = $('.map-panel');

    let map = null;
    let image = null;          // natural size
    let view = null;
    let tool = 'move';
    let color = COLORS[0][0];
    let drawing = null;        // points of the line being drawn
    let repositioning = null;  // mark waiting for a new position
    let pendingPoint = null;   // where a new pin or label will go
    let panelStart = null;     // form values when the panel opened
    let imageUrl = null;
    let timer = null;
    let closed = false;

    // ── Drawing ────────────────────────────────────────────────

    const frameSize = () => ({ width: frame.clientWidth, height: frame.clientHeight });
    const screen = ([x, y]) => [view.x + x * image.width * view.scale, view.y + y * image.height * view.scale];

    function markSvg(mark) {
        const hidden = isDM && !mark.is_shared;
        const title = escHtml(mark.title || (mark.kind === 'line' ? 'Drawn line' : ''));
        const attrs = `class="map-mark map-mark-${mark.kind}${hidden ? ' map-mark-hidden' : ''}" data-mark="${mark.id}"
            tabindex="0" role="button" aria-label="${title}${hidden ? ' (hidden from players)' : ''}"`;
        const points = mark.points.map(screen);
        const [x, y] = points[0];
        if (mark.kind === 'line') {
            const path = points.map(p => p.map(n => n.toFixed(1)).join(',')).join(' ');
            return `<g ${attrs}><polyline class="map-line-hit" points="${path}"/><polyline points="${path}" stroke="${mark.color}"/></g>`;
        }
        if (mark.kind === 'label') {
            return `<g ${attrs}><text x="${x}" y="${y}" class="map-label-text" style="fill:${mark.color}${mark.color === '#111111' ? ';stroke:#fff' : ''}">${title}</text></g>`;
        }
        return `<g ${attrs} transform="translate(${x} ${y})">
            <path d="M0 0 C-4 -10 -11 -14 -11 -22 A11 11 0 1 1 11 -22 C11 -14 4 -10 0 0Z" fill="${mark.color}"/>
            <circle cy="-22" r="4"/>
            <text x="15" y="-18">${title}</text>
        </g>`;
    }

    function draw() {
        if (!view || closed) return;
        Object.assign(img.style, {
            left: `${view.x}px`, top: `${view.y}px`,
            width: `${image.width * view.scale}px`, height: `${image.height * view.scale}px`,
        });
        const focused = document.activeElement?.closest?.('[data-mark]')?.dataset.mark;
        const draft = drawing?.length > 1
            ? `<polyline class="map-draft" stroke="${color}" points="${drawing.map(screen).join(' ')}"/>` : '';
        const target = pendingPoint ? screen(pendingPoint) : null;
        svg.innerHTML = map.marks.map(markSvg).join('') + draft
            + (target ? `<circle class="map-target" cx="${target[0]}" cy="${target[1]}" r="9"/>` : '');
        if (focused) svg.querySelector(`[data-mark="${focused}"]`)?.focus();
    }

    function setView(next) {
        view = keepInFrame(next, image, frameSize());
        draw();
    }

    function setTool(next) {
        tool = next;
        overlay.dataset.tool = next;
        overlay.querySelectorAll('[data-tool]').forEach(button =>
            button.setAttribute('aria-pressed', String(button.dataset.tool === next)));
        $('.map-hint').textContent = HINTS[next];
    }

    function setColor(next) {
        color = next;
        overlay.querySelectorAll('[data-color]').forEach(button =>
            button.setAttribute('aria-pressed', String(button.dataset.color === next)));
    }

    function showMap() {
        $('.map-title').textContent = map.name;
        overlay.setAttribute('aria-label', `Map: ${map.name}`);
        $('.map-tools').hidden = !map.can_mark;
        if (!map.can_mark && tool !== 'move') setTool('move');
    }

    // ── Side panel ─────────────────────────────────────────────

    const formValues = () => [...panel.querySelectorAll('input, textarea, select')]
        .map(field => (field.type === 'checkbox' ? field.checked : field.value)).join('\u0000');
    const panelHasChanges = () => panelStart !== null && formValues() !== panelStart;

    function closePanel({ force = false } = {}) {
        if (!force && panelHasChanges() && !confirm('Close without saving? What you typed here will be lost.')) return false;
        panel.hidden = true;
        panel.innerHTML = '';
        panelStart = null;
        pendingPoint = null;
        draw();
        return true;
    }

    function openPanel(html, { form = false } = {}) {
        panel.innerHTML = html;
        panel.hidden = false;
        panelStart = form ? formValues() : null;
        draw();
    }

    function showMark(mark) {
        if (!closePanel()) return;
        openPanel(`
            <h3>${escHtml(mark.title || 'Drawn line')}</h3>
            ${mark.note ? `<p class="map-note">${escHtml(mark.note)}</p>` : ''}
            ${mark.link ? `<p>Linked ${escHtml(mark.link.type)}: ${onFollowLink
                ? `<button type="button" class="map-link" data-follow>${escHtml(mark.link.label)}</button>`
                : escHtml(mark.link.label)}</p>` : ''}
            <p class="map-meta">Added by ${escHtml(mark.author || 'a former member')}${isDM ? ` · ${mark.is_shared ? 'Players can see this' : 'Hidden from players'}` : ''}</p>
            <div class="map-panel-actions">
                ${mark.can_edit ? `
                    <button type="button" data-edit>Edit</button>
                    ${mark.kind === 'line' ? '' : '<button type="button" data-reposition>Move</button>'}
                    <button type="button" data-delete>Delete</button>` : ''}
                <button type="button" data-cancel>Close</button>
            </div>`);
        panel.querySelector('[data-cancel]').onclick = () => closePanel();
        panel.querySelector('[data-follow]')?.addEventListener('click', () => {
            if (close()) onFollowLink(mark.link);
        });
        if (!mark.can_edit) return;
        panel.querySelector('[data-edit]').onclick = () => showForm(mark);
        panel.querySelector('[data-delete]').onclick = async () => {
            if (!confirm(`Delete ${mark.title ? `"${mark.title}"` : 'this line'}?`)) return;
            if (await change('DELETE', mark.id)) closePanel({ force: true });
        };
        panel.querySelector('[data-reposition]')?.addEventListener('click', () => {
            closePanel({ force: true });
            repositioning = mark;
            setTool('reposition');
        });
    }

    // Form for a new pin or label (mark has no id) or an existing mark.
    function showForm(mark) {
        const noun = { pin: 'pin', label: 'label', line: 'line' }[mark.kind];
        openPanel(`
            <form>
                <h3>${mark.id ? 'Edit' : 'New'} ${noun}</h3>
                <label>${mark.kind === 'label' ? 'Text' : 'Title'}
                    <input name="title" maxlength="120" value="${escHtml(mark.title)}" ${mark.kind === 'line' ? '' : 'required'}></label>
                <label>Note <textarea name="note" rows="6" maxlength="5000">${escHtml(mark.note)}</textarea></label>
                <label>Color <select name="color">${COLORS.map(([value, name]) =>
                    `<option value="${value}"${value === mark.color ? ' selected' : ''}>${name}</option>`).join('')}</select></label>
                ${isDM ? `
                    <label>Linked to ${linkSelect(linkOptions, mark.link)}</label>
                    <label class="map-check"><input type="checkbox" name="is_shared" ${mark.is_shared ? 'checked' : ''}> Players can see this</label>` : ''}
                <div class="map-panel-actions">
                    <button type="submit">Save</button>
                    <button type="button" data-cancel>Cancel</button>
                </div>
            </form>`, { form: true });
        const form = panel.querySelector('form');
        form.elements.title.focus();
        panel.querySelector('[data-cancel]').onclick = () => closePanel();
        form.onsubmit = async event => {
            event.preventDefault();
            const save = form.querySelector('[type="submit"]');
            const fields = form.elements;
            const body = { title: fields.title.value, note: fields.note.value, color: fields.color.value };
            if (isDM) {
                body.is_shared = fields.is_shared.checked;
                Object.assign(body, linkBody(fields.link.value, ['shadow', 'chapter', 'beat']));
            }
            if (!mark.id) Object.assign(body, { kind: mark.kind, points: mark.points });
            save.disabled = true;
            if (await change(mark.id ? 'PUT' : 'POST', mark.id, body)) closePanel({ force: true });
            else save.disabled = false;
        };
    }

    // ── Server ─────────────────────────────────────────────────

    // Counts local changes, so a refresh that started before one is discarded.
    let changes = 0;

    async function change(method, markId, body) {
        changes += 1;
        try {
            const result = await request(method, `/api/maps/${mapId}/marks${markId ? `/${markId}` : ''}`, body);
            changes += 1;
            const others = map.marks.filter(mark => mark.id !== (markId ?? result.id));
            map.marks = method === 'DELETE' ? others : [...others, result].sort((a, b) => a.id - b.id);
            draw();
            return true;
        } catch (err) {
            showToast(`Failed to save to the map: ${err.message}`, 'error');
            return false;
        }
    }

    async function refresh() {
        const before = changes;
        try {
            const next = await request('GET', `/api/maps/${mapId}`);
            if (closed || before !== changes || JSON.stringify(next) === JSON.stringify(map)) return;
            map = next;
            showMap();
            draw();
        } catch (err) {
            if (closed) return;
            if (err.status === 404) {
                // Keep an unsaved note on screen so it can be copied out.
                clearTimeout(timer);
                timer = null;
                showToast('This map is no longer shared.', 'error');
                if (!panelHasChanges()) close({ force: true });
                return 'gone';
            }
            console.error('Map refresh failed:', err);
        }
    }

    function scheduleRefresh() {
        timer = setTimeout(async () => {
            if (document.hidden || await refresh() !== 'gone') {
                if (!closed) scheduleRefresh();
            }
        }, REFRESH_MS);
    }

    // ── Pointer input ──────────────────────────────────────────

    const pointers = new Map();
    let press = null; // the single-pointer gesture in progress

    function position(event) {
        const box = frame.getBoundingClientRect();
        return { x: event.clientX - box.left, y: event.clientY - box.top };
    }

    frame.addEventListener('pointerdown', event => {
        if (!view || event.button > 0) return;
        const at = position(event);
        pointers.set(event.pointerId, at);
        frame.setPointerCapture(event.pointerId);
        if (pointers.size > 1) { // a second finger turns any gesture into a pinch
            press = null;
            drawing = null;
            draw();
            return;
        }
        press = { start: at, last: at, moved: false, mark: event.target.closest('[data-mark]')?.dataset.mark };
        if (tool === 'line' && isOnImage(view, image, at.x, at.y)) drawing = [toFraction(view, image, at.x, at.y)];
    });

    frame.addEventListener('pointermove', event => {
        const previous = pointers.get(event.pointerId);
        if (!previous) return;
        const at = position(event);

        if (pointers.size === 2) {
            const other = [...pointers].find(([id]) => id !== event.pointerId)[1];
            const distance = (a, b) => Math.max(1, Math.hypot(a.x - b.x, a.y - b.y));
            const middle = { x: (at.x + other.x) / 2, y: (at.y + other.y) / 2 };
            const moved = { ...view, x: view.x + (at.x - previous.x) / 2, y: view.y + (at.y - previous.y) / 2 };
            pointers.set(event.pointerId, at);
            setView(zoomAt(moved, image, frameSize(), distance(at, other) / distance(previous, other), middle.x, middle.y));
            return;
        }
        pointers.set(event.pointerId, at);
        if (!press) return;

        if (drawing) {
            drawing.push(toFraction(view, image, at.x, at.y));
            draw();
            return;
        }
        if (!press.moved && Math.hypot(at.x - press.start.x, at.y - press.start.y) < TAP_SLOP) return;
        press.moved = true;
        setView({ ...view, x: view.x + at.x - press.last.x, y: view.y + at.y - press.last.y });
        press.last = at;
    });

    async function finishLine() {
        const line = drawing;
        // The drawn line stays up until the saved one replaces it.
        if (line.length > 1) {
            const shared = isDM ? { is_shared: $('[data-share-new]').checked } : {};
            await change('POST', null, { kind: 'line', points: thinLine(line), color, ...shared });
        }
        if (drawing === line) drawing = null;
        draw();
    }

    async function tap(at, markId) {
        if (tool === 'reposition') {
            const mark = repositioning;
            repositioning = null;
            setTool('move');
            await change('PUT', mark.id, { points: [toFraction(view, image, at.x, at.y)] });
            return;
        }
        const mark = markId && map.marks.find(m => String(m.id) === markId);
        if (mark) return showMark(mark);
        if ((tool === 'pin' || tool === 'label') && isOnImage(view, image, at.x, at.y)) {
            if (!closePanel()) return;
            pendingPoint = toFraction(view, image, at.x, at.y);
            showForm({ kind: tool, points: [pendingPoint], color, is_shared: isDM && $('[data-share-new]').checked });
        }
    }

    frame.addEventListener('pointerup', event => {
        if (!pointers.delete(event.pointerId) || !press) return;
        const { moved, mark } = press;
        press = null;
        if (drawing) finishLine();
        else if (!moved) tap(position(event), mark);
    });
    frame.addEventListener('pointercancel', event => {
        pointers.delete(event.pointerId);
        press = null;
        drawing = null;
        draw();
    });
    frame.addEventListener('wheel', event => {
        event.preventDefault();
        if (!view) return;
        const at = position(event);
        setView(zoomAt(view, image, frameSize(), Math.exp(-event.deltaY * 0.0015), at.x, at.y));
    }, { passive: false });

    svg.addEventListener('keydown', event => {
        const id = event.target.closest('[data-mark]')?.dataset.mark;
        if (!id || (event.key !== 'Enter' && event.key !== ' ')) return;
        event.preventDefault();
        showMark(map.marks.find(mark => String(mark.id) === id));
    });

    overlay.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        if (button.dataset.tool) setTool(button.dataset.tool);
        if (button.dataset.color) setColor(button.dataset.color);
        if ('close' in button.dataset) close();
        if (!view) return;
        if (button.dataset.zoom) {
            const size = frameSize();
            setView(zoomAt(view, image, size, Number(button.dataset.zoom), size.width / 2, size.height / 2));
        }
        if ('fit' in button.dataset) setView(fitView(image, frameSize()));
    });

    // ── Open and close ─────────────────────────────────────────

    const onKey = event => {
        if (event.key !== 'Escape') return;
        if (!panel.hidden) closePanel();
        else close();
    };
    const onUnload = event => { if (panelHasChanges()) event.preventDefault(); };
    const resize = new ResizeObserver(() => { if (view) setView(view); });

    function close({ force = false } = {}) {
        if (closed) return true;
        if (!force && panelHasChanges() && !confirm('Close the map? What you typed here will be lost.')) return false;
        closed = true;
        clearTimeout(timer);
        resize.disconnect();
        document.removeEventListener('keydown', onKey);
        window.removeEventListener('beforeunload', onUnload);
        overlay.remove();
        if (imageUrl) URL.revokeObjectURL(imageUrl);
        if (closeCurrent === close) closeCurrent = null;
        returnFocus?.focus?.();
        return true;
    }
    closeCurrent = close;
    document.addEventListener('keydown', onKey);
    window.addEventListener('beforeunload', onUnload);
    setTool('move');
    setColor(color);
    $('[data-close]').focus();

    try {
        const [loaded, url] = await Promise.all([request('GET', `/api/maps/${mapId}`), loadImage(mapId, img)]);
        imageUrl = url;
        if (closed) return URL.revokeObjectURL(url);
        map = loaded;
        image = { width: img.naturalWidth, height: img.naturalHeight };
        showMap();
        setView(fitView(image, frameSize()));
        resize.observe(frame);
        scheduleRefresh();
    } catch (err) {
        if (closed) return;
        close({ force: true });
        showToast(`Failed to open the map: ${err.message}`, 'error');
    }
}

export { linkBody, linkSelect, openMapViewer };
