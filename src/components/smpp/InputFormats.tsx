import { INPUT_SAMPLES } from "../../smpp/samples";

/** Collapsible list of the accepted input formats; "Вставить" puts a sample into the input. */
export function InputFormats({ onPick }: { onPick: (text: string) => void }) {
    return (
        <details className="mt-1 mb-2">
            <summary className="text-secondary small">Какие форматы можно вставлять</summary>
            <div className="row g-2 mt-0">
                {INPUT_SAMPLES.map((sample) => (
                    <div className="col-12 col-xl-6" key={sample.title}>
                        <div className="border rounded p-2 h-100">
                            <div className="d-flex align-items-baseline">
                                <strong className="me-2">{sample.title}</strong>
                                <span className="text-secondary small me-auto">{sample.description}</span>
                                <button type="button" className="btn btn-outline-secondary btn-sm py-0" onClick={() => onPick(sample.text)}>
                                    Вставить
                                </button>
                            </div>
                            <pre className="mb-0 mt-1 small text-body-secondary smpp-sample">{sample.text}</pre>
                        </div>
                    </div>
                ))}
            </div>
        </details>
    );
};
