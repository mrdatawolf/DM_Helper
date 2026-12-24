// Server resolver for the `amber_build` structured field (CONTRACT-005).
// It reads the flat Amber fields from the same request, checks they agree with
// the private choices in `amber_build`, and returns the ability-score
// modifiers the D&D resolver adds after its own caps.
const {
    STAT_KEYS, PENALTY_SHIFT_STATS, SHIFTABLE_IMPRINTS, imprintFromFields, calculateAbilityScoreModifiers
} = require('../../../public/js/amber-ability-modifiers');
const { SubmissionError } = require('../../systems/submission');

const FIELD = 'amber_build';
const KEYS = Object.freeze(['version', 'noImprintBonus', 'penaltyShift', 'penaltyJustification']);
const BLOOD_PURITIES = Object.freeze(['None', 'Half', 'Pure']);
const LOGRUS_LEVELS = Object.freeze(['Basic', 'Advanced', 'Master']);
const PATTERN_TYPES = Object.freeze(['Pattern', 'Argent Refrain']);

function invalid(message, code = 'invalid_amber_build') {
    return new SubmissionError(message, { code, field: FIELD });
}

function resolve(context, value) {
    for (const key of Object.keys(value)) {
        if (!KEYS.includes(key)) throw invalid(`${FIELD}.${key} is not a recognised field.`, 'unknown_key');
    }
    if (value.version !== 1) throw invalid(`${FIELD}.version must be 1.`, 'invalid_shape');

    const body = context.body;
    const orderChaos = body.order_chaos_value ?? 50;
    const bloodPurity = body.blood_purity ?? 'None';
    const patternImprint = body.pattern_imprint ? 1 : 0;
    const logrusImprint = body.logrus_imprint ?? null;
    if (!Number.isFinite(orderChaos) || orderChaos < 0 || orderChaos > 100) {
        throw invalid('Order / Chaos balance must be a number from 0 to 100.');
    }
    if (!BLOOD_PURITIES.includes(bloodPurity)) throw invalid(`Blood purity must be one of ${BLOOD_PURITIES.join(', ')}.`);
    if (logrusImprint !== null && !LOGRUS_LEVELS.includes(logrusImprint)) {
        throw invalid(`Logrus imprint must be one of ${LOGRUS_LEVELS.join(', ')}, or none.`);
    }
    if (patternImprint && logrusImprint) throw invalid('A character cannot have both a Pattern and a Logrus imprint.');
    if (patternImprint && !PATTERN_TYPES.includes(body.pattern_type)) {
        throw invalid(`A Pattern imprint needs a pattern type of ${PATTERN_TYPES.join(' or ')}.`);
    }
    if (!patternImprint && body.pattern_type != null) throw invalid('Pattern type is only set with a Pattern imprint.');

    const imprint = imprintFromFields({ pattern_imprint: patternImprint, pattern_type: body.pattern_type, logrus_imprint: logrusImprint });
    const noImprintBonus = value.noImprintBonus ?? null;
    const penaltyShift = value.penaltyShift ?? null;
    const justification = value.penaltyJustification ?? null;

    if (imprint === 'None') {
        if (!STAT_KEYS.includes(noImprintBonus)) {
            throw invalid('Choose which stat receives your +1 bonus.', 'missing_choice');
        }
    } else if (noImprintBonus !== null) {
        throw invalid('The no-imprint +1 bonus is only for characters without an imprint.');
    }
    if (penaltyShift !== null) {
        if (!PENALTY_SHIFT_STATS.includes(penaltyShift)) {
            throw invalid(`A penalty shift must move to one of ${PENALTY_SHIFT_STATS.join(', ')}.`);
        }
        if (!SHIFTABLE_IMPRINTS.includes(imprint)) {
            throw invalid('Only an Advanced or Master Logrus imprint can shift a penalty.');
        }
        if (typeof justification !== 'string' || !justification.trim()) {
            throw invalid('Please provide a justification for your penalty shift.', 'missing_choice');
        }
    } else if (justification !== null) {
        throw invalid('A penalty justification is only sent with a penalty shift.');
    }

    const abilityScoreModifiers = calculateAbilityScoreModifiers({
        orderChaos, bloodPurity, imprint, noneBonus: noImprintBonus, penaltyShift
    });
    return {
        abilityScoreModifiers,
        documentBuild: {
            version: 1,
            noImprintBonus,
            penaltyShift,
            penaltyJustification: penaltyShift === null ? null : justification.trim()
        }
    };
}

module.exports = { FIELD, resolve };
