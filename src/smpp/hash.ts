export interface HashState {
    hex: string;
    mode: string;
    packed: boolean;
}

/** `#<hex>`, or `#<hex>&mode=SUBMIT_SM&gsm7packed=1` when the defaults are changed. */
export function readHash(): HashState {
    const [hex = "", ...params] = window.location.hash.substring(1).split("&");
    const query = new URLSearchParams(params.join("&"));

    return { hex, mode: query.get("mode") ?? "auto", packed: query.get("gsm7packed") === "1" };
}

export function writeHash({ hex, mode, packed }: HashState) {
    let hash = hex;

    if (mode !== "auto") {
        hash += `&mode=${mode}`;
    }

    if (packed) {
        hash += "&gsm7packed=1";
    }

    // keep history.state: the router keeps its own data there
    window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname + window.location.search + (hash ? `#${hash}` : "")
    );
}
