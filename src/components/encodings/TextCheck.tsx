import { useMemo } from "react";
import type { Charset } from "js-smpp";
import { upperHex } from "../../encodings/cells";
import { HexView } from "../smpp/HexView";
import "../../encodings/encodings.css";

export interface TextCheckProps {
    charset: Charset;
    text: string;
    onText: (text: string) => void;
    /** A character of the text was clicked: the table goes to its cell. */
    onPick: (char: string) => void;
}

/**
 * A text and what it takes to send it in the charset: the text with the characters that cannot be encoded in red
 * (and, in UCS-2, those that need a surrogate pair in yellow), then the bytes as a hex dump.
 */
export function TextCheck({ charset, text, onText, onPick }: TextCheckProps) {
    const { bytes, chars } = useMemo(() => charset.encode(text), [charset, text]);
    const bad = chars.filter((c) => c.status === "unrepresentable");
    const pairs = chars.filter((c) => c.status === "pair");
    const extended = charset.id === "gsm" ? chars.filter((c) => c.bytes.length === 2) : [];

    return (
        <div>
            <label htmlFor="enc-text" className="form-label">
                Проверить текст в {charset.title}
            </label>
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
                            {chars.length} {chars.length === 1 ? "символ" : "символов"} → {bytes.length} байт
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
