// Story Bible tab, shared by both dashboards (ADR-009). The server decides what
// each person receives; this only displays it. The tab button stays hidden until
// there is something to read.
import { renderMarkdown } from './render-markdown.js';

const API = '/api/story-bible';
const view = { isOwner: false, files: [], current: null, as: null, sharing: null };
let request = 0; // ignores answers that arrive after a newer choice

const element = id => document.getElementById(id);

function call(path, options = {}) {
    const token = localStorage.getItem('token');
    return window.apiFetch(API + path, {
        ...options,
        headers: { ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers }
    });
}

function make(tag, { text, ...properties } = {}, ...children) {
    const node = Object.assign(document.createElement(tag), properties);
    if (text !== undefined) node.textContent = text;
    node.append(...children);
    return node;
}

async function initStoryBibleTab() {
    const button = document.querySelector('.tab-btn[data-tab="story-bible"]');
    if (!button) return;
    try {
        const { is_owner: isOwner, files } = await call('');
        button.hidden = !(isOwner || files.length);
    } catch {
        button.hidden = true;
    }
}

async function loadStoryBible() {
    const mine = ++request;
    const prefix = view.as ? `/as/${view.as}` : '';
    try {
        const listing = await call(prefix);
        if (!view.as) view.isOwner = listing.is_owner;
        const sharing = view.isOwner ? await call('/shares') : null;
        if (mine !== request) return;
        view.files = listing.files;
        view.sharing = sharing;
        if (!view.files.some(({ file }) => file === view.current)) view.current = view.files[0]?.file ?? null;
        renderFrame();
        await showDocument();
    } catch (error) {
        if (mine === request) element('story-bible-document').replaceChildren(
            make('p', { className: 'bible-note', text: `Could not load the Story Bible: ${error.message}` }));
    }
}

function renderFrame() {
    renderOwnerBar();
    element('story-bible-list').replaceChildren(...view.files.map(({ file, title }) => {
        const button = make('button', { type: 'button', className: 'bible-file', text: title });
        if (file === view.current) button.setAttribute('aria-current', 'true');
        if (view.isOwner && !view.as) button.append(make('small', { text: sharedWith(file) }));
        button.addEventListener('click', () => {
            view.current = file;
            request += 1;
            renderFrame();
            showDocument();
        });
        return button;
    }));
}

function sharedWith(file) {
    const ids = new Set(view.sharing.shares.filter(share => share.file === file).map(share => share.user_id));
    const names = view.sharing.members.filter(member => ids.has(member.id)).map(member => member.username);
    return names.length ? `Shared with ${names.join(', ')}` : 'Only you';
}

function renderOwnerBar() {
    const bar = element('story-bible-owner');
    if (!view.isOwner) return bar.replaceChildren();
    const select = make('select', { id: 'story-bible-as' }, make('option', { value: '', text: 'Me (everything)' }),
        ...view.sharing.members.map(member => make('option', { value: String(member.id), text: member.username })));
    select.value = view.as ? String(view.as) : '';
    select.addEventListener('change', () => {
        view.as = Number(select.value) || null;
        loadStoryBible();
    });
    const parts = [make('label', { text: 'View as ' }, select)];
    if (view.as) parts.push(make('span', { className: 'bible-note', text: view.files.length
        ? 'This is exactly what they can read.' : 'They have no files, so they do not see this tab.' }));
    if (!view.as) {
        for (const file of view.sharing.missing_files) {
            const remove = make('button', { type: 'button', className: 'btn-secondary', text: 'Remove old sharing' });
            remove.addEventListener('click', () => save(remove, () =>
                call(`/shares/${encodeURIComponent(file)}`, { method: 'DELETE' })));
            parts.push(make('p', { className: 'bible-note',
                text: `${file} is still shared but no longer exists. If you renamed it, share the new file. ` }, remove));
        }
    }
    bar.replaceChildren(...parts);
}

async function save(control, action) {
    control.disabled = true;
    try {
        await action();
    } catch (error) {
        window.showToast?.(error.message, 'error');
    }
    await loadStoryBible(); // shows what is really stored, also after a failure
}

function sharingControls(file) {
    const ids = new Set(view.sharing.shares.filter(share => share.file === file).map(share => share.user_id));
    const box = make('fieldset', { className: 'bible-sharing' }, make('legend', { text: 'Who else can read this' }));
    if (!view.sharing.members.length) box.append('Nobody else is in this campaign yet.');
    for (const member of view.sharing.members) {
        const input = make('input', { type: 'checkbox', checked: ids.has(member.id) });
        input.addEventListener('change', () => save(input, () => call('/shares', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ file, user_id: member.id, shared: input.checked })
        })));
        box.append(make('label', {}, input, ` ${member.username}`));
    }
    return box;
}

async function showDocument() {
    const mine = request;
    const target = element('story-bible-document');
    if (!view.current) {
        target.replaceChildren(make('p', { className: 'bible-note', text: view.isOwner && !view.as
            ? 'No files yet. Add .md files to the story_bible folder for this campaign.' : 'Nothing to read here.' }));
        return;
    }
    const file = view.current;
    try {
        const prefix = view.as ? `/as/${view.as}` : '';
        const doc = await call(`${prefix}/files/${encodeURIComponent(file)}`);
        if (mine !== request) return;
        target.replaceChildren(...(view.isOwner && !view.as ? [sharingControls(file)] : []), renderMarkdown(doc.content));
    } catch (error) {
        if (mine === request) target.replaceChildren(
            make('p', { className: 'bible-note', text: `Could not open this file: ${error.message}` }));
    }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initStoryBibleTab);
else initStoryBibleTab();

export { initStoryBibleTab, loadStoryBible };
