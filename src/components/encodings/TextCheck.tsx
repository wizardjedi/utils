import { useMemo } from "react";
import { packSeptets, type Charset } from "js-smpp";
import { upperHex } from "../../encodings/cells";
import { HexView } from "../smpp/HexView";
import "../../encodings/encodings.css";

export interface TextCheckProps {
    charset: Charset;
    text: string;
    onText: (text: string) => void;
    /** A character of the text was clicked: the table goes to its cell. */
    onPick: (char: string) => void;
    /** GSM 03.38 only: the dump is the packed form, 7 bits per character. */
    packed?: boolean;
    onPacked?: (packed: boolean) => void;
}

/**
 * A text and what it takes to send it in the charset: the text with the characters that cannot be encoded in red
 * (and, in UCS-2, those that need a surrogate pair in yellow), then the bytes as a hex dump. In GSM 03.38 the dump
 * can be the septets packed into octets (8 characters in 7 octets).
 */
export function TextCheck({ charset, text, onText, onPick, packed = false, onPacked }: TextCheckProps) {
    const { bytes: encoded, chars } = useMemo(() => charset.encode(text), [charset, text]);
    const canPack = charset.id === "gsm" && onPacked !== undefined;
    const isPacked = canPack && packed;
    const bytes = useMemo(() => (isPacked ? packSeptets(encoded) : encoded), [isPacked, encoded]);
    const bad = chars.filter((c) => c.status === "unrepresentable");
    const pairs = chars.filter((c) => c.status === "pair");
    const extended = charset.id === "gsm" ? chars.filter((c) => c.bytes.length === 2) : [];

    return (
        <div>
            <div className="d-flex flex-wrap align-items-center gap-3 mb-1">
                <label htmlFor="enc-text" className="form-label mb-0">
                    Проверить текст в {charset.title}
                </label>
                {canPack && (
                    <div className="form-check form-switch mb-0">
                        <input
                            className="form-check-input"
                            type="checkbox"
                            id="enc-packed"
                            checked={packed}
                            onChange={(event) => onPacked(event.target.checked)}
                        />
                        <label className="form-check-label small" htmlFor="enc-packed">
                            7 бит на символ (упакованный)
                        </label>
                    </div>
                )}
            </div>
            <textarea
                id="enc-text"
                className={"form-control font-monospace" + (bad.length ? " is-invalid" : "")}
                rows={3}
                spellCheck={false}
                value={text}
                placeholder="Введите или вставьте текст"
                onChange={(event) => onText(event.target.value)}
            />
            {text !== "" && (
                <>
                    <div className="mt-2 mb-2">
                        {bad.length === 0 ? (
                            <span className="badge text-bg-success">Весь текст представим</span>
                        ) : (
                            <span className="badge text-bg-danger">Не представимо символов: {bad.length}</span>
                        )}{" "}
                        <span className="text-muted small">
                            {chars.length} {chars.length === 1 ? "символ" : "символов"}
                            {isPacked ? ` → ${encoded.length} септетов` : ""} → {bytes.length} байт
                        </span>
                    </div>
                    <div className="enc-checked border rounded p-2 mb-2" aria-label="Текст с подсветкой">
                        {chars.map((c) => (
                            <span
                                key={c.index}
                                className={"enc-char enc-char-" + c.status}
                                title={
                                    c.status === "unrepresentable"
                                        ? "нет в кодировке"
                                        : c.status === "pair"
                                          ? "вне BMP: суррогатная пара UTF-16 (4 байта)"
                                          : undefined
                                }
                                onClick={() => c.status !== "pair" && onPick(c.char)}
                            >
                                {c.char === "\n" ? "↵\n" : c.char}
                            </span>
                        ))}
                    </div>
                    {pairs.length > 0 && (
                        <div className="form-text mb-2">
                            Вне BMP, представимо суррогатной парой UTF-16:{" "}
                            {pairs.slice(0, 10).map((c) => (
                                <span key={c.index} className="me-2">
                                    {c.char} U+{upperHex(c.char.codePointAt(0)!, 4)} →{" "}
                                    {Array.from({ length: c.char.length }, (_, i) => upperHex(c.char.charCodeAt(i), 4)).join(" ")}
                                </span>
                            ))}
                        </div>
                    )}
                    {extended.length > 0 && (
                        <div className="form-text mb-2">
                            Символы расширения ({[...new Set(extended.map((c) => c.char))].join(" ")}) занимают 2 байта (ESC и код), в
                            сегменте SMS это два септета.
                        </div>
                    )}
                    {isPacked && (
                        <div className="form-text mb-2">
                            Септеты по 7 бит уложены в октеты без промежутков: 8 символов занимают 7 октетов. Последний октет добит
                            нулевыми битами.
                        </div>
                    )}
                    {bytes.length > 0 && (
                        <div className="border rounded p-2 overflow-auto">
                            <HexView bytes={bytes} colors={false} />
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
