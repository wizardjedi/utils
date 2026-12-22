import { useState, type ReactNode } from "react";
import { isPrint } from "../Utils";
import "./simple-hex-dump.css";
import "../color-groups.css";

export interface HexDumpGroup {
    offset: number;
    length: number;
    name: string;
}

interface SimpleHexDumpProps {
    hexdump: Uint8Array | null | undefined;
    groups?: readonly HexDumpGroup[];
    showOffset?: boolean;
    showHex?: boolean;
    showCharacters?: boolean;
}

type PanelName = "showOffset" | "showHex" | "showCharacters";

const LAST_COLOR_GROUP = 20;

const escapeHtml = (text: string): string =>
    text
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;");

/** Renders one line-wrapped dump, wrapping the bytes of every group into a coloured span. */
function renderDump(
    length: number,
    groups: readonly HexDumpGroup[],
    cell: (offset: number) => string
): string {
    const dump: string[] = [];
    let currentGroup = 0;

    const endGroup = (offset: number) => {
        if (groups.some((group) => group.offset + group.length === offset)) {
            dump.push("</span>");
        }
    };

    const startGroup = (offset: number) => {
        const group = groups.find((candidate) => candidate.offset === offset);

        if (group) {
            currentGroup = currentGroup >= LAST_COLOR_GROUP ? 1 : currentGroup + 1;
            dump.push(`<span class="color-group${currentGroup}" title="${escapeHtml(group.name)}">`);
        }
    };

    for (let offset = 0; offset < length; offset++) {
        endGroup(offset);
        startGroup(offset);

        dump.push(cell(offset));

        if (offset % 4 === 3 && offset % 16 !== 15) {
            dump.push(" |");
        }

        if (offset % 16 < 15) {
            dump.push(" ");
        }

        if (offset > 0 && offset % 16 === 15) {
            dump.push("<br />");
        }
    }

    endGroup(length);

    return dump.join("");
}

const OffsetPanel = ({ length }: { length: number }) => {
    const minimumLength10 = Math.ceil(Math.log10(length));
    const minimumLength16 = Math.ceil(Math.log2(length) / Math.log2(16));

    const offsets: ReactNode[] = [];

    for (let offset = 0; offset < length; offset += 16) {
        offsets.push(
            `0x${offset.toString(16).padStart(minimumLength16, "0")}:${offset.toString(10).padStart(minimumLength10, "0")}`
        );

        if (offset + 16 < length) {
            offsets.push(<br key={`offset-${offset}`} />);
        }
    }

    return (
        <div className="simple-hex-dump-offset-panel">
            <code>{offsets}</code>
        </div>
    );
};

const SimpleHexDump = ({
    hexdump,
    groups = [],
    showOffset = true,
    showHex = true,
    showCharacters = true,
}: SimpleHexDumpProps) => {
    const [visible, setVisible] = useState<Record<PanelName, boolean>>({
        showOffset,
        showHex,
        showCharacters,
    });

    if (hexdump == null) {
        return null;
    }

    const toggle = (name: PanelName) => setVisible((old) => ({ ...old, [name]: !old[name] }));

    const length = hexdump.byteLength;
    const byteAt = (offset: number) => hexdump[offset] ?? 0;

    const panels: ReactNode[] = [];

    if (visible.showOffset) {
        panels.push(<OffsetPanel key="offset" length={length} />);
    }

    if (visible.showHex) {
        const html = renderDump(length, groups, (offset) => byteAt(offset).toString(16).padStart(2, "0"));

        panels.push(
            <div key="hex" className="simple-hex-dump-body-panel">
                <code dangerouslySetInnerHTML={{ __html: html }} />
            </div>
        );
    }

    if (visible.showCharacters) {
        const html = renderDump(length, groups, (offset) => {
            const charCode = byteAt(offset);

            return isPrint(charCode) ? escapeHtml(String.fromCodePoint(charCode)) : ".";
        });

        panels.push(
            <div key="characters" className="simple-hex-dump-characters-panel">
                <code dangerouslySetInnerHTML={{ __html: html }} />
            </div>
        );
    }

    const filters: [PanelName, string][] = [
        ["showOffset", "Offset"],
        ["showHex", "Hex"],
        ["showCharacters", "Characters"],
    ];

    return (
        <div className="a1s-simple-hex-dump">
            <table className="simple-hex-dump">
                <tbody>
                    <tr>
                        {panels.map((panel, index) => (
                            <td key={index} style={{ padding: "0px 10px" }}>
                                {panel}
                            </td>
                        ))}
                    </tr>
                </tbody>
            </table>
            <div>
                {filters.map(([name, title]) => (
                    <label key={name} className="a1s-simple-hex-dump-btn-xs">
                        <input
                            type="checkbox"
                            className="form-element"
                            checked={visible[name]}
                            onChange={() => toggle(name)}
                        />
                        {title}
                    </label>
                ))}
            </div>
        </div>
    );
};

export default SimpleHexDump;
