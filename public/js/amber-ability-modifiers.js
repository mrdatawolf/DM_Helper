(function exposeAmberAbilityModifiers(root, factory) {
    const modifiers = factory();
    root.AmberAbilityModifiers = modifiers;
    if (typeof module === 'object' && module.exports) {
        module.exports = modifiers;
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function createAmberAbilityModifiers() {
    // Amber's ability-score modifiers. The browser wizard uses this for its
    // preview and the server uses it to validate `amber_build` and compute the
    // modifiers it applies (CONTRACT-005), so the two cannot drift apart.

    const STAT_KEYS = Object.freeze(['STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA']);
    const PENALTY_SHIFT_STATS = Object.freeze(['STR', 'DEX', 'CON', 'CHA']);
    const SHIFTABLE_IMPRINTS = Object.freeze(['LogrusAdvanced', 'LogrusMaster']);

    /** Imprint id as the wizard names it, from the stored flat fields. */
    function imprintFromFields(fields) {
        if (fields.logrus_imprint) return `Logrus${fields.logrus_imprint}`;
        if (fields.pattern_imprint) return fields.pattern_type === 'Argent Refrain' ? 'CorwinPattern' : 'FirstPattern';
        return 'None';
    }

    /**
     * attributes: { orderChaos, bloodPurity, imprint, noneBonus, penaltyShift }
     * Returns a modifier for every stat key, zero where unaffected.
     */
    function calculateAbilityScoreModifiers(attributes) {
        const modifiers = Object.fromEntries(STAT_KEYS.map(stat => [stat, 0]));
        if (attributes.orderChaos >= 75) { modifiers.INT += 1; modifiers.WIS += 1; }
        else if (attributes.orderChaos <= 25) { modifiers.STR += 1; modifiers.DEX += 1; }

        switch (attributes.imprint) {
            case 'None':
                if (attributes.noneBonus) modifiers[attributes.noneBonus] += 1;
                break;
            case 'FirstPattern': modifiers.WIS += 2; modifiers.CON += 1; break;
            case 'CorwinPattern': modifiers.INT += 2; modifiers.CHA += 1; break;
            case 'LogrusBasic': modifiers.CON += 1; break;
            case 'LogrusAdvanced':
                modifiers.CON += 1; modifiers.STR += 1; modifiers.INT -= 1; modifiers.WIS -= 1;
                if (attributes.penaltyShift) { modifiers.INT += 1; modifiers[attributes.penaltyShift] -= 1; }
                break;
            case 'LogrusMaster':
                modifiers.CON += 1; modifiers.STR += 1; modifiers.CHA += 1;
                modifiers.INT -= 2; modifiers.WIS -= 1;
                if (attributes.penaltyShift) { modifiers.INT += 1; modifiers[attributes.penaltyShift] -= 1; }
                break;
        }
        if (attributes.bloodPurity === 'None') modifiers.STR += 1;
        else if (attributes.bloodPurity === 'Half') modifiers.CHA += 1;
        else if (attributes.bloodPurity === 'Pure') modifiers.WIS += 1;
        return modifiers;
    }

    return { STAT_KEYS, PENALTY_SHIFT_STATS, SHIFTABLE_IMPRINTS, imprintFromFields, calculateAbilityScoreModifiers };
}));
