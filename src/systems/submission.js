// Structured submission fields (CONTRACT-005 "Data routing"). A system or
// universe manifest declares them as
//   submission: { <fieldName>: { resolve(context, value), derivedFields? } }
// The character-creation route calls checkStructuredFields to reject anything
// undeclared, then resolveStructuredFields to resolve the universe's fields
// first and the system's after, before any write.

class SubmissionError extends Error {
    constructor(message, { status = 400, code = 'invalid', field = null, choiceId = null } = {}) {
        super(message);
        this.name = 'SubmissionError';
        this.status = status;
        this.code = code;
        this.field = field;
        this.choiceId = choiceId;
    }

    toBody() {
        const body = { error: this.message, code: this.code };
        if (this.field) body.field = this.field;
        if (this.choiceId) body.choiceId = this.choiceId;
        return body;
    }
}

function isPlainObject(value) {
    return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function declarations(plugin) {
    return Object.entries(plugin?.submission || {});
}

/** Every structured field name any registered plugin declares. */
function knownStructuredNames() {
    const { systems } = require('./registry');
    const { universes } = require('../universes/registry');
    return new Set([...systems.values(), ...universes.values()].flatMap(plugin => Object.keys(plugin.submission || {})));
}

/**
 * Finds the structured fields in a request body and rejects any the active
 * system and universe do not declare. Returns { system: [...], universe: [...] }
 * entries of { name, declaration, value }, and the derived flat fields that
 * the present structured fields replace.
 */
function checkStructuredFields(body, system, universe) {
    const systemDeclared = new Map(declarations(system));
    const universeDeclared = new Map(declarations(universe));
    for (const name of systemDeclared.keys()) {
        if (universeDeclared.has(name)) {
            throw new SubmissionError(`Configuration error: ${name} is declared by both the system and the universe.`,
                { status: 500, code: 'configuration_error', field: name });
        }
    }
    const known = knownStructuredNames();
    const found = { system: [], universe: [] };
    for (const [name, value] of Object.entries(body)) {
        const declaredBy = systemDeclared.has(name) ? 'system' : universeDeclared.has(name) ? 'universe' : null;
        if (!declaredBy) {
            if (known.has(name) || isPlainObject(value)) {
                throw new SubmissionError(`${name} is not a field this campaign's character creation accepts.`,
                    { code: 'undeclared_field', field: name });
            }
            continue;
        }
        if (!isPlainObject(value)) {
            throw new SubmissionError(`${name} must be an object.`, { code: 'invalid_shape', field: name });
        }
        const declaration = (declaredBy === 'system' ? systemDeclared : universeDeclared).get(name);
        found[declaredBy].push({ name, declaration, value });
    }
    // A system build is resolved together with every universe field: leaving
    // one out would silently drop the universe's modifiers (penalties included).
    if (found.system.length) {
        for (const name of universeDeclared.keys()) {
            if (!found.universe.some(entry => entry.name === name)) {
                throw new SubmissionError(`${name} is required in this campaign.`, { code: 'missing_field', field: name });
            }
        }
    }
    const derived = new Set();
    for (const { declaration } of [...found.system, ...found.universe]) {
        for (const field of declaration.derivedFields || []) derived.add(field);
    }
    for (const field of derived) {
        if (Object.hasOwn(body, field)) {
            const owner = [...found.system, ...found.universe].find(entry => (entry.declaration.derivedFields || []).includes(field));
            throw new SubmissionError(`${field} is computed by the server from ${owner.name}; do not send it.`,
                { code: 'derived_field', field });
        }
    }
    return found;
}

/** Rejects structured fields on requests that must not carry them (PUT). */
function rejectStructuredFields(body) {
    const known = knownStructuredNames();
    for (const name of Object.keys(body)) {
        if (known.has(name)) {
            throw new SubmissionError(`${name} can only be sent when a character is created.`,
                { code: 'undeclared_field', field: name });
        }
    }
}

/**
 * Resolves universe fields first, then system fields, with no writes.
 * Universe resolvers return { abilityScoreModifiers, ... }; their modifiers
 * are summed and passed to the system resolvers in context.
 */
function resolveStructuredFields(found, context) {
    if (found.universe.length && !found.system.length) {
        const name = found.universe[0].name;
        throw new SubmissionError(`${name} needs the system's character build in the same request.`,
            { code: 'requires_system_build', field: name });
    }
    const universeResults = {};
    const universeModifiers = {};
    for (const { name, declaration, value } of found.universe) {
        const result = declaration.resolve(context, value);
        universeResults[name] = result;
        for (const [stat, amount] of Object.entries(result.abilityScoreModifiers || {})) {
            universeModifiers[stat] = (universeModifiers[stat] || 0) + amount;
        }
    }
    const systemResults = {};
    for (const { name, declaration, value } of found.system) {
        systemResults[name] = declaration.resolve({ ...context, universeModifiers }, value);
    }
    return { universeResults, systemResults, universeModifiers };
}

module.exports = {
    SubmissionError, isPlainObject, checkStructuredFields, rejectStructuredFields, resolveStructuredFields
};
