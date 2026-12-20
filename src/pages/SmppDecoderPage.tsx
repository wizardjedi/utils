import { Fragment, useEffect, useState, type ChangeEvent, type ReactNode } from "react";
import { SmppDecoder, fromHex, toHex, type DissectingResult } from "js-smpp";
import SimpleHexDump from "../HexDump/SimpleHexDump";
import { parseHexDump, type HexError } from "../Utils";

interface Decoded {
    value: string;
    buffer: Uint8Array | null;
    result: DissectingResult | null;
}

interface ExampleGroup {
    command: string;
    items: { name: string; description: string; hex: string }[];
}

const LAST_COLOR_GROUP = 20;

const HEX_ERROR_MESSAGES: Record<HexError, string> = {
    "invalid-characters": "Дамп содержит невалидные символы: допустимы только цифры 0-9, буквы A-F и пробельные символы",
    "odd-length": "Неверная длина: число hex-цифр должно быть чётным (каждый байт — две цифры)",
};

/** Decodes a valid hex dump; the caller has checked it with parseHexDump. */
function doDecode(hex: string, bodyOnly: boolean): Decoded | null {
    const buffer = fromHex(hex);

    if (buffer === null) {
        return null;
    }

    try {
        return { value: hex, buffer, result: new SmppDecoder().decode(buffer, bodyOnly, "SUBMIT_SM") };
    } catch {
        return { value: hex, buffer: null, result: null };
    }
}

function renderFieldValue(value: unknown): ReactNode {
    if (typeof value === "object" && value !== null) {
        return Object.entries(value).map(([key, item]) => (
            <Fragment key={key}>
                <dt>{key}</dt>
                <dd>{String(item)}</dd>
            </Fragment>
        ));
    }

    return String(value);
}

const SmppDecoderPage = () => {
    const [text, setText] = useState(() => window.location.hash.substring(1));
    const [bodyOnly, setBodyOnly] = useState(false);
    const [decoded, setDecoded] = useState<Decoded | null>(() => {
        const { hex, error } = parseHexDump(text);

        return error === null && hex ? doDecode(hex, false) : null;
    });
    const [dissectingFieldsColors, setDissectingFieldsColors] = useState(false);
    const [examples, setExamples] = useState<ExampleGroup[]>([]);

    // the examples are about 60 KB, load them only for this page
    useEffect(() => {
        void import("../examples.json").then((module) => setExamples(module.default));
    }, []);

    const update = (nextText: string, nextBodyOnly: boolean) => {
        setText(nextText);
        setBodyOnly(nextBodyOnly);

        const { hex, error } = parseHexDump(nextText);

        // an invalid dump is reported under the textarea, the last decoded packet stays
        if (error !== null) {
            return;
        }

        const next = doDecode(hex, nextBodyOnly);

        if (next === null) {
            return;
        }

        if (next.buffer !== null) {
            window.location.hash = toHex(next.buffer);
        }

        setDecoded(next);
    };

    const onChange = (event: ChangeEvent<HTMLTextAreaElement>) => update(event.target.value, bodyOnly);

    const onExampleSelect = (event: ChangeEvent<HTMLSelectElement>) => {
        // examples are whole PDUs, so the header is decoded
        if (event.target.value) {
            update(event.target.value, false);
        }
    };

    const hexError = parseHexDump(text).error;
    const result = decoded?.result ?? null;
    let currentGroup = 0;

    const nextGroup = () => {
        currentGroup = currentGroup >= LAST_COLOR_GROUP ? 1 : currentGroup + 1;

        return currentGroup;
    };

    return (
        <div>
            <h1>PDU Hex dump</h1>
            <div className="mb-2">
                <select className="form-select" value="" onChange={onExampleSelect} aria-label="Примеры пакетов">
                    <option value="">Примеры пакетов…</option>
                    {examples.map(({ command, items }) => (
                        <optgroup key={command} label={command}>
                            {items.map(({ name, description, hex }) => (
                                <option key={name} value={hex}>
                                    {name} — {description}
                                </option>
                            ))}
                        </optgroup>
                    ))}
                </select>
            </div>
            <textarea
                className={"form-control" + (hexError ? " is-invalid" : "")}
                rows={8}
                placeholder="Введите HEX-dump SMPP PDU"
                value={text}
                onChange={onChange}
                aria-invalid={hexError !== null}
                aria-describedby="hex-dump-error"
            />
            {hexError && (
                <div id="hex-dump-error" className="invalid-feedback">
                    {HEX_ERROR_MESSAGES[hexError]}
                </div>
            )}
            <div>
                <label>
                    <input
                        type="checkbox"
                        checked={bodyOnly}
                        onChange={(e) => update(text, e.target.checked)}
                    />
                    PDU без заголовка (только тело, команда SUBMIT_SM)
                </label>
            </div>
            <div>
                <a href={window.location.href}>Link to this page</a>
            </div>
            {decoded?.buffer && result && (
                <>
                    <h1>Hex dump representation</h1>
                    <SimpleHexDump hexdump={decoded.buffer} groups={result.data} />
                </>
            )}

            <h1>Decoded data</h1>
            <label>
                <input
                    type="checkbox"
                    checked={dissectingFieldsColors}
                    onChange={(e) => setDissectingFieldsColors(e.target.checked)}
                />
                Добавить цветовое разделение полей
            </label>
            {result && (
                <>
                    <ol>
                        {result.notifications.getAll().map(({ body, offset }, index) => (
                            <li key={index}>
                                {body} at offset:{offset}
                            </li>
                        ))}
                    </ol>
                    <table className="table table-stripped table-sm">
                        <thead>
                            <tr>
                                <th title="Validation">Val</th>
                                <th title="Field name and specification reference">Field</th>
                                <th title="Hex dump representation">Hex</th>
                                <th title="Interpreted value">Value</th>
                                <th title="Comment">Comment</th>
                            </tr>
                        </thead>
                        <tbody>
                            {result.data.map((field) => (
                                <tr
                                    key={field.name}
                                    className={dissectingFieldsColors ? "color-group" + nextGroup() : ""}
                                >
                                    <td>
                                        <span className="text-xs">no</span>
                                    </td>
                                    <td>
                                        <div>{field.name}</div>
                                        {field.specRef && (
                                            <div>
                                                <small>
                                                    ref: <span>{field.specRef}</span>
                                                </small>
                                            </div>
                                        )}
                                        <small>Offset: {field.offset}</small>&nbsp;
                                        <small>Length: {field.length}</small>
                                    </td>
                                    <td>
                                        <SimpleHexDump
                                            hexdump={field.buffer}
                                            showOffset={false}
                                            showCharacters={false}
                                        />
                                    </td>
                                    <td>{renderFieldValue(field.value.interpreted)}</td>
                                    <td></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </>
            )}
        </div>
    );
};

export default SmppDecoderPage;
