export interface ParsedInput {
    hex: string;
    /** what the input was recognised as, shown under the textarea */
    format: string | null;
    error: string | null;
}

const OFFSET_LINE = /^\s*(0x)?([0-9a-fA-F]{4,8})(:)?[ \t]+(.*)$/;

/** Wireshark "Copy as Hex Dump" and `tcpdump -X`: offsets in front, an ASCII column behind. */
function parseDumpLines(raw: string): ParsedInput | null {
    const lines = raw.split(/\r?\n/).filter((line) => line.trim() !== "");
    let expectedOffset = 0;
    let hex = "";
    let tcpdump = false;

    for (const line of lines) {
        const match = OFFSET_LINE.exec(line);

        if (!match || parseInt(match[2]!, 16) !== expectedOffset) {
            return null;
        }

        tcpdump = tcpdump || match[3] === ":";

        // the ASCII column is separated by two (tcpdump) or three (Wireshark) spaces
        const chunk = (tcpdump ? match[4]!.split(/\s{2,}/)[0]! : match[4]!.split(/\s{3,}/)[0]!).replace(/\s+/g, "");

        if (!/^([0-9a-fA-F]{2})+$/.test(chunk)) {
            return null;
        }

        hex += chunk;
        expectedOffset += chunk.length / 2;
    }

    return lines.length > 0 ? { hex, format: tcpdump ? "tcpdump -X" : "Wireshark hex dump", error: null } : null;
}

/** Turns what a person pasted into hex digits and says what it was recognised as, or why it is not a dump. */
export function parseInput(raw: string): ParsedInput {
    if (raw.trim() === "") {
        return { hex: "", format: null, error: null };
    }

    const lines = parseDumpLines(raw);

    if (lines && (raw.includes("\n") || /\s{3,}/.test(raw) || raw.includes(":"))) {
        return lines;
    }

    const separated = /0x|\\x|[:,-]/i.test(raw);
    const hex = raw.replace(/0x|\\x/gi, "").replace(/[\s:,-]/g, "");

    if (/[^0-9a-fA-F]/.test(hex)) {
        return { hex, format: null, error: "Дамп содержит невалидные символы: допустимы только 0-9, A-F и разделители" };
    }

    if (hex.length % 2 !== 0) {
        return { hex, format: null, error: "Неверная длина: число hex-цифр должно быть чётным (каждый байт — две цифры)" };
    }

    return { hex, format: separated ? "hex с разделителями" : "чистый hex", error: null };
}
