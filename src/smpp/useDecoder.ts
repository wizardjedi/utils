import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { fromHex, resultToJson, resultToTable, toHex } from "js-smpp";
import { copyText } from "./clipboard";
import { decodePdu, type Decoded } from "./decode";
import { readHash, writeHash } from "./hash";
import { parseInput, type ParsedInput } from "./input";

export type CopyKind = "json" | "table" | "hex";

export interface DecoderState {
    text: string;
    setText: (text: string) => void;
    mode: string;
    setMode: (mode: string) => void;
    packed: boolean;
    setPacked: (packed: boolean) => void;
    colors: boolean;
    setColors: (colors: boolean) => void;
    parsed: ParsedInput;
    /** the shown packet: the last valid one while the input is invalid, null for an empty input */
    decoded: Decoded | null;
    copy: (kind: CopyKind) => void;
    copied: CopyKind | null;
}

/** State of the decoder page: the input, the settings, the decoded packet and the link (#hash) to it. */
export function useDecoder(): DecoderState {
    const initial = useMemo(readHash, []);
    const [text, setText] = useState(initial.hex);
    const [mode, setMode] = useState(initial.mode);
    const [packed, setPacked] = useState(initial.packed);
    const [colors, setColors] = useState(true);
    const [copied, setCopied] = useState<CopyKind | null>(null);
    const lastValid = useRef<Decoded | null>(null);

    const parsed = useMemo(() => parseInput(text), [text]);

    const current = useMemo(() => {
        if (parsed.error !== null || parsed.hex === "") {
            return null;
        }

        const bytes = fromHex(parsed.hex);

        return bytes ? decodePdu(bytes, mode, packed) : null;
    }, [parsed, mode, packed]);

    if (current) {
        lastValid.current = current;
    }

    const decoded = parsed.hex === "" && parsed.error === null ? null : (current ?? lastValid.current);

    useEffect(() => {
        if (current) {
            writeHash({ hex: toHex(current.bytes), mode, packed });
        }
    }, [current, mode, packed]);

    const copy = useCallback(
        (kind: CopyKind) => {
            if (!decoded) {
                return;
            }

            const text =
                kind === "hex"
                    ? toHex(decoded.bytes)
                    : !decoded.result
                      ? ""
                      : kind === "json"
                        ? JSON.stringify(resultToJson(decoded.result), null, 2)
                        : resultToTable(decoded.result, true);

            void copyText(text).then(() => {
                setCopied(kind);
                window.setTimeout(() => setCopied((now) => (now === kind ? null : now)), 1500);
            });
        },
        [decoded]
    );

    return { text, setText, mode, setMode, packed, setPacked, colors, setColors, parsed, decoded, copy, copied };
}
