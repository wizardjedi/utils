import type { Cell, CellKind, Charset } from "js-smpp";
import { blockOf } from "./blocks";
import { generalCategory, javaProperties, type JavaProperties } from "./javaChar";
import { charName, controlName } from "./names";

/** How a cell is drawn: the glyph itself, a grey label instead of it, or a combining mark on a dotted circle. */
export interface CellDisplay {
    kind: CellKind;
    variant: "glyph" | "label" | "combining" | "empty";
    text: string;
}

const INVISIBLE: Readonly<Record<number, string>> = {
    0x00a0: "NBSP",
    0x00ad: "SHY",
    0x200b: "ZWSP",
    0x200c: "ZWNJ",
    0x200d: "ZWJ",
    0x200e: "LRM",
    0x200f: "RLM",
    0x2028: "LS",
    0x2029: "PS",
    0x2060: "WJ",
    0xfeff: "BOM",
};

/** `\p{Cn}` (not assigned) is looked up in the engine, the library does not know the Unicode version. */
const isUnassigned = (char: string): boolean => /^\p{Cn}$/u.test(char);

/** The kind of a cell with the code points that Unicode does not assign taken into account. */
export function effectiveKind(cell: Cell): CellKind {
    return cell.char !== null && cell.kind === "printable" && isUnassigned(cell.char) ? "unassigned" : cell.kind;
}

/** A cell can be picked unless nothing is defined at its position (or it is half of a surrogate pair). */
export const isSelectable = (cell: Cell): boolean => {
    const kind = effectiveKind(cell);

    return kind !== "unassigned" && kind !== "surrogate";
};

export function displayOf(cell: Cell): CellDisplay {
    const kind = effectiveKind(cell);

    if (cell.char === null) {
        return kind === "extension"
            ? { kind, variant: "label", text: "ESC" }
            : { kind, variant: "empty", text: "" };
    }

    if (kind === "unassigned") {
        return { kind, variant: "empty", text: "" };
    }

    const unit = cell.char.codePointAt(0)!;

    if (kind === "control") {
        return { kind, variant: "label", text: controlName(unit)?.[0] ?? "ctl" };
    }

    if (cell.char === " ") {
        return { kind, variant: "label", text: "SP" };
    }

    const invisible = INVISIBLE[unit];

    if (invisible) {
        return { kind, variant: "label", text: invisible };
    }

    if (/^\p{Z}$/u.test(cell.char)) {
        return { kind, variant: "label", text: "SP" };
    }

    if (/^[\p{Mn}\p{Me}]$/u.test(cell.char)) {
        return { kind, variant: "combining", text: "◌" + cell.char };
    }

    if (/^\p{Cf}$/u.test(cell.char)) {
        return { kind, variant: "label", text: "Cf" };
    }

    return { kind, variant: "glyph", text: cell.char };
}

const CATEGORIES: Readonly<Record<string, string>> = {
    Lu: "заглавная буква",
    Ll: "строчная буква",
    Lt: "титульная буква",
    Lm: "модифицирующая буква",
    Lo: "другая буква",
    Mn: "непротяжённый знак",
    Mc: "протяжённый знак",
    Me: "охватывающий знак",
    Nd: "десятичная цифра",
    Nl: "буквенное число",
    No: "другое число",
    Pc: "соединительная пунктуация",
    Pd: "тире",
    Ps: "открывающая скобка",
    Pe: "закрывающая скобка",
    Pi: "открывающая кавычка",
    Pf: "закрывающая кавычка",
    Po: "прочая пунктуация",
    Sm: "математический символ",
    Sc: "символ валюты",
    Sk: "модификатор-символ",
    So: "другой символ",
    Zs: "пробел",
    Zl: "разделитель строк",
    Zp: "разделитель абзацев",
    Cc: "управляющий",
    Cf: "форматирующий",
    Co: "частное использование",
    Cn: "не назначен",
};

export function categoryOf(char: string): string | undefined {
    const code = generalCategory(char);

    return code ? `${CATEGORIES[code]} (${code})` : undefined;
}

export interface CharField {
    label: string;
    value: string;
    /** What the copy button puts in the clipboard, when it is not `value`. */
    copy?: string;
}

export interface CharDetails {
    char: string | null;
    /** The first line under the big character: the name or what the position is. */
    title: string;
    fields: CharField[];
    /** What `java.lang.Character` says about it; absent where there is no character. */
    java?: JavaProperties;
}

const hex = (value: number, width: number): string => value.toString(16).toUpperCase().padStart(width, "0");
const hexBytes = (bytes: readonly number[]): string => bytes.map((byte) => hex(byte, 2)).join(" ");

/** The data of the card for a cell of a plane. */
export function describeCell(charset: Charset, cell: Cell): CharDetails {
    const fields: CharField[] = [];
    const isUcs2 = charset.id === "ucs2be";
    // `code` of a cell is the code in the charset: for UCS-2 the whole code unit, not the place in its plane
    const position = cell.code;
    const codeWidth = isUcs2 ? 4 : 2;
    const kind = effectiveKind(cell);

    if (cell.char === null) {
        const title =
            kind === "extension" ? "ESC: начало двухбайтовой последовательности расширения" : "позиция не определена";

        fields.push({ label: "Код", value: `0x${hex(cell.code, codeWidth)} / ${cell.code}` });

        return { char: null, title, fields };
    }

    const codePoint = cell.char.codePointAt(0)!;
    const control = kind === "control" ? controlName(codePoint) : undefined;
    const name = control ? control[1] : charName(cell.char);
    let title: string;

    if (control) {
        title = `${control[0]} — ${control[1]}`;
    } else if (name) {
        title = name;
    } else {
        title = `${blockOf(codePoint)} — ${categoryOf(cell.char) ?? ""}`;
    }

    fields.push({ label: "Unicode", value: `U+${hex(codePoint, 4)}` });

    if (isUcs2) {
        fields.push({ label: "Блок", value: blockOf(codePoint) });

        const category = categoryOf(cell.char);

        if (category) {
            fields.push({ label: "Категория", value: category });
        }
    }

    if (cell.bytes.length > 1 && !isUcs2) {
        fields.push({ label: "Байты", value: hexBytes(cell.bytes) });
        fields.push({ label: "Код после ESC", value: `0x${hex(cell.code, 2)} / ${cell.code}` });
    } else {
        fields.push({ label: "Код hex", value: `0x${hex(position, codeWidth)}`, copy: hex(position, codeWidth) });
        fields.push({ label: "Код dec", value: String(position) });

        if (isUcs2) {
            fields.push({ label: "Байты", value: hexBytes(cell.bytes) });
        }
    }

    fields.push({ label: "HTML hex", value: `&#x${hex(codePoint, 1)};` });
    fields.push({ label: "HTML dec", value: `&#${codePoint};` });
    fields.push({ label: "UTF-8", value: hexBytes([...new TextEncoder().encode(cell.char)]) });
    fields.push({
        label: "UTF-16",
        value: Array.from({ length: cell.char.length }, (_, i) => hex(cell.char!.charCodeAt(i), 4)).join(" "),
    });

    return { char: cell.char, title, fields, java: javaProperties(cell.char) };
}

export { hex as upperHex };
