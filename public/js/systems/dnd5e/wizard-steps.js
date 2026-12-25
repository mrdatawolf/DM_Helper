import '../../dnd5e-build-rules.js';

// D&D 5e character-wizard steps (CONTRACT-004 step orders, CONTRACT-005 shape).
// Every step returns the complete current `dnd5e_build` from collect(), plus
// flat preview values (names, final scores, HP) that the review shows and the
// Amber steps read. The server recomputes everything from the build.

const Rules = globalThis.Dnd5eBuildRules;
const [systemContentResponse, packResponse] = await Promise.all([
    fetch('/api/system/content/wizard'),
    fetch('/api/system/content/build-pack')
]);
if (!systemContentResponse.ok) throw new Error(`Failed to load system wizard content (${systemContentResponse.status}).`);
if (!packResponse.ok) throw new Error(`Failed to load character options (${packResponse.status}).`);
const { STAT_KEYS, STAT_FULL } = await systemContentResponse.json();
const PACK = await packResponse.json();

const STANDARD_ARRAY = Rules.STANDARD_ARRAY;
const FIELD = 'dnd5e_build';
const drafts = new WeakMap();
const byId = new Map(['classes', 'species', 'backgrounds', 'feats', 'options', 'spells']
    .flatMap(key => (PACK[key] || []).map(entry => [entry.id, entry])));

function draftFor(state) {
    if (!drafts.has(state)) {
        drafts.set(state, {
            identity: { name: state.name || '', backstory: state.backstory || '' },
            classId: '', backgroundId: '', speciesId: '',
            increasePattern: null, increases: {},
            assignment: Object.fromEntries(STAT_KEYS.map(stat => [stat, null])),
            selections: {},
            skillAdjustments: { add: [], remove: [] },
            adjustmentNotice: null
        });
    }
    return drafts.get(state);
}

function universeModifiers(state) {
    return state.abilityScoreModifiers || {};
}

function currentBuild(draft) {
    const baseScores = Object.fromEntries(STAT_KEYS.filter(stat => draft.assignment[stat] !== null)
        .map(stat => [stat, draft.assignment[stat]]));
    return {
        version: 1, contentRevision: PACK.contentRevision,
        classId: draft.classId, backgroundId: draft.backgroundId, speciesId: draft.speciesId,
        baseScores, backgroundIncreases: { ...draft.increases }, selections: draft.selections,
        ...(draft.skillAdjustments.add.length || draft.skillAdjustments.remove.length
            ? { skillAdjustments: draft.skillAdjustments } : {})
    };
}

function evaluate(state) {
    return Rules.evaluateBuild(PACK, currentBuild(draftFor(state)), { universeModifiers: universeModifiers(state) });
}

/** Drops selections an upstream change made stale, before rendering or collecting. */
function prune(state) {
    const draft = draftFor(state);
    draft.selections = Rules.pruneSelections(PACK, currentBuild(draft), { universeModifiers: universeModifiers(state) });
}

function element(container, tag, attributes = {}, text = '') {
    const node = container.ownerDocument.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) {
        if (name === 'className') node.className = value;
        else node.setAttribute(name, value);
    }
    node.textContent = text;
    return node;
}

function labeledControl(container, labelText, control) {
    const label = element(container, 'label', { className: 'form-group' });
    label.append(element(container, 'span', {}, labelText), control);
    container.appendChild(label);
}

function names(ids) {
    return ids.map(id => byId.get(id)?.name || id).join(', ');
}

// Which step owns an error, by its choiceId: the build's own keys, or the step
// whose choice instance it names.
const STEP_KEYS = Object.freeze({
    class: ['classId'],
    background: ['backgroundId', 'backgroundIncreases'],
    species: ['speciesId'],
    abilities: ['baseScores'],
    'class-options': ['skillAdjustments'],
    spells: []
});

function ownedErrors(state, step) {
    const evaluation = evaluate(state);
    const instanceStep = new Map(evaluation.instances.map(instance => [instance.instanceId, instance.step]));
    const owned = evaluation.errors.filter(error => {
        if (error.code === 'score_cap') return step === 'abilities';
        if (STEP_KEYS[step].includes(error.choiceId)) return true;
        return instanceStep.get(error.choiceId) === step;
    });
    // Page order: the step's own fields (top of the page) before its choices.
    const rank = error => (STEP_KEYS[step].includes(error.choiceId) ? STEP_KEYS[step].indexOf(error.choiceId) : STEP_KEYS[step].length);
    return owned.map((error, index) => ({ error, index }))
        .sort((a, b) => rank(a.error) - rank(b.error) || a.index - b.index)
        .map(({ error }) => error);
}

function ownsChoice(step) {
    return (errorBody, state) => {
        if (errorBody?.field !== FIELD || !errorBody.choiceId) return false;
        if (errorBody.code === 'score_cap') return step === 'abilities';
        if (STEP_KEYS[step].includes(errorBody.choiceId)) return true;
        return evaluate(state).instances.some(instance => instance.instanceId === errorBody.choiceId && instance.step === step);
    };
}

function previewFields(state) {
    const draft = draftFor(state);
    const evaluation = evaluate(state);
    const cls = byId.get(draft.classId);
    const fields = { level: 1 };
    if (cls) fields.class_type = cls.name;
    if (byId.get(draft.backgroundId)) fields.background = byId.get(draft.backgroundId).name;
    if (byId.get(draft.speciesId)) fields.species = byId.get(draft.speciesId).name;
    if (STAT_KEYS.every(stat => evaluation.scores[stat] !== null)) {
        for (const stat of STAT_KEYS) fields[Rules.FULL_NAMES[stat]] = evaluation.scores[stat];
        if (cls) {
            const hp = Math.max(1, cls.hitDie + Rules.modifier(evaluation.scores.CON));
            fields.max_hp = hp;
            fields.current_hp = hp;
        }
    }
    if (evaluation.result) {
        fields.size = evaluation.result.size;
        fields.languages = names(evaluation.result.languages);
    }
    return fields;
}

function collectBuild(state) {
    prune(state);
    return { [FIELD]: JSON.parse(JSON.stringify(currentBuild(draftFor(state)))), ...previewFields(state) };
}

function firstMessage(errors) {
    return errors.length ? errors[0].message : null;
}

/** A card grid for picking one content entry. */
function entryCards(root, entries, selectedId, attribute, describe, onPick) {
    const grid = element(root, 'div', { className: 'class-card-grid' });
    for (const entry of entries) {
        const selected = entry.id === selectedId;
        const button = element(root, 'button', {
            type: 'button', className: `class-card${selected ? ' selected' : ''}`,
            [attribute]: entry.id, 'aria-pressed': String(selected)
        });
        button.appendChild(element(root, 'strong', {}, entry.name));
        for (const line of describe(entry)) button.appendChild(element(root, 'small', { className: 'card-detail' }, line));
        button.addEventListener('click', () => onPick(entry));
        grid.appendChild(button);
    }
    root.appendChild(grid);
}

/** Renders the choice instances that belong to one step. */
function renderChoices(root, state, step, rerender) {
    const draft = draftFor(state);
    const evaluation = evaluate(state);
    const instances = evaluation.instances.filter(instance => instance.step === step);
    for (const instance of instances.filter(i => !i.deferred)) {
        const fieldset = element(root, 'fieldset', { className: 'build-choice', 'data-choice': instance.instanceId });
        const countText = instance.fixed ? '' : ` — choose ${instance.count}`;
        fieldset.appendChild(element(root, 'legend', {}, `${instance.label}${countText} (${instance.sourceLabel})`));
        if (instance.note) fieldset.appendChild(element(root, 'p', { className: 'panel-note house-rule' }, instance.note));
        if (instance.fixed) {
            fieldset.appendChild(element(root, 'p', { className: 'build-fixed' },
                `${names(instance.selected)} (set by ${instance.sourceLabel})`));
            root.appendChild(fieldset);
            continue;
        }
        const chosen = draft.selections[instance.instanceId] || [];
        for (const option of instance.options) {
            const control = element(root, 'input', {
                type: instance.count === 1 ? 'radio' : 'checkbox',
                name: instance.instanceId, value: option.id
            });
            control.checked = chosen.includes(option.id);
            control.disabled = !option.available && !control.checked;
            control.addEventListener('change', () => {
                const current = draft.selections[instance.instanceId] || [];
                let next;
                if (instance.count === 1) next = control.checked ? [option.id] : [];
                else if (control.checked) next = current.length < instance.count ? [...current, option.id] : current;
                else next = current.filter(id => id !== option.id);
                if (next.length) draft.selections[instance.instanceId] = next;
                else delete draft.selections[instance.instanceId];
                prune(state);
                rerender();
            });
            const label = element(root, 'label', { className: `build-option${option.available ? '' : ' unavailable'}` });
            label.append(control, element(root, 'span', {}, option.name));
            if (option.detail) label.appendChild(element(root, 'small', { className: 'option-detail' }, option.detail));
            if (option.description && option.detail) label.title = option.description;
            if (option.reason) label.appendChild(element(root, 'small', { className: 'option-reason' }, option.reason));
            fieldset.appendChild(label);
        }
        root.appendChild(fieldset);
        if (step === 'class-options' && instance.kind === 'skill') renderAdjustSkills(root, state, rerender);
    }
    const deferred = instances.filter(i => i.deferred);
    if (deferred.length) {
        root.appendChild(element(root, 'p', { className: 'panel-note build-deferred' },
            `Chosen later (not yet in the wizard): ${deferred.map(i => `${i.label} (${i.sourceLabel})`).join('; ')}.`));
    }
}

/** Native checkboxes keep the house rule usable with keyboard and touch. */
function renderAdjustSkills(root, state, rerender) {
    const draft = draftFor(state);
    const evaluation = evaluate(state);
    const suggested = new Set(evaluation.suggestedSkills);
    const adjusted = new Set(evaluation.adjustedSkills);
    const fieldset = element(root, 'fieldset', { className: 'build-choice skill-adjustments' });
    fieldset.appendChild(element(root, 'legend', {}, 'Adjust skills (house rule)'));
    fieldset.appendChild(element(root, 'p', { className: 'panel-note' },
        'Choose your normal skills first, then tick any skills to add or untick any to drop. There is no limit. Expertise needs a ticked skill.'));
    fieldset.appendChild(element(root, 'p', { className: 'panel-note', 'data-suggested-skills': '' },
        `Rules suggested: ${names([...suggested]) || 'none yet'}.`));
    if (draft.adjustmentNotice) fieldset.appendChild(element(root, 'p', { role: 'status' }, draft.adjustmentNotice));
    const grid = element(root, 'div', { className: 'skill-adjustments-grid' });
    for (const skill of PACK.options.filter(option => option.kind === 'skill')) {
        const control = element(root, 'input', { type: 'checkbox', name: 'skillAdjustments', value: skill.id });
        control.checked = adjusted.has(skill.id);
        const marker = draft.skillAdjustments.add.includes(skill.id) ? ' (added by hand)'
            : draft.skillAdjustments.remove.includes(skill.id) ? ' (dropped by hand)' : '';
        const label = element(root, 'label', { className: 'skill-adjustment-option' });
        label.append(control, element(root, 'span', {}, skill.name + marker));
        control.addEventListener('change', () => {
            const before = evaluate(state).instances.filter(i => i.kind === 'expertise');
            draft.skillAdjustments.add = draft.skillAdjustments.add.filter(id => id !== skill.id);
            draft.skillAdjustments.remove = draft.skillAdjustments.remove.filter(id => id !== skill.id);
            if (control.checked !== suggested.has(skill.id)) {
                draft.skillAdjustments[control.checked ? 'add' : 'remove'].push(skill.id);
            }
            prune(state);
            const cleared = before.some(i => i.selected.some(id => !(draft.selections[i.instanceId] || []).includes(id)));
            draft.adjustmentNotice = cleared
                ? 'An Expertise selection was cleared because its skill was dropped. Choose another proficient skill for Expertise.' : null;
            rerender();
            // Re-rendering must not lose the keyboard user's place.
            [...root.querySelectorAll('input[name="skillAdjustments"]')].find(input => input.value === skill.id)?.focus();
        });
        grid.appendChild(label);
    }
    fieldset.appendChild(grid);
    root.appendChild(fieldset);
}

function stepRoot(container) {
    const root = element(container, 'div', { className: 'dnd-build-step' });
    container.appendChild(root);
    return root;
}

function grantSummary(entity) {
    const groups = {};
    for (const grant of entity.grants || []) {
        if (['skill', 'tool', 'feat'].includes(grant.kind)) (groups[grant.kind] ||= []).push(grant.targetId);
    }
    const lines = [];
    if (groups.skill) lines.push(`Skills: ${names(groups.skill)}`);
    if (groups.tool) lines.push(`Tool: ${names(groups.tool)}`);
    if (groups.feat) lines.push(`Feat: ${names(groups.feat)}`);
    return lines;
}

const identityStep = Object.freeze({
    id: 'system:dnd5e:identity', title: 'Who Are You?', order: 10,
    render(container, state) {
        const draft = draftFor(state).identity;
        const name = element(container, 'input', { type: 'text', name: 'name', required: 'required' });
        name.value = draft.name;
        name.addEventListener('input', () => { draft.name = name.value; });
        labeledControl(container, 'Character Name', name);
        const backstory = element(container, 'textarea', { name: 'backstory', rows: '5' });
        backstory.value = draft.backstory;
        backstory.addEventListener('input', () => { draft.backstory = backstory.value; });
        labeledControl(container, 'Backstory', backstory);
    },
    validate(state) {
        return draftFor(state).identity.name.trim() ? null : 'Character name is required.';
    },
    collect(state) {
        const draft = draftFor(state).identity;
        return { name: draft.name.trim(), backstory: draft.backstory.trim(), ...collectBuild(state) };
    }
});

const classSelectionStep = Object.freeze({
    id: 'system:dnd5e:class-selection', title: 'Class', order: 21,
    render(container, state) {
        const draft = draftFor(state);
        const root = stepRoot(container);
        const rerender = () => { root.replaceChildren(); draw(); };
        function draw() {
            entryCards(root, PACK.classes, draft.classId, 'data-class',
                cls => [`Hit die d${cls.hitDie} · Saves ${cls.saves.join(', ')}`, `Primary: ${cls.primary.join(', ')}`],
                cls => { draft.classId = cls.id; prune(state); rerender(); });
        }
        draw();
    },
    validate(state) { return firstMessage(ownedErrors(state, 'class')); },
    collect(state) { return collectBuild(state); },
    ownsSubmissionError: ownsChoice('class')
});

const backgroundStep = Object.freeze({
    id: 'system:dnd5e:background', title: 'Background', order: 22,
    render(container, state) {
        const draft = draftFor(state);
        const root = stepRoot(container);
        const rerender = () => { root.replaceChildren(); draw(); };
        function setIncreases(values) {
            draft.increases = values;
            prune(state);
            rerender();
        }
        function draw() {
            entryCards(root, PACK.backgrounds, draft.backgroundId, 'data-background',
                background => [`Abilities: ${background.abilities.join(', ')}`, ...grantSummary(background)],
                background => {
                    draft.backgroundId = background.id;
                    draft.increasePattern = null;
                    draft.increases = {};
                    prune(state);
                    rerender();
                });
            const background = byId.get(draft.backgroundId);
            if (!background) return;
            const increases = element(root, 'fieldset', { className: 'build-choice', 'data-choice': 'backgroundIncreases' });
            increases.appendChild(element(root, 'legend', {}, `Ability score increases (${background.name})`));
            for (const pattern of background.increasePatterns) {
                const key = pattern.join('-');
                const radio = element(root, 'input', { type: 'radio', name: 'increase_pattern', value: key });
                radio.checked = draft.increasePattern === key;
                radio.addEventListener('change', () => {
                    draft.increasePattern = key;
                    setIncreases(key === '1-1-1' ? Object.fromEntries(background.abilities.map(stat => [stat, 1])) : {});
                });
                const label = element(root, 'label', { className: 'build-option' });
                label.append(radio, element(root, 'span', {}, pattern.map(value => `+${value}`).join(' / ')));
                increases.appendChild(label);
            }
            if (draft.increasePattern === '2-1') {
                const plusTwo = Object.keys(draft.increases).find(stat => draft.increases[stat] === 2) || '';
                const plusOne = Object.keys(draft.increases).find(stat => draft.increases[stat] === 1) || '';
                for (const [amount, current, other] of [[2, plusTwo, plusOne], [1, plusOne, plusTwo]]) {
                    const select = element(root, 'select', { name: `increase_${amount}` });
                    select.appendChild(element(root, 'option', { value: '' }, 'Choose…'));
                    for (const stat of background.abilities) {
                        const option = element(root, 'option', { value: stat }, STAT_FULL[stat] || stat);
                        option.disabled = stat === other;
                        select.appendChild(option);
                    }
                    select.value = current;
                    select.addEventListener('change', () => {
                        const values = {};
                        const two = amount === 2 ? select.value : plusTwo;
                        const one = amount === 1 ? select.value : plusOne;
                        if (two) values[two] = 2;
                        if (one && one !== two) values[one] = 1;
                        setIncreases(values);
                    });
                    labeledControl(increases, `+${amount} to`, select);
                }
            }
            root.appendChild(increases);
            renderChoices(root, state, 'background', rerender);
        }
        draw();
    },
    validate(state) { return firstMessage(ownedErrors(state, 'background').filter(e => e.code !== 'score_cap')); },
    collect(state) { return collectBuild(state); },
    ownsSubmissionError: ownsChoice('background')
});

const speciesStep = Object.freeze({
    id: 'system:dnd5e:species', title: 'Species', order: 23,
    render(container, state) {
        const draft = draftFor(state);
        const root = stepRoot(container);
        const rerender = () => { root.replaceChildren(); draw(); };
        function draw() {
            entryCards(root, PACK.species, draft.speciesId, 'data-species',
                species => [`Size: ${species.sizeOptions.join(' or ')} · Speed ${species.speed} ft`, `Traits: ${species.traits.join(', ')}`],
                species => { draft.speciesId = species.id; prune(state); rerender(); });
            if (byId.get(draft.speciesId)) renderChoices(root, state, 'species', rerender);
        }
        draw();
    },
    validate(state) { return firstMessage(ownedErrors(state, 'species')); },
    collect(state) { return collectBuild(state); },
    ownsSubmissionError: ownsChoice('species')
});

const abilityScoresStep = Object.freeze({
    id: 'system:dnd5e:ability-scores', title: 'Assign Stats', order: 30,
    render(container, state) {
        const draft = draftFor(state);
        const assignment = draft.assignment;
        let selectedScore = null;
        const modifiers = universeModifiers(state);
        const intro = element(container, 'p', {}, 'Choose a value, then choose a stat. Select an assigned stat to return its value.');
        const chips = element(container, 'div', { className: 'array-chips' });
        const grid = element(container, 'div', { className: 'stat-assignment-grid' });
        const chipButtons = new Map();
        const statCards = new Map();

        function signed(value) {
            return value === 0 ? '' : (value > 0 ? `+${value}` : String(value));
        }

        function refresh() {
            const usedScores = new Set(Object.values(assignment).filter(score => score !== null));
            for (const [score, chip] of chipButtons) {
                const used = usedScores.has(score);
                chip.disabled = used;
                chip.classList.toggle('used', used);
                chip.classList.toggle('selected', selectedScore === score && !used);
                chip.setAttribute('aria-pressed', String(selectedScore === score && !used));
            }
            for (const [stat, card] of statCards) {
                const base = assignment[stat];
                const background = Number(draft.increases[stat]) || 0;
                const universe = Number(modifiers[stat]) || 0;
                card.querySelector('.ssc-base').textContent = base === null ? '—' : String(base);
                card.querySelector('.ssc-bg-mod').textContent = background ? `${signed(background)} background` : '';
                const universeNode = card.querySelector('.ssc-amber-mod');
                universeNode.textContent = signed(universe);
                universeNode.classList.toggle('neg', universe < 0);
                card.querySelector('.ssc-final').textContent = base === null ? '' : `Final: ${base + background + universe}`;
                card.classList.toggle('has-value', base !== null);
                card.classList.toggle('targeted', selectedScore !== null && base === null);
            }
        }

        for (const score of STANDARD_ARRAY) {
            const chip = element(container, 'button', {
                type: 'button', className: 'chip', 'data-score': String(score),
                'aria-label': `Assign score ${score}`, 'aria-pressed': 'false'
            }, String(score));
            chip.addEventListener('click', () => {
                if (chip.disabled) return;
                selectedScore = selectedScore === score ? null : score;
                refresh();
            });
            chipButtons.set(score, chip);
            chips.appendChild(chip);
        }

        for (const stat of STAT_KEYS) {
            const card = element(container, 'button', {
                type: 'button', className: 'stat-slot-card', 'data-stat': stat,
                'aria-label': `Assign ${STAT_FULL[stat]} (${stat})`
            });
            card.append(
                element(container, 'span', { className: 'ssc-name' }, `${STAT_FULL[stat]} (${stat})`),
                element(container, 'span', { className: 'ssc-base' }),
                element(container, 'span', { className: 'ssc-mod-row' })
            );
            card.querySelector('.ssc-mod-row').append(
                element(container, 'span', { className: 'ssc-bg-mod' }),
                element(container, 'span', { className: 'ssc-amber-mod' }),
                element(container, 'span', { className: 'ssc-final' })
            );
            card.addEventListener('click', () => {
                if (selectedScore === null) {
                    if (assignment[stat] !== null) assignment[stat] = null;
                } else {
                    assignment[stat] = selectedScore;
                    selectedScore = null;
                }
                refresh();
            });
            statCards.set(stat, card);
            grid.appendChild(card);
        }
        container.append(intro, chips, grid);
        refresh();
    },
    validate(state) {
        const assignment = draftFor(state).assignment;
        const missing = STAT_KEYS.filter(stat => assignment[stat] === null);
        if (missing.length) return `Assign a value to all six stats. Missing: ${missing.join(', ')}.`;
        return firstMessage(ownedErrors(state, 'abilities'));
    },
    collect(state) { return collectBuild(state); },
    ownsSubmissionError: ownsChoice('abilities')
});

function classGateStatus(cls, scores) {
    if (cls.id === 'Fighter' || cls.id === 'srd:class:fighter') {
        const pass = scores.STR >= 13 || scores.DEX >= 13;
        return { pass, warnings: pass ? [] : [`STR or DEX 13 (you have STR ${scores.STR}, DEX ${scores.DEX})`] };
    }
    const warnings = Object.entries(cls.minStats || {})
        .filter(([stat, minimum]) => stat !== '_or_' && scores[stat] < minimum)
        .map(([stat, minimum]) => `${stat} ${minimum} (you have ${scores[stat]})`);
    return { pass: warnings.length === 0, warnings };
}

// Class options (50): the chosen class, its suggested minimums against the
// final scores, and its level-1 choices (skills, tools, Weapon Mastery,
// Fighting Style, Expertise, Divine/Primal Order, invocations). Class choices
// come after background and species, so skills already owned are greyed out.
const classOptionsStep = Object.freeze({
    id: 'system:dnd5e:class-options', title: 'Class Options', order: 50,
    render(container, state) {
        const draft = draftFor(state);
        const cls = byId.get(draft.classId);
        if (!cls) return;
        const root = stepRoot(container);
        const rerender = () => { root.replaceChildren(); draw(); };
        function draw() {
            const { scores } = evaluate(state);
            const gate = classGateStatus(cls, scores);
            const summary = element(root, 'div', { className: `class-card selected${gate.pass ? '' : ' soft-warn'}`, 'data-class': cls.id });
            summary.appendChild(element(root, 'strong', {}, cls.name));
            summary.appendChild(element(root, 'small', { className: 'card-detail' }, cls.desc || ''));
            const features = (cls.progression?.[0]?.features || []).map(feature => feature.name);
            if (features.length) summary.appendChild(element(root, 'small', { className: 'card-detail' }, `Level 1: ${features.join(', ')}`));
            if (!gate.pass) summary.appendChild(element(root, 'small', { className: 'cls-warn-msg' }, `Suggested: ${gate.warnings.join(', ')}`));
            root.appendChild(summary);
            root.appendChild(element(root, 'p', { className: 'panel-note' },
                'Suggested minimums are advice only. Go Back to choose a different class.'));
            renderChoices(root, state, 'class-options', rerender);
        }
        draw();
    },
    validate(state) { return firstMessage(ownedErrors(state, 'class-options')); },
    collect(state) { return collectBuild(state); },
    ownsSubmissionError: ownsChoice('class-options'),
    footnote(state) {
        const evaluation = evaluate(state);
        const adjustments = draftFor(state).skillAdjustments;
        return `Final skills: ${names(evaluation.result?.skills || evaluation.adjustedSkills) || 'none'}. ` +
            `Skill adjustments (house rule) — added: ${names(adjustments.add) || 'none'}; dropped: ${names(adjustments.remove) || 'none'}.`;
    }
});

function hasSpellChoices(state) {
    return evaluate(state).instances.some(instance => instance.step === 'spells');
}

/** "Wizard: INT, 2 level-1 slots" — the class's casting, if it has any at level 1. */
function castingSummary(cls) {
    const row = cls?.progression?.find(entry => entry.level === 1);
    if (!cls?.spellcasting || !row) return null;
    if (row.pactMagic) {
        return `${cls.name} spellcasting ability: ${cls.spellcasting.ability}. Pact Magic: ${row.pactMagic.slots} level-${row.pactMagic.slotLevel} slot${row.pactMagic.slots === 1 ? '' : 's'}, regained on a Short or Long Rest.`;
    }
    const slots = Object.entries(row.spellSlots || {}).filter(([, total]) => total > 0)
        .map(([level, total]) => `${total} level-${level}`);
    if (!slots.length) return null;
    return `${cls.name} spellcasting ability: ${cls.spellcasting.ability}. Spell slots: ${slots.join(', ')}.`;
}

// Spells (55): every cantrip and spell choice from any source — class,
// class options such as Pact of the Tome, feats such as Magic Initiate, and
// species — each in its own group (CONTRACT-004). Skipped when there are none.
const spellsStep = Object.freeze({
    id: 'system:dnd5e:spells', title: 'Spells', order: 55,
    shouldSkip(state) { return !hasSpellChoices(state); },
    render(container, state) {
        const draft = draftFor(state);
        const root = stepRoot(container);
        const rerender = () => { root.replaceChildren(); draw(); };
        function draw() {
            const summary = castingSummary(byId.get(draft.classId));
            if (summary) root.appendChild(element(root, 'p', { className: 'panel-note spell-casting-summary' }, summary));
            if (draft.classId === 'srd:class:wizard') {
                root.appendChild(element(root, 'p', { className: 'panel-note' },
                    'Fill your spellbook first, then prepare spells from it. Unprepared spellbook spells stay in your book.'));
            }
            renderChoices(root, state, 'spells', rerender);
        }
        draw();
    },
    validate(state) { return firstMessage(ownedErrors(state, 'spells')); },
    collect(state) { return collectBuild(state); },
    ownsSubmissionError: ownsChoice('spells')
});

const steps = Object.freeze([
    identityStep, classSelectionStep, backgroundStep, speciesStep, abilityScoresStep,
    classOptionsStep, spellsStep
]);

export { steps, classGateStatus, PACK };
