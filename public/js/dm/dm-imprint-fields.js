// dm-imprint-fields.js — how the DM's character pages show and set imprints.
import '../imprint-labels.js';

const { patternImprint } = ImprintLabels;

// Select value for an imprint whose type was never recorded.
const TYPE_NOT_SET = 'not-set';

/** The Pattern badge for a character, or '' without the imprint. */
export function patternBadge(character) {
    const imprint = patternImprint(character);
    return imprint ? `<span class="badge ${imprint.badge}" title="${imprint.title}">${imprint.label}</span>` : '';
}

/** The Pattern select for the create form (no character) and the edit form. */
export function patternField(character = {}) {
    const imprinted = Boolean(character.pattern_imprint);
    const known = ['Pattern', 'Argent Refrain'].includes(character.pattern_type);
    const current = !imprinted ? '' : known ? character.pattern_type : TYPE_NOT_SET;
    const options = [['', 'None'], ['Pattern', 'Pattern (primal)'], ['Argent Refrain', 'Dream (Argent Refrain)']];
    if (current === TYPE_NOT_SET) options.push([TYPE_NOT_SET, 'Pattern (type not set)']);
    return `
        <div class="form-group">
            <label for="dm-pattern-type">Pattern Imprint</label>
            <select id="dm-pattern-type" name="pattern_type">
                ${options.map(([value, label]) => `<option value="${value}"${value === current ? ' selected' : ''}>${label}</option>`).join('')}
            </select>
        </div>`;
}

/** Turns the select's value into the two stored fields; "not set" leaves both as they are. */
export function applyPatternChoice(data) {
    const choice = data.pattern_type;
    delete data.pattern_type;
    if (choice === TYPE_NOT_SET) return data;
    data.pattern_imprint = choice ? 1 : 0;
    data.pattern_type = choice || null;
    return data;
}
