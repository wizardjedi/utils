import type { Severity } from "../../smpp/decode";

const SeverityIcon = ({ severity }: { severity: Severity | null }) =>
    severity === "error" ? (
        <span className="smpp-sev smpp-sev-error" title="ошибка">✖</span>
    ) : severity === "warning" ? (
        <span className="smpp-sev smpp-sev-warning" title="предупреждение">▲</span>
    ) : (
        <span className="smpp-sev smpp-sev-ok" title="ок">✔</span>
    );
export default SeverityIcon;
