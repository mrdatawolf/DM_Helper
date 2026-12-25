// Level-up for D&D characters (CONTRACT-004 "Advancement", TASK-056).
//
// The stored build is replayed to the current level and to the next one with
// the shared evaluator (public/js/dnd5e-build-rules.js). Only the difference
// between the two is applied to the stored sheet, profile and rows, so hand
// edits elsewhere on the sheet survive, and creating a character at level N
// gives the same result as levelling it up one level at a time.
const rules = require('../../../public/js/dnd5e-build-rules');
const { packFor } = require('./build');
const { SubmissionError, isPlainObject } = require('../submission');
const { readProfile, writeProfile } = require('../../capabilities/profile');
const { projectScores, editPercentile } = require('./capability-projection');
const { percentileFromScore } = require('../../../public/js/ability-conversion');

const MAX_LEVEL = 20;

function problem(message, code, { status = 400, choiceId = null, field = 'level_up' } = {}) {
    return new SubmissionError(message, { status, code, field, choiceId });
}

/** The evaluator's input for a stored build record, with its later levels. */
function envelopeOf(build) {
    if (build.seed) {
        return { classId: build.classId, seed: build.seed, levels: (build.levels || []).map(l => ({ selections: l.selections })) };
    }
    return {
        version: 1, contentRevision: build.contentRevision,
        classId: build.classId, backgroundId: build.backgroundId, speciesId: build.speciesId,
        baseScores: build.baseScores, backgroundIncreases: build.backgroundIncreases || {},
        selections: build.selections || {},
        ...(Object.hasOwn(build, 'skillAdjustments') ? { skillAdjustments: build.skillAdjustments } : {}),
        levels: (build.levels || []).map(level => ({ selections: level.selections }))
    };
}

function scoresFromProfile(db, characterId) {
    const projected = projectScores(readProfile(db, characterId));
    return Object.fromEntries(rules.STAT_KEYS.map(stat => [stat, projected[rules.FULL_NAMES[stat]]]));
}

/** What the browser needs to show the next level's choices. */
function context(db, character, system, universe) {
    const pack = packFor(universe);
    const document = system.sheet.readDocument(db, character.id);
    const build = document?.build;
    const base = { level: character.level, maxLevel: MAX_LEVEL, contentRevision: rules.revisionOf(pack) };
    if (!build) {
        const suggested = pack.classes.find(cls => cls.name.toLowerCase() === String(character.class_type || '').trim().toLowerCase());
        const suggestedSubclass = suggested && pack.subclasses.find(sub => sub.classId === suggested.id &&
            sub.name.toLowerCase() === String(character.subclass || '').trim().toLowerCase());
        return { ...base, legacy: true, build: null,
            suggestion: { classId: suggested?.id || null, subclassId: suggestedSubclass?.id || null } };
    }
    return { ...base, legacy: false, build: envelopeOf(build), universeModifiers: build.universeModifiers || {} };
}

/**
 * One-time confirmation for a character made before builds were recorded
 * (CONTRACT-004 Q5): records its class, subclass and what its sheet already
 * has as a seed. Nothing on the sheet changes.
 */
function confirmLegacy(db, character, system, universe, body, { userId = null, at = null } = {}) {
    const pack = packFor(universe);
    const document = system.sheet.readDocument(db, character.id);
    if (document.build) throw problem('This character already has a recorded build.', 'already_confirmed', { status: 409 });
    if (!isPlainObject(body)) throw problem('Send the class to confirm.', 'invalid_shape');
    const cls = pack.classes.find(entry => entry.id === body.classId);
    if (!cls) throw problem('Choose this character\'s class.', 'unknown_id', { choiceId: 'classId' });
    const level = Number(character.level) || 1;
    if (level < 1 || level > MAX_LEVEL) throw problem('The character\'s level must be between 1 and 20.', 'invalid_level');
    let subclassId = null;
    if (level >= cls.subclassLevel) {
        const subclass = pack.subclasses.find(sub => sub.id === body.subclassId && sub.classId === cls.id);
        if (!subclass) throw problem(`A level-${level} ${cls.name} has a subclass; choose it.`, 'missing_choice', { choiceId: 'subclassId' });
        subclassId = subclass.id;
    }
    const sheet = document.sheet || {};
    const byName = kind => new Map(pack.options.filter(o => o.kind === kind).map(o => [o.name.toLowerCase(), o.id]));
    const skillIds = pack.options.filter(o => o.kind === 'skill').map(o => o.id);
    const named = (text, kind) => String(text || '').split(/[,;]\s*/).map(name => byName(kind).get(name.trim().toLowerCase())).filter(Boolean);
    const contentByName = (list, name) => list.find(entry => entry.name.toLowerCase() === String(name || '').trim().toLowerCase());
    const seed = {
        level, subclassId,
        scores: scoresFromProfile(db, character.id),
        skills: skillIds.filter(id => Number(sheet[rules.sheetSkillField(id)]) >= 1),
        expertise: skillIds.filter(id => Number(sheet[rules.sheetSkillField(id)]) === 2),
        saves: rules.STAT_KEYS.filter(stat => Number(sheet[`save_${rules.FULL_NAMES[stat]}`]) === 1),
        armor: [['armor_light', 'Light'], ['armor_medium', 'Medium'], ['armor_heavy', 'Heavy'], ['armor_shields', 'Shields']]
            .filter(([field]) => Number(sheet[field]) === 1).map(([, name]) => name),
        weapons: [['weapons_simple', 'Simple'], ['weapons_martial', 'Martial']].filter(([field]) => Number(sheet[field]) === 1).map(([, name]) => name),
        tools: named(sheet.tools_proficiency, 'tool'),
        languages: named(character.languages, 'language'),
        feats: (document.feats || []).map(row => row.content_id || contentByName(pack.feats, row.feat_name)?.id).filter(Boolean),
        spells: (document.spells || []).map(row => {
            const spell = row.content_id ? pack.spells.find(s => s.id === row.content_id) : contentByName(pack.spells, row.spell_name);
            if (!spell) return null;
            // A Wizard's unprepared levelled spells are spellbook spells.
            const book = cls.id === 'srd:class:wizard' && spell.level > 0;
            return { spellId: spell.id, prepared: Boolean(row.is_prepared) || spell.level === 0, book };
        }).filter(Boolean),
        masteries: []
    };
    const evaluation = rules.evaluateBuild(pack, { classId: cls.id, seed, levels: [] });
    if (evaluation.errors.length) throw problem(evaluation.errors[0].message, evaluation.errors[0].code, { choiceId: evaluation.errors[0].choiceId });
    system.sheet.mutateDocument(db, character.id, data => {
        data.build = {
            version: 1, legacy: true, packId: pack.id, contentRevision: rules.revisionOf(pack),
            classId: cls.id, seed, levels: [], universeModifiers: {},
            history: [{ level, event: 'confirm-existing', classId: cls.id, subclassId, actorUserId: userId, at }]
        };
    });
    if (subclassId && !character.subclass) {
        db.prepare('UPDATE characters SET subclass = ? WHERE id = ?').run(pack.subclasses.find(s => s.id === subclassId).name, character.id);
    }
    return context(db, { ...character }, system, universe);
}

function addDice(value, count = 1) {
    const match = /^(\d+)d(\d+)$/.exec(String(value || '').trim());
    return match ? `${Number(match[1]) + count}d${match[2]}` : value;
}

function appendLines(current, lines) {
    const existing = String(current || '').split('\n').filter(Boolean);
    const added = lines.filter(line => !existing.includes(line));
    return [...existing, ...added].join('\n') || null;
}

function appendNames(current, names) {
    const existing = String(current || '').split(/,\s*/).filter(Boolean);
    const added = names.filter(name => !existing.some(item => item.toLowerCase() === name.toLowerCase()));
    return [...existing, ...added].join(', ') || null;
}

/** Lines in `next` beyond those in `prev` (each line counted, so repeats are kept). */
function newLines(prevText, nextText) {
    const remaining = String(prevText || '').split('\n').filter(Boolean);
    const added = [];
    for (const line of String(nextText || '').split('\n').filter(Boolean)) {
        const index = remaining.indexOf(line);
        if (index >= 0) remaining.splice(index, 1);
        else added.push(line);
    }
    return added;
}

/** Applies one level to a stored character. Returns the new level. */
function levelUp(db, character, system, universe, body, { userId = null, at = null } = {}) {
    const pack = packFor(universe);
    if (!isPlainObject(body) || body.version !== 1) throw problem('Send version 1 of the level-up request.', 'invalid_shape');
    for (const key of Object.keys(body)) {
        if (!['version', 'expectedLevel', 'contentRevision', 'selections'].includes(key)) {
            throw problem(`${key} is not part of a level-up request.`, 'unknown_key', { choiceId: key });
        }
    }
    if (!isPlainObject(body.selections)) throw problem('selections must be an object.', 'invalid_shape', { choiceId: 'selections' });
    const document = system.sheet.readDocument(db, character.id);
    const build = document?.build;
    if (!build) {
        throw problem('This character was made before builds were recorded. Confirm its class once, then level up.',
            'legacy_unconfirmed', { status: 409 });
    }
    if (body.expectedLevel !== character.level) {
        throw problem('This character\'s level changed since you started. Reload and try again.', 'stale_level', { status: 409 });
    }
    if (body.contentRevision !== rules.revisionOf(pack)) {
        throw problem('The character options changed while you were levelling up. Reload and try again.', 'stale_content', { status: 409 });
    }
    if (character.level >= MAX_LEVEL) throw problem('This character is already level 20.', 'max_level');
    const envelope = envelopeOf(build);
    const startLevel = build.seed ? build.seed.level : 1;
    if (startLevel + envelope.levels.length !== character.level) {
        throw problem('This character\'s level no longer matches its recorded build; ask the DM to check it.', 'build_mismatch', { status: 409 });
    }
    const options = { universeModifiers: build.universeModifiers || {} };
    const prev = rules.evaluateBuild(pack, envelope, options);
    if (prev.errors.length) {
        throw problem(`This character's recorded choices no longer fit the campaign's content (${prev.errors[0].message}). Ask the DM to check it.`,
            'content_changed', { status: 409 });
    }
    const nextLevel = character.level + 1;
    const next = rules.evaluateBuild(pack, { ...envelope, levels: [...envelope.levels, { selections: body.selections }] }, options);
    if (next.errors.length) {
        const [first] = next.errors;
        const configuration = ['content_error', 'content_unsatisfiable'].includes(first.code);
        throw problem(configuration ? `Configuration error: ${first.message}` : first.message, first.code,
            { status: configuration ? 500 : 400, choiceId: first.choiceId });
    }

    const before = rules.persistenceFor(pack, prev.result);
    const after = rules.persistenceFor(pack, next.result, { actorUserId: userId, at });
    const hpGain = next.result.maxHp - prev.result.maxHp;

    db.transaction(() => {
        system.sheet.mutateDocument(db, character.id, data => {
            const sheet = data.sheet;
            sheet.max_hp = (Number(sheet.max_hp) || 0) + hpGain;
            sheet.current_hp = (Number(sheet.current_hp) || 0) + hpGain;
            sheet.hit_dice_total = addDice(sheet.hit_dice_total || before.sheet.hit_dice_total);
            sheet.hit_dice_current = addDice(sheet.hit_dice_current || before.sheet.hit_dice_current);
            sheet.proficiency_bonus = after.sheet.proficiency_bonus;
            // Proficiency flags only go up: 0 → 1 → 2.
            for (const [field, value] of Object.entries(after.sheet)) {
                if (!/^(skill_|save_|armor_|weapons_)/.test(field)) continue;
                if ((Number(value) || 0) > (Number(before.sheet[field]) || 0)) sheet[field] = Math.max(Number(sheet[field]) || 0, value);
            }
            if (after.sheet.tools_proficiency !== before.sheet.tools_proficiency) {
                sheet.tools_proficiency = appendNames(sheet.tools_proficiency, newLines(
                    String(before.sheet.tools_proficiency || '').replace(/, /g, '\n'), String(after.sheet.tools_proficiency || '').replace(/, /g, '\n')));
            }
            sheet.class_features = appendLines(sheet.class_features, newLines(before.sheet.class_features, after.sheet.class_features)
                .map(line => /^Weapon Mastery: /.test(line) ? `Weapon Mastery (level ${nextLevel}): ${newMasteries(prev, next)}` : line));
            sheet.species_traits = appendLines(sheet.species_traits, newLines(before.sheet.species_traits, after.sheet.species_traits));
            const featNames = new Set(before.featRows.map(row => row.grant_key));
            sheet.feats = appendNames(sheet.feats, after.featRows.filter(row => !featNames.has(row.grant_key)).map(row => row.feat_name));
            if (after.sheet.spellcasting_ability && !sheet.spellcasting_ability) sheet.spellcasting_ability = after.sheet.spellcasting_ability;
            for (let slot = 1; slot <= 9; slot += 1) {
                const field = `spell_slots_${slot}_total`;
                if ((after.sheet[field] || 0) !== (before.sheet[field] || 0)) sheet[field] = after.sheet[field] || 0;
            }

            const featKeys = new Set(before.featRows.map(row => row.grant_key));
            data.feats = data.feats || [];
            for (const row of after.featRows.filter(row => !featKeys.has(row.grant_key))) {
                data.feats.push({ id: nextId(data.feats), character_id: Number(character.id), ...row, acquired_at_level: nextLevel });
            }
            const spellKeys = new Map(before.spellRows.map(row => [row.grant_key, row]));
            data.spells = data.spells || [];
            for (const row of after.spellRows) {
                const old = spellKeys.get(row.grant_key);
                if (!old) data.spells.push({ id: nextId(data.spells), character_id: Number(character.id), ...row });
                else if (old.is_prepared !== row.is_prepared) {
                    // Rows from before builds were recorded have no grant key.
                    const stored = data.spells.find(entry => entry.grant_key === row.grant_key) ||
                        data.spells.find(entry => !entry.grant_key && (entry.content_id === row.content_id || entry.spell_name === row.spell_name));
                    if (stored) stored.is_prepared = row.is_prepared;
                }
            }

            const levels = [...(build.levels || []), { level: nextLevel, selections: next.result.levels.at(-1)?.selections || {} }];
            data.build = {
                ...build,
                contentRevision: rules.revisionOf(pack),
                levels,
                subclassId: next.result.subclassId,
                masteries: after.build.masteries, weaponProficiencies: after.build.weaponProficiencies,
                expertise: after.build.expertise, spellcasting: after.build.spellcasting, spells: after.build.spells,
                grants: after.build.grants,
                history: [...(build.history || []), {
                    level: nextLevel, event: 'level-up', classId: next.result.classId, subclassId: next.result.subclassId,
                    contentRevision: rules.revisionOf(pack), selections: levels.at(-1).selections,
                    hp: { method: 'fixed', gain: hpGain }, actorUserId: userId, at
                }]
            };
        });

        const changedStats = rules.STAT_KEYS.filter(stat => next.result.scores[stat] !== prev.result.scores[stat]);
        if (changedStats.length) {
            let profile = readProfile(db, character.id);
            const current = projectScores(profile);
            for (const stat of changedStats) {
                const ability = rules.FULL_NAMES[stat];
                const target = Math.min(30, current[ability] + next.result.scores[stat] - prev.result.scores[stat]);
                profile = editPercentile(profile, ability, percentileFromScore(target));
            }
            writeProfile(db, character.id, profile);
        }
        const languages = after.characterFields.languages
            ? appendNames(character.languages, newLines(String(before.characterFields.languages || '').replace(/, /g, '\n'),
                String(after.characterFields.languages).replace(/, /g, '\n')))
            : character.languages;
        db.prepare('UPDATE characters SET level = ?, subclass = COALESCE(?, subclass), languages = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
            .run(nextLevel, next.result.subclassName, languages ?? null, character.id);
    })();
    return nextLevel;
}

function newMasteries(prev, next) {
    const had = new Set(prev.result.masteries.map(m => m.weaponId));
    return next.result.masteries.filter(m => !had.has(m.weaponId)).map(m => `${m.weapon} (${m.property})`).join(', ');
}

function nextId(rows) {
    return rows.reduce((max, row) => Math.max(max, Number(row.id) || 0), 0) + 1;
}

module.exports = { MAX_LEVEL, context, confirmLegacy, levelUp, envelopeOf };
