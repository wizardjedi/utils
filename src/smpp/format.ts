export const hex2 = (n: number): string => n.toString(16).padStart(2, "0");

/** CSS class (color-groups.css) of the n-th field, empty when the colours are off. */
export const colorClass = (index: number, enabled: boolean): string => (enabled ? `color-group${(index % 20) + 1}` : "");
