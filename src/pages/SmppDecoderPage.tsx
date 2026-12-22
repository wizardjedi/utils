import { useState, type ChangeEvent } from "react";
import { FieldsTable, LooseIssues } from "../components/smpp/FieldsTable";
import { InputFormats } from "../components/smpp/InputFormats";
import { HexView } from "../components/smpp/HexView";
import { issueSummary } from "../smpp/decode";
import { useExamples } from "../smpp/examples";
import { downloadPcap } from "../smpp/pcap";
import { useDecoder, type CopyKind } from "../smpp/useDecoder";

const COPY_BUTTONS: [CopyKind, string][] = [
    ["json", "JSON"],
    ["table", "Таблица"],
    ["hex", "Hex"],
];

const SmppDecoderPage = () => {
    const decoder = useDecoder();
    const examples = useExamples();
    const [active, setActive] = useState<number | null>(null);
    const { decoded, parsed } = decoder;

    const issues = decoded?.issues ?? [];
    const errors = issues.filter((i) => i.severity === "error").length;
    const warnings = issues.filter((i) => i.severity === "warning").length;

    const onExample = (event: ChangeEvent<HTMLSelectElement>) => {
        // examples are whole PDUs, so the header is decoded
        if (event.target.value) {
            decoder.setText(event.target.value);
            decoder.setMode("auto");
        }
    };

    return (
        <div>
            <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
                <select className="form-select form-select-sm w-auto" value="" onChange={onExample} aria-label="Пример пакета">
                    <option value="">Пример…</option>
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
                <select
                    className="form-select form-select-sm w-auto"
                    value={decoder.mode}
                    onChange={(e) => decoder.setMode(e.target.value)}
                    aria-label="Режим разбора"
                >
                    <option value="auto">Автоматически по заголовку</option>
                    <optgroup label="Без заголовка">
                        {examples.map(({ command }) => (
                            <option key={command} value={command}>
                                {command}
                            </option>
                        ))}
                    </optgroup>
                </select>
                <div className="form-check form-switch mb-0">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="smpp-packed"
                        checked={decoder.packed}
                        onChange={(e) => decoder.setPacked(e.target.checked)}
                    />
                    <label className="form-check-label small" htmlFor="smpp-packed">
                        GSM7 упакован
                    </label>
                </div>
                <div className="form-check form-switch mb-0">
                    <input
                        className="form-check-input"
                        type="checkbox"
                        id="smpp-colors"
                        checked={decoder.colors}
                        onChange={(e) => decoder.setColors(e.target.checked)}
                    />
                    <label className="form-check-label small" htmlFor="smpp-colors">
                        Цвета полей
                    </label>
                </div>
                <div className="ms-auto btn-group btn-group-sm" role="group" aria-label="Копировать результат">
                    {COPY_BUTTONS.map(([kind, title]) => (
                        <button
                            key={kind}
                            type="button"
                            className="btn btn-outline-secondary"
                            disabled={!decoded}
                            onClick={() => decoder.copy(kind)}
                        >
                            {decoder.copied === kind ? "✔" : title}
                        </button>
                    ))}
                    <button
                        type="button"
                        className="btn btn-outline-secondary"
                        disabled={!decoded}
                        title="Скачать как PCAP (TCP 1.1.1.1:50000 → 2.2.2.2:2775)"
                        onClick={() => decoded && downloadPcap(decoded.bytes)}
                    >
                        PCAP
                    </button>
                </div>
            </div>

            <textarea
                className={"form-control font-monospace" + (parsed.error ? " is-invalid" : "")}
                rows={3}
                placeholder="Вставьте hex-дамп PDU: чистый hex, 0x.., Wireshark, tcpdump -X"
                value={decoder.text}
                onChange={(e) => decoder.setText(e.target.value)}
                aria-invalid={parsed.error !== null}
                aria-describedby="smpp-input-hint"
            />
            <div id="smpp-input-hint">
                {parsed.error ? (
                    <div className="invalid-feedback d-block">{parsed.error}</div>
                ) : (
                    parsed.format && <div className="form-text">Распознано как: {parsed.format}</div>
                )}
            </div>
            <InputFormats onPick={decoder.setText} />

            {decoded && (
                <>
                    <div className="d-flex align-items-center gap-3 mt-3 mb-2">
                        <span className={"badge " + (errors ? "text-bg-danger" : warnings ? "text-bg-warning" : "text-bg-success")}>
                            {issueSummary(errors, warnings)}
                        </span>
                        <span className="text-muted small">{decoded.bytes.length} байт</span>
                    </div>
                    <LooseIssues decoded={decoded} />
                    <div className="border rounded p-2 mb-3 overflow-auto">
                        <HexView bytes={decoded.bytes} fields={decoded.result?.data} colors={decoder.colors} active={active} onActive={setActive} />
                    </div>
                    <FieldsTable decoded={decoded} colors={decoder.colors} active={active} onActive={setActive} />
                </>
            )}
        </div>
    );
};

export default SmppDecoderPage;
