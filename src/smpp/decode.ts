import { SmppDecoder, type DissectedField, type DissectingResult } from "js-smpp";

export type Severity = "error" | "warning";

export interface Issue {
    severity: Severity;
    message: string;
    specRef?: string;
    offset?: number;
    /** index of the field the issue belongs to, undefined when it belongs to no field */
    field?: number;
}

export interface Decoded {
    bytes: Uint8Array;
    result: DissectingResult | null;
    issues: Issue[];
}

const HEADER_LENGTH = 16;

const fieldAt = (fields: DissectedField[], offset: number): number | undefined => {
    const index = fields.findIndex((f) => offset >= f.offset && offset < f.offset + Math.max(f.length, 1));

    return index === -1 ? undefined : index;
};

/**
 * Decodes a PDU. `mode` is "auto" (the header decides) or a command name for a body without a header.
 *
 * js-smpp reports only `tag`, `body` and `offset` of a problem, so the severity is guessed from the text
 * and `command_length` is checked here; both belong to js-smpp and move there once it provides them.
 */
export function decodePdu(bytes: Uint8Array, mode: string, gsm7Packed: boolean): Decoded {
    const issues: Issue[] = [];
    let result: DissectingResult | null = null;

    try {
        result = new SmppDecoder()
            .useGsm7Packed(gsm7Packed)
            .decode(bytes, mode !== "auto", mode === "auto" ? "SUBMIT_SM" : mode);
    } catch (e) {
        issues.push({ severity: "error", message: e instanceof Error ? e.message : String(e) });
    }

    if (result) {
        for (const { tag, body, offset } of result.notifications.getAll()) {
            issues.push({
                severity: /unknown|reserved|vendor/i.test(body) ? "warning" : "error",
                message: `${tag}: ${body}`,
                specRef: "SMPP 3.4",
                offset,
                field: offset === undefined ? undefined : fieldAt(result.data, offset),
            });
        }
    }

    if (mode === "auto" && bytes.length >= 4) {
        const declared = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getUint32(0);
        const lengthIssue = (severity: Severity, message: string): Issue => ({
            severity,
            message,
            specRef: "SMPP 3.4 §3.2",
            offset: 0,
            field: 0,
        });

        if (declared < HEADER_LENGTH) {
            issues.push(lengthIssue("error", `command_length = ${declared}, меньше размера заголовка (${HEADER_LENGTH})`));
        } else if (declared > bytes.length) {
            issues.push(lengthIssue("error", `Пакет обрезан: command_length = ${declared}, в дампе ${bytes.length} байт`));
        } else if (declared < bytes.length) {
            issues.push(lengthIssue("warning", `Лишние данные: PDU заканчивается на байте ${declared}, в дампе ${bytes.length}`));
        }
    }

    return { bytes, result, issues };
}

export const worstSeverity = (issues: Issue[]): Severity | null =>
    issues.some((i) => i.severity === "error") ? "error" : issues.length > 0 ? "warning" : null;

export const issueSummary = (errors: number, warnings: number): string =>
    errors + warnings === 0
        ? "без замечаний"
        : [errors ? `${errors} ошиб.` : "", warnings ? `${warnings} предупр.` : ""].filter(Boolean).join(", ");
