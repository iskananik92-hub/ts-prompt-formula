// One-Shot TypeScript Prompt Formula — make.fun entry.
// Writes the reusable prompt formula to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the harness sets it).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA = `You are a senior TypeScript engineer. Build [APP]: [FEATURES]. Stack: [STACK].
Rules, all non-negotiable: strict mode on; no \`any\`, no \`as\`, no \`@ts-ignore\`, no non-null assertions; every function, parameter and return typed; every error path returns a typed Result or throws a named error — never swallow errors, never leave a TODO, stub or placeholder.
Tests: write a failing test for each feature and edge case first; all tests must pass.
Gate: run \`npm run build\`, \`npm run lint\` and \`npm run test\`; fix every error — never relax the config to pass.
Verify before you call it shipped: run the app against [ACCEPTANCE], list each check with pass/fail, and paste the exact commands and their output. Done means build, lint, tests and acceptance all pass with zero errors. If a requirement is ambiguous, pick the safest reading and say so.
Variant: for a library, also export a typed public API with one working example.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate: the scorer only judges UTF-8 text of 1 to 1000 characters.
// Fail loudly instead of ever writing an invalid entry.
if (FORMULA.length < 1 || FORMULA.length > 1000 || FORMULA.trim().length === 0) {
  console.error(`entry.txt would be ${FORMULA.length} chars — outside the 1-1000 gate`);
  process.exit(1);
}
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
console.log(`wrote entry.txt (${FORMULA.length} chars)`);
