import '../../dnd5e-build-rules.js';

// D&D level-up panel (TASK-056, CONTRACT-004 "Advancement"). Shown in a modal
// from the player's character sheet and the DM's character cards. It replays
// the stored build with the shared evaluator to show the next level's choices
// and a preview; the server replays it again and applies the result.

const Rules = globalThis.Dnd5eBuildRules;
let packPromise = null;

function loadPack(fetchImpl, token) {
    if (!packPromise) {
        packPromise = fetchImpl('/api/system/content/build-pack?levels=all', { headers: { Authorization: `Bearer ${token}` } }).then(response => {
            if (!response.ok) throw new Error(`Failed to load character options (${response.status}).`);
            return response.json();
        });
        packPromise.catch(() => { packPromise = null; });
    }
    return packPromise;
}

function element(doc, tag, attributes = {}, text = '') {
    const node = doc.createElement(tag);
    for (const [name, value] of Object.entries(attributes)) {
        if (name === 'className') node.className = value;
        else node.setAttribute(name, value);
    }
    node.textContent = text;
    return node;
}

async function request(fetchImpl, token, method, url, body) {
    const response = await fetchImpl(url, {
        method,
        headers: { Authorization: `Bearer ${token}`, ...(body ? { 'Content-Type': 'application/json' } : {}) },
        body: body ? JSON.stringify(body) : undefined
    });
    let data = null;
    try { data = await response.json(); } catch { data = null; }
    if (!response.ok) {
        const error = new Error(data?.error || `Request failed (${response.status})`);
        error.body = data;
        error.status = response.status;
        throw error;
    }
    return data;
}

/**
 * Opens the level-up flow for one character inside `mount`.
 * @param {{characterId:number, token:string, mount:HTMLElement, onDone?:Function, onLevel?:Function, fetchImpl?:Function}} options
 */
async function openLevelUp({ characterId, token, mount, onDone = () => {}, onLevel = () => {}, fetchImpl = globalThis.fetch.bind(globalThis) }) {
    const doc = mount.ownerDocument;
    const base = `/api/characters/${characterId}/level-up`;
    let pack;
    let context;
    let selections = {};
    let message = null;
    let leveled = false;

    function status(text, className = 'panel-note') {
        mount.replaceChildren(element(doc, 'p', { className }, text));
    }

    async function reload() {
        status('Loading…');
        try {
            [pack, context] = await Promise.all([loadPack(fetchImpl, token), request(fetchImpl, token, 'GET', base)]);
        } catch (error) {
            status(error.message, 'panel-note error');
            return;
        }
        selections = {};
        draw();
    }

    const byId = id => ['classes', 'subclasses', 'species', 'backgrounds', 'feats', 'options', 'spells']
        .map(key => (pack[key] || []).find(entry => entry.id === id)).find(Boolean);
    const nameOf = id => byId(id)?.name || id;

    function candidate() {
        return { ...context.build, levels: [...context.build.levels, { selections }] };
    }

    function evaluate(build) {
        return Rules.evaluateBuild(pack, build, { universeModifiers: context.universeModifiers || {} });
    }

    function draw() {
        mount.replaceChildren();
        if (context.legacy) return drawConfirm();
        if (leveled) {
            mount.appendChild(element(doc, 'p', { className: 'panel-note success', 'data-leveled': String(context.level) },
                `Now level ${context.level}.`));
        }
        if (context.level >= context.maxLevel) {
            mount.appendChild(element(doc, 'p', { className: 'panel-note' }, `Level ${context.maxLevel} is the highest level.`));
            return drawDone();
        }
        drawChoices();
    }

    function drawDone() {
        const done = element(doc, 'button', { type: 'button', className: 'btn-secondary', 'data-level-up-done': '' }, 'Done');
        done.addEventListener('click', () => onDone({ leveled }));
        mount.appendChild(done);
    }

    // A character made before builds were recorded: confirm its class (and
    // subclass) once; its sheet is taken as it stands (CONTRACT-004 Q5).
    function drawConfirm() {
        const form = element(doc, 'form', { className: 'level-up-confirm' });
        form.appendChild(element(doc, 'p', { className: 'panel-note' },
            `This level-${context.level} character was made before the builder recorded choices. Confirm its class once; ` +
            'its sheet is kept as it is, and later levels are added on top.'));
        const classSelect = element(doc, 'select', { name: 'classId' });
        classSelect.appendChild(element(doc, 'option', { value: '' }, 'Choose a class…'));
        for (const cls of pack.classes) classSelect.appendChild(element(doc, 'option', { value: cls.id }, cls.name));
        classSelect.value = context.suggestion?.classId || '';
        const subclassLabel = element(doc, 'label', { className: 'form-group' });
        const subclassSelect = element(doc, 'select', { name: 'subclassId' });
        function fillSubclasses() {
            const cls = pack.classes.find(entry => entry.id === classSelect.value);
            subclassSelect.replaceChildren(element(doc, 'option', { value: '' }, 'Choose a subclass…'));
            for (const sub of (pack.subclasses || []).filter(entry => entry.classId === classSelect.value)) {
                subclassSelect.appendChild(element(doc, 'option', { value: sub.id }, sub.name));
            }
            if (context.suggestion?.subclassId) subclassSelect.value = context.suggestion.subclassId;
            subclassLabel.hidden = !cls || context.level < (cls.subclassLevel || 3);
        }
        classSelect.addEventListener('change', fillSubclasses);
        const classLabel = element(doc, 'label', { className: 'form-group' });
        classLabel.append(element(doc, 'span', {}, 'Class'), classSelect);
        subclassLabel.append(element(doc, 'span', {}, 'Subclass'), subclassSelect);
        form.append(classLabel, subclassLabel);
        fillSubclasses();
        if (message) form.appendChild(element(doc, 'p', { className: 'panel-note error', role: 'alert' }, message));
        form.appendChild(element(doc, 'button', { type: 'submit', className: 'btn-primary' }, 'Confirm'));
        form.addEventListener('submit', async event => {
            event.preventDefault();
            try {
                await request(fetchImpl, token, 'POST', `${base}/confirm`, {
                    classId: classSelect.value, ...(subclassLabel.hidden ? {} : { subclassId: subclassSelect.value })
                });
                message = null;
                await reload();
            } catch (error) {
                message = error.message;
                draw();
            }
        });
        mount.appendChild(form);
    }

    function choiceControls(fieldset, instance) {
        const chosen = selections[instance.instanceId] || [];
        const set = values => {
            if (values.length) selections[instance.instanceId] = values;
            else delete selections[instance.instanceId];
            message = null;
            draw();
        };
        if (instance.kind === 'abilityIncrease') {
            // The same ability may be chosen twice: +2 to one score.
            for (let index = 0; index < instance.count; index += 1) {
                const select = element(doc, 'select', { name: `${instance.instanceId}#${index}`, 'aria-label': `Increase ${index + 1}` });
                select.appendChild(element(doc, 'option', { value: '' }, 'Choose…'));
                for (const option of instance.options) {
                    select.appendChild(element(doc, 'option', { value: option.id }, `${option.name} +1`));
                }
                select.value = chosen[index] || '';
                select.addEventListener('change', () => {
                    const next = Array.from({ length: instance.count }, (_, i) => (i === index ? select.value : chosen[i] || ''));
                    set(next.filter(Boolean));
                });
                fieldset.appendChild(select);
            }
            return;
        }
        for (const option of instance.options) {
            const control = element(doc, 'input', { type: instance.count === 1 ? 'radio' : 'checkbox', name: instance.instanceId, value: option.id });
            control.checked = chosen.includes(option.id);
            control.disabled = !option.available && !control.checked;
            control.addEventListener('change', () => {
                if (instance.count === 1) return set(control.checked ? [option.id] : []);
                if (control.checked) return set(chosen.length < instance.count ? [...chosen, option.id] : chosen);
                return set(chosen.filter(id => id !== option.id));
            });
            const label = element(doc, 'label', { className: `build-option${option.available ? '' : ' unavailable'}` });
            label.append(control, element(doc, 'span', {}, option.name));
            if (option.detail) label.appendChild(element(doc, 'small', { className: 'option-detail' }, option.detail));
            if (option.reason) label.appendChild(element(doc, 'small', { className: 'option-reason' }, option.reason));
            fieldset.appendChild(label);
        }
    }

    function drawChoices() {
        const nextLevel = context.level + 1;
        let evaluation = evaluate(candidate());
        // Drop picks an earlier change made stale (a different feat, say).
        const offered = new Set(evaluation.instances.filter(i => i.level === nextLevel && !i.fixed).map(i => i.instanceId));
        const stale = Object.keys(selections).filter(key => !offered.has(key));
        if (stale.length) {
            for (const key of stale) delete selections[key];
            evaluation = evaluate(candidate());
        }
        const previous = evaluate(context.build).result;
        mount.appendChild(element(doc, 'h4', {}, `Level ${context.level} → ${nextLevel}`));
        const instances = evaluation.instances.filter(instance => instance.level === nextLevel);
        if (!instances.some(instance => !instance.fixed)) {
            mount.appendChild(element(doc, 'p', { className: 'panel-note' }, 'No choices this level.'));
        }
        for (const instance of instances) {
            const fieldset = element(doc, 'fieldset', { className: 'build-choice', 'data-choice': instance.instanceId });
            const countText = instance.fixed ? '' : ` — choose ${instance.count}`;
            fieldset.appendChild(element(doc, 'legend', {}, `${instance.label}${countText} (${instance.sourceLabel})`));
            if (instance.note) fieldset.appendChild(element(doc, 'p', { className: 'panel-note house-rule' }, instance.note));
            if (instance.fixed) fieldset.appendChild(element(doc, 'p', { className: 'build-fixed' }, instance.selected.map(nameOf).join(', ')));
            else choiceControls(fieldset, instance);
            mount.appendChild(fieldset);
        }
        const errors = evaluation.errors.filter(error => error.level === nextLevel || error.level === undefined);
        if (evaluation.result && previous) drawPreview(previous, evaluation.result, nextLevel);
        const shown = message || (errors.length ? errors[0].message : null);
        if (shown) mount.appendChild(element(doc, 'p', { className: 'panel-note error', role: 'alert' }, shown));
        const actions = element(doc, 'div', { className: 'level-up-actions' });
        const submit = element(doc, 'button', { type: 'button', className: 'btn-primary', 'data-level-up-submit': '' },
            leveled ? `Level up again (to ${nextLevel})` : `Level up to ${nextLevel}`);
        submit.disabled = !evaluation.result;
        submit.addEventListener('click', () => send(nextLevel));
        actions.appendChild(submit);
        mount.appendChild(actions);
        drawDone();
    }

    function drawPreview(previous, next, nextLevel) {
        const list = element(doc, 'ul', { className: 'level-up-preview' });
        const line = text => list.appendChild(element(doc, 'li', {}, text));
        line(`Hit points: +${next.maxHp - previous.maxHp} (max ${previous.maxHp} → ${next.maxHp}); hit dice ${next.hitDice}`);
        if (next.proficiencyBonus !== previous.proficiencyBonus) line(`Proficiency bonus: +${next.proficiencyBonus}`);
        if (next.subclassName && next.subclassName !== previous.subclassName) line(`Subclass: ${next.subclassName}`);
        for (const stat of Rules.STAT_KEYS) {
            if (next.scores[stat] !== previous.scores[stat]) line(`${stat}: ${previous.scores[stat]} → ${next.scores[stat]}`);
        }
        const features = (next.features || []).filter(feature => feature.level === nextLevel && feature.area === 'class');
        if (features.length) line(`New features: ${features.map(feature => feature.text).join(', ')}`);
        const knownSpells = new Set((previous.spells || []).map(spell => spell.grantKey || spell.spellId));
        const spells = (next.spells || []).filter(spell => !knownSpells.has(spell.grantKey || spell.spellId));
        if (spells.length) line(`New spells: ${spells.map(spell => nameOf(spell.spellId)).join(', ')}`);
        const slots = next.spellcasting?.slots || {};
        const oldSlots = previous.spellcasting?.slots || {};
        const slotChanges = Object.keys(slots).filter(level => slots[level] !== oldSlots[level]);
        if (slotChanges.length) line(`Spell slots: ${slotChanges.map(level => `level ${level} × ${slots[level]}`).join(', ')}`);
        mount.appendChild(list);
    }

    async function send(nextLevel) {
        try {
            await request(fetchImpl, token, 'POST', base, {
                version: 1, expectedLevel: nextLevel - 1, contentRevision: context.contentRevision, selections
            });
            leveled = true;
            message = null;
            onLevel();
            await reload();
        } catch (error) {
            message = error.message;
            if (error.body?.code === 'stale_level' || error.body?.code === 'stale_content') {
                await reload();
                message = error.message;
            }
            draw();
        }
    }

    await reload();
}

export { openLevelUp };
