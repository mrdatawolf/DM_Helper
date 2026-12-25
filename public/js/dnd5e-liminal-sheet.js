(function exposeDndLiminalSheet(root, factory) {
    const sheet = factory();
    root.DndLiminalSheet = sheet;
    if (typeof module === 'object' && module.exports) {
        module.exports = sheet;
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function createDndLiminalSheet() {
    // The D&D 5E character sheet laid out after the Liminal Ranger sample
    // (Samples/Liminal_Ranger_Woodland_Depth_v1.1.pdf; TASK-060). It draws the
    // result of Dnd5eSheetFill.fillSheet() (CONTRACT-006) and never works out
    // a value itself. Page 1 is D&D play; page 2 holds birthright, progression,
    // claims and supplies, with the universe parts only when the campaign's
    // universe provides them (R1). Editable views put `data-edit-slot`
    // placeholders where CONTRACT-006 allows typing (O1); the player sheet's
    // inline editing fills and wires them.

    const STYLE = `<style>
        .liminal-sheet { color: #1c2433; font-size: 14px; }
        .liminal-sheet .ls-page { border: 2px solid #2f3d52; border-radius: 10px; padding: 14px; margin-bottom: 18px; background: #fbfaf6; }
        .liminal-sheet .ls-page-title { font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: #5a6a80; margin: 0 0 10px; }
        .liminal-sheet .ls-banner { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap;
            background: linear-gradient(90deg, #2f3d52, #4b6382); color: #fff; border-radius: 8px; padding: 10px 14px; margin-bottom: 12px; }
        .liminal-sheet .ls-banner h2 { margin: 0; font-size: 22px; }
        .liminal-sheet .ls-banner .ls-art { font-size: 12px; opacity: .75; }
        .liminal-sheet .ls-grid { display: grid; gap: 12px; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }
        .liminal-sheet .ls-box { border: 1px solid #b9c2cf; border-radius: 8px; padding: 10px; background: #fff; }
        .liminal-sheet .ls-box h3 { margin: 0 0 8px; font-size: 13px; letter-spacing: .08em; text-transform: uppercase; color: #2f3d52; }
        .liminal-sheet .ls-header { display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); margin-bottom: 12px; }
        .liminal-sheet .ls-field { display: flex; flex-direction: column; border-bottom: 1px solid #c9d1dc; padding: 2px 0; }
        .liminal-sheet .ls-label { font-size: 10px; letter-spacing: .08em; text-transform: uppercase; color: #5a6a80; }
        .liminal-sheet .ls-value { font-weight: 600; min-height: 1.2em; }
        .liminal-sheet .ls-stats { display: grid; gap: 8px; grid-template-columns: repeat(auto-fit, minmax(90px, 1fr)); margin-bottom: 12px; }
        .liminal-sheet .ls-stat { border: 1px solid #b9c2cf; border-radius: 8px; text-align: center; padding: 6px; background: #fff; }
        .liminal-sheet .ls-stat strong { display: block; font-size: 22px; }
        .liminal-sheet table { width: 100%; border-collapse: collapse; }
        .liminal-sheet th, .liminal-sheet td { text-align: left; padding: 3px 4px; border-bottom: 1px solid #e3e7ed; vertical-align: top; }
        .liminal-sheet th { font-size: 10px; letter-spacing: .06em; text-transform: uppercase; color: #5a6a80; }
        .liminal-sheet .ls-combat { display: grid; gap: 6px; grid-template-columns: repeat(auto-fit, minmax(95px, 1fr)); }
        .liminal-sheet .ls-check { display: inline-block; width: 14px; height: 14px; border: 1px solid #2f3d52; border-radius: 3px; margin-right: 3px; text-align: center; line-height: 12px; font-size: 11px; }
        .liminal-sheet .ls-note { font-size: 12px; color: #5a6a80; }
        .liminal-sheet .ls-manual { font-size: 11px; color: #9a5b00; }
        .liminal-sheet .ls-track { position: relative; height: 12px; border-radius: 6px; background: linear-gradient(90deg, #c0392b, #9b8ab4, #2e86c1); margin: 6px 0; }
        .liminal-sheet .ls-track span { position: absolute; top: -4px; width: 4px; height: 20px; background: #111; border-radius: 2px; }
        .liminal-sheet .condition-form { margin-top: 10px; display: grid; gap: 8px; }
        .liminal-sheet .condition-form label { display: grid; gap: 3px; }
        .liminal-sheet .condition-form [hidden] { display: none; }
        .liminal-sheet .condition-form input, .liminal-sheet .condition-form select,
        .liminal-sheet .condition-form textarea { box-sizing: border-box; width: 100%; min-width: 0; }
        .liminal-sheet [data-list="conditions"] table { table-layout: fixed; }
        .liminal-sheet [data-list="conditions"] th,
        .liminal-sheet [data-list="conditions"] td { overflow-wrap: break-word; }
        .liminal-sheet .ls-condition-actions { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
        .liminal-sheet .ls-condition-actions button { white-space: nowrap; }
        .liminal-sheet .ls-actions { margin-top: 6px; display: flex; gap: 6px; flex-wrap: wrap; }
    </style>`;

    const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[char]));

    function makeRenderer(editable) {
        /** A value, or an inline-edit slot for a hand-entered stored field (O1). */
        const value = (shown, slot, type = 'number') => (editable && slot
            ? `<span data-edit-slot="${slot}" data-edit-type="${type}"></span>`
            : escapeHtml(shown));
        const field = (label, shown, slot, type) => `<div class="ls-field"><span class="ls-label">${escapeHtml(label)}</span><span class="ls-value">${value(shown, slot, type)}</span></div>`;
        const check = on => `<span class="ls-check" aria-label="${on ? 'checked' : 'unchecked'}">${on ? '✓' : ''}</span>`;
        return { value, field, check };
    }

    function renderLiminalSheet(filled, { editable = false } = {}) {
        const { fields: f, lists: l, sections } = filled;
        const { value, field, check } = makeRenderer(editable);
        const universe = Boolean(sections?.universe);
        const stats = ['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA'];
        const skills = [
            ['Acrobatics', 'DEX'], ['Animal Handling', 'WIS'], ['Arcana', 'INT'], ['Athletics', 'STR'], ['Deception', 'CHA'],
            ['History', 'INT'], ['Insight', 'WIS'], ['Intimidation', 'CHA'], ['Investigation', 'INT'], ['Medicine', 'WIS'],
            ['Nature', 'INT'], ['Perception', 'WIS'], ['Performance', 'CHA'], ['Persuasion', 'CHA'], ['Religion', 'INT'],
            ['Sleight of Hand', 'DEX'], ['Stealth', 'DEX'], ['Survival', 'WIS']
        ];
        const listButtons = (add) => (editable ? `<button type="button" data-list-action="add">${add}</button>` : '');
        const rowButtons = () => (editable ? '<button type="button" data-list-action="edit">Edit</button> <button type="button" data-list-action="delete">Remove</button>' : '');

        const header = `<div class="ls-banner"><h2 data-field="character_name_1">${escapeHtml(f.character_name_1) || 'Unnamed'}</h2>
            <span class="ls-art">Character sheet</span></div>
            <div class="ls-header">
                ${field('Class', f.character_class)}${field('Level', f.character_level)}
                ${field('Species', f.character_species)}${field('Background', f.character_background)}
            </div>`;

        const attributes = `<div class="ls-stats">${stats.map(stat => `<div class="ls-stat" data-stat="${stat}">
            <span class="ls-label">${stat}</span><strong>${escapeHtml(f[`${stat}_score`])}</strong>
            <span>${escapeHtml(f[`${stat}_modifier`])}</span> <span class="ls-note">save ${escapeHtml(f[`${stat}_save`])}</span></div>`).join('')}</div>`;

        const skillRows = skills.map(([label, stat]) => {
            const key = label.replace(/ /g, '_');
            return `<tr data-skill="${key}"><td>${escapeHtml(label)}</td><td class="ls-note">${stat}</td><td>${escapeHtml(f[`skill_${key}`])}</td><td>${escapeHtml(f[`training_${key}`])}</td></tr>`;
        }).join('');

        const deathSaves = ['checkbox_69', 'checkbox_71', 'checkbox_73'].map(name => check(f[name])).join('');
        const deathFails = ['checkbox_70', 'checkbox_72', 'checkbox_74'].map(name => check(f[name])).join('');
        // AC is worked out; typing one overrides it. The slot shows the AC in use.
        const ac = l.ac;
        const acField = `<div class="ls-field"><span class="ls-label">AC</span><span class="ls-value">${editable
            ? `<span data-edit-slot="armor_class" data-edit-type="number" data-edit-shown="${escapeHtml(ac.value)}"></span>`
            : escapeHtml(ac.value)}${ac.manual ? ' <span class="ls-manual" title="Hand-entered AC">manual</span>' : ''}</span></div>`;
        const acNotes = [ac.manual ? `Worked out: ${ac.computed ?? 'unknown'}${ac.source ? ` (${ac.source})` : ''}.${editable ? ' Clear the AC to use it.' : ''}`
            : ac.source ? `AC: ${ac.source}.` : '', ...ac.notes].filter(Boolean)
            .map(note => `<p class="ls-note" data-ac-note>${escapeHtml(note)}</p>`).join('');
        const combat = `<section class="ls-box"><h3>Combat &amp; health</h3><div class="ls-combat">
            ${acField}${field('Initiative', f.init)}${field('Speed (ft)', f.speed_ft, 'speed')}
            ${field('Proficiency', f.prof)}${field('Passive Perception', f.passive_perception)}
            ${field('Max HP', f.max_hp, 'max_hp')}${field('Current HP', f.current_hp, 'current_hp')}${field('Temp HP', f.temp_hp, 'temp_hit_points')}
            ${field('Hit dice', f.hit_dice)}${field('Hit dice left', f.hit_dice_current || f.hit_dice, 'hit_dice_current', 'text')}
            ${field('Inspiration', f.checkbox_68 ? '✓' : '', 'heroic_inspiration', 'checkbox')}
            ${editable ? `${field('Death successes', '', 'death_save_successes')}${field('Death failures', '', 'death_save_failures')}`
                : `<div class="ls-field"><span class="ls-label">Death saves</span><span class="ls-value">✓ ${deathSaves} ✗ ${deathFails}</span></div>`}
            </div>${acNotes}</section>`;

        const conditions = `<section class="ls-box" data-list="conditions"><h3>Conditions &amp; ongoing effects</h3>
            <table><colgroup><col style="width: 7.5em"><col style="width: 30%"><col></colgroup>
            <thead><tr><th>Condition</th><th>Effect</th><th>Interval / end</th></tr></thead>
            <tbody>${(l.conditions || []).map(row => `<tr data-list-id="${escapeHtml(row.id)}">
                <td>${escapeHtml(row.name)}${editable ? `<div class="ls-condition-actions">${rowButtons()}</div>` : ''}</td>
                <td>${escapeHtml(row.effect)}</td><td>${escapeHtml(row.until)}</td></tr>`).join('')
                || '<tr><td colspan="3" class="ls-note">No conditions.</td></tr>'}</tbody></table>
            ${editable ? '<button type="button" data-list-action="add">Add condition</button><div data-condition-form></div>' : ''}
            <p class="ls-note">Conditions are shown only; they do not change sheet values. Encounter tracker conditions are separate.</p></section>`;

        const weapons = `<section class="ls-box" data-list="weapons"><h3>Weapons &amp; attacks</h3>
            <table><thead><tr><th>Weapon</th><th>Hit</th><th>Damage</th><th>Mastery</th>${editable ? '<th></th>' : ''}</tr></thead><tbody>
            ${l.weapons.map(weapon => `<tr data-list-id="${escapeHtml(weapon.id)}"><td>${escapeHtml(weapon.name)}</td>
                <td>${escapeHtml(weapon.hit)}${weapon.manual ? ' <span class="ls-manual" title="Hand-entered bonus">manual</span>' : ''}</td>
                <td>${escapeHtml(weapon.dmg)}</td><td>${escapeHtml(weapon.mastery)}</td>${editable ? `<td>${rowButtons()}</td>` : ''}</tr>`).join('')
                || `<tr><td colspan="${editable ? 5 : 4}" class="ls-note">No weapons.</td></tr>`}
            </tbody></table>
            ${field('Ammo & special arrows', f.ammo___special_arrows)}
            <div class="ls-actions">${listButtons('+ Weapon')}</div></section>`;

        const box = l.classBox;
        const classBox = `<section class="ls-box" data-class-box><h3>${escapeHtml(box?.title || 'Class feature')}</h3>
            ${box?.uses ? `<p><strong>${escapeHtml(box.uses)}</strong></p>` : ''}
            ${box?.summary ? `<p class="ls-note">${escapeHtml(box.summary)}</p>` : ''}
            ${field('Field notes', f.field_notes, 'field_notes', 'textarea')}</section>`;

        const freeCasts = Array.from({ length: l.freeCasts || 0 }, () => check(false)).join('');
        const spells = `<section class="ls-box" data-list="spells"><h3>Spellcasting &amp; combat-ready powers</h3>
            <div class="ls-combat">${field('Spell ability', f.spell_ability)}${field('Save DC', f.save_dc)}${field('Spell attack', f.spell_attack)}</div>
            ${l.slots.map(slot => field(`Level ${slot.level} slots`, slot.text)).join('')}
            ${f.hunter_mark_spell ? `<p data-always-spell><strong>${escapeHtml(f.hunter_mark_spell)}</strong> ${freeCasts ? `<span class="ls-note">free casts</span> ${freeCasts}` : ''}</p>` : ''}
            <table><thead><tr><th>Spell</th><th>Effect</th>${editable ? '<th></th>' : ''}</tr></thead><tbody>
            ${l.spells.map(spell => `<tr data-list-id="${escapeHtml(spell.id)}"><td>${escapeHtml(spell.name)}${spell.level === 0 ? ' <span class="ls-note">cantrip</span>' : ''}</td>
                <td>${escapeHtml(spell.effect)}</td>${editable ? `<td>${rowButtons()}</td>` : ''}</tr>`).join('')
                || `<tr><td colspan="${editable ? 3 : 2}" class="ls-note">No prepared spells.</td></tr>`}
            </tbody></table>
            ${l.spellbook.length ? `<p class="ls-note">Also in spellbook: ${l.spellbook.map(spell => escapeHtml(spell.name)).join(', ')}</p>` : ''}
            <div class="ls-actions">${listButtons('+ Spell')}</div></section>`;

        const extraordinary = universe ? `<section class="ls-box"><h3>Extraordinary actions</h3>
            ${field('Feat points available', f.feat_points_available)}</section>` : '';

        const page1 = `<section class="ls-page" data-page="1"><p class="ls-page-title">Page 1 · D&amp;D play</p>${header}${attributes}
            <div class="ls-grid">
                <section class="ls-box"><h3>Skills</h3><table><thead><tr><th>Skill</th><th>Stat</th><th>Total</th><th>Training</th></tr></thead><tbody>${skillRows}</tbody></table></section>
                <div>${combat}${conditions}</div>
                <div>${weapons}${classBox}</div>
                <div>${spells}${extraordinary}</div>
            </div></section>`;

        const birthright = universe ? `<section class="ls-box"><h3>Birthright</h3>
            ${field('Blood purity', f.blood_purity)}${field('Pattern', f.pattern)}${field('Logrus', f.logrus)}
            ${field('Argent Refrain', f.argent_refrain)}${field('Trump artist', f.trump_artist)}
            ${field('Origin shadow', f.origin_shadow)}${field('Current shadow', f.current_shadow)}
            ${field('Imprint mastery / broken status', f.imprint_mastery___broken_status)}
            <div class="ls-field"><span class="ls-label">Order / Chaos balance (0 Chaos – 100 Order)</span>
                <div class="ls-track">${f.current_balance !== '' ? `<span style="left:calc(${Math.max(0, Math.min(100, Number(f.current_balance)))}% - 2px)"></span>` : ''}</div>
                <span class="ls-value">${escapeHtml(f.current_balance)}</span></div></section>` : '';

        const progression = universe ? `<section class="ls-box"><h3>Progression</h3>
            ${field('Level points (XP)', f['level_points_(xp)'])}${field('Next level target', f.next_level_target)}
            ${field('Session balance change', f.session_balance_change)}</section>` : '';

        const traits = `<section class="ls-box"><h3>Traits &amp; powers</h3><table><tbody>
            ${l.features.map(feature => `<tr><td><strong>${escapeHtml(feature.name)}</strong></td><td>${escapeHtml(feature.effect)}</td></tr>`).join('')
                || '<tr><td class="ls-note">None.</td></tr>'}</tbody></table>
            ${field('D&D feats & origin feat', f['d&d_feats___origin_feat'])}</section>`;

        const claims = universe ? `<section class="ls-box"><h3>Claims</h3>
            <div class="ls-combat">${field('Available', f.available)}${field('Invested', f.invested)}</div>
            <table><tbody>${l.claims.map(claim => `<tr><td>${escapeHtml(claim.name)}</td><td>${escapeHtml(claim.points)}</td></tr>`).join('')
                || '<tr><td class="ls-note">No claims.</td></tr>'}</tbody></table></section>` : '';

        const supplies = `<section class="ls-box"><h3>Supplies</h3>
            <table><thead><tr><th>Item</th><th>Qty</th><th>Type / notes</th></tr></thead><tbody>
            ${l.gear.map(item => `<tr><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.qty)}</td><td>${escapeHtml(item.type)}</td></tr>`).join('')
                || '<tr><td colspan="3" class="ls-note">No gear.</td></tr>'}</tbody></table>
            <div class="ls-combat">${field('CP', f.copper, 'copper_pieces')}${field('SP', f.silver, 'silver_pieces')}${field('EP', l.electrum, 'electrum_pieces')}
                ${field('GP', f.gold, 'gold_pieces')}${field('PP', f.platinum, 'platinum_pieces')}</div>
            ${field('Languages', f.languages)}${field('Tools & other proficiencies', f.tools___other_proficiencies)}</section>`;

        const ledger = universe ? `<section class="ls-box" data-ledger><h3>Session ledger</h3>
            <table><thead><tr><th>Session</th><th>Solo / group</th><th>XP</th><th>Feat +</th><th>Feat −</th><th>Claims</th><th>Balance</th></tr></thead><tbody>
            ${l.ledger.map(row => `<tr data-progress-id="${escapeHtml(row.progressId)}">${row.cells.map((cell, index) => (index === 4 && editable
                ? `<td><button type="button" class="ls-feats-spent" data-feats-spent="${escapeHtml(row.progressId)}" title="Feats spent this session">${escapeHtml(cell) || '—'}</button></td>`
                : `<td>${escapeHtml(cell)}</td>`)).join('')}</tr>`).join('')
                || '<tr><td colspan="7" class="ls-note">No sessions recorded.</td></tr>'}</tbody></table></section>` : '';

        const page2 = `<section class="ls-page" data-page="2"><p class="ls-page-title">Page 2 · Birthright, progression, claims &amp; supplies</p>
            <div class="ls-header">${field('Character', f.character_name_2)}</div>
            <div class="ls-grid">${birthright}${progression}${traits}${claims}${supplies}${ledger}</div></section>`;

        const details = (l.details || []).filter(entry => entry.value);
        const page3 = details.length ? `<section class="ls-page" data-page="details"><p class="ls-page-title">Details</p>
            <div class="ls-grid">${details.map(entry => `<div class="ls-field"><span class="ls-label">${escapeHtml(entry.label)}</span>
                <span class="ls-value">${escapeHtml(entry.value).replace(/\n/g, '<br>')}</span></div>`).join('')}</div></section>` : '';

        return `${STYLE}<div class="liminal-sheet" data-liminal-sheet data-editable="${editable}">${page1}${page2}${page3}</div>`;
    }

    return Object.freeze({ renderLiminalSheet, escapeHtml });
}));
