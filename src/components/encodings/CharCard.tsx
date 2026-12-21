import { useState } from "react";
import type { CharDetails } from "../../encodings/cells";
import { copyText } from "../../smpp/clipboard";
import "../../encodings/encodings.css";

export interface CharCardProps {
    details: CharDetails | null;
    /** Puts the character into the text of the check; absent for a position without a character. */
    onInsert: (char: string) => void;
}

/** The picked character: large, with its codes. Every value is copied with a click. */
export function CharCard({ details, onInsert }: CharCardProps) {
    const [copied, setCopied] = useState<string | null>(null);

    if (!details) {
        return <div className="enc-card text-muted">Выберите символ в таблице: здесь появятся его коды.</div>;
    }

    const copy = async (key: string, value: string) => {
        await copyText(value);
        setCopied(key);
        window.setTimeout(() => setCopied((now) => (now === key ? null : now)), 1500);
    };

    const { char } = details;

    return (
        <div className="enc-card">
            <div className="enc-card-glyph">{char === null ? "∅" : /^\p{C}$/u.test(char) ? "␀" : char}</div>
            <div className="enc-card-title">{details.title}</div>
            <dl className="enc-card-fields">
                {details.fields.map(({ label, value, copy: copyValue }) => (
                    <div key={label}>
                        <dt>{label}</dt>
                        <dd>
                            <button
                                type="button"
                                className={"enc-copy" + (copied === label ? " enc-copied" : "")}
                                title="Копировать"
                                onClick={() => copy(label, copyValue ?? value)}
                            >
                                {copied === label ? "✔ скопировано" : value}
                            </button>
                        </dd>
                    </div>
                ))}
            </dl>
            {details.java && (
                <div className="enc-java">
                    <div className="enc-java-head">
                        java.lang.Character
                        {details.java.type && (
                            <span className="ms-2 text-muted">
                                getType = {details.java.type.name} ({details.java.type.value})
                            </span>
                        )}
                    </div>
                    <div className="enc-java-flags">
                        {details.java.methods.map(({ name, value }) => (
                            <span key={name} className={"enc-flag " + (value ? "enc-flag-true" : "enc-flag-false")} title={`Character.${name}(c) = ${value}`}>
                                {name}
                            </span>
                        ))}
                    </div>
                </div>
            )}
            {char !== null && (
                <div className="d-flex gap-2">
                    <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => onInsert(char)}>
                        Добавить в текст
                    </button>
                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={() => copy("char", char)}>
                        {copied === "char" ? "✔" : "Копировать символ"}
                    </button>
                </div>
            )}
        </div>
    );
}
