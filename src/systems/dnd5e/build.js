// Server resolver for the `dnd5e_build` structured field (CONTRACT-004,
// CONTRACT-005). The shared evaluator in public/js/dnd5e-build-rules.js does
// the rules work; this file checks the envelope, picks the campaign's content
// pack and turns evaluator problems into submission errors.
const rules = require('../../../public/js/dnd5e-build-rules');
const { assemblePack } = require('./content');
const { SubmissionError, isPlainObject } = require('../submission');

const FIELD = 'dnd5e_build';
// Flat fields the build replaces. Sending one alongside the build is a 400,
// even when its value matches (CONTRACT-005 decision 1). `race` is the legacy
// alias of `species`; `languages` is filled from the build's origin languages.
const DERIVED_FIELDS = Object.freeze(['strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma',
    'max_hp', 'current_hp', 'level', 'class_type', 'subclass', 'species', 'race', 'background', 'size', 'languages']);
const CONFIG_CODES = new Set(['content_error', 'content_unsatisfiable']);

const packs = new Map();
/** The D&D content pack for a campaign: SRD plus the universe's contribution. */
function packFor(universe) {
    const key = universe?.id || '';
    if (!packs.has(key)) packs.set(key, assemblePack(universe?.content?.dnd5eBuild || {}));
    return packs.get(key);
}

function invalid(message, code, choiceId = null) {
    return new SubmissionError(message, { code, field: FIELD, choiceId });
}

function checkEnvelope(value, pack) {
    for (const key of Object.keys(value)) {
        if (!rules.BUILD_KEYS.includes(key)) throw invalid(`${FIELD}.${key} is not a recognised field.`, 'unknown_key', key);
    }
    for (const key of rules.BUILD_KEYS) {
        if (key !== 'skillAdjustments' && !Object.hasOwn(value, key)) throw invalid(`${FIELD}.${key} is required.`, 'invalid_shape', key);
    }
    if (value.version !== 1) throw invalid(`${FIELD}.version must be 1.`, 'invalid_shape', 'version');
    if (value.contentRevision !== rules.revisionOf(pack)) {
        throw invalid('The character options changed while you were building. Close the wizard and start again.',
            'stale_content', 'contentRevision');
    }
    for (const key of ['classId', 'backgroundId', 'speciesId']) {
        if (typeof value[key] !== 'string') throw invalid(`${FIELD}.${key} must be a content ID.`, 'invalid_shape', key);
    }
    for (const key of ['baseScores', 'backgroundIncreases']) {
        if (!isPlainObject(value[key])) throw invalid(`${FIELD}.${key} must be an object.`, 'invalid_shape', key);
        for (const stat of Object.keys(value[key])) {
            if (!rules.STAT_KEYS.includes(stat)) throw invalid(`${FIELD}.${key}.${stat} is not an ability.`, 'unknown_key', key);
        }
    }
    if (!isPlainObject(value.selections)) throw invalid(`${FIELD}.selections must be an object.`, 'invalid_shape', 'selections');
}

function resolve(context, value) {
    const pack = packFor(context.universe);
    checkEnvelope(value, pack);
    const evaluation = rules.evaluateBuild(pack, value, { universeModifiers: context.universeModifiers || {} });
    const configError = evaluation.errors.find(error => CONFIG_CODES.has(error.code));
    if (configError) {
        throw new SubmissionError(`Configuration error: ${configError.message}`,
            { status: 500, code: configError.code, field: FIELD, choiceId: configError.choiceId });
    }
    if (evaluation.errors.length) {
        const [first] = evaluation.errors;
        throw invalid(first.message, first.code, first.choiceId);
    }
    return rules.persistenceFor(pack, evaluation.result, { actorUserId: context.userId ?? null, at: context.at ?? null });
}

/** A spell's first sentence, so the wizard can show it without every full description. */
function summaryOf(text) {
    const value = String(text || '').trim();
    const sentence = /^.+?[.!?](?=\s|$)/s.exec(value)?.[0] || value;
    return sentence.length > 220 ? `${sentence.slice(0, 217).trimEnd()}…` : sentence;
}

/** What the browser wizard needs: class summaries with their level-1 row, no beasts, and spells without their full text. */
function wizardPack(universe, { allLevels = false } = {}) {
    const pack = packFor(universe);
    return {
        id: pack.id, revision: pack.revision, contributions: pack.contributions,
        contentRevision: rules.revisionOf(pack), source: pack.source, rules: pack.rules,
        classes: pack.classes.map(cls => ({
            id: cls.id, name: cls.name, hitDie: cls.hitDie, primary: cls.primary, secondary: cls.secondary,
            saves: cls.saves, minStats: cls.minStats, desc: cls.desc, source: cls.source,
            grants: cls.grants, choices: cls.choices, spellcasting: cls.spellcasting,
            subclassLevel: cls.subclassLevel,
            progression: allLevels ? cls.progression : (cls.progression || []).filter(row => row.level === 1)
        })),
        subclasses: allLevels ? pack.subclasses : [],
        species: pack.species, backgrounds: pack.backgrounds, feats: pack.feats,
        options: pack.options.filter(option => allLevels || option.kind !== 'beast')
            .map(option => option.kind === 'spell-list' ? { ...option, spellIds: undefined } : option),
        spells: pack.spells.map(spell => ({
            id: spell.id, name: spell.name, level: spell.level, school: spell.school,
            castingTime: spell.castingTime, range: spell.range, components: spell.components,
            concentration: spell.concentration, ritual: spell.ritual, description: summaryOf(spell.description)
        }))
    };
}

module.exports = { FIELD, DERIVED_FIELDS, packFor, resolve, wizardPack };
