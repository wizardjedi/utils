// Regenerates src/examples.json from the js-smpp test fixtures.
// Usage: npm run examples [-- path/to/js-smpp]
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.argv[2] ?? "../js-smpp");
const fixturesDir = join(root, "test", "fixtures");

const groups = [];

for (const file of readdirSync(fixturesDir).filter((f) => f.endsWith(".json")).sort()) {
    const { cases } = JSON.parse(readFileSync(join(fixturesDir, file), "utf8"));

    // layout.json describes the PDU layout and holds no packets
    if (!Array.isArray(cases) || cases.length === 0) {
        continue;
    }

    groups.push({
        command: cases[0].command,
        items: cases.map(({ name, description, hex }) => ({
            name: name.slice(name.indexOf("/") + 1),
            description,
            hex,
        })),
    });
}

writeFileSync(new URL("../src/examples.json", import.meta.url), JSON.stringify(groups, null, 1) + "\n");

console.log(`${groups.length} commands, ${groups.reduce((n, g) => n + g.items.length, 0)} examples`);
