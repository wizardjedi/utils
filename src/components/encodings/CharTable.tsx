import { useId, useMemo, useState, type KeyboardEvent } from "react";
import type { Cell, Plane } from "js-smpp";
import { displayOf, isSelectable, upperHex } from "../../encodings/cells";
import "../../encodings/encodings.css";

const COLUMNS = 16;

export interface CharTableProps {
    plane: Plane;
    /** The code of the picked cell of this plane. */
    selected: number | null;
    onSelect: (code: number) => void;
    /** Enter on a cell. */
    onCopy: (char: string) => void;
    /** The first `size` positions are drawn as another encoding (ASCII / IA5 in ISO-8859-1). */
    lowerHalf?: { size: number; title: string };
}

/**
 * The positions of a plane as a table like a hex dump: the offset of the row on the left, the step of the column on
 * top; the row and the column of the cell under the pointer are lit. Arrows move the pick, Enter copies the character.
 */
export function CharTable({ plane, selected, onSelect, onCopy, lowerHalf }: CharTableProps) {
    const id = useId();
    const cells = useMemo(() => plane.cells(), [plane]);
    const [hover, setHover] = useState<number | null>(null);
    const width = plane.base + plane.size > 0x100 ? 4 : 2;
    const rows = Array.from({ length: plane.size / COLUMNS }, (_, row) => row);
    const columns = Array.from({ length: COLUMNS }, (_, col) => col);
    const first = cells.findIndex(isSelectable);
    const tabbable = selected !== null && cells[selected - plane.base] ? selected - plane.base : first;
    const cellId = (index: number) => `${id}-${index}`;

    const move = (from: number, delta: number): number | undefined => {
        for (let index = from + delta; index >= 0 && index < cells.length; index += delta) {
            if (isSelectable(cells[index]!)) {
                return index;
            }
        }

        return undefined;
    };

    const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number, cell: Cell) => {
        const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -COLUMNS, ArrowDown: COLUMNS }[event.key];

        if (event.key === "Enter" && cell.char !== null) {
            event.preventDefault();
            onCopy(cell.char);
        } else if (delta !== undefined) {
            const next = move(index, delta);

            event.preventDefault();

            if (next !== undefined) {
                onSelect(cells[next]!.code);
                document.getElementById(cellId(next))?.focus();
            }
        }
    };

    return (
        <table className="enc-table" onMouseLeave={() => setHover(null)}>
            <thead>
                <tr>
                    <th className="enc-corner" />
                    {columns.map((col) => (
                        <th key={col} className="enc-colhdr">
                            <span className={hover !== null && hover % COLUMNS === col ? "enc-hdr-active" : ""}>
                                +{col.toString(16).toUpperCase()}
                            </span>
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {rows.map((row) => (
                    <tr key={row} className={hover !== null && Math.floor(hover / COLUMNS) === row ? "enc-row-hover" : ""}>
                        <th className="enc-rowhdr">
                            <span className={hover !== null && Math.floor(hover / COLUMNS) === row ? "enc-hdr-active" : ""}>
                                {upperHex(plane.base + row * COLUMNS, width)}
                            </span>
                        </th>
                        {columns.map((col) => {
                            const index = row * COLUMNS + col;
                            const cell = cells[index]!;
                            const display = displayOf(cell);
                            const selectable = isSelectable(cell);
                            const classes = ["enc-cell", `enc-${display.variant}`, `enc-kind-${display.kind}`];

                            if (hover !== null && hover % COLUMNS === col) {
                                classes.push("enc-col-hover");
                            }

                            if (lowerHalf && index < lowerHalf.size) {
                                classes.push("enc-lower");
                            }

                            if (cell.code === selected) {
                                classes.push("enc-selected");
                            }

                            return (
                                <td key={col} className="enc-td" onMouseEnter={() => setHover(index)}>
                                    <button
                                        type="button"
                                        id={cellId(index)}
                                        className={classes.join(" ")}
                                        disabled={!selectable}
                                        tabIndex={index === tabbable ? 0 : -1}
                                        aria-pressed={cell.code === selected}
                                        aria-label={cell.char === null ? `0x${upperHex(cell.code, width)}` : undefined}
                                        title={`0x${upperHex(cell.code, width)}`}
                                        onClick={() => onSelect(cell.code)}
                                        onKeyDown={(event) => onKeyDown(event, index, cell)}
                                    >
                                        {display.text}
                                    </button>
                                </td>
                            );
                        })}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
