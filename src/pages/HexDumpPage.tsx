import { useMemo, useState } from "react";
import { InputFormats } from "../components/smpp/InputFormats";
import { HexView } from "../components/smpp/HexView";
import { LANGUAGES, type LanguageId } from "../hexdump/codegen";
import { highlight } from "../hexdump/highlight";
import { copyText } from "../smpp/clipboard";
import { parseInput } from "../smpp/input";
import "../hexdump/hexdump.css";

const hexToBytes = (hex: string): Uint8Array =>
    Uint8Array.from({ length: hex.length / 2 }, (_, i) => parseInt(hex.slice(i * 2, i * 2 + 2), 16));

const HexDumpPage = () => {
    const [text, setText] = useState("");
    const [language, setLanguage] = useState<LanguageId>("java");
    const [copied, setCopied] = useState<string | null>(null);

    const parsed = useMemo(() => parseInput(text), [text]);
    const bytes = useMemo(() => (parsed.error ? new Uint8Array() : hexToBytes(parsed.hex)), [parsed]);
    const current = LANGUAGES.find((candidate) => candidate.id === language) ?? LANGUAGES[0]!;
    const code = useMemo(() => current.generate(bytes), [current, bytes]);

    const copy = async (key: string, value: string) => {
        await copyText(value);
        setCopied(key);
        window.setTimeout(() => setCopied((now) => (now === key ? null : now)), 1500);
    };

    return (
        <div>
            <label htmlFor="hexdump-input" className="form-label">
                Hex-дамп
            </label>
            <textarea
                id="hexdump-input"
                className={"form-control font-monospace" + (parsed.error ? " is-invalid" : "")}
                rows={4}
                value={text}
                spellCheck={false}
                placeholder="00 00 00 10 00 00 00 15 …  (hex, с разделителями, Wireshark, tcpdump -X)"
                aria-invalid={parsed.error !== null}
                onChange={(event) => setText(event.target.value)}
            />
            {parsed.error ? (
                <div className="invalid-feedback d-block">{parsed.error}</div>
            ) : (
                parsed.format && (
                    <div className="form-text">
                        Распознано как: {parsed.format}, {bytes.length} байт
                    </div>
                )
            )}

            <InputFormats onPick={setText} />

            {bytes.length > 0 && (
                <>
                    <div className="d-flex align-items-center mt-3 mb-1">
                        <h6 className="mb-0 me-auto">Дамп</h6>
                    </div>
                    <div className="border rounded p-2 overflow-auto">
                        <HexView bytes={bytes} colors={false} />
                    </div>

                    <h6 className="mt-3 mb-1">Код</h6>
                    <div className="d-flex align-items-end">
                        <ul className="nav nav-tabs me-auto flex-grow-1 border-bottom-0" role="tablist">
                            {LANGUAGES.map((item) => (
                                <li className="nav-item" key={item.id} role="presentation">
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected={item.id === language}
                                        className={"nav-link" + (item.id === language ? " active" : "")}
                                        onClick={() => setLanguage(item.id)}
                                    >
                                        {item.title}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <button
                            type="button"
                            className="btn btn-outline-secondary btn-sm mb-1"
                            onClick={() => copy("code", code)}
                        >
                            {copied === "code" ? "Скопировано" : "Копировать"}
                        </button>
                    </div>
                    <pre className="hexdump-pre hexdump-code">
                        <code>{highlight(code, language)}</code>
                    </pre>
                </>
            )}
        </div>
    );
};

export default HexDumpPage;
