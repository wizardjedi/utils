import type { ReactNode } from "react";
import { toHex, type DissectedField } from "js-smpp";
import { hex2 } from "../../smpp/format";

/** A value of a field: enums as `NAME [0x58 / 88]`, messages as text, objects as key/value pairs. */
function ValueView({ field }: { field: DissectedField }): ReactNode {
    const { interpreted, raw } = field.value;

    if (typeof raw === "number" && typeof interpreted === "string" && interpreted !== String(raw)) {
        return (
            <span title="название [hex / dec]">
                {interpreted} <span className="text-muted">[0x{raw.toString(16)} / {raw}]</span>
            </span>
        );
    }

    return <Plain value={interpreted} depth={0} />;
}

function Plain({ value, depth }: { value: unknown; depth: number }): ReactNode {
    if (value === null || value === undefined) {
        return <span className="text-muted">—</span>;
    }

    if (value instanceof Uint8Array) {
        return <code>{Array.from(value, hex2).join(" ") || "∅"}</code>;
    }

    if (value instanceof Date) {
        return <>{value.toISOString()}</>;
    }

    if (Array.isArray(value)) {
        return value.length === 0 ? (
            <span className="text-muted">пусто</span>
        ) : (
            <ol className="smpp-list">
                {value.map((item, i) => (
                    <li key={i}><Plain value={item} depth={depth + 1} /></li>
                ))}
            </ol>
        );
    }

    if (typeof value === "object") {
        const entries = Object.entries(value as Record<string, unknown>);
        const message = value as { alphabet?: string; text?: string };

        if (typeof message.alphabet === "string" && typeof message.text === "string") {
            const rest = entries.filter(([key]) => key !== "alphabet" && key !== "text" && key !== "dataHex");

            return (
                <div>
                    <span className="badge text-bg-secondary me-1">{message.alphabet}</span>
                    <q>{message.text}</q>
                    {rest.length > 0 && depth < 2 && (
                        <dl className="smpp-kv">
                            {rest.map(([key, item]) => (
                                <div key={key}><dt>{key}</dt><dd><Plain value={item} depth={depth + 1} /></dd></div>
                            ))}
                        </dl>
                    )}
                </div>
            );
        }

        if (depth >= 2) {
            return <code>{JSON.stringify(value, (_, v: unknown) => (v instanceof Uint8Array ? toHex(v) : v))}</code>;
        }

        return (
            <dl className="smpp-kv">
                {entries.map(([key, item]) => (
                    <div key={key}><dt>{key}</dt><dd><Plain value={item} depth={depth + 1} /></dd></div>
                ))}
            </dl>
        );
    }

    return <>{String(value)}</>;
}
export default ValueView;
