import { Fragment, useState, type ChangeEvent, type ReactNode } from "react";
import { SmppDecoder, fromHex, toHex, type DissectingResult } from "js-smpp";
import SimpleHexDump from "../HexDump/SimpleHexDump";
import { cleanupHex } from "../Utils";

interface Decoded {
    value: string;
    buffer: Uint8Array | null;
    result: DissectingResult | null;
}

const LAST_COLOR_GROUP = 20;

function doDecode(rawValue: string): Decoded | null {
    const value = cleanupHex(rawValue);

    if (value.length % 2 !== 0) {
        return null;
    }

    const buffer = fromHex(value);

    if (buffer === null) {
        return null;
    }

    try {
        return { value, buffer, result: new SmppDecoder().decode(buffer, true, "SUBMIT_SM") };
    } catch {
        return { value, buffer: null, result: null };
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
    const [decoded, setDecoded] = useState<Decoded | null>(() => {
        const hash = window.location.hash.substring(1);

        return hash ? doDecode(hash) : null;
    });
    const [dissectingFieldsColors, setDissectingFieldsColors] = useState(false);

    const onChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
        const next = doDecode(event.target.value);

        if (next === null) {
            return;
        }

        if (next.buffer !== null) {
            window.location.hash = toHex(next.buffer);
        }

        setDecoded(next);
    };

    const result = decoded?.result ?? null;
    let currentGroup = 0;

    const nextGroup = () => {
        currentGroup = currentGroup >= LAST_COLOR_GROUP ? 1 : currentGroup + 1;

        return currentGroup;
    };

    return (
        <div>
            <h1>PDU Hex dump</h1>
            <textarea
                style={{ width: "100%" }}
                rows={8}
                placeholder="Введите HEX-dump SMPP PDU"
                defaultValue={decoded?.value ?? ""}
                onChange={onChange}
            />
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
