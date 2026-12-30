(function exposeImprintLabels(root, factory) {
    const labels = factory();
    root.ImprintLabels = labels;
    if (typeof module === 'object' && module.exports) {
        module.exports = labels;
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function createImprintLabels() {
    // Short names for imprints (TASK-068). The stored value and the full name
    // of the second Pattern stay "Argent Refrain"; "Dream" is its short form.

    const PRIMAL = Object.freeze({ label: 'Pattern', title: 'The primal Pattern', badge: 'badge-pattern' });
    const DREAM = Object.freeze({ label: 'Dream', title: 'The Argent Refrain', badge: 'badge-argent' });
    const UNSET = Object.freeze({
        label: 'Pattern (type not set)', title: 'Edit the character to set the type', badge: 'badge-pattern'
    });

    /** { label, title, badge } for a character's Pattern imprint, or null without one. */
    function patternImprint(character) {
        // Older characters can hold a word such as "Basic" instead of 1.
        if (!character.pattern_imprint) return null;
        if (character.pattern_type === 'Argent Refrain') return DREAM;
        return character.pattern_type === 'Pattern' ? PRIMAL : UNSET;
    }

    return Object.freeze({ patternImprint });
}));
