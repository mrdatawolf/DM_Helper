(function exposeDnd5eSheetFill(root, factory) {
    const fill = factory(root);
    root.Dnd5eSheetFill = fill;
    if (typeof module === 'object' && module.exports) {
        module.exports = fill;
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function createDnd5eSheetFill(root) {
    // Fills the D&D 5E character sheet (CONTRACT-006, TASK-060). One pure
    // function, shared by the server (which has the content pack and the
    // universe tables) and the browser (which may have only the character).
    // It never writes anything. Field names are the PDF's form-field names;
    // `lists` holds every row for the on-screen sheet (R2).

    const conversion = () => root.AbilityConversion
        || (typeof require === 'function' ? require('./ability-conversion') : null);
    const imprintLabels = () => root.ImprintLabels
        || (typeof require === 'function' ? require('./imprint-labels') : null);

    const STATS = [['STR', 'strength'], ['DEX', 'dexterity'], ['CON', 'constitution'],
        ['INT', 'intelligence'], ['WIS', 'wisdom'], ['CHA', 'charisma']];
    const SKILLS = [
        ['Acrobatics', 'acrobatics', 'DEX'], ['Animal Handling', 'animal_handling', 'WIS'],
        ['Arcana', 'arcana', 'INT'], ['Athletics', 'athletics', 'STR'], ['Deception', 'deception', 'CHA'],
        ['History', 'history', 'INT'], ['Insight', 'insight', 'WIS'], ['Intimidation', 'intimidation', 'CHA'],
        ['Investigation', 'investigation', 'INT'], ['Medicine', 'medicine', 'WIS'], ['Nature', 'nature', 'INT'],
        ['Perception', 'perception', 'WIS'], ['Performance', 'performance', 'CHA'], ['Persuasion', 'persuasion', 'CHA'],
        ['Religion', 'religion', 'INT'], ['Sleight of Hand', 'sleight_of_hand', 'DEX'], ['Stealth', 'stealth', 'DEX'],
        ['Survival', 'survival', 'WIS']
    ];
    const DAMAGE_INITIALS = { piercing: 'P', slashing: 'S', bludgeoning: 'B' };

    // Each class's signature feature for the class feature box (CONTRACT-006).
    const CLASS_BOX = {
        barbarian: { feature: 'Rage', uses: (c, x) => `${c.rages ?? ''} rages; rage damage +${c.rageDamage ?? ''}` },
        bard: { feature: 'Bardic Inspiration', uses: (c, x) => `${c.bardicDie ?? ''}; ${Math.max(1, x.mod('CHA') ?? 1)} uses` },
        cleric: { feature: 'Divine Order', chosen: 'divine-order' },
        druid: { feature: 'Primal Order', chosen: 'primal-order' },
        fighter: { feature: 'Second Wind', uses: c => `${c.secondWind ?? ''} uses` },
        monk: { feature: 'Martial Arts', uses: c => `Martial Arts die ${c.martialArts ? (String(c.martialArts).startsWith('1') ? c.martialArts : `1${c.martialArts}`) : ''}` },
        paladin: { feature: 'Lay On Hands', uses: (c, x) => `Pool of ${5 * x.level} HP` },
        ranger: { feature: 'Favored Enemy', title: "Hunter's Mark", uses: c => `${c.favoredEnemy ?? ''} free casts`, freeCasts: c => Number(c.favoredEnemy) || 0 },
        rogue: { feature: 'Sneak Attack', uses: c => `${c.sneakAttack ?? ''}` },
        sorcerer: { feature: 'Innate Sorcery', uses: () => '2 uses per Long Rest' },
        warlock: { feature: 'Eldritch Invocations', chosen: 'eldritch-invocations', uses: c => `${c.eldritchInvocations ?? ''} known` },
        wizard: { feature: 'Arcane Recovery', uses: () => 'Once per day' }
    };

    const isBlank = value => value === null || value === undefined || value === '';
    const num = value => (isBlank(value) || !Number.isFinite(Number(value)) ? null : Number(value));
    /** F1. */
    const signed = value => (num(value) === null ? '' : (Number(value) >= 0 ? `+${Number(value)}` : String(Number(value))));
    /** F2. */
    const modifier = score => (num(score) === null ? null : Math.floor((Number(score) - 10) / 2));
    const text = value => (isBlank(value) ? '' : String(value));
    const blankZero = value => (num(value) ? String(num(value)) : '');
    const normalName = name => String(name || '').toLowerCase().replace(/[\s-]+/g, '');
    const firstSentence = value => {
        const clean = String(value || '').replace(/\s+/g, ' ').trim();
        const match = clean.match(/^.*?[.!?](\s|$)/);
        return (match ? match[0] : clean).trim();
    };
    const parseJson = value => {
        if (Array.isArray(value)) return value;
        if (typeof value !== 'string' || !value.trim()) return [];
        try { const parsed = JSON.parse(value); return Array.isArray(parsed) ? parsed : []; } catch { return []; }
    };

    function scoresOf(character) {
        const convert = conversion();
        return Object.fromEntries(STATS.map(([stat, key]) => {
            const stored = num(character[key]);
            return [stat, stored === null || !convert ? null : convert.scoreFromPercentile(stored)];
        }));
    }

    function allSelections(build) {
        const merged = { ...(build?.selections || {}) };
        for (const level of build?.levels || []) Object.assign(merged, level.selections || {});
        return merged;
    }

    /**
     * The hand-entered AC, or null when AC is worked out. Typing an AC sets
     * armor_class_manual. Characters saved before that flag existed have only
     * armor_class, where 10 is the old default and so not a typed value.
     */
    function manualArmorClass(sheet) {
        const stored = num(sheet.armor_class);
        if (stored === null) return null;
        if (!isBlank(sheet.armor_class_manual)) return num(sheet.armor_class_manual) ? stored : null;
        return stored === 10 ? null : stored;
    }

    // "+1 Leather Armor", "Leather armour" and "Leather" are all Leather Armor.
    const armorKey = name => String(name || '').toLowerCase().replace(/\+\s*\d+/g, '').replace(/[^a-z]/g, '').replace(/armou?r$/, '');
    const nameBonus = name => Number(String(name || '').match(/\+\s*(\d+)/)?.[1] || 0);

    /**
     * Armor Class from equipped gear, DEX and features (CONTRACT-006, TASK-061).
     * Only one base AC applies, so the best one the character qualifies for is used.
     * @returns {{value, computed, override, manual, source, notes}} computed is null when a needed score is missing
     */
    function armorClass({ character = {}, document = null, pack = null } = {}) {
        const sheet = { ...(document?.sheet || {}), ...character };
        const scores = scoresOf(character);
        const mod = stat => modifier(scores[stat]);
        const armors = (pack?.options || []).filter(option => option.kind === 'armor');
        const equipped = (character.gear || document?.gear || []).filter(item => num(item.is_equipped));
        const notes = [];
        const worn = [];
        const shields = [];
        const others = [];
        for (const item of equipped) {
            const key = armorKey(item.item_name);
            const content = key ? armors.find(armor => armorKey(armor.name) === key) : null;
            const bonus = num(item.ac_bonus) ?? (content ? nameBonus(item.item_name) : 0);
            const entry = { name: text(item.item_name), content, bonus };
            if (content?.category === 'Shield') shields.push(entry);
            else if (content) worn.push(entry);
            else {
                others.push(entry);
                if (/^armou?r$/i.test(String(item.item_type || '').trim()) && !bonus) {
                    notes.push(`${entry.name} is not in the rules content and has no AC bonus, so it is not counted.`);
                }
            }
        }

        const dex = mod('DEX');
        const part = (label, value) => ({ label, value });
        const total = parts => parts.reduce((sum, entry) => sum + entry.value, 0);
        const best = options => options.reduce((top, option) => (!top || total(option.parts) > total(top.parts) ? option : top), null);

        // A shield gives its AC only with training (SRD p. 92), but it is still wielded.
        const trained = Boolean(num(sheet.armor_shields));
        const shield = best(shields.map(entry => ({ entry, parts: [part(entry.name, entry.content.acBonus + entry.bonus)] })));
        if (shield && !trained) notes.push(`No training with shields, so ${shield.entry.name} adds nothing.`);
        if (worn.length > 1) notes.push('More than one suit of armor is equipped; only the best one counts.');
        if (shields.length > 1) notes.push('More than one shield is equipped; only the best one counts.');

        let base = null;
        if (worn.length) {
            base = best(worn.filter(entry => dex !== null || entry.content.dexCap === 0).map(entry => {
                const cap = entry.content.dexCap;
                const parts = [part(entry.name, entry.content.baseAc + entry.bonus)];
                if (cap !== 0) parts.push(part('DEX', cap === null ? dex : Math.min(dex, cap)));
                return { entry, parts };
            }));
            if (base) {
                const { name, content } = base.entry;
                if (!num(sheet[`armor_${content.category.toLowerCase()}`])) {
                    notes.push(`No training with ${content.category} armor: Disadvantage on STR and DEX D20 Tests, and no spellcasting.`);
                }
                if (content.strengthRequirement && scores.STR !== null && scores.STR < content.strengthRequirement) {
                    notes.push(`${name} needs STR ${content.strengthRequirement}: speed is 10 feet lower.`);
                }
                if (content.stealthDisadvantage) notes.push(`${name}: Disadvantage on Stealth.`);
                const defense = (document?.feats || []).some(row => row.content_id === 'srd:feat:defense' || normalName(row.feat_name) === 'defense');
                if (defense) base.parts.push(part('Defense', 1));
            }
        } else if (dex !== null) {
            const cls = (pack?.classes || []).find(entry => entry.id === document?.build?.classId);
            const className = normalName(cls?.name || character.class_type);
            const options = [{ parts: [part('Base', 10), part('DEX', dex)] }];
            const unarmored = (label, stat) => {
                if (mod(stat) !== null) options.push({ parts: [part(label, 10), part('DEX', dex), part(stat, mod(stat))] });
            };
            if (className === 'barbarian') unarmored('Unarmored Defense', 'CON');
            if (className === 'monk' && !shield) unarmored('Unarmored Defense', 'WIS');
            if (className === 'sorcerer' && normalName(character.subclass) === 'draconicsorcery') unarmored('Draconic Resilience', 'CHA');
            base = best(options);
        }

        let computed = null;
        let source = '';
        if (base) {
            const parts = [...base.parts, ...(shield && trained ? shield.parts : []),
                ...others.filter(entry => entry.bonus).map(entry => part(entry.name, entry.bonus))];
            computed = total(parts);
            source = parts.map((entry, index) => `${entry.label} ${index ? signed(entry.value) : entry.value}`).join(', ');
        }
        const override = manualArmorClass(sheet);
        return { value: override ?? computed, computed, override, manual: override !== null && override !== computed, source, notes };
    }

    /**
     * @param {object} input
     * @param {object} input.character  hydrated character: columns, sheet fields, percentiles, arrays, universe attributes
     * @param {object} [input.document] the system:dnd5e document (sheet, feats, build)
     * @param {object} [input.pack]     the campaign's D&D content pack, all levels
     * @param {object} [input.universe] { id, progress, claims, pool, claimHistory, flawTraitPairs }
     */
    function fillSheet({ character = {}, document = null, pack = null, universe = null } = {}) {
        const fields = {};
        const lists = {};
        const build = document?.build || null;
        const sheet = { ...(document?.sheet || {}), ...character };
        const level = num(character.level) || 1;
        const prof = 2 + Math.floor((level - 1) / 4);
        const scores = scoresOf(character);
        const mod = stat => modifier(scores[stat]);
        const byId = new Map();
        for (const key of ['classes', 'subclasses', 'options', 'spells', 'feats']) {
            for (const entry of pack?.[key] || []) byId.set(entry.id, entry);
        }
        const weapons = (pack?.options || []).filter(option => option.kind === 'weapon');

        // Header.
        fields.character_name_1 = text(character.name);
        fields.character_name_2 = text(character.name);
        fields.character_class = text(character.class_type) + (character.subclass ? ` (${character.subclass})` : '');
        fields.character_level = String(level);
        fields.character_species = text(character.species);
        fields.character_background = text(character.background);

        // Attributes.
        for (const [stat, key] of STATS) {
            const m = mod(stat);
            fields[`${stat}_score`] = scores[stat] === null ? '' : String(scores[stat]);
            fields[`${stat}_modifier`] = m === null ? '' : signed(m);
            fields[`${stat}_save`] = m === null ? '' : signed(m + prof * (num(sheet[`save_${key}`]) ? 1 : 0));
        }

        // Skills.
        const skillTotal = {};
        for (const [label, key, stat] of SKILLS) {
            const rank = Math.max(0, Math.min(2, num(sheet[`skill_${key}`]) || 0));
            const m = mod(stat);
            const field = label.replace(/ /g, '_');
            skillTotal[key] = m === null ? null : m + prof * rank;
            fields[`skill_${field}`] = m === null ? '' : signed(skillTotal[key]);
            fields[`training_${field}`] = rank === 2 ? '2x' : rank === 1 ? '1x' : '';
        }

        // Combat and health.
        // Without the content pack the browser cannot recognise armor, so it
        // uses the AC the server worked out for the character, if it has one.
        lists.ac = !pack && character.ac ? character.ac : armorClass({ character, document, pack });
        fields.ac = text(lists.ac.value) + (lists.ac.manual ? ' (manual)' : '');
        fields.init = mod('DEX') === null ? '' : signed(mod('DEX') + (num(sheet.initiative_bonus) || 0));
        fields.speed_ft = text(sheet.speed);
        fields.prof = signed(prof);
        fields.passive_perception = skillTotal.perception === null ? '' : String(10 + skillTotal.perception);
        fields.max_hp = text(sheet.max_hp);
        fields.current_hp = text(sheet.current_hp);
        fields.temp_hp = blankZero(sheet.temp_hit_points);
        fields.hit_dice = text(sheet.hit_dice_total);
        fields.hit_dice_current = text(sheet.hit_dice_current) !== text(sheet.hit_dice_total) ? text(sheet.hit_dice_current) : '';
        fields.checkbox_68 = Boolean(num(sheet.heroic_inspiration));
        const successes = num(sheet.death_save_successes) || 0;
        const failures = num(sheet.death_save_failures) || 0;
        ['checkbox_69', 'checkbox_71', 'checkbox_73'].forEach((name, index) => { fields[name] = index < successes; });
        ['checkbox_70', 'checkbox_72', 'checkbox_74'].forEach((name, index) => { fields[name] = index < failures; });

        // Stored conditions in insertion order (CONTRACT-006, TASK-065).
        lists.conditions = (character.conditions || document?.conditions || []).map(row => {
            const content = byId.get(row.condition_id);
            const condition = content?.kind === 'condition' ? content : null;
            const name = condition?.name || row.name || '';
            return { id: row.id,
                name: row.condition_id === 'srd:condition:exhaustion' && !isBlank(row.level) ? `${name} ${row.level}` : name,
                effect: String(row.effect || '').trim() ? row.effect : condition?.summary || '',
                until: row.until || '' };
        });
        for (let row = 0; row < 2; row += 1) {
            ['name', 'effect', 'until'].forEach((key, column) => {
                fields[`condition_${row}_${column}`] = lists.conditions[row]?.[key] || '';
            });
        }

        // Weapons.
        const proficiencies = [...(build?.weaponProficiencies || [])].map(String);
        const masteries = new Set((build?.masteries || []).map(entry => entry.weaponId));
        function proficientWith(weapon) {
            const category = weapon.category;
            if (category === 'Simple' && (num(sheet.weapons_simple) || proficiencies.includes('Simple'))) return true;
            if (category === 'Martial' && (num(sheet.weapons_martial) || proficiencies.includes('Martial'))) return true;
            const names = (weapon.properties || []).map(property => property.name);
            return proficiencies.some(entry => entry.startsWith(`${category} weapons that have the `)
                && names.some(name => entry.includes(name)));
        }
        lists.weapons = (character.weapons || []).map(row => {
            const content = weapons.find(weapon => (row.content_id && weapon.id === row.content_id)
                || normalName(weapon.name) === normalName(row.name));
            if (!content) {
                return { id: row.id, name: text(row.name), hit: signed(row.attack_bonus), dmg: text(row.damage_type), mastery: '', matched: false, manual: false };
            }
            const finesse = (content.properties || []).some(property => property.name === 'Finesse');
            const str = mod('STR') ?? 0;
            const dex = mod('DEX') ?? 0;
            const abilityMod = content.weaponType === 'Ranged' ? dex : finesse ? Math.max(str, dex) : str;
            const computed = abilityMod + (proficientWith(content) ? prof : 0);
            const stored = num(row.attack_bonus) || 0;
            const manual = stored !== 0 && stored !== computed;
            const type = String(content.damageType || '');
            const initial = DAMAGE_INITIALS[type.toLowerCase()] || type;
            const dice = String(content.damage || '');
            const dmg = dice ? `${dice}${abilityMod ? signed(abilityMod) : ''} ${initial}`.trim() : text(row.damage_type);
            const mastery = masteries.has(content.id) ? text(byId.get(content.masteryPropertyId)?.name) : '';
            return { id: row.id, name: text(row.name), hit: signed(manual ? stored : computed), dmg, mastery, matched: true, manual };
        });
        lists.weapons.slice(0, 3).forEach((weapon, index) => {
            fields[`weapon_${index}_name`] = weapon.name;
            fields[`weapon_${index}_hit`] = weapon.hit + (weapon.manual ? ' (manual)' : '');
            fields[`weapon_${index}_dmg`] = weapon.dmg;
            fields[`weapon_${index}_mastery`] = weapon.mastery;
        });
        for (let index = lists.weapons.length; index < 3; index += 1) {
            for (const part of ['name', 'hit', 'dmg', 'mastery']) fields[`weapon_${index}_${part}`] = '';
        }
        lists.ammo = (character.gear || []).filter(item => /ammunition/i.test(String(item.item_type || '')))
            .map(item => `${item.item_name} × ${num(item.quantity) ?? 1}`);
        fields.ammo___special_arrows = lists.ammo.join('; ');

        // Class feature box.
        const cls = (pack?.classes || []).find(entry => entry.id === build?.classId)
            || (pack?.classes || []).find(entry => normalName(entry.name) === normalName(character.class_type));
        const classKey = normalName(cls?.name || character.class_type);
        const box = CLASS_BOX[classKey];
        let freeCasts = 0;
        if (box) {
            const row = cls?.progression?.[Math.min(level, cls.progression.length) - 1] || {};
            const columns = row.columns || {};
            const feature = (cls?.progression || []).flatMap(entry => entry.features || []).find(entry => entry.name === box.feature);
            let title = box.title || box.feature;
            if (box.chosen) {
                const chosen = Object.entries(allSelections(build)).filter(([key]) => key.includes(box.chosen))
                    .flatMap(([, ids]) => ids).map(id => byId.get(id)?.name).filter(Boolean);
                if (chosen.length) title = `${box.feature}: ${chosen.join(', ')}`;
            }
            freeCasts = box.freeCasts ? box.freeCasts(columns) : 0;
            lists.classBox = {
                title, feature: box.feature,
                uses: box.uses && cls ? box.uses(columns, { mod, level }) : '',
                summary: firstSentence(feature?.description)
            };
        } else {
            lists.classBox = null;
        }
        fields.field_notes = text(sheet.field_notes);

        // Spellcasting.
        const ability = String(sheet.spellcasting_ability || '').toUpperCase();
        const spellStat = STATS.find(([stat, key]) => ability === stat || ability === key.toUpperCase())?.[0] || '';
        fields.spell_ability = spellStat;
        fields.save_dc = spellStat && mod(spellStat) !== null ? String(8 + prof + mod(spellStat)) : '';
        fields.spell_attack = spellStat && mod(spellStat) !== null ? signed(prof + mod(spellStat)) : '';
        lists.slots = [];
        for (let slotLevel = 1; slotLevel <= 9; slotLevel += 1) {
            const total = num(sheet[`spell_slots_${slotLevel}_total`]) || 0;
            if (!total) continue;
            const used = num(sheet[`spell_slots_${slotLevel}_expended`]) || 0;
            // F5: the used count is blank at zero, to be marked by hand.
            lists.slots.push({ level: slotLevel, total, used, text: `${total} total / used:${used ? ` ${used}` : ''}` });
        }
        fields.level_1_slots = lists.slots.find(entry => entry.level === 1)?.text || '';
        const spellRows = character.spells || [];
        const alwaysEntry = (build?.spells || []).find(entry => entry.group === 'class' && entry.alwaysPrepared);
        const alwaysRow = spellRows.find(row => (alwaysEntry && (row.grant_key === alwaysEntry.grantKey || row.content_id === alwaysEntry.spellId)))
            || spellRows.find(row => /always prepared/i.test(String(row.notes || '')) && (!row.source || row.source === character.class_type));
        fields.hunter_mark_spell = alwaysRow ? `${alwaysRow.spell_name} (always)` : '';
        lists.freeCasts = freeCasts;
        for (let index = 1; index <= Math.max(2, freeCasts); index += 1) fields[`hunter_mark_free_${index}`] = false;
        const spellSummary = row => {
            const content = row.content_id ? byId.get(row.content_id) : null;
            return content ? firstSentence(content.description || content.summary) : text(row.notes);
        };
        lists.spells = spellRows
            .filter(row => row !== alwaysRow && (num(row.spell_level) === 0 || num(row.is_prepared)))
            .sort((a, b) => (num(a.spell_level) || 0) - (num(b.spell_level) || 0) || String(a.spell_name).localeCompare(String(b.spell_name)))
            .map(row => ({
                id: row.id, name: text(row.spell_name), level: num(row.spell_level) || 0,
                effect: [text(row.casting_time), text(row.range), num(row.concentration) ? 'Conc.' : '', spellSummary(row)]
                    .filter(Boolean).join(' / ')
            }));
        lists.spellbook = spellRows.filter(row => row !== alwaysRow && num(row.spell_level) > 0 && !num(row.is_prepared))
            .map(row => ({ id: row.id, name: text(row.spell_name), level: num(row.spell_level) }));
        for (let index = 0; index < 3; index += 1) {
            fields[`spell_${index}_name`] = lists.spells[index]?.name || '';
            fields[`spell_${index}_effect`] = lists.spells[index]?.effect || '';
        }

        // Page 2: system parts.
        lists.feats = (document?.feats || []).map(row => (row.source ? `${row.feat_name} (${row.source})` : text(row.feat_name)));
        fields['d&d_feats___origin_feat'] = lists.feats.join('; ');
        lists.gear = (character.gear || []).map(item => {
            const type = [text(item.item_type), num(item.is_equipped) ? 'equipped' : ''].filter(Boolean).join('; ');
            return { id: item.id, name: text(item.item_name), qty: text(item.quantity), type: type || text(item.description) };
        });
        for (let index = 0; index < 10; index += 1) {
            fields[`item_${index}_name`] = lists.gear[index]?.name || '';
            fields[`item_${index}_qty`] = lists.gear[index]?.qty || '';
            fields[`item_${index}_type`] = lists.gear[index]?.type || '';
        }
        fields.copper = blankZero(sheet.copper_pieces);
        fields.silver = blankZero(sheet.silver_pieces);
        fields.gold = blankZero(sheet.gold_pieces);
        fields.platinum = blankZero(sheet.platinum_pieces);
        lists.electrum = blankZero(sheet.electrum_pieces);
        fields.languages = text(character.languages);
        const armor = [['armor_light', 'Light'], ['armor_medium', 'Medium'], ['armor_heavy', 'Heavy'], ['armor_shields', 'Shields']]
            .filter(([key]) => num(sheet[key])).map(([, label]) => label);
        const weaponTraining = [['weapons_simple', 'Simple'], ['weapons_martial', 'Martial']]
            .filter(([key]) => num(sheet[key])).map(([, label]) => label);
        for (const entry of proficiencies) if (!['Simple', 'Martial'].includes(entry) && !weaponTraining.includes(entry)) weaponTraining.push(entry);
        fields.tools___other_proficiencies = [text(sheet.tools_proficiency),
            armor.length ? `Armor: ${armor.join(', ')}` : '', weaponTraining.length ? `Weapons: ${weaponTraining.join(', ')}` : '']
            .filter(Boolean).join('; ');

        // Traits and powers: universe traits and flaws first, then powers.
        const pairs = universe?.flawTraitPairs || null;
        const describe = (name, kind) => {
            if (!pairs) return '';
            const all = [...(pairs.pattern || []), ...(pairs.logrus || [])].map(pair => pair[kind]).filter(Boolean)
                .concat(kind === 'trait' ? Object.values(pairs.noImprint || {}) : []);
            return text(all.find(entry => entry.name === name)?.desc);
        };
        const amber = universe?.id === 'amber';
        lists.features = [];
        if (amber) {
            for (const name of parseJson(character.amber_traits)) lists.features.push({ name: text(name), effect: describe(name, 'trait') });
            for (const flaw of parseJson(character.amber_flaws)) {
                if (flaw?.flaw) lists.features.push({ name: `${flaw.flaw} (flaw)`, effect: describe(flaw.flaw, 'flaw') });
            }
        }
        for (const power of character.powers || []) {
            const uses = num(power.uses_per_day) ? `${power.uses_per_day} per day` : '';
            lists.features.push({ name: text(power.power_name), effect: [text(power.description), uses].filter(Boolean).join('; ') });
        }
        for (let index = 0; index < 5; index += 1) {
            fields[`feature_${index}_name`] = lists.features[index]?.name || '';
            fields[`feature_${index}_effect`] = lists.features[index]?.effect || '';
        }

        // Universe-owned fields (R1): blank unless the universe provides them.
        const universeFields = ['blood_purity', 'pattern', 'logrus', 'argent_refrain', 'trump_artist', 'origin_shadow',
            'current_shadow', 'imprint_mastery___broken_status', 'current_balance', 'level_points_(xp)', 'next_level_target',
            'session_balance_change', 'feat_points_available', 'available', 'invested'];
        for (const name of universeFields) fields[name] = '';
        lists.claims = [];
        lists.ledger = [];
        if (amber) {
            const imprint = (on, label, level) => (num(on) ? `${label}, mastery ${num(level) ?? 0}` : 'None');
            fields.blood_purity = text(character.blood_purity);
            fields.pattern = imprint(character.pattern_imprint, text(character.pattern_type) || 'Pattern', character.pattern_mastery_level);
            fields.logrus = imprint(character.logrus_imprint, 'Logrus', character.logrus_mastery_level);
            fields.trump_artist = num(character.trump_artist) ? `Yes, mastery ${num(character.trump_mastery_level) ?? 0}` : 'No';
            fields.origin_shadow = text(character.shadow_origin_name);
            fields.current_shadow = text(character.current_shadow_name);
            // An imprint with no stored type stays "Pattern" here.
            const isDream = imprintLabels()?.patternImprint(character)?.label === 'Dream';
            const masteries = [[isDream ? 'Dream' : 'Pattern', character.pattern_imprint, character.pattern_mastery_level],
                ['Logrus', character.logrus_imprint, character.logrus_mastery_level]]
                .filter(([, on]) => num(on)).sort((a, b) => (num(b[2]) || 0) - (num(a[2]) || 0));
            fields.imprint_mastery___broken_status = num(character.broken_imprint) ? 'Broken'
                : masteries.length ? `${masteries[0][0]} mastery ${num(masteries[0][2]) ?? 0}` : '';
            fields.current_balance = text(character.order_chaos_value);
            fields['level_points_(xp)'] = text(character.experience_points);
            fields.next_level_target = text(character.points_to_next_level);
            fields.feat_points_available = text(character.feat_pool);
            const progress = [...(universe.progress || [])].sort((a, b) => (num(b.session_number) || 0) - (num(a.session_number) || 0)
                || (num(b.id) || 0) - (num(a.id) || 0));
            fields.session_balance_change = progress.length ? signed(progress[0].order_chaos_shift) : '';
            const pool = universe.pool || null;
            fields.available = pool ? text(pool.available_points) : '';
            fields.invested = pool ? text(pool.spent_points) : '';
            lists.claims = [...(universe.claims || [])].sort((a, b) => (num(b.points_spent) || 0) - (num(a.points_spent) || 0))
                .map(claim => ({ name: text(claim.attribute_name), points: text(claim.points_spent) }));
            const spent = sheet.ledger_feats_spent && typeof sheet.ledger_feats_spent === 'object' ? sheet.ledger_feats_spent : {};
            lists.ledger = progress.map(row => {
                const claimChange = (universe.claimHistory || []).filter(entry => entry.session_id != null && entry.session_id === row.session_id)
                    .reduce((sum, entry) => sum + (num(entry.points_change) || 0), 0);
                return {
                    progressId: row.id,
                    cells: [text(row.session_number), num(row.is_solo_session) ? 'Solo' : 'Group', signed(row.experience_gained),
                        signed(row.feats_earned), signed(spent[row.id]), signed(claimChange), signed(row.order_chaos_shift)]
                };
            });
        }
        for (let index = 0; index < 4; index += 1) {
            fields[`claim_${index}_name`] = lists.claims[index]?.name || '';
            fields[`claim_${index}_points`] = lists.claims[index]?.points || '';
        }
        for (let row = 0; row < 3; row += 1) {
            for (let column = 0; column < 7; column += 1) fields[`ledger_${row}_${column}`] = lists.ledger[row]?.cells[column] || '';
        }

        // Character details that the sample sheet has no place for; shown after
        // page 2 on screen so nothing the old sheet showed is lost.
        lists.details = [['Alignment', 'alignment'], ['Age', 'age'], ['Height', 'height'], ['Weight', 'weight'], ['Eyes', 'eyes'],
            ['Skin', 'skin'], ['Hair', 'hair'], ['Appearance', 'appearance'], ['Personality', 'personality'], ['Desires', 'desires'],
            ['Fears', 'fears'], ['Allies & organizations', 'allies_organizations'], ['Treasure', 'treasure'], ['Backstory', 'backstory']]
            .map(([label, key]) => ({ label, key, value: text(sheet[key]) }));

        return { fields, lists, sections: { universe: amber }, contentRevision: pack?.revision || pack?.contentRevision || null };
    }

    return Object.freeze({ fillSheet, armorClass, SKILLS, STATS, CLASS_BOX, signed, modifier });
}));
