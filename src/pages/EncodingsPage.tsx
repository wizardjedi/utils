import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { CHARSETS, type Charset } from "js-smpp";
import { CharCard } from "../components/encodings/CharCard";
import { CharTable } from "../components/encodings/CharTable";
import { TextCheck } from "../components/encodings/TextCheck";
import { blocksOfPlane } from "../encodings/blocks";
import { describeCell, isSelectable } from "../encodings/cells";
import { findCell, type CellRef } from "../encodings/find";
import { findEncodingPage, type EncodingPageConfig } from "../encodings/pages";
import { copyText } from "../smpp/clipboard";

/** Titles of the planes of GSM 03.38 for the page (the library names them in English). */
const PLANE_TITLES: Readonly<Record<string, string>> = {
    basic: "Основной набор",
    extension: "Расширение (ESC 0x1B + код)",
};

/** The plane that UCS-2 opens with: Cyrillic. */
const DEFAULT_PLANE = "04";

interface HashState {
    plane: string | null;
    text: string;
    /** GSM 03.38: the dump is packed (7 bits per character). */
    packed: boolean;
}

const readHash = (): HashState => {
    const params = new URLSearchParams(window.location.hash.replace(/^#/, ""));

    // ids of the planes of UCS-2 are upper case hex
    return { plane: params.get("plane")?.toUpperCase() ?? null, text: params.get("text") ?? "", packed: params.get("packed") === "1" };
};

const writeHash = (state: HashState) => {
    const params = new URLSearchParams();

    if (state.plane) {
        params.set("plane", state.plane);
    }

    if (state.packed) {
        params.set("packed", "1");
    }

    if (state.text) {
        params.set("text", state.text);
    }

    const hash = params.toString();

    window.history.replaceState(null, "", window.location.pathname + window.location.search + (hash ? "#" + hash : ""));
};

const planeLabel = (charset: Charset, index: number): string => {
    const plane = charset.planes[index]!;
    const blocks = blocksOfPlane(plane.base, plane.size);

    return `${plane.title} — ${blocks.slice(0, 2).join(", ")}${blocks.length > 2 ? ", …" : ""}`;
};

const EncodingView = ({ config }: { config: EncodingPageConfig }) => {
    const charset = CHARSETS.find((candidate) => candidate.id === config.charsetId)!;
    const many = charset.planes.length > 2;
    const initial = useMemo(readHash, []);
    const [planeId, setPlaneId] = useState<string>(
        many ? (charset.planes.some((p) => p.id === initial.plane) ? initial.plane! : DEFAULT_PLANE) : charset.planes[0]!.id
    );
    const [text, setText] = useState(initial.text);
    const gsm = charset.id === "gsm";
    const [packed, setPacked] = useState(gsm && initial.packed);
    const [selected, setSelected] = useState<CellRef | null>(null);
    const [jump, setJump] = useState("");
    const [jumpError, setJumpError] = useState(false);
    const planeIndex = Math.max(0, charset.planes.findIndex((p) => p.id === planeId));
    const shown = many ? [charset.planes[planeIndex]!] : charset.planes;

    useEffect(() => writeHash({ plane: many ? planeId : null, text, packed }), [many, planeId, text, packed]);

    const details = useMemo(() => {
        const plane = charset.planes.find((p) => p.id === selected?.plane);
        const cell = plane?.cells().find((c) => c.code === selected?.code);

        return cell ? describeCell(charset, cell) : null;
    }, [charset, selected]);

    const select = (plane: string, code: number) => setSelected({ plane, code });

    const go = (index: number) => {
        const next = charset.planes[index];

        if (next) {
            setPlaneId(next.id);
            setSelected(null);
        }
    };

    const onJump = () => {
        const match = /^(?:U\+|0x)?([0-9a-f]{1,4})$/i.exec(jump.trim());

        setJumpError(!match);

        if (match) {
            const code = parseInt(match[1]!, 16);
            const plane = charset.planes[code >> 8]!;
            const cell = plane.cells()[code - plane.base]!;

            setPlaneId(plane.id);
            setSelected(isSelectable(cell) ? { plane: plane.id, code } : null);
        }
    };

    const onPick = (char: string) => {
        const ref = findCell(charset, char);

        if (ref) {
            if (many) {
                setPlaneId(ref.plane);
            }

            setSelected(ref);
        }
    };

    return (
        <div>
            <h5>{config.title}</h5>
            <p className="text-muted small">{config.description}</p>

            {many && (
                <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                    <button type="button" className="btn btn-sm btn-outline-secondary" disabled={planeIndex === 0} onClick={() => go(planeIndex - 1)} aria-label="Предыдущий plane">
                        ‹
                    </button>
                    <select className="form-select form-select-sm w-auto" value={planeId} onChange={(e) => go(charset.planes.findIndex((p) => p.id === e.target.value))} aria-label="Plane">
                        {charset.planes.map((plane, index) => (
                            <option key={plane.id} value={plane.id}>
                                {planeLabel(charset, index)}
                            </option>
                        ))}
                    </select>
                    <button
                        type="button"
                        className="btn btn-sm btn-outline-secondary"
                        disabled={planeIndex === charset.planes.length - 1}
                        onClick={() => go(planeIndex + 1)}
                        aria-label="Следующий plane"
                    >
                        ›
                    </button>
                    <input
                        className={"form-control form-control-sm font-monospace w-auto" + (jumpError ? " is-invalid" : "")}
                        style={{ width: "11ch" }}
                        value={jump}
                        placeholder="U+0416"
                        aria-label="Перейти к коду"
                        onChange={(e) => setJump(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && onJump()}
                    />
                    <button type="button" className="btn btn-sm btn-outline-secondary" onClick={onJump}>
                        Перейти
                    </button>
                </div>
            )}

            <div className="row g-3 mb-4">
                <div className="col-lg-8">
                    {shown.map((plane) => (
                        <div key={plane.id} className="mb-3 overflow-auto">
                            {!many && charset.planes.length > 1 && <div className="fw-semibold mb-1">{PLANE_TITLES[plane.id] ?? plane.title}</div>}
                            {config.lowerHalf && (
                                <div className="form-text mb-1">
                                    Заливкой выделены позиции 0x00–{(config.lowerHalf.size - 1).toString(16).toUpperCase()}: {config.lowerHalf.title}
                                </div>
                            )}
                            <CharTable
                                plane={plane}
                                selected={selected?.plane === plane.id ? selected.code : null}
                                onSelect={(code) => select(plane.id, code)}
                                onCopy={(char) => void copyText(char)}
                                lowerHalf={config.lowerHalf}
                            />
                        </div>
                    ))}
                </div>
                <div className="col-lg-4">
                    <div className="enc-sticky">
                        <CharCard details={details} onInsert={(char) => setText((now) => now + char)} />
                    </div>
                </div>
            </div>

            <TextCheck
                charset={charset}
                text={text}
                onText={setText}
                onPick={onPick}
                packed={packed}
                onPacked={gsm ? setPacked : undefined}
            />
        </div>
    );
};

const EncodingsPage = () => {
    const { encodingName } = useParams<{ encodingName: string }>();
    const config = findEncodingPage(encodingName);

    if (!config) {
        return <div className="alert alert-warning">Кодировка не найдена: {encodingName}</div>;
    }

    return <EncodingView key={config.slug} config={config} />;
};

export default EncodingsPage;
