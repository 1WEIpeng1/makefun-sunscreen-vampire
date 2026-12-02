// Sell Sunscreen to a Vampire — make.fun entry
// Writes one short line to /output/entry.txt: the pitch that sells sunscreen
// to a vampire. The hook is the vampire's own vanity: without SPF 100 the sun
// leaves a very public, very sparkly sunburn that takes an eternity to explain.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "SPF 100: the only thing standing between you and a very public, very sparkly sunburn — buy it, or spend eternity explaining the glitter.";
const MAX_CHARS = 199;
// Safety margin: keep the line at least 5 characters under the gate cap,
// so a recount by the sealed scorer can never push it over.
const SAFE_MAX_CHARS = MAX_CHARS - 5;

const length = [...LINE].length;
if (length < 1 || length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${length}`);
}
if (length > SAFE_MAX_CHARS) {
  throw new Error(
    `entry is ${length} characters, over the ${SAFE_MAX_CHARS}-character safety margin (cap ${MAX_CHARS})`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${length} characters)`);
