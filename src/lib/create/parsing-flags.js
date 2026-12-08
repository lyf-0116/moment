function defaultParsingFlags() {
    // We need to deep clone this object.
    return {
        empty: false,
        unusedTokens: [],
        unusedInput: [],
        overflow: -2,
        charsLeftOver: 0,
        nullInput: false,
        invalidEra: null,
        invalidMonth: null,
        invalidOffset: null,
        invalidFormat: false,
        userInvalidated: false,
        iso: false,
        parsedDateParts: [],
        era: null,
        meridiem: null,
        rfc2822: false,
        weekdayMismatch: false,
    };
}

export default function getParsingFlags(m) {
    if (m._pf == null) {
        m._pf = defaultParsingFlags();
    }
    return m._pf;
}

// Entries that never run checkOverflow (ASP.NET strings, Date/timestamp
// inputs, the Date fallback) or never fill parsedDateParts (array and
// object inputs) used to expose a partial parsing state. Normalize the
// flags here so every entry point reports the same complete shape.
export function normalizeParsingFlags(config) {
    var flags = getParsingFlags(config),
        date = config._d;
    if (
        flags.overflow === -2 &&
        config._a == null &&
        date != null &&
        !isNaN(date.getTime())
    ) {
        // A concrete date was produced without array-based overflow
        // checks, so record that no overflow occurred.
        flags.overflow = -1;
    }
    if (
        flags.parsedDateParts.length === 0 &&
        config._a != null &&
        config._f == null
    ) {
        // Array and object inputs never record parsed date parts; fill
        // them from the parsed array. Format-based parsing records its
        // own parts earlier and must keep them (an empty result there
        // signals that nothing was parsed, which affects validity).
        flags.parsedDateParts = config._a.slice(0);
    }
    return flags;
}
