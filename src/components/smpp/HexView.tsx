import { useState, type ReactNode } from "react";
import "../../color-groups.css";
import "./smpp.css";
import { colorClass, hex2 } from "../../smpp/format";

/** A named byte range of the dump (an SMPP field); ranges get their own colour. */
export interface HexField {
    name: string;
    offset: number;
    length: number;
}

export interface HexViewProps {
    bytes: Uint8Array;
    fields?: readonly HexField[];
    colors?: boolean;
    active?: number | null;
    onActive?: (index: number | null) => void;
    bytesPerRow?: number;
    showOffset?: boolean;
    showAscii?: boolean;
}

/** Consecutive bytes of one row that belong to the same field (or to none). */
interface Segment {
    owner: number | undefined;
    from: number;
    to: number;
}

function segmentsOf(owner: (number | undefined)[], from: number, to: number): Segment[] {
    const segments: Segment[] = [];

    for (let i = from; i < to; i++) {
        const last = segments[segments.length - 1];

        if (last && last.owner === owner[i]) {
            last.to = i + 1;
        } else {
            segments.push({ owner: owner[i], from: i, to: i + 1 });
        }
    }

    return segments;
}

/**
 * Hex dump. A field is one coloured block per row (the spaces between its bytes are inside the block),
 * so a range reads as a range; the hovered field is highlighted (and reported through onActive).
 * The header shows column offsets; the hovered byte lights up its row and its column.
 */
export function HexView({ bytes, fields = [], colors = true, active = null, onActive = () => {}, bytesPerRow = 16, showOffset = true, showAscii = true }: HexViewProps) {
    const [hover, setHover] = useState<number | null>(null);
    const owner: (number | undefined)[] = new Array<number | undefined>(bytes.length).fill(undefined);

    fields.forEach((field, index) => {
        for (let i = field.offset; i < field.offset + field.length && i < owner.length; i++) {
            owner[i] = index;
        }
    });

    const hoverRow = hover === null ? null : Math.floor(hover / bytesPerRow);
    const hoverCol = hover === null ? null : hover % bytesPerRow;
    const columns = Array.from({ length: bytesPerRow }, (_, col) => col);
    const bytesWidth = { width: `${bytesPerRow * 3 - 1}ch` };

    const cell = (i: number, text: string) => (
        <span
            key={i}
            className={["smpp-hex-cell", i % bytesPerRow === hoverCol ? "smpp-col-hover" : "", i === hover ? "smpp-byte-hover" : ""].join(" ")}
            onMouseEnter={() => setHover(i)}
        >
            {text}
        </span>
    );

    const group = (segment: Segment, content: ReactNode) => {
        const classes = ["smpp-hex-group"];

        if (segment.owner !== undefined) {
            classes.push(colorClass(segment.owner, colors));

            if (segment.owner === active) {
                classes.push("smpp-active");
            }
        }

        return (
            <span
                key={segment.from}
                className={classes.join(" ")}
                title={segment.owner !== undefined ? fields[segment.owner]?.name : undefined}
                onMouseEnter={() => onActive(segment.owner ?? null)}
            >
                {content}
            </span>
        );
    };

    const rows: number[] = [];

    for (let offset = 0; offset < bytes.length; offset += bytesPerRow) {
        rows.push(offset);
    }

    const header = () => (
        <div className="smpp-hex-row smpp-hex-head">
            {showOffset && <span className="smpp-hex-offset">hex  dec</span>}
            <span className="smpp-hex-bytes" style={bytesWidth}>
                {columns.map((col) => (
                    <span key={col}>
                        {col > 0 && " "}
                        <span className={col === hoverCol ? "smpp-colhdr-active" : ""}>
                            {col.toString(16).padStart(2, "0")}
                        </span>
                    </span>
                ))}
            </span>
            {showAscii && (
                <span className="smpp-hex-ascii">
                    {columns.map((col) => (
                        <span key={col} className={col === hoverCol ? "smpp-colhdr-active" : ""}>{col.toString(16)}</span>
                    ))}
                </span>
            )}
        </div>
    );

    return (
        <div className="smpp-hex" onMouseLeave={() => { setHover(null); onActive(null); }}>
            {header()}
            {rows.map((rowOffset, rowIndex) => {
                const end = Math.min(rowOffset + bytesPerRow, bytes.length);
                const segments = segmentsOf(owner, rowOffset, end);

                return (
                    <div className={"smpp-hex-row" + (rowIndex === hoverRow ? " smpp-row-hover" : "")} key={rowOffset}>
                        {showOffset && (
                            <span className="smpp-hex-offset">
                                {rowOffset.toString(16).padStart(4, "0")} <span className="smpp-hex-dec">{rowOffset.toString(10).padStart(5, "0")}</span>
                            </span>
                        )}
                        <span className="smpp-hex-bytes" style={bytesWidth}>
                            {segments.map((segment, n) => (
                                <span key={segment.from}>
                                    {n > 0 && " "}
                                    {group(
                                        segment,
                                        Array.from({ length: segment.to - segment.from }, (_, k) => {
                                            const i = segment.from + k;

                                            return [k > 0 ? " " : "", cell(i, hex2(bytes[i] ?? 0))];
                                        })
                                    )}
                                </span>
                            ))}
                        </span>
                        {showAscii && (
                            <span className="smpp-hex-ascii">
                                {segments.map((segment) =>
                                    group(
                                        segment,
                                        Array.from({ length: segment.to - segment.from }, (_, k) => {
                                            const i = segment.from + k;
                                            const code = bytes[i] ?? 0;

                                            return cell(i, code > 0x20 && code < 0x7f ? String.fromCharCode(code) : ".");
                                        })
                                    )
                                )}
                            </span>
                        )}
                    </div>
                );
            })}
        </div>
    );
}
