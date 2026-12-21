import type { Charset } from "js-smpp";
import { isSelectable } from "./cells";

export interface CellRef {
    plane: string;
    /** `code` of the cell. */
    code: number;
}

/**
 * The cell that holds a character: in UCS-2 by the code (the plane is the high byte), in the single-byte
 * charsets and in GSM by looking through the planes. `undefined` when the charset has no such cell
 * (a character outside the BMP is a surrogate pair and has none).
 */
export function findCell(charset: Charset, char: string): CellRef | undefined {
    if (charset.id === "ucs2be") {
        const code = char.codePointAt(0)!;

        return code > 0xffff ? undefined : { plane: charset.planes[code >> 8]!.id, code };
    }

    for (const plane of charset.planes) {
        const cell = plane.cells().find((candidate) => candidate.char === char && isSelectable(candidate));

        if (cell) {
            return { plane: plane.id, code: cell.code };
        }
    }

    return undefined;
}
