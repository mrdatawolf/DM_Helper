// Keeps what the DM is typing on the Story Arcs tab safe.
//
// The tab is rebuilt from HTML strings after most actions. A box is "unsaved"
// when its value differs from its defaultValue (the last text known to be on the
// server), so this module can carry unsaved text, focus, and cursor position
// across a rebuild, and can warn before the page is closed.
//
// Boxes opt in with data-draft-key, a key that stays the same between rebuilds.

const TAB_ID = 'story-arcs-tab';

const normalize = text => String(text ?? '').replace(/\r\n?/g, '\n');

function isUnsaved(el) {
    return normalize(el.value) !== normalize(el.defaultValue);
}

function draftBoxes(root = document.getElementById(TAB_ID)) {
    return root ? [...root.querySelectorAll('[data-draft-key]')] : [];
}

function hasUnsavedDrafts(root) {
    return draftBoxes(root).some(isUnsaved);
}

// Rebuild part of the tab without losing unsaved text or the cursor.
function keepDrafts(render) {
    const active = document.activeElement;
    const before = draftBoxes().map(el => ({
        key: el.dataset.draftKey,
        value: el.value,
        unsaved: isUnsaved(el),
        height: el.style.height,
        scrollTop: el.scrollTop,
        focused: el === active,
        start: el.selectionStart,
        end: el.selectionEnd,
    }));

    render();

    const after = new Map(draftBoxes().map(el => [el.dataset.draftKey, el]));
    for (const draft of before) {
        const el = after.get(draft.key);
        if (!el) continue;
        if (draft.unsaved) el.value = draft.value;
        el.style.height = draft.height;
        if (draft.focused) {
            el.focus({ preventScroll: true });
            el.setSelectionRange(draft.start, draft.end);
        }
        el.scrollTop = draft.scrollTop;
    }
}

// ── Saving ─────────────────────────────────────────────────────

// Saves run one at a time, and loads wait for them, so a slow save can never be
// overtaken by a newer one or by a reload that still sees the old text.
let queue = Promise.resolve();
let saveCount = 0;

function setStatus(el, text, failed = false) {
    // Look the box up again: it may have been rebuilt while the save was running.
    const live = draftBoxes().find(box => box.dataset.draftKey === el.dataset.draftKey);
    const status = live?.parentElement.querySelector(`[data-status-for="${live.dataset.draftKey}"]`);
    if (!status) return;
    status.textContent = text;
    status.classList.toggle('save-status-failed', failed);
}

// Save the given boxes with one request. `send` performs it.
function saveBoxes(boxes, send) {
    if (!boxes.some(isUnsaved)) return queue;

    const sent = new Map(boxes.map(el => [el.dataset.draftKey, el.value]));
    boxes.filter(isUnsaved).forEach(el => setStatus(el, 'Saving…'));
    const changed = boxes.filter(isUnsaved);
    saveCount += 1;

    queue = queue.then(async () => {
        try {
            await send();
            for (const el of [...boxes, ...draftBoxes()]) {
                // Anything typed since the request was sent stays unsaved.
                if (sent.has(el.dataset.draftKey)) {
                    const typed = el.value;
                    el.defaultValue = sent.get(el.dataset.draftKey);
                    if (el.value !== typed) el.value = typed;
                }
            }
            changed.forEach(el => setStatus(el, 'Saved'));
        } catch (err) {
            changed.forEach(el => setStatus(el, 'Not saved', true));
            showToast(`Failed to save: ${err.message}. Your text is still in the box.`, 'error');
        }
    });
    return queue;
}

// Run a load, repeating it if something was saved in the meantime.
async function loadSettled(load) {
    for (;;) {
        await queue;
        const count = saveCount;
        const result = await load();
        if (count === saveCount) return result;
    }
}

const pendingSaves = () => queue;

const saveStatus = key => `<div class="save-status" data-status-for="${key}" aria-live="polite"></div>`;

window.addEventListener('beforeunload', event => {
    if (hasUnsavedDrafts()) event.preventDefault();
});

export { draftBoxes, hasUnsavedDrafts, keepDrafts, loadSettled, pendingSaves, saveBoxes, saveStatus };
