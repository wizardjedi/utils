// Regenerates src/examples.json from the js-smpp test fixtures.
// Usage: npm run examples [-- path/to/js-smpp]
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.argv[2] ?? "../js-smpp");
const fixturesDir = join(root, "test", "fixtures");

// Most used commands first, in this order; everything else follows alphabetically.
// BIND_* requests come before their responses, and transceiver before transmitter before receiver.
const COMMAND_ORDER = [
    "SUBMIT_SM",
    "SUBMIT_SM_RESP",
    "DELIVER_SM",
    "DELIVER_SM_RESP",
    "BIND_TRANSCEIVER",
    "BIND_TRANSMITTER",
    "BIND_RECEIVER",
    "BIND_TRANSCEIVER_RESP",
    "BIND_TRANSMITTER_RESP",
    "BIND_RECEIVER_RESP",
    "ENQUIRE_LINK",
    "ENQUIRE_LINK_RESP",
    "QUERY_SM",
    "QUERY_SM_RESP",
    "DATA_SM",
    "DATA_SM_RESP",
];

const rank = (command) => {
    const index = COMMAND_ORDER.indexOf(command);

    return index === -1 ? COMMAND_ORDER.length : index;
};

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

groups.sort((a, b) => rank(a.command) - rank(b.command) || a.command.localeCompare(b.command));

writeFileSync(new URL("../src/examples.json", import.meta.url), JSON.stringify(groups, null, 1) + "\n");

console.log(`${groups.length} commands, ${groups.reduce((n, g) => n + g.items.length, 0)} examples`);
