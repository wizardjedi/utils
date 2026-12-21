/** Names of characters for the single-byte charsets (GSM 03.38, ISO-8859-1, Windows-1251), as in Unicode. */

const ASCII_PUNCTUATION =
    " !\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~";

const ASCII_PUNCTUATION_NAMES = [
    "SPACE", "EXCLAMATION MARK", "QUOTATION MARK", "NUMBER SIGN", "DOLLAR SIGN", "PERCENT SIGN", "AMPERSAND",
    "APOSTROPHE", "LEFT PARENTHESIS", "RIGHT PARENTHESIS", "ASTERISK", "PLUS SIGN", "COMMA", "HYPHEN-MINUS",
    "FULL STOP", "SOLIDUS", "COLON", "SEMICOLON", "LESS-THAN SIGN", "EQUALS SIGN", "GREATER-THAN SIGN",
    "QUESTION MARK", "COMMERCIAL AT", "LEFT SQUARE BRACKET", "REVERSE SOLIDUS", "RIGHT SQUARE BRACKET",
    "CIRCUMFLEX ACCENT", "LOW LINE", "GRAVE ACCENT", "LEFT CURLY BRACKET", "VERTICAL LINE", "RIGHT CURLY BRACKET",
    "TILDE",
];

const DIGITS = ["ZERO", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX", "SEVEN", "EIGHT", "NINE"];

/** 0xA0-0xBF of ISO-8859-1. */
const LATIN1_SYMBOLS = [
    "NO-BREAK SPACE", "INVERTED EXCLAMATION MARK", "CENT SIGN", "POUND SIGN", "CURRENCY SIGN", "YEN SIGN",
    "BROKEN BAR", "SECTION SIGN", "DIAERESIS", "COPYRIGHT SIGN", "FEMININE ORDINAL INDICATOR",
    "LEFT-POINTING DOUBLE ANGLE QUOTATION MARK", "NOT SIGN", "SOFT HYPHEN", "REGISTERED SIGN", "MACRON",
    "DEGREE SIGN", "PLUS-MINUS SIGN", "SUPERSCRIPT TWO", "SUPERSCRIPT THREE", "ACUTE ACCENT", "MICRO SIGN",
    "PILCROW SIGN", "MIDDLE DOT", "CEDILLA", "SUPERSCRIPT ONE", "MASCULINE ORDINAL INDICATOR",
    "RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK", "VULGAR FRACTION ONE QUARTER", "VULGAR FRACTION ONE HALF",
    "VULGAR FRACTION THREE QUARTERS", "INVERTED QUESTION MARK",
];

/** 0xC0-0xDF of ISO-8859-1 (0xE0-0xFF is the same in small letters). */
const LATIN1_LETTERS = [
    "A WITH GRAVE", "A WITH ACUTE", "A WITH CIRCUMFLEX", "A WITH TILDE", "A WITH DIAERESIS", "A WITH RING ABOVE",
    "AE", "C WITH CEDILLA", "E WITH GRAVE", "E WITH ACUTE", "E WITH CIRCUMFLEX", "E WITH DIAERESIS", "I WITH GRAVE",
    "I WITH ACUTE", "I WITH CIRCUMFLEX", "I WITH DIAERESIS", "ETH", "N WITH TILDE", "O WITH GRAVE", "O WITH ACUTE",
    "O WITH CIRCUMFLEX", "O WITH TILDE", "O WITH DIAERESIS", "", "O WITH STROKE", "U WITH GRAVE", "U WITH ACUTE",
    "U WITH CIRCUMFLEX", "U WITH DIAERESIS", "Y WITH ACUTE", "THORN", "SHARP S",
];

const GREEK = ["DELTA", "PHI", "GAMMA", "LAMDA", "OMEGA", "PI", "PSI", "SIGMA", "THETA", "XI"];
const GREEK_CHARS = "ΔΦΓΛΩΠΨΣΘΞ";

const CYRILLIC_LETTERS = [
    "A", "BE", "VE", "GHE", "DE", "IE", "ZHE", "ZE", "I", "SHORT I", "KA", "EL", "EM", "EN", "O", "PE", "ER", "ES",
    "TE", "U", "EF", "HA", "TSE", "CHE", "SHA", "SHCHA", "HARD SIGN", "YERU", "SOFT SIGN", "E", "YU", "YA",
];

/** The characters of Windows-1251 0x80-0xBF that are not in ISO-8859-1: the character and its name. */
const CP1251_EXTRA: readonly (readonly [string, string])[] = [
    ["Ђ", "CYRILLIC CAPITAL LETTER DJE"], ["Ѓ", "CYRILLIC CAPITAL LETTER GJE"],
    ["‚", "SINGLE LOW-9 QUOTATION MARK"], ["ѓ", "CYRILLIC SMALL LETTER GJE"], ["„", "DOUBLE LOW-9 QUOTATION MARK"],
    ["…", "HORIZONTAL ELLIPSIS"], ["†", "DAGGER"], ["‡", "DOUBLE DAGGER"], ["€", "EURO SIGN"],
    ["‰", "PER MILLE SIGN"], ["Љ", "CYRILLIC CAPITAL LETTER LJE"], ["‹", "SINGLE LEFT-POINTING ANGLE QUOTATION MARK"],
    ["Њ", "CYRILLIC CAPITAL LETTER NJE"], ["Ќ", "CYRILLIC CAPITAL LETTER KJE"], ["Ћ", "CYRILLIC CAPITAL LETTER TSHE"],
    ["Џ", "CYRILLIC CAPITAL LETTER DZHE"], ["ђ", "CYRILLIC SMALL LETTER DJE"], ["‘", "LEFT SINGLE QUOTATION MARK"],
    ["’", "RIGHT SINGLE QUOTATION MARK"], ["“", "LEFT DOUBLE QUOTATION MARK"], ["”", "RIGHT DOUBLE QUOTATION MARK"],
    ["•", "BULLET"], ["–", "EN DASH"], ["—", "EM DASH"], ["™", "TRADE MARK SIGN"],
    ["љ", "CYRILLIC SMALL LETTER LJE"], ["›", "SINGLE RIGHT-POINTING ANGLE QUOTATION MARK"],
    ["њ", "CYRILLIC SMALL LETTER NJE"], ["ќ", "CYRILLIC SMALL LETTER KJE"], ["ћ", "CYRILLIC SMALL LETTER TSHE"],
    ["џ", "CYRILLIC SMALL LETTER DZHE"], ["Ў", "CYRILLIC CAPITAL LETTER SHORT U"],
    ["ў", "CYRILLIC SMALL LETTER SHORT U"], ["Ј", "CYRILLIC CAPITAL LETTER JE"],
    ["Ґ", "CYRILLIC CAPITAL LETTER GHE WITH UPTURN"], ["Ё", "CYRILLIC CAPITAL LETTER IO"],
    ["Є", "CYRILLIC CAPITAL LETTER UKRAINIAN IE"], ["Ї", "CYRILLIC CAPITAL LETTER YI"],
    ["І", "CYRILLIC CAPITAL LETTER BYELORUSSIAN-UKRAINIAN I"], ["і", "CYRILLIC SMALL LETTER BYELORUSSIAN-UKRAINIAN I"],
    ["ґ", "CYRILLIC SMALL LETTER GHE WITH UPTURN"], ["ё", "CYRILLIC SMALL LETTER IO"], ["№", "NUMERO SIGN"],
    ["є", "CYRILLIC SMALL LETTER UKRAINIAN IE"], ["ј", "CYRILLIC SMALL LETTER JE"],
    ["Ѕ", "CYRILLIC CAPITAL LETTER DZE"], ["ѕ", "CYRILLIC SMALL LETTER DZE"], ["ї", "CYRILLIC SMALL LETTER YI"],
];

let names: Map<string, string> | undefined;

function build(): Map<string, string> {
    const map = new Map<string, string>();

    [...ASCII_PUNCTUATION].forEach((char, i) => map.set(char, ASCII_PUNCTUATION_NAMES[i]!));
    DIGITS.forEach((name, i) => map.set(String(i), `DIGIT ${name}`));

    for (let i = 0; i < 26; i++) {
        const letter = String.fromCharCode(65 + i);

        map.set(letter, `LATIN CAPITAL LETTER ${letter}`);
        map.set(letter.toLowerCase(), `LATIN SMALL LETTER ${letter}`);
    }

    LATIN1_SYMBOLS.forEach((name, i) => map.set(String.fromCharCode(0xa0 + i), name));

    LATIN1_LETTERS.forEach((name, i) => {
        const capital = String.fromCharCode(0xc0 + i);
        const small = String.fromCharCode(0xe0 + i);

        if (name === "") {
            map.set(capital, "MULTIPLICATION SIGN");
            map.set(small, "DIVISION SIGN");
        } else if (name === "SHARP S") {
            // 0xDF is the sharp s, and 0xFF (the same place in small letters) is y with diaeresis
            map.set(capital, "LATIN SMALL LETTER SHARP S");
            map.set(small, "LATIN SMALL LETTER Y WITH DIAERESIS");
        } else {
            map.set(capital, `LATIN CAPITAL LETTER ${name}`);
            map.set(small, `LATIN SMALL LETTER ${name}`);
        }
    });

    [...GREEK_CHARS].forEach((char, i) => map.set(char, `GREEK CAPITAL LETTER ${GREEK[i]}`));
    map.set("€", "EURO SIGN");

    CYRILLIC_LETTERS.forEach((name, i) => {
        map.set(String.fromCharCode(0x410 + i), `CYRILLIC CAPITAL LETTER ${name}`);
        map.set(String.fromCharCode(0x430 + i), `CYRILLIC SMALL LETTER ${name}`);
    });

    for (const [char, name] of CP1251_EXTRA) {
        map.set(char, name);
    }

    return map;
}

/** The Unicode name of a character of GSM 03.38, ISO-8859-1 or Windows-1251, `undefined` for any other one. */
export function charName(char: string): string | undefined {
    names ??= build();

    return names.get(char);
}

/** Abbreviation and name of a control: C0, DEL and C1. */
const C0: readonly (readonly [string, string])[] = [
    ["NUL", "NULL"], ["SOH", "START OF HEADING"], ["STX", "START OF TEXT"], ["ETX", "END OF TEXT"],
    ["EOT", "END OF TRANSMISSION"], ["ENQ", "ENQUIRY"], ["ACK", "ACKNOWLEDGE"], ["BEL", "BELL"],
    ["BS", "BACKSPACE"], ["HT", "CHARACTER TABULATION"], ["LF", "LINE FEED"], ["VT", "LINE TABULATION"],
    ["FF", "FORM FEED"], ["CR", "CARRIAGE RETURN"], ["SO", "SHIFT OUT"], ["SI", "SHIFT IN"],
    ["DLE", "DATA LINK ESCAPE"], ["DC1", "DEVICE CONTROL ONE"], ["DC2", "DEVICE CONTROL TWO"],
    ["DC3", "DEVICE CONTROL THREE"], ["DC4", "DEVICE CONTROL FOUR"], ["NAK", "NEGATIVE ACKNOWLEDGE"],
    ["SYN", "SYNCHRONOUS IDLE"], ["ETB", "END OF TRANSMISSION BLOCK"], ["CAN", "CANCEL"], ["EM", "END OF MEDIUM"],
    ["SUB", "SUBSTITUTE"], ["ESC", "ESCAPE"], ["FS", "FILE SEPARATOR"], ["GS", "GROUP SEPARATOR"],
    ["RS", "RECORD SEPARATOR"], ["US", "UNIT SEPARATOR"],
];

const C1: readonly (readonly [string, string])[] = [
    ["PAD", "PADDING CHARACTER"], ["HOP", "HIGH OCTET PRESET"], ["BPH", "BREAK PERMITTED HERE"],
    ["NBH", "NO BREAK HERE"], ["IND", "INDEX"], ["NEL", "NEXT LINE"], ["SSA", "START OF SELECTED AREA"],
    ["ESA", "END OF SELECTED AREA"], ["HTS", "CHARACTER TABULATION SET"],
    ["HTJ", "CHARACTER TABULATION WITH JUSTIFICATION"], ["VTS", "LINE TABULATION SET"],
    ["PLD", "PARTIAL LINE FORWARD"], ["PLU", "PARTIAL LINE BACKWARD"], ["RI", "REVERSE LINE FEED"],
    ["SS2", "SINGLE SHIFT TWO"], ["SS3", "SINGLE SHIFT THREE"], ["DCS", "DEVICE CONTROL STRING"],
    ["PU1", "PRIVATE USE ONE"], ["PU2", "PRIVATE USE TWO"], ["STS", "SET TRANSMIT STATE"], ["CCH", "CANCEL CHARACTER"],
    ["MW", "MESSAGE WAITING"], ["SPA", "START OF GUARDED AREA"], ["EPA", "END OF GUARDED AREA"],
    ["SOS", "START OF STRING"], ["SGCI", "SINGLE GRAPHIC CHARACTER INTRODUCER"],
    ["SCI", "SINGLE CHARACTER INTRODUCER"], ["CSI", "CONTROL SEQUENCE INTRODUCER"], ["ST", "STRING TERMINATOR"],
    ["OSC", "OPERATING SYSTEM COMMAND"], ["PM", "PRIVACY MESSAGE"], ["APC", "APPLICATION PROGRAM COMMAND"],
];

/** `[abbreviation, name]` of a control code point (0x00-0x1F, 0x7F, 0x80-0x9F). */
export function controlName(code: number): readonly [string, string] | undefined {
    if (code === 0x7f) {
        return ["DEL", "DELETE"];
    }

    return code < 0x20 ? C0[code] : C1[code - 0x80];
}
