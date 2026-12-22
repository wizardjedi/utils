import type { ReactNode } from "react";
import type { LanguageId } from "./codegen";

interface Syntax {
    comment: string;
    number: string;
    variable?: string;
    keywords: readonly string[];
    types: readonly string[];
}

const C_NUMBER = String.raw`\b0[xX][0-9a-fA-F]+\b|\b\d+\b`;

const SYNTAX: Record<LanguageId, Syntax> = {
    java: { comment: String.raw`//.*`, number: C_NUMBER, keywords: ["new"], types: ["byte"] },
    javascript: { comment: String.raw`//.*`, number: C_NUMBER, keywords: ["const", "new"], types: ["Uint8Array"] },
    typescript: { comment: String.raw`//.*`, number: C_NUMBER, keywords: ["const", "new"], types: ["Uint8Array"] },
    go: { comment: String.raw`//.*`, number: C_NUMBER, keywords: [], types: ["byte"] },
    python: { comment: String.raw`#.*`, number: C_NUMBER, keywords: [], types: ["bytes"] },
    php: {
        comment: String.raw`//.*|#.*`,
        number: C_NUMBER,
        variable: String.raw`\$\w+`,
        keywords: ["pack"],
        types: [],
    },
    erlang: {
        comment: String.raw`%.*`,
        number: String.raw`\b\d+#[0-9a-zA-Z]+\b|\b\d+\b`,
        variable: String.raw`\b[A-Z_]\w*`,
        keywords: [],
        types: [],
    },
};

const STRING = String.raw`"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'`;

const patterns = new Map<LanguageId, RegExp>();

function patternOf(language: LanguageId): RegExp {
    let pattern = patterns.get(language);

    if (!pattern) {
        const syntax = SYNTAX[language];

        pattern = new RegExp(
            [
                `(?<comment>${syntax.comment})`,
                `(?<string>${STRING})`,
                `(?<number>${syntax.number})`,
                syntax.variable ? `(?<variable>${syntax.variable})` : "",
                String.raw`(?<word>\b[A-Za-z_]\w*\b)`,
                String.raw`(?<tag><\?php)`,
            ]
                .filter(Boolean)
                .join("|"),
            "g"
        );
        patterns.set(language, pattern);
    }

    return pattern;
}

/** Small tokenizer for the generated snippets only: comments, strings, numbers, variables, keywords and types. */
export function highlight(code: string, language: LanguageId): ReactNode[] {
    const syntax = SYNTAX[language];
    const nodes: ReactNode[] = [];
    let last = 0;

    for (const match of code.matchAll(patternOf(language))) {
        const groups = match.groups ?? {};
        let kind: string | undefined;

        if (groups.comment !== undefined) kind = "comment";
        else if (groups.string !== undefined) kind = "string";
        else if (groups.number !== undefined) kind = "number";
        else if (groups.variable !== undefined) kind = "variable";
        else if (groups.tag !== undefined) kind = "keyword";
        else if (syntax.keywords.includes(match[0])) kind = "keyword";
        else if (syntax.types.includes(match[0])) kind = "type";

        if (kind === undefined) {
            continue;
        }

        if (match.index > last) {
            nodes.push(code.slice(last, match.index));
        }

        nodes.push(
            <span key={match.index} className={`hl-${kind}`}>
                {match[0]}
            </span>
        );
        last = match.index + match[0].length;
    }

    nodes.push(code.slice(last));

    return nodes;
}
