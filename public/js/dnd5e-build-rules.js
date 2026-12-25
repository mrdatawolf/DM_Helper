(function exposeDnd5eBuildRules(root, factory) {
    const rules = factory();
    root.Dnd5eBuildRules = rules;
    if (typeof module === 'object' && module.exports) {
        module.exports = rules;
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function createDnd5eBuildRules() {
    // One evaluator for a level-1 D&D build (CONTRACT-004, CONTRACT-005). The
    // browser wizard runs it to render choices and preview results; the server
    // runs the same code to validate a submitted `dnd5e_build` and compute
    // everything it stores. Server results are authoritative.
    //
    // Scope: background, species, character-origin languages and Origin feats
    // (TASK-053); class grants and choices (TASK-054); spells from every source
    // (TASK-055); and levels 2–20 (TASK-056). A build's `levels` array holds
    // each later level's selections, so replaying a build to level N gives the
    // same result as creating it at level 1 and levelling it up N−1 times.

    const STAT_KEYS = Object.freeze(['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']);
    const STANDARD_ARRAY = Object.freeze([15, 14, 13, 12, 10, 8]);
    const BUILD_KEYS = Object.freeze(['version', 'contentRevision', 'classId', 'backgroundId', 'speciesId',
        'baseScores', 'backgroundIncreases', 'selections', 'skillAdjustments']);
    const FULL_NAMES = Object.freeze({ STR: 'strength', DEX: 'dexterity', CON: 'constitution',
        INT: 'intelligence', WIS: 'wisdom', CHA: 'charisma' });
    const PROFICIENCY_KINDS = new Set(['skill', 'tool']);
    // Nothing is deferred any more: TASK-055 added the spell step. The empty
    // lists stay so stored builds keep the same shape.
    const DEFERRED_CHOICE_KINDS = new Set();
    const DEFERRED_LATER = Object.freeze([]);

    const indexes = new WeakMap();
    function indexFor(pack) {
        if (!indexes.has(pack)) {
            const byId = new Map();
            for (const key of ['classes', 'subclasses', 'species', 'backgrounds', 'feats', 'options', 'spells']) {
                for (const entry of pack[key] || []) byId.set(entry.id, entry);
            }
            indexes.set(pack, byId);
        }
        return indexes.get(pack);
    }

    function revisionOf(pack) {
        const contributions = (pack.contributions || []).map(c => `${c.id}@${c.revision}`);
        return contributions.length ? `${pack.revision}+${contributions.join('+')}` : pack.revision;
    }

    function modifier(score) {
        return Math.floor((score - 10) / 2);
    }

    function isPlainObject(value) {
        return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
    }

    function featureText(value) {
        if (typeof value === 'string') return value;
        if (isPlainObject(value) && value.feature) {
            const name = value.feature.charAt(0).toUpperCase() + value.feature.slice(1);
            return value.range ? `${name} ${value.range} ${value.unit || 'feet'}` : name;
        }
        return null;
    }

    function slug(text) {
        return String(text).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    }

    function sheetSkillField(skillId) {
        return `skill_${skillId.split(':').pop().replace(/-/g, '_')}`;
    }

    /**
     * Walks a draft or submitted build. Never throws for player mistakes:
     * every problem is returned in `errors` as {code, choiceId, message}. A
     * broken content pack is reported with code `content_error`.
     */
    function evaluateBuild(pack, build, { universeModifiers = {} } = {}) {
        const byId = indexFor(pack);
        const errors = [];
        let currentLevel = 1;
        const fail = (code, choiceId, message) => errors.push({ code, choiceId, message, level: currentLevel });
        const nameOf = id => byId.get(id)?.name || id;

        // A character made before builds were recorded has a `seed` instead of
        // level-1 choices: its class, level and what its sheet already has,
        // confirmed once by the player or DM (CONTRACT-004 Q5).
        const seed = isPlainObject(build.seed) ? build.seed : null;
        const skillAdjustments = { add: [], remove: [] };
        if (Object.hasOwn(build, 'skillAdjustments')) {
            const value = build.skillAdjustments;
            if (!isPlainObject(value) || Object.keys(value).some(key => !['add', 'remove'].includes(key)) ||
                !Array.isArray(value.add) || !Array.isArray(value.remove)) {
                fail('invalid_shape', 'skillAdjustments', 'Skill adjustments must contain add and remove lists of skill IDs.');
            } else {
                const ids = [...value.add, ...value.remove];
                if (ids.some(id => typeof id !== 'string' || byId.get(id)?.kind !== 'skill')) {
                    fail('unknown_id', 'skillAdjustments', 'Skill adjustments may contain only skill option IDs.');
                } else if (new Set(ids).size !== ids.length) {
                    fail('duplicate', 'skillAdjustments', 'Each skill may appear only once, in either add or remove.');
                } else {
                    skillAdjustments.add = [...value.add];
                    skillAdjustments.remove = [...value.remove];
                }
            }
        }
        const cls = pack.classes.find(entry => entry.id === build.classId);
        const background = seed ? null : pack.backgrounds.find(entry => entry.id === build.backgroundId);
        const species = seed ? null : pack.species.find(entry => entry.id === build.speciesId);
        if (!cls) fail(build.classId ? 'unknown_id' : 'missing_choice', 'classId',
            build.classId ? `${build.classId} is not a class in this campaign's content.` : 'Choose a class before continuing.');
        if (!seed && !background) fail(build.backgroundId ? 'unknown_id' : 'missing_choice', 'backgroundId',
            build.backgroundId ? `${build.backgroundId} is not a background in this campaign's content.` : 'Choose a background before continuing.');
        if (!seed && !species) fail(build.speciesId ? 'unknown_id' : 'missing_choice', 'speciesId',
            build.speciesId ? `${build.speciesId} is not a species in this campaign's content.` : 'Choose a species before continuing.');

        // Selections for the level being worked out: level 1's are
        // build.selections, level L's are build.levels[L - 2].selections.
        let selections = isPlainObject(build.selections) ? build.selections : {};
        let consumed = new Set();
        const levelUps = Array.isArray(build.levels) ? build.levels : [];
        const startLevel = seed ? seed.level : 1;
        const targetLevel = startLevel + levelUps.length;
        if (targetLevel > 20) fail('invalid_level', 'levels', 'A character cannot go above level 20.');
        // Running totals for "total" choices (prepared spells, Weapon Mastery,
        // Wild Shape forms): each level asks only for the new ones.
        const totals = new Map();
        // Ability increases from feats (Ability Score Improvement, Epic Boons).
        const featIncreases = Object.fromEntries(STAT_KEYS.map(stat => [stat, 0]));
        let subclass = null;
        // Fixed spell grants that unlock at a later level (for example a
        // species spell at level 3), applied when that level is reached.
        const laterSpellGrants = [];
        const owned = { skill: new Map(), tool: new Map(), language: new Map(), save: new Set(), armor: new Set() };
        const weaponProficiencies = [];
        const expertise = new Map();
        const masteries = [];
        const feats = [];
        const grants = [];
        const features = [];
        const instances = [];
        const pendingGrants = [];
        let size = null;
        let speed = null;
        let speciesCastingAbilityId = null;
        // Every spell the character ends up with, from choices and fixed grants.
        // `group` keeps sources apart: the class (and its options), each feat,
        // and species traits. A spell may repeat across groups (CONTRACT-004:
        // grants keep their source identity) but not within one.
        const knownSpells = [];
        const spellQueue = [];
        const afterSkills = [];
        let skillsAdjusted = Boolean(seed);
        let suggestedSkills = [];
        let adjustedSkills = [];

        function skillPredicate(predicate) {
            return (predicate.kind === 'proficiency' && byId.get(predicate.targetId)?.kind === 'skill') ||
                (predicate.predicates || []).some(skillPredicate);
        }

        function adjustSkills() {
            suggestedSkills = [...owned.skill.keys()];
            // Seeds already represent a confirmed sheet, not a level-1 result.
            if (!seed) {
                for (const id of skillAdjustments.remove) {
                    owned.skill.delete(id);
                    expertise.delete(id);
                }
                for (const id of skillAdjustments.add) {
                    if (owned.skill.has(id)) continue;
                    owned.skill.set(id, 'Adjusted by hand');
                    record({ id: `skillAdjustments/add/${id}`, kind: 'skill', targetId: id },
                        { entityId: 'skillAdjustments', label: 'Adjusted by hand', step: 'class-options' });
                }
            }
            adjustedSkills = [...owned.skill.keys()];
            skillsAdjusted = true;
        }

        function record(grant, source) {
            grants.push({ id: grant.id, kind: grant.kind, targetId: grant.targetId ?? null, value: grant.value ?? null, source });
        }

        function featOwnedBy(featId) {
            return feats.find(feat => feat.featId === featId);
        }

        // Applies one fixed grant. Returns a synthesized replacement choice when
        // a fixed skill/tool duplicates one already owned (house rule, Q4).
        function applyFixedGrant(grant, source, step, parentKey) {
            record(grant, source);
            if (PROFICIENCY_KINDS.has(grant.kind) || grant.kind === 'language') {
                const map = owned[grant.kind];
                if (map.has(grant.targetId)) {
                    const policy = pack.rules?.duplicateProficiency;
                    if (PROFICIENCY_KINDS.has(grant.kind) && policy?.appliesTo?.includes(grant.kind)) {
                        return {
                            id: `replace:${grant.id}`,
                            label: `Replacement for ${nameOf(grant.targetId)} (house rule)`,
                            kind: grant.kind, count: 1, houseRule: true,
                            optionIds: pack.options.filter(o => o.kind === grant.kind).map(o => o.id),
                            prerequisites: [], duplicatePolicy: 'exclude', replacementPoolIds: [],
                            note: `${map.get(grant.targetId)} already gives ${nameOf(grant.targetId)}. House rule: choose any other ${grant.kind} instead.`
                        };
                    }
                    return null;
                }
                map.set(grant.targetId, source.label);
            } else if (grant.kind === 'feat') {
                const feat = byId.get(grant.targetId);
                if (!feat) { fail('content_error', parentKey, `Content references a missing feat: ${grant.targetId}.`); return null; }
                const presets = grant.value && grant.value.spellListId ? [grant.value.spellListId] : [];
                pendingGrants.push({ feat, key: `${parentKey}/${grant.id}`, step, source: { ...source, label: `${source.label} (${feat.name})` }, presets, viaLabel: source.label });
            } else if (grant.kind === 'feature') {
                const text = featureText(grant.value);
                if (text) features.push({ text, source: source.label, area: areaOf(step) });
            } else if (grant.kind === 'save' || grant.kind === 'armor') {
                if (typeof grant.value === 'string') owned[grant.kind].add(grant.value);
            } else if (grant.kind === 'weapon') {
                if (typeof grant.value === 'string' && !weaponProficiencies.includes(grant.value)) weaponProficiencies.push(grant.value);
            } else if (grant.kind === 'expertise') {
                if (grant.targetId) expertise.set(grant.targetId, source.label);
            } else if (grant.kind === 'spell') {
                const spell = byId.get(grant.targetId);
                const value = isPlainObject(grant.value) ? grant.value : {};
                if (!spell) { fail('content_error', parentKey, `Content references a missing spell: ${grant.targetId}.`); return null; }
                if ((value.availableAtLevel ?? 1) > currentLevel) {
                    laterSpellGrants.push({ grant, source, step, parentKey });
                } else {
                    const group = step === 'class-options' ? 'class' : 'species';
                    if (!knownSpells.some(entry => entry.group === group && entry.spellId === spell.id)) {
                        knownSpells.push(spellEntry(spell, {
                            group, sourceLabel: source.label, grantKey: `${parentKey}/${grant.id}`,
                            castingAbility: value.castingAbility || null, alwaysPrepared: Boolean(value.alwaysPrepared && spell.level > 0),
                            notes: spellUseNotes(value)
                        }));
                    }
                }
            } else if (grant.kind === 'abilityIncrease' && isPlainObject(grant.value)) {
                const patterns = grant.value.patterns || [[1]];
                return {
                    id: `increase:${grant.id}`, label: `${source.label}: ability increase`, kind: 'abilityIncrease',
                    count: patterns[0].reduce((sum, value) => sum + value, 0), patterns,
                    maximum: grant.value.maximum ?? 20, optionIds: grant.value.abilities || [],
                    prerequisites: [], duplicatePolicy: 'allow', replacementPoolIds: []
                };
            } else if (grant.kind === 'speed') {
                if (Number.isFinite(grant.value)) speed = grant.value;
            } else if (grant.kind === 'size') {
                if (typeof grant.value === 'string') size = grant.value;
            }
            return null;
        }

        function spellEntry(spell, details) {
            return {
                spellId: spell.id, name: spell.name, level: spell.level, group: details.group,
                sourceLabel: details.sourceLabel, grantKey: details.grantKey,
                castingAbility: details.castingAbility || null,
                book: Boolean(details.book), prepared: details.book ? false : true,
                alwaysPrepared: Boolean(details.alwaysPrepared), notes: details.notes || []
            };
        }

        function spellUseNotes(value) {
            const notes = [];
            if (value.atWill) notes.push('At will');
            if (value.freeUses) {
                const uses = value.freeUses === 'proficiencyBonus' ? 'a number of times equal to your Proficiency Bonus' : `${value.freeUses} time${value.freeUses === 1 ? '' : 's'}`;
                notes.push(`Cast ${uses} without a spell slot per ${value.recharge === 'shortRest' ? 'Short or Long Rest' : 'Long Rest'}`);
            }
            if (value.condition) notes.push(value.condition);
            return notes;
        }

        // Which spell group a choice belongs to, and the ability it casts with.
        function spellGroupFor(source, context, choice) {
            if (context.feat) return { key: context.feat.key, ability: () => abilityName(context.feat.castingAbilityId) };
            if (source.step === 'class-options') {
                const fixed = choice.selectedSpellGrant?.castingAbility;
                return { key: 'class', ability: () => fixed || cls?.spellcasting?.ability || null };
            }
            return { key: 'species', ability: () => 'selectedSpeciesAbility' };
        }

        function abilityName(id) {
            if (!id) return null;
            if (STAT_KEYS.includes(id)) return id;
            return byId.get(id)?.name || null;
        }

        function spellAvailability(choice, option, context) {
            if (!Number.isInteger(option.level)) return { option, available: false, reason: 'Not a spell' };
            const group = context.spellGroup?.key;
            const inGroup = knownSpells.filter(entry => entry.group === group && entry.spellId === option.id);
            if (choice.fromSpellbook) {
                return inGroup.some(entry => entry.book) ? { option, available: true, reason: null }
                    : { option, available: false, reason: 'Not in your spellbook' };
            }
            if (choice.fromKnownSpells) {
                return inGroup.length ? { option, available: true, reason: null }
                    : { option, available: false, reason: 'You do not know this cantrip' };
            }
            if (inGroup.length) return { option, available: false, reason: `Already granted by ${inGroup[0].sourceLabel}` };
            return { option, available: true, reason: null };
        }

        function spellDetail(spell) {
            const parts = [spell.level === 0 ? 'Cantrip' : `Level ${spell.level}`, spell.school];
            if (spell.ritual) parts.push('Ritual');
            if (spell.concentration) parts.push('Concentration');
            return parts.filter(Boolean).join(' · ');
        }

        function areaOf(step) {
            return step === 'class-options' ? 'class' : 'origin';
        }

        // "Simple", "Martial", or "Martial weapons that have the Finesse or Light property".
        function proficientWith(weapon) {
            return weaponProficiencies.some(value => {
                if (value === weapon.category) return true;
                const limited = /^(Simple|Martial) weapons that have the (.+?) propert/i.exec(value);
                if (!limited || limited[1] !== weapon.category) return false;
                const properties = limited[2].split(/\s+(?:or|and)\s+|,\s*/).map(name => name.trim());
                return (weapon.properties || []).some(property => properties.includes(property.name));
            });
        }

        function addFeat(feat, key, step, source, presets, viaLabel) {
            const existing = featOwnedBy(feat.id);
            if (existing && !feat.repeatable) {
                fail('duplicate', key, `${feat.name} is already granted by ${existing.viaLabel}; choose another option.`);
                return;
            }
            const entry = { featId: feat.id, name: feat.name, description: feat.description || '', viaLabel, key, spellListId: null, castingAbilityId: null };
            feats.push(entry);
            const replacements = [];
            for (const grant of feat.grants || []) {
                const replacement = applyFixedGrant(grant, source, step, key);
                if (replacement) replacements.push(replacement);
            }
            const context = { feat: entry, presets, localSelected: new Set() };
            for (const choice of [...replacements, ...(feat.choices || [])]) {
                processChoice(choice, key, step, source, context);
            }
        }

        /** A score as it stands now: base + background + feat increases + universe. */
        function scoreNow(stat) {
            const base = seed ? seed.scores?.[stat] : isPlainObject(build.baseScores) ? build.baseScores[stat] : null;
            if (!Number.isInteger(base)) return null;
            const backgroundIncrease = !seed && isPlainObject(build.backgroundIncreases) ? Number(build.backgroundIncreases[stat]) || 0 : 0;
            return base + backgroundIncrease + featIncreases[stat] + (Number(universeModifiers[stat]) || 0);
        }

        /** The D&D part of a score, which the D&D caps apply to (CONTRACT-004 Q2). */
        function dndScoreNow(stat) {
            const now = scoreNow(stat);
            return now === null ? null : now - (Number(universeModifiers[stat]) || 0);
        }

        function evaluatePredicate(predicate, ownedOptionIds) {
            switch (predicate.kind) {
                case 'option': return ownedOptionIds.has(predicate.targetId);
                case 'feat': return Boolean(featOwnedBy(predicate.targetId));
                case 'level': return (!predicate.classId || predicate.classId === build.classId) &&
                    currentLevel >= (predicate.minimum ?? predicate.level ?? 1);
                case 'abilityMinimum': return (scoreNow(predicate.ability) ?? 0) >= predicate.minimum;
                case 'class': return predicate.targetId === build.classId || predicate.classId === build.classId;
                case 'proficiency': return owned.skill.has(predicate.targetId) || owned.tool.has(predicate.targetId);
                case 'all': return predicate.predicates.every(p => evaluatePredicate(p, ownedOptionIds));
                case 'any': return predicate.predicates.some(p => evaluatePredicate(p, ownedOptionIds));
                default: return false; // Unsupported at level 1: never treated as satisfied.
            }
        }

        const selectedOptionIds = new Set();

        function optionAvailability(choice, optionId, context) {
            const option = byId.get(optionId);
            if (!option) return { option: null, available: false, reason: 'Missing from content' };
            if (choice.kind === 'spell') return spellAvailability(choice, option, context);
            const kind = PROFICIENCY_KINDS.has(choice.kind) || choice.kind === 'language' ? choice.kind
                : choice.kind === 'proficiency' ? option.kind : null;
            if (kind && owned[kind]?.has(optionId)) {
                return { option, available: false, reason: `Already granted by ${owned[kind].get(optionId)}` };
            }
            if (choice.kind === 'feat') {
                const existing = featOwnedBy(optionId);
                if (existing && !option.repeatable) return { option, available: false, reason: `Already granted by ${existing.viaLabel}` };
            }
            if (option.kind === 'expertise' && option.grants?.some(g => expertise.has(g.targetId))) {
                const skillId = option.grants.find(g => expertise.has(g.targetId)).targetId;
                return { option, available: false, reason: `Already granted by ${expertise.get(skillId)}` };
            }
            if ((option.prerequisites || []).some(p => !evaluatePredicate(p, selectedOptionIds))) {
                return { option, available: false, reason: option.kind === 'expertise' ? 'Needs proficiency in the skill' : 'Prerequisite not met' };
            }
            if (option.kind === 'weapon' && choice.requiresProficiency && !proficientWith(option)) {
                return { option, available: false, reason: 'Not proficient with this weapon' };
            }
            if (option.kind === 'spell-list' && context.feat) {
                const feat = byId.get(context.feat.featId);
                if (feat?.repeatability?.distinctBy === 'spellList') {
                    const other = feats.find(f => f !== context.feat && f.featId === context.feat.featId && f.spellListId === optionId);
                    if (other) return { option, available: false, reason: `Already granted by ${other.viaLabel}` };
                }
            }
            return { option, available: true, reason: null };
        }

        /** An ability increase must follow one of its patterns ([2] or [1, 1]) and its cap. */
        function increaseIsValid(choice, selected, instanceId, label) {
            const counts = new Map();
            for (const id of selected) counts.set(id, (counts.get(id) || 0) + 1);
            const shape = [...counts.values()].sort((a, b) => b - a);
            if (!choice.patterns.some(p => p.length === shape.length && p.every((v, i) => v === shape[i]))) {
                const allowed = choice.patterns.map(p => p.map(v => `+${v}`).join('/')).join(' or ');
                fail('invalid_increase', instanceId, `${label} must be ${allowed}.`);
                return false;
            }
            for (const [id, amount] of counts) {
                const stat = abilityName(id);
                const now = dndScoreNow(stat);
                if (now !== null && now + amount > choice.maximum) {
                    fail('score_cap', instanceId, `${label} cannot raise ${stat} above ${choice.maximum}.`);
                    return false;
                }
            }
            return true;
        }

        function processChoice(choice, parentKey, step, source, context = {}) {
            // Normal proficiency choices keep their original order and pools.
            // Skill-dependent choices wait for every level-1 source, including feats.
            const needsSkills = choice.kind === 'expertise' ||
                (choice.prerequisites || []).some(skillPredicate) ||
                (choice.optionIds || []).some(id => (byId.get(id)?.prerequisites || []).some(skillPredicate));
            if (!skillsAdjusted && needsSkills) {
                afterSkills.push({ choice, parentKey, step, source, context });
                return;
            }
            const instanceId = `${parentKey}/${choice.id}`;
            const label = choice.label || choice.id;
            // A "total" choice states how many you have at this level; only the
            // difference from what you already have is chosen now.
            const totalKey = choice.selectionMode === 'total' ? `${parentKey}|${choice.kind}|${label}` : null;
            if (totalKey) {
                const already = totals.get(totalKey) || 0;
                if (choice.count <= already) return;
                choice = { ...choice, count: choice.count - already };
            }
            const instance = {
                instanceId, label, kind: choice.kind, count: choice.count, step, level: currentLevel,
                patterns: choice.patterns || null,
                sourceLabel: source.label, houseRule: Boolean(choice.houseRule), note: choice.note || null,
                options: [], selected: [], fixed: false, deferred: false
            };
            // Prerequisites inside a feat refer to that feat's own selections
            // (for example Magic Initiate's spell list), not the whole build's.
            const scope = context.localSelected || selectedOptionIds;
            if ((choice.prerequisites || []).some(p => !evaluatePredicate(p, scope))) return;
            // Every spell choice, whatever its source, waits for the spell step
            // (CONTRACT-004: step 55), after all other grants are known.
            if (choice.kind === 'spell' && !context.spellGroup) {
                spellQueue.push({ choice: totalKey ? { ...choice, count: choice.count + (totals.get(totalKey) || 0) } : choice, parentKey, source, context });
                return;
            }
            instances.push(instance);
            if (DEFERRED_CHOICE_KINDS.has(choice.kind)) {
                instance.deferred = true;
                return;
            }

            instance.options = choice.optionIds.map(optionId => {
                const { option, available, reason } = optionAvailability(choice, optionId, context);
                const entry = { id: optionId, name: option?.name || optionId, description: option?.description || '', available, reason };
                if (choice.kind === 'spell' && option && Number.isInteger(option.level)) entry.detail = spellDetail(option);
                return entry;
            });
            if (instance.options.some(o => o.reason === 'Missing from content')) {
                fail('content_error', instanceId, `Content for ${label} references options that do not exist; ask the DM to review the content pack.`);
                return;
            }
            const presets = (context.presets || []).filter(id => choice.optionIds.includes(id));
            let selected;
            if (presets.length === choice.count) {
                instance.fixed = true;
                selected = presets;
            } else {
                const available = instance.options.filter(o => o.available);
                // These pools depend on earlier choices or skill adjustments,
                // so too few options is player input, not broken content.
                const dependent = choice.fromSpellbook || choice.fromKnownSpells || needsSkills;
                if (available.length < choice.count && !dependent) {
                    fail('content_unsatisfiable', instanceId, `Content cannot satisfy ${label}; ask the DM to review the content pack.`);
                    return;
                }
                if (!Object.prototype.hasOwnProperty.call(selections, instanceId)) {
                    fail('missing_choice', instanceId, `Complete ${label} before continuing.`);
                    return;
                }
                consumed.add(instanceId);
                selected = selections[instanceId];
                const repeats = choice.kind === 'abilityIncrease';
                if (!Array.isArray(selected) || selected.some(id => typeof id !== 'string') ||
                    (!repeats && new Set(selected).size !== selected.length) || selected.length !== choice.count) {
                    fail('choice_count', instanceId, `Choose exactly ${choice.count} distinct option${choice.count === 1 ? '' : 's'} for ${label}.`);
                    return;
                }
                for (const id of selected) {
                    const option = instance.options.find(o => o.id === id);
                    if (!option) { fail('ineligible_option', instanceId, `${nameOf(id)} is not available for ${label}.`); return; }
                    if (!option.available) {
                        const code = /^Already granted by/.test(option.reason) ? 'duplicate' : 'ineligible_option';
                        fail(code, instanceId, code === 'duplicate'
                            ? `${option.reason}; choose another option.` : `${option.name} is not available for ${label}.`);
                        return;
                    }
                }
                if (repeats && !increaseIsValid(choice, selected, instanceId, label)) return;
            }
            if (totalKey) totals.set(totalKey, (totals.get(totalKey) || 0) + choice.count);
            instance.selected = [...selected];
            for (const optionId of selected) {
                selectedOptionIds.add(optionId);
                if (context.localSelected) context.localSelected.add(optionId);
                applySelection(choice, optionId, instanceId, step, source, context);
            }
        }

        function applySelection(choice, optionId, instanceId, step, source, context) {
            const option = byId.get(optionId);
            const via = { ...source, choiceInstanceId: instanceId };
            if (choice.kind === 'abilityIncrease') {
                const stat = abilityName(optionId);
                featIncreases[stat] += 1;
                record({ id: `${instanceId}=${optionId}`, kind: 'abilityIncrease', targetId: optionId, value: 1 }, via);
                return;
            }
            if (choice.kind === 'subclass') {
                subclass = option;
                record({ id: `${instanceId}=${optionId}`, kind: 'subclass', targetId: optionId, value: option.name }, via);
                features.push({ text: `Subclass: ${option.name}`, source: source.label, area: 'class', level: currentLevel });
                for (const row of (option.progression || []).filter(r => r.level <= currentLevel)) {
                    applyRow(row, option.id, option.name);
                }
                return;
            }
            if (choice.kind === 'spell') {
                const group = context.spellGroup;
                if (choice.fromSpellbook) {
                    knownSpells.find(entry => entry.group === group.key && entry.spellId === optionId && entry.book).prepared = true;
                    record({ id: `${instanceId}=${optionId}`, kind: 'spell', targetId: optionId, value: { prepared: true, fromSpellbook: true } }, via);
                    return;
                }
                if (choice.fromKnownSpells) {
                    record({ id: `${instanceId}=${optionId}`, kind: 'feature', targetId: optionId, value: option.name }, via);
                    features.push({ text: `${choice.label}: ${option.name}`, source: source.label, area: 'class' });
                    return;
                }
                const book = choice.selectionMode === 'book';
                const notes = [];
                if (book) notes.push('In spellbook');
                if (context.feat && option.level > 0) {
                    const casting = (byId.get(context.feat.featId)?.grants || []).find(g => g.kind === 'spellcasting');
                    if (casting?.value) notes.push(...spellUseNotes(casting.value));
                }
                if (choice.selectedSpellGrant) notes.push(...spellUseNotes(choice.selectedSpellGrant));
                knownSpells.push(spellEntry(option, {
                    group: group.key, sourceLabel: source.label, grantKey: `${instanceId}=${optionId}`,
                    castingAbility: group.ability(), book, alwaysPrepared: Boolean(choice.selectedSpellGrant?.alwaysPrepared && option.level > 0),
                    notes
                }));
                record({ id: `${instanceId}=${optionId}`, kind: 'spell', targetId: optionId, value: { group: group.key, book } }, via);
                return;
            }
            if (option.kind === 'skill' || option.kind === 'tool' || option.kind === 'language') {
                record({ id: `${instanceId}=${optionId}`, kind: option.kind, targetId: optionId }, via);
                owned[option.kind].set(optionId, source.label);
                return;
            }
            if (choice.kind === 'feat' && byId.get(optionId) && pack.feats.includes(option)) {
                record({ id: `${instanceId}=${optionId}`, kind: 'feat', targetId: optionId }, via);
                addFeat(option, `${instanceId}=${optionId}`, step, { ...source, label: `${source.label} (${option.name})` }, [], `${source.label} (${choice.label || 'choice'})`);
                return;
            }
            if (option.kind === 'size') {
                size = option.name;
                record({ id: `${instanceId}=${optionId}`, kind: 'size', targetId: optionId, value: option.name }, via);
                return;
            }
            if (option.kind === 'expertise') {
                for (const grant of option.grants || []) {
                    record({ ...grant, id: `${instanceId}=${optionId}` }, via);
                    if (grant.targetId) expertise.set(grant.targetId, source.label);
                }
                return;
            }
            if (option.kind === 'weapon') {
                record({ id: `${instanceId}=${optionId}`, kind: 'mastery', targetId: optionId, value: option.masteryPropertyId || null }, via);
                masteries.push({ weaponId: optionId, weapon: option.name, propertyId: option.masteryPropertyId || null,
                    property: nameOf(option.masteryPropertyId), source: source.label });
                return;
            }
            if (option.kind === 'spell-list' || option.kind === 'ability') {
                record({ id: `${instanceId}=${optionId}`, kind: 'spellcasting', targetId: optionId }, via);
                if (context.feat) {
                    if (option.kind === 'spell-list') context.feat.spellListId = optionId;
                    else context.feat.castingAbilityId = optionId;
                } else if (option.kind === 'ability') {
                    speciesCastingAbilityId = optionId;
                }
                return;
            }
            // Feature options such as an Elven Lineage or Draconic Ancestry.
            record({ id: `${instanceId}=${optionId}`, kind: 'feature', targetId: optionId, value: option.name }, via);
            features.push({ text: `${choice.label}: ${option.name}`, source: source.label, area: areaOf(step) });
            const nestedKey = `${instanceId}=${optionId}`;
            const replacements = [];
            for (const grant of option.grants || []) {
                const replacement = applyFixedGrant(grant, { ...source, label: `${source.label} (${option.name})` }, step, nestedKey);
                if (replacement) replacements.push(replacement);
            }
            for (const nested of [...replacements, ...(option.choices || [])]) processChoice(nested, nestedKey, step, source, context);
        }

        // Fixed grants first (class, background, species, origin), then choices
        // in order (background, species, class), so a choice can exclude
        // anything already owned and class skills skip owned ones (Q4).
        const queue = [];
        function addSource(entity, key, step, label) {
            const source = { entityId: entity.id || key, label, step };
            const replacements = [];
            for (const grant of entity.grants || []) {
                const replacement = applyFixedGrant(grant, source, step, key);
                if (replacement) replacements.push(replacement);
            }
            queue.push({ choices: [...replacements, ...(entity.choices || [])], key, step, source });
        }
        const levelOne = cls ? (cls.progression || []).find(row => row.level === 1) : null;
        if (cls && !levelOne && Array.isArray(cls.progression)) {
            fail('content_error', 'classId', `${cls.name} has no level-1 progression; ask the DM to review the content pack.`);
        }
        if (cls && !seed) {
            // Class features are owned "options" for prerequisites such as a
            // Fighting Style feat's, by their own ID and by name.
            for (const feature of levelOne?.features || []) {
                selectedOptionIds.add(feature.id);
                selectedOptionIds.add(`srd:feature:${slug(feature.name)}`);
                features.push({ text: feature.name, source: cls.name, area: 'class' });
            }
            addSource({ id: cls.id, grants: [...(cls.grants || []), ...(levelOne?.grants || [])],
                choices: [...(cls.choices || []), ...(levelOne?.choices || [])] }, cls.id, 'class-options', cls.name);
        }
        if (background) addSource(background, background.id, 'background', background.name);
        if (seed && cls) applySeed();
        function applySeed() {
            currentLevel = seed.level;
            const from = 'Existing sheet';
            for (const kind of ['skill', 'tool', 'language']) for (const id of seed[`${kind}s`] || []) owned[kind].set(id, from);
            for (const stat of seed.saves || []) owned.save.add(stat);
            for (const armor of seed.armor || []) owned.armor.add(armor);
            for (const weapon of seed.weapons || []) weaponProficiencies.push(weapon);
            for (const id of seed.expertise || []) expertise.set(id, from);
            for (const id of seed.optionIds || []) selectedOptionIds.add(id);
            for (const featId of seed.feats || []) {
                const feat = byId.get(featId);
                if (feat) feats.push({ featId, name: feat.name, description: feat.description || '', viaLabel: from, key: `seed/${featId}`, spellListId: null, castingAbilityId: null });
            }
            for (const weaponId of seed.masteries || []) {
                const weapon = byId.get(weaponId);
                if (weapon) masteries.push({ weaponId, weapon: weapon.name, propertyId: weapon.masteryPropertyId || null, property: nameOf(weapon.masteryPropertyId), source: from });
            }
            for (const known of seed.spells || []) {
                const spell = byId.get(known.spellId);
                if (!spell) continue;
                const entry = spellEntry(spell, { group: 'class', sourceLabel: from, grantKey: `seed/${spell.id}`,
                    castingAbility: cls.spellcasting?.ability || null, book: Boolean(known.book) });
                entry.prepared = Boolean(known.prepared);
                knownSpells.push(entry);
            }
            subclass = seed.subclassId ? byId.get(seed.subclassId) || null : null;
            // What the earlier levels already gave: feature IDs for prerequisites,
            // and the running totals the next level counts from.
            const earlier = [[cls.id, cls.progression || []], ...(subclass ? [[subclass.id, subclass.progression || []]] : [])];
            for (const [key, rows] of earlier) {
                for (const row of rows.filter(r => r.level <= seed.level)) {
                    for (const feature of row.features || []) {
                        selectedOptionIds.add(feature.id);
                        selectedOptionIds.add(`srd:feature:${slug(feature.name)}`);
                    }
                    for (const choice of row.choices || []) {
                        if (choice.selectionMode !== 'total') continue;
                        const totalKey = `${key}|${choice.kind}|${choice.label || choice.id}`;
                        totals.set(totalKey, Math.max(totals.get(totalKey) || 0, choice.count));
                    }
                }
            }
        }
        function rowFeatures(row, label) {
            for (const feature of row.features || []) {
                selectedOptionIds.add(feature.id);
                selectedOptionIds.add(`srd:feature:${slug(feature.name)}`);
                features.push({ text: feature.name, source: label, area: 'class', level: currentLevel });
            }
        }
        /** A class or subclass progression row at the current level: features, grants and choices. */
        function applyRow(row, key, label) {
            rowFeatures(row, label);
            const source = { entityId: key, label, step: 'class-options' };
            const replacements = [];
            for (const grant of row.grants || []) {
                const replacement = applyFixedGrant(grant, source, 'class-options', key);
                if (replacement) replacements.push(replacement);
            }
            for (const choice of [...replacements, ...(row.choices || [])]) processChoice(choice, key, 'class-options', source);
        }
        function processSpellQueue() {
            const items = spellQueue.splice(0);
            const ownClass = items.filter(item => item.parentKey === cls?.id);
            for (const item of [...ownClass, ...items.filter(item => item.parentKey !== cls?.id)]) {
                const spellGroup = spellGroupFor(item.source, item.context, item.choice);
                processChoice(item.choice, item.parentKey, 'spells', item.source, { ...item.context, spellGroup });
            }
        }
        function checkUnknownSelections() {
            for (const key of Object.keys(selections)) {
                if (!consumed.has(key)) fail('unknown_choice', key, `${key} is not a choice this build offers.`);
            }
        }
        if (species) addSource(species, species.id, 'species', species.name);
        const origin = pack.rules?.origin;
        if (origin && background && species) addSource({ id: 'srd:rules:origin', ...origin }, 'origin', 'species', origin.name || 'Character Origin');

        // Feats from fixed grants resolve before the species choices that could
        // otherwise pick the same feat.
        const fixedFeats = pendingGrants.splice(0);
        const backgroundQueue = queue.filter(item => item.step === 'background');
        const speciesQueue = queue.filter(item => item.step === 'species');
        for (const item of backgroundQueue) item.choices.forEach(choice => processChoice(choice, item.key, item.step, item.source));
        for (const pending of fixedFeats) addFeat(pending.feat, pending.key, pending.step, pending.source, pending.presets, pending.viaLabel);
        for (const item of speciesQueue) item.choices.forEach(choice => processChoice(choice, item.key, item.step, item.source));
        for (const pending of pendingGrants.splice(0)) addFeat(pending.feat, pending.key, pending.step, pending.source, pending.presets, pending.viaLabel);
        for (const item of queue.filter(entry => entry.step === 'class-options')) {
            item.choices.forEach(choice => processChoice(choice, item.key, item.step, item.source));
        }
        for (const pending of pendingGrants.splice(0)) addFeat(pending.feat, pending.key, pending.step, pending.source, pending.presets, pending.viaLabel);

        adjustSkills();
        for (const item of afterSkills) processChoice(item.choice, item.parentKey, item.step, item.source, item.context);

        // Spells last: the class's own choices first (spellbook, then prepared,
        // then cantrips), then class options, feats and species in the order met.
        processSpellQueue();
        if (!seed) checkUnknownSelections();
        else if (Object.keys(selections).length) fail('unknown_choice', 'selections', 'A confirmed existing character has no level-1 choices.');

        // Levels 2 and up, one at a time, each with its own selections.
        for (let level = startLevel + 1; level <= Math.min(targetLevel, 20) && cls && !errors.length; level += 1) {
            currentLevel = level;
            const entry = levelUps[level - startLevel - 1];
            selections = isPlainObject(entry?.selections) ? entry.selections : {};
            consumed = new Set();
            for (const later of laterSpellGrants.splice(0)) applyFixedGrant(later.grant, later.source, later.step, later.parentKey);
            const row = (cls.progression || []).find(r => r.level === level);
            if (!row) { fail('content_error', 'classId', `${cls.name} has no level-${level} progression; ask the DM to review the content pack.`); break; }
            applyRow(row, cls.id, cls.name);
            if (subclass) {
                const subRow = (subclass.progression || []).find(r => r.level === level);
                // The subclass chosen at this level has already applied its row.
                const chosenNow = instances.some(i => i.kind === 'subclass' && i.level === level);
                if (subRow && !chosenNow) applyRow(subRow, subclass.id, subclass.name);
            }
            for (const pending of pendingGrants.splice(0)) addFeat(pending.feat, pending.key, pending.step, pending.source, pending.presets, pending.viaLabel);
            processSpellQueue();
            checkUnknownSelections();
        }
        const finalLevel = currentLevel;
        currentLevel = targetLevel;

        // Ability scores: base (standard array) + background increases (cap 20,
        // SRD p. 83), then universe modifiers, which are never clipped (Q2).
        const base = seed ? (isPlainObject(seed.scores) ? seed.scores : {}) : isPlainObject(build.baseScores) ? build.baseScores : {};
        const increases = !seed && isPlainObject(build.backgroundIncreases) ? build.backgroundIncreases : {};
        const baseKeys = Object.keys(base);
        const baseValues = STAT_KEYS.map(stat => base[stat]);
        const sortedBase = [...baseValues].sort((a, b) => b - a);
        const scoresAssigned = baseKeys.length === STAT_KEYS.length && STAT_KEYS.every(stat => Number.isInteger(base[stat]));
        if (seed) {
            if (!scoresAssigned) fail('invalid_shape', 'seed', 'A confirmed existing character needs all six ability scores.');
        } else if (!scoresAssigned || sortedBase.some((value, index) => value !== STANDARD_ARRAY[index])) {
            fail(scoresAssigned ? 'invalid_scores' : 'missing_choice', 'baseScores', 'Use each standard-array value (15, 14, 13, 12, 10, 8) exactly once.');
        }
        if (background) {
            const keys = Object.keys(increases);
            const pattern = keys.map(stat => increases[stat]).sort((a, b) => b - a);
            const patternLabel = (background.increasePatterns || []).map(p => p.map(v => `+${v}`).join('/')).join(' or ');
            if (!keys.length) {
                fail('missing_choice', 'backgroundIncreases', `Choose ${background.name}'s ability score increases (${patternLabel}).`);
            } else if (keys.some(stat => !(background.abilities || []).includes(stat)) ||
                pattern.some(value => !Number.isInteger(value) || value < 1) ||
                !(background.increasePatterns || []).some(p => p.length === pattern.length && p.every((v, i) => v === pattern[i]))) {
                fail('invalid_increase', 'backgroundIncreases',
                    `${background.name}'s increases must be ${patternLabel} among ${(background.abilities || []).join(', ')}.`);
            } else if (scoresAssigned) {
                const maximum = background.maximum ?? 20;
                const over = keys.find(stat => base[stat] + increases[stat] > maximum);
                if (over) fail('score_cap', 'backgroundIncreases', `A background increase cannot raise ${over} above ${maximum}.`);
            }
        }

        const components = {
            base: Object.fromEntries(STAT_KEYS.map(stat => [stat, Number.isInteger(base[stat]) ? base[stat] : null])),
            background: Object.fromEntries(STAT_KEYS.map(stat => [stat, Number(increases[stat]) || 0])),
            feats: { ...featIncreases },
            universe: Object.fromEntries(STAT_KEYS.map(stat => [stat, Number(universeModifiers[stat]) || 0]))
        };
        const scores = Object.fromEntries(STAT_KEYS.map(stat => [stat, components.base[stat] === null ? null
            : components.base[stat] + components.background[stat] + components.feats[stat] + components.universe[stat]]));
        if (scoresAssigned) {
            const outOfRange = STAT_KEYS.find(stat => scores[stat] < 1 || scores[stat] > 30);
            if (outOfRange) fail('score_range', 'baseScores', `${outOfRange} would be ${scores[outOfRange]}; scores must stay between 1 and 30.`);
        }

        const deferred = instances.filter(i => i.deferred).map(i => ({ instanceId: i.instanceId, label: i.label, sourceLabel: i.sourceLabel, task: 'TASK-055' }));
        const finalRow = cls ? (cls.progression || []).find(row => row.level === finalLevel) || levelOne : null;
        const result = errors.length ? null : buildResult();

        function classSpellcasting() {
            if (!cls?.spellcasting || !finalRow) return null;
            const slots = {};
            if (isPlainObject(finalRow.spellSlots)) {
                for (const [level, total] of Object.entries(finalRow.spellSlots)) if (total > 0) slots[level] = total;
            }
            const pact = isPlainObject(finalRow.pactMagic) ? finalRow.pactMagic : null;
            if (pact) slots[String(pact.slotLevel)] = pact.slots;
            if (!Object.keys(slots).length) return null;
            return {
                classId: cls.id, ability: cls.spellcasting.ability, slots,
                pactMagic: pact ? { slots: pact.slots, slotLevel: pact.slotLevel, recovery: cls.spellcasting.slotRecovery || 'shortRest' } : null
            };
        }

        function buildResult() {
            const conMod = modifier(scores.CON);
            const speciesAbility = abilityName(speciesCastingAbilityId);
            const spells = knownSpells.map(entry => ({
                ...entry,
                castingAbility: entry.castingAbility === 'selectedSpeciesAbility' ? speciesAbility : entry.castingAbility
            }));
            // Level 1: the full hit die; each later level the fixed value
            // (half the die + 1), with the current CON modifier, minimum 1 (Q3).
            const fixed = cls.hitDie / 2 + 1;
            const maxHp = Math.max(1, cls.hitDie + conMod) + (finalLevel - 1) * Math.max(1, fixed + conMod);
            const levelSelections = levelUps.map((entry, index) => ({
                level: index + 2,
                selections: Object.fromEntries(instances.filter(i => i.level === index + 2 && !i.fixed && i.selected.length)
                    .map(i => [i.instanceId, [...i.selected]]))
            }));
            return {
                contentRevision: revisionOf(pack),
                classId: cls.id, className: cls.name, hitDie: cls.hitDie,
                backgroundId: background?.id ?? null, backgroundName: background?.name ?? null,
                speciesId: species?.id ?? null, speciesName: species?.name ?? null,
                size, speed: speed ?? species?.speed ?? null,
                seeded: Boolean(seed),
                skillAdjustments,
                scores, components,
                skills: [...owned.skill.keys()], tools: [...owned.tool.keys()], languages: [...owned.language.keys()],
                saves: [...owned.save], armor: [...owned.armor], weapons: [...weaponProficiencies],
                expertise: [...expertise.keys()], masteries,
                spells, spellcasting: classSpellcasting(),
                feats: feats.map(feat => ({ ...feat })),
                features, grants, speciesCastingAbilityId,
                selections: Object.fromEntries(instances.filter(i => i.level === 1 && !i.fixed && !i.deferred && i.selected.length)
                    .map(i => [i.instanceId, [...i.selected]])),
                level: finalLevel, levels: levelSelections,
                subclassId: subclass?.id || null, subclassName: subclass?.name || null,
                maxHp, hitDice: `${finalLevel}d${cls.hitDie}`, proficiencyBonus: finalRow?.proficiencyBonus ?? 2,
                deferred, pendingLater: DEFERRED_LATER
            };
        }

        return { instances, errors, result, components, scores, deferred, suggestedSkills, adjustedSkills, contentRevision: revisionOf(pack) };
    }

    /**
     * Turns a valid evaluation result into the records the server writes.
     * Names come from content; IDs and provenance go in the build record.
     */
    function persistenceFor(pack, result, { actorUserId = null, at = null } = {}) {
        const byId = indexFor(pack);
        const names = ids => ids.map(id => byId.get(id)?.name || id);
        const sheet = {
            max_hp: result.maxHp, current_hp: result.maxHp,
            hit_dice_total: result.hitDice, hit_dice_current: result.hitDice,
            proficiency_bonus: result.proficiencyBonus,
            tools_proficiency: names(result.tools).join(', ') || null,
            species_traits: result.features.filter(f => f.area !== 'class').map(f => f.text).join('\n') || null,
            feats: result.feats.map(f => f.name).join(', ') || null
        };
        if (result.speed !== null) sheet.speed = result.speed;
        for (const skillId of result.skills) sheet[sheetSkillField(skillId)] = 1;
        for (const skillId of result.expertise || []) sheet[sheetSkillField(skillId)] = 2;
        for (const stat of result.saves || []) if (FULL_NAMES[stat]) sheet[`save_${FULL_NAMES[stat]}`] = 1;
        for (const armor of result.armor || []) {
            const field = { Light: 'armor_light', Medium: 'armor_medium', Heavy: 'armor_heavy', Shields: 'armor_shields' }[armor];
            if (field) sheet[field] = 1;
        }
        if ((result.weapons || []).includes('Simple')) sheet.weapons_simple = 1;
        if ((result.weapons || []).includes('Martial')) sheet.weapons_martial = 1;
        // Class features, plus what the sheet's flags cannot show: limited
        // weapon proficiencies and Weapon Mastery (no inventory is created).
        const classLines = (result.features || []).filter(f => f.area === 'class').map(f => f.text);
        const limited = (result.weapons || []).filter(value => !['Simple', 'Martial'].includes(value));
        if (limited.length) classLines.push(`Weapon proficiency: ${limited.join('; ')}`);
        if ((result.masteries || []).length) {
            classLines.push(`Weapon Mastery: ${result.masteries.map(m => `${m.weapon} (${m.property})`).join(', ')}`);
        }
        const casting = result.spellcasting;
        if (casting) {
            sheet.spellcasting_ability = casting.ability;
            for (const [level, total] of Object.entries(casting.slots)) sheet[`spell_slots_${level}_total`] = total;
            if (casting.pactMagic) {
                classLines.push(`Pact Magic: ${casting.pactMagic.slots} level-${casting.pactMagic.slotLevel} slot${casting.pactMagic.slots === 1 ? '' : 's'}, regained on a Short or Long Rest`);
            }
        }
        sheet.class_features = classLines.join('\n') || null;
        const spellRows = (result.spells || []).map(entry => {
            const spell = byId.get(entry.spellId) || {};
            const notes = [entry.sourceLabel];
            // Class spells use the sheet's spellcasting ability; any other
            // source names its own (CONTRACT-004: never overwrite the class's).
            if (entry.castingAbility && (entry.group !== 'class' || entry.castingAbility !== casting?.ability)) {
                notes.push(`casts with ${entry.castingAbility}`);
            }
            if (entry.alwaysPrepared) notes.push('Always prepared');
            notes.push(...entry.notes);
            return {
                spell_name: entry.name, spell_level: entry.level,
                casting_time: spell.castingTime ?? null, range: spell.range ?? null,
                concentration: spell.concentration ? 1 : 0, ritual: spell.ritual ? 1 : 0,
                components: Array.isArray(spell.components) ? spell.components.join(', ') : (spell.components ?? null),
                material_components: spell.materialComponents || null,
                is_prepared: entry.level === 0 || entry.prepared || entry.alwaysPrepared ? 1 : 0,
                notes: notes.join('; '),
                content_id: entry.spellId, grant_key: entry.grantKey, source: entry.sourceLabel,
                casting_ability: entry.castingAbility
            };
        });
        const featRows = result.feats.map(feat => ({
            feat_name: feat.name,
            feat_description: feat.description,
            source: feat.viaLabel,
            acquired_at_level: 1,
            content_id: feat.featId,
            grant_key: feat.key,
            spell_list_id: feat.spellListId,
            casting_ability_id: feat.castingAbilityId
        }));
        const build = {
            version: 1,
            packId: pack.id,
            contentRevision: result.contentRevision,
            classId: result.classId, backgroundId: result.backgroundId, speciesId: result.speciesId,
            baseScores: result.components.base,
            backgroundIncreases: Object.fromEntries(Object.entries(result.components.background).filter(([, v]) => v)),
            universeModifiers: result.components.universe,
            selections: result.selections,
            skillAdjustments: result.skillAdjustments,
            size: result.size,
            languages: result.languages,
            masteries: result.masteries || [],
            weaponProficiencies: result.weapons || [],
            expertise: result.expertise || [],
            spellcasting: result.spellcasting || null,
            spells: (result.spells || []).map(entry => ({
                spellId: entry.spellId, group: entry.group, source: entry.sourceLabel, grantKey: entry.grantKey,
                castingAbility: entry.castingAbility, book: entry.book, prepared: entry.prepared, alwaysPrepared: entry.alwaysPrepared
            })),
            grants: result.grants,
            speciesCastingAbilityId: result.speciesCastingAbilityId,
            deferredChoices: result.deferred,
            pendingLater: result.pendingLater,
            history: [{
                level: 1, event: 'create', classId: result.classId, contentRevision: result.contentRevision,
                selections: result.selections, hp: { method: 'level1-full-die', result: result.maxHp },
                actorUserId, at
            }]
        };
        const characterFields = {
            species: result.speciesName, class_type: result.className, level: 1,
            background: result.backgroundName, size: result.size,
            languages: names(result.languages).join(', ') || null
        };
        const abilityScores = Object.fromEntries(STAT_KEYS.map(stat => [FULL_NAMES[stat], result.scores[stat]]));
        return { characterFields, abilityScores, sheet, featRows, spellRows, build };
    }

    /**
     * Drops selections the current build no longer offers, or no longer allows
     * (for example after the player changes species), so an upstream change
     * never leaves stale grants behind (CONTRACT-004). Returns a new object.
     */
    function pruneSelections(pack, build, options) {
        let selections = { ...(build.selections || {}) };
        for (let pass = 0; pass < 10; pass += 1) {
            const { instances } = evaluateBuild(pack, { ...build, selections }, options);
            const offered = new Map(instances.filter(i => !i.fixed && !i.deferred).map(i => [i.instanceId, i]));
            const next = {};
            for (const [key, value] of Object.entries(selections)) {
                const instance = offered.get(key);
                if (!instance || !Array.isArray(value)) continue;
                const kept = value.filter(id => instance.options.some(o => o.id === id && (o.available || instance.selected.includes(id))));
                if (kept.length) next[key] = kept;
            }
            if (JSON.stringify(next) === JSON.stringify(selections)) return next;
            selections = next;
        }
        return selections;
    }

    return {
        pruneSelections,
        STAT_KEYS, FULL_NAMES, STANDARD_ARRAY, BUILD_KEYS, DEFERRED_LATER,
        evaluateBuild, persistenceFor, revisionOf, modifier, sheetSkillField
    };
}));
