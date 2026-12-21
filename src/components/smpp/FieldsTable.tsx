import { useState } from "react";
import "./smpp.css";
import { copyText } from "../../smpp/clipboard";
import { worstSeverity, type Decoded } from "../../smpp/decode";
import { colorClass, hex2 } from "../../smpp/format";
import SeverityIcon from "./SeverityIcon";
import ValueView from "./ValueView";

export interface FieldsTableProps {
    decoded: Decoded;
    colors: boolean;
    active: number | null;
    onActive: (index: number | null) => void;
    showOffset?: boolean;
    showHex?: boolean;
}

export function FieldsTable({ decoded, colors, active, onActive, showOffset = true, showHex = true }: FieldsTableProps) {
    const [copiedField, setCopiedField] = useState<number | null>(null);

    const copyField = (index: number, bytes: Uint8Array) => {
        void copyText(Array.from(bytes, hex2).join(" ")).then(() => {
            setCopiedField(index);
            window.setTimeout(() => setCopiedField((current) => (current === index ? null : current)), 1500);
        });
    };

    const fields = decoded.result?.data ?? [];
    const issuesOf = (index: number) => decoded.issues.filter((issue) => issue.field === index);

    return (
        <table className="table table-sm table-hover smpp-table mb-0">
            <thead>
                <tr>
                    <th title="Статус">Val</th>
                    {showOffset && <th title="offset + длина">Позиция</th>}
                    <th>Поле</th>
                    {showHex && <th>Hex</th>}
                    <th>Значение</th>
                    <th>Комментарий</th>
                </tr>
            </thead>
            <tbody>
                {fields.map((field, index) => {
                    const issues = issuesOf(index);
                    const severity = worstSeverity(issues);

                    return (
                        <tr
                            key={index}
                            className={[severity ? `smpp-row-${severity}` : "", active === index ? "smpp-active-row" : ""].join(" ")}
                            onMouseEnter={() => onActive(index)}
                            onMouseLeave={() => onActive(null)}
                        >
                            <td><SeverityIcon severity={severity} /></td>
                            {showOffset && <td className="text-nowrap">{field.offset}+{field.length}</td>}
                            <td>
                                <span className={`px-1 rounded ${colorClass(index, colors)}`}>{field.name}</span>
                                {field.specRef && <div className="text-muted small">§{field.specRef}</div>}
                            </td>
                            {showHex && (
                                <td className="smpp-hex-cell-td">
                                    <code className="smpp-table-hex">{Array.from(field.buffer.subarray(0, 12), hex2).join(" ")}{field.length > 12 ? " …" : ""}</code>
                                    {field.length > 0 && (
                                        <button
                                            type="button"
                                            className={"smpp-copy-btn" + (copiedField === index ? " smpp-copied" : "")}
                                            title={`Копировать hex поля ${field.name} (${field.length} байт)`}
                                            aria-label={`Копировать hex поля ${field.name}`}
                                            onClick={() => copyField(index, field.buffer)}
                                        >
                                            {copiedField === index ? "✔" : "⧉"}
                                        </button>
                                    )}
                                </td>
                            )}
                            <td><ValueView field={field} /></td>
                            <td className="small">
                                {issues.map((issue, i) => (
                                    <div key={i} className={issue.severity === "error" ? "text-danger" : "text-warning-emphasis"}>
                                        {issue.message}
                                        {issue.specRef && <span className="text-muted"> ({issue.specRef})</span>}
                                    </div>
                                ))}
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    );
}

/** Issues that belong to no field (for example a truncated packet). */
export function LooseIssues({ decoded }: { decoded: Decoded }) {
    const loose = decoded.issues.filter((issue) => issue.field === undefined);

    return loose.length === 0 ? null : (
        <ul className="list-unstyled mb-2">
            {loose.map((issue, i) => (
                <li key={i} className={issue.severity === "error" ? "text-danger" : "text-warning-emphasis"}>
                    <SeverityIcon severity={issue.severity} /> {issue.message}
                    {issue.offset !== undefined && <span className="text-muted"> (offset {issue.offset})</span>}
                </li>
            ))}
        </ul>
    );
}
