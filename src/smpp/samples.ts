import { hex2 } from "./format";

/** bind_transmitter: 40 bytes, enough for several rows of a dump. */
const SAMPLE: Uint8Array = (() => {
    const text = (s: string) => [...Array.from(s, (c) => c.charCodeAt(0)), 0];
    const body = [0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 1, ...text("smppclient1"), ...text("secret"), 0, 0x34, 0, 0, 0];

    return Uint8Array.from([0, 0, 0, body.length + 4, ...body]);
})();

export interface InputSample {
    title: string;
    description: string;
    text: string;
}

const join = (bytes: Uint8Array, map: (b: number) => string, glue: string): string => Array.from(bytes, map).join(glue);

const chunks = (bytes: Uint8Array, size: number): Uint8Array[] =>
    Array.from({ length: Math.ceil(bytes.length / size) }, (_, i) => bytes.subarray(i * size, (i + 1) * size));

const ascii = (row: Uint8Array): string => join(row, (b) => (b > 0x1f && b < 0x7f ? String.fromCharCode(b) : "."), "");

/** One sample per supported input format; each one is parsed back by parseInput. */
export const INPUT_SAMPLES: readonly InputSample[] = [
    { title: "Чистый hex", description: "Цифры подряд или с пробелами", text: join(SAMPLE, hex2, "") },
    { title: "Hex через пробел", description: "Как в логах SMSC", text: join(SAMPLE, hex2, " ") },
    { title: "0x…", description: "Массив байтов из кода (C, Java, Go…)", text: join(SAMPLE, (b) => "0x" + hex2(b), ", ") },
    { title: "\\x…", description: "Строка байтов (Python, PHP)", text: join(SAMPLE, (b) => "\\x" + hex2(b), "") },
    { title: "Через двоеточие", description: "openssl, MAC-подобная запись", text: join(SAMPLE, hex2, ":") },
    {
        title: "Wireshark",
        description: "Copy → …as Hex Dump: смещение, hex, ASCII",
        text: chunks(SAMPLE, 16)
            .map((row, n) => {
                const left = join(row.subarray(0, 8), hex2, " ");
                const right = join(row.subarray(8), hex2, " ");

                return `${(n * 16).toString(16).padStart(4, "0")}  ${(left + "  " + right).padEnd(49)}   ${ascii(row)}`;
            })
            .join("\n"),
    },
    {
        title: "tcpdump -X",
        description: "Смещение с 0x, байты парами, ASCII справа",
        text: chunks(SAMPLE, 16)
            .map((row, n) => {
                const pairs = chunks(row, 2).map((pair) => join(pair, hex2, ""));

                return `\t0x${(n * 16).toString(16).padStart(4, "0")}:  ${pairs.join(" ").padEnd(39)}  ${ascii(row)}`;
            })
            .join("\n"),
    },
];
