const UNIVERSAL_FIELDS = Object.freeze([
    'name', 'player_name', 'species', 'class_type', 'subclass', 'level', 'background', 'alignment', 'size',
    'strength', 'dexterity', 'constitution', 'intelligence', 'wisdom', 'charisma',
    'languages', 'appearance', 'personality', 'backstory', 'character_notes', 'age', 'height', 'weight',
    'eyes', 'skin', 'hair', 'desires', 'fears', 'allies_organizations', 'feat_pool', 'total_feats_earned',
    'experience_points', 'points_to_next_level', 'current_shadow_id', 'current_story_timestamp', 'is_active'
]);
const SYSTEM_FIELDS = Object.freeze({ dnd5e: Object.freeze(['max_hp', 'current_hp']) });
const UNIVERSE_FIELDS = Object.freeze({
    amber: Object.freeze(['shadow_origin_id', 'blood_purity', 'order_chaos_value', 'pattern_imprint',
        'logrus_imprint', 'pattern_mastery_level', 'logrus_mastery_level', 'trump_artist',
        'trump_mastery_level', 'pattern_type', 'amber_flaws', 'amber_traits', 'broken_imprint'])
});

async function loadWizardModules(campaign, importer = path => import(path)) {
    try {
        const systemModule = await importer(`/js/systems/${campaign.system_id}/wizard-steps.js`);
        const universeModule = campaign.universe_id
            ? await importer(`/js/universes/${campaign.universe_id}/wizard-steps.js`)
            : null;
        return { systemSteps: systemModule.steps, universeSteps: universeModule?.steps || [] };
    } catch (error) {
        throw new Error(`Unable to load character wizard for this campaign: ${error.message}`, { cause: error });
    }
}

/**
 * Builds the POST body from the wizard state (CONTRACT-005 "Data routing").
 * Flat fields are filtered to those the server recognises. Structured fields
 * named by the content endpoints pass through intact; when one is present, the
 * flat fields it replaces are dropped because the server computes them. With
 * `forReview`, structured objects are left out and the flat preview values the
 * steps collected are kept, so the review lists readable names.
 */
function filterWizardPayload(wizardState, campaign, systemContent = {}, universeContent = {}, { forReview = false } = {}) {
    const allowed = new Set([...UNIVERSAL_FIELDS, ...(SYSTEM_FIELDS[campaign.system_id] || []),
        ...(campaign.universe_id ? (UNIVERSE_FIELDS[campaign.universe_id] || []) : [])]);
    const payload = Object.fromEntries(Object.entries(wizardState).filter(([field]) => allowed.has(field)));
    const declared = [systemContent.submission, campaign.universe_id ? universeContent.submission : null].filter(Boolean);
    const present = declared.flatMap(submission => submission.fields || [])
        .filter(name => wizardState[name] && typeof wizardState[name] === 'object' && !Array.isArray(wizardState[name]));
    if (present.length) {
        if (forReview) return payload;
        for (const field of declared.flatMap(submission => submission.derivedFields || [])) delete payload[field];
        for (const name of present) payload[name] = wizardState[name];
        return payload;
    }
    if (campaign.system_id === 'dnd5e' && payload.class_type) {
        const hitDie = systemContent.CLASSES_5E?.find(entry => entry.id === payload.class_type)?.hitDie || 8;
        const maxHp = Math.max(1, hitDie + Math.floor(((Number(payload.constitution) || 10) - 10) / 2));
        payload.max_hp = maxHp;
        payload.current_hp = maxHp;
    }
    return payload;
}

export { filterWizardPayload, loadWizardModules };
