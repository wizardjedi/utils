const HEX_SYMBOLS = "0123456789ABCDEF";

export const isPrint = (val: number): boolean => val > 0x20 && val < 0x7f;

export const halfByteToHex = (val: number): string => HEX_SYMBOLS.charAt(val & 0xf);

export const byteToHex = (val: number): string =>
    halfByteToHex(val >> 4) + halfByteToHex(val & 0xf);

export const intToHex = (val: number): string =>
    val > 255 ? intToHex(val >> 8) + byteToHex(val & 0xff) : byteToHex(val);

export const stringToHex = (s: string): string =>
    Array.from({ length: s.length }, (_, i) => intToHex(s.charCodeAt(i))).join("");

export const hexToIntArray = (hexString: string): number[] => {
    const upper = hexString.toUpperCase();
    const result: number[] = [];

    for (let i = 0; i + 1 < upper.length; i += 2) {
        result.push(
            (HEX_SYMBOLS.indexOf(upper.charAt(i)) << 4) | HEX_SYMBOLS.indexOf(upper.charAt(i + 1))
        );
    }

    return result;
};

export const intArrayToString = (intArray: number[]): string =>
    intArray.map((code) => String.fromCharCode(code)).join("");

/** Drops everything that is not a hex digit. */
export const cleanupHex = (hexString: string | null | undefined): string =>
    (hexString ?? "").replace(/[^0-9a-fA-F]/g, "");

export const GSM0338 = {
    basicSet: "@£$¥èéùìòÇ\rØø\nÅåΔ_ΦΓΛΩΠΨΣΘΞ@ÆæßÉ !\"#¤%&'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà",
    extendedSet: "|^€{}[~]\\",
    escCharacter: 0x1b,
    isCharRepresentable(character: string): boolean {
        return this.basicSet.includes(character) || this.extendedSet.includes(character);
    },
};
