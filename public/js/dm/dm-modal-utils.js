// Shared modal shell extracted from dm-modals.js.

// Values the open modal started with, when it was opened with guardUnsaved.
let guardedValues = null;

function fieldValues() {
    return [...document.querySelectorAll('#modal-body input, #modal-body textarea, #modal-body select')]
        .map(field => (field.type === 'checkbox' ? field.checked : field.value))
        .join('\u0000');
}

function hasUnsavedModal() {
    return guardedValues !== null && fieldValues() !== guardedValues;
}

function closeModal() {
    guardedValues = null;
    document.getElementById('modal-overlay').classList.remove('active');
}

// What the close button and a click outside the modal call. Code that has just
// saved calls closeModal directly.
function requestCloseModal() {
    if (hasUnsavedModal() && !confirm('Close without saving? What you typed here will be lost.')) return;
    closeModal();
}

function showModal(title, content, { guardUnsaved = false } = {}) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = content;
    document.getElementById('modal-overlay').classList.add('active');
    guardedValues = guardUnsaved ? fieldValues() : null;
}

window.addEventListener('beforeunload', event => {
    if (hasUnsavedModal()) event.preventDefault();
});

Object.assign(window, { closeModal: requestCloseModal });
export { closeModal, showModal };
