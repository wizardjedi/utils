export type LanguageId = "java" | "javascript" | "typescript" | "go" | "python" | "php" | "erlang";

export interface Language {
    id: LanguageId;
    title: string;
    generate: (bytes: Uint8Array) => string;
}

const BYTES_PER_LINE = 12;

const hex = (byte: number, prefix = "0x"): string => prefix + byte.toString(16).padStart(2, "0");

/** Splits the bytes into lines of BYTES_PER_LINE items, each item rendered by `item`. */
function lines(bytes: Uint8Array, item: (byte: number) => string, indent: string, trailingComma = false): string {
    const out: string[] = [];

    for (let i = 0; i < bytes.length; i += BYTES_PER_LINE) {
        const row = Array.from(bytes.subarray(i, i + BYTES_PER_LINE), item).join(", ");
        const last = i + BYTES_PER_LINE >= bytes.length;

        out.push(indent + row + (trailingComma || !last ? "," : ""));
    }

    return out.join("\n");
}

const count = (bytes: Uint8Array): string => `${bytes.length} ${bytes.length === 1 ? "byte" : "bytes"}`;

export const LANGUAGES: readonly Language[] = [
    {
        id: "java",
        title: "Java",
        generate: (bytes) =>
            `// ${count(bytes)}\nbyte[] data = new byte[] {\n${lines(bytes, (b) => `(byte) ${hex(b)}`, "    ")}\n};`,
    },
    {
        id: "javascript",
        title: "JavaScript",
        generate: (bytes) =>
            `// ${count(bytes)}\nconst data = new Uint8Array([\n${lines(bytes, (b) => hex(b), "  ")}\n]);`,
    },
    {
        id: "typescript",
        title: "TypeScript",
        generate: (bytes) =>
            `// ${count(bytes)}\nconst data: Uint8Array = new Uint8Array([\n${lines(bytes, (b) => hex(b), "  ")}\n]);`,
    },
    {
        id: "go",
        title: "Go",
        generate: (bytes) => `// ${count(bytes)}\ndata := []byte{\n${lines(bytes, (b) => hex(b), "\t", true)}\n}`,
    },
    {
        id: "python",
        title: "Python",
        generate: (bytes) => `# ${count(bytes)}\ndata = bytes([\n${lines(bytes, (b) => hex(b), "    ")}\n])`,
    },
    {
        id: "php",
        title: "PHP",
        generate: (bytes) =>
            `<?php\n// ${count(bytes)}\n$data = pack('C*',\n${lines(bytes, (b) => hex(b), "    ")}\n);`,
    },
    {
        id: "erlang",
        title: "Erlang",
        generate: (bytes) => `%% ${count(bytes)}\nData = <<\n${lines(bytes, (b) => hex(b, "16#"), "    ")}\n>>.`,
    },
];
