/**
 * What the `java.lang.Character` methods say about a character (a BMP one here), worked out from the Unicode
 * properties of the browser. The rules are those of the Javadoc, so the answers match Java up to the version of
 * Unicode of the two sides.
 */

/** General category (`Lu`, `Nd`, ...) and the name of `Character.getType` for it. */
const TYPES: Readonly<Record<string, string>> = {
    Lu: "UPPERCASE_LETTER",
    Ll: "LOWERCASE_LETTER",
    Lt: "TITLECASE_LETTER",
    Lm: "MODIFIER_LETTER",
    Lo: "OTHER_LETTER",
    Mn: "NON_SPACING_MARK",
    Me: "ENCLOSING_MARK",
    Mc: "COMBINING_SPACING_MARK",
    Nd: "DECIMAL_DIGIT_NUMBER",
    Nl: "LETTER_NUMBER",
    No: "OTHER_NUMBER",
    Zs: "SPACE_SEPARATOR",
    Zl: "LINE_SEPARATOR",
    Zp: "PARAGRAPH_SEPARATOR",
    Cc: "CONTROL",
    Cf: "FORMAT",
    Co: "PRIVATE_USE",
    Cs: "SURROGATE",
    Pd: "DASH_PUNCTUATION",
    Ps: "START_PUNCTUATION",
    Pe: "END_PUNCTUATION",
    Pc: "CONNECTOR_PUNCTUATION",
    Po: "OTHER_PUNCTUATION",
    Sm: "MATH_SYMBOL",
    Sc: "CURRENCY_SYMBOL",
    Sk: "MODIFIER_SYMBOL",
    So: "OTHER_SYMBOL",
    Pi: "INITIAL_QUOTE_PUNCTUATION",
    Pf: "FINAL_QUOTE_PUNCTUATION",
    Cn: "UNASSIGNED",
};

export const CATEGORY_CODES: readonly string[] = Object.keys(TYPES);

const CATEGORY_PATTERNS = CATEGORY_CODES.map((code) => [code, new RegExp(`^\\p{${code}}$`, "u")] as const);

/** The general category of a character: `Lu`, `Nd`, `Cn`, ... */
export function generalCategory(char: string): string | undefined {
    return CATEGORY_PATTERNS.find(([, pattern]) => pattern.test(char))?.[0];
}

export interface JavaProperties {
    /** `Character.getType` as the name of its constant, and the constant. */
    type: { name: string; value: number } | undefined;
    /** `Character.isXxx` and what it returns. */
    methods: { name: string; value: boolean }[];
}

/** The values of the constants of `Character.getType`. */
const TYPE_VALUES: Readonly<Record<string, number>> = {
    Cn: 0, Lu: 1, Ll: 2, Lt: 3, Lm: 4, Lo: 5, Mn: 6, Me: 7, Mc: 8, Nd: 9, Nl: 10, No: 11, Zs: 12, Zl: 13, Zp: 14,
    Cc: 15, Cf: 16, Co: 18, Cs: 19, Pd: 20, Ps: 21, Pe: 22, Pc: 23, Po: 24, Sm: 25, Sc: 26, Sk: 27, So: 28, Pi: 29,
    Pf: 30,
};

const test = (pattern: RegExp, char: string): boolean => pattern.test(char);

export function javaProperties(char: string): JavaProperties {
    const category = generalCategory(char) ?? "Cn";
    const code = char.codePointAt(0)!;
    const letter = category.startsWith("L");
    const isoControl = code <= 0x1f || (code >= 0x7f && code <= 0x9f);
    // not the no-break spaces, and the C0 separators are white space
    const whitespace =
        (["Zs", "Zl", "Zp"].includes(category) && code !== 0x00a0 && code !== 0x2007 && code !== 0x202f) ||
        (code >= 0x09 && code <= 0x0d) ||
        (code >= 0x1c && code <= 0x1f);
    const ignorable = (code <= 0x08) || (code >= 0x0e && code <= 0x1b) || (code >= 0x7f && code <= 0x9f) || category === "Cf";
    const javaStart = letter || ["Nl", "Sc", "Pc"].includes(category);
    const javaPart = javaStart || ["Nd", "Mn", "Mc"].includes(category) || ignorable;

    return {
        type: TYPES[category] ? { name: TYPES[category], value: TYPE_VALUES[category] ?? 0 } : undefined,
        methods: [
            { name: "isDefined", value: category !== "Cn" },
            { name: "isLetter", value: letter },
            { name: "isDigit", value: category === "Nd" },
            { name: "isLetterOrDigit", value: letter || category === "Nd" },
            { name: "isAlphabetic", value: test(/^\p{Alphabetic}$/u, char) },
            { name: "isUpperCase", value: test(/^\p{Uppercase}$/u, char) },
            { name: "isLowerCase", value: test(/^\p{Lowercase}$/u, char) },
            { name: "isTitleCase", value: category === "Lt" },
            { name: "isWhitespace", value: whitespace },
            { name: "isSpaceChar", value: ["Zs", "Zl", "Zp"].includes(category) },
            { name: "isISOControl", value: isoControl },
            { name: "isIdentifierIgnorable", value: ignorable },
            { name: "isJavaIdentifierStart", value: javaStart },
            { name: "isJavaIdentifierPart", value: javaPart },
            { name: "isUnicodeIdentifierStart", value: test(/^\p{ID_Start}$/u, char) },
            { name: "isUnicodeIdentifierPart", value: test(/^\p{ID_Continue}$/u, char) || ignorable },
            { name: "isMirrored", value: test(/^\p{Bidi_Mirrored}$/u, char) },
            { name: "isIdeographic", value: test(/^\p{Ideographic}$/u, char) },
            { name: "isEmoji", value: test(/^\p{Emoji}$/u, char) },
            { name: "isSurrogate", value: category === "Cs" },
        ],
    };
}
