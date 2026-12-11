// Confession first, deployment excuses second.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const LINE =
  "It works on my machine because my machine has the .env from March, a database named final_v2_REAL, and I only tested it while Priya wasn't watching at 2:13am.";

const rules: Array<[boolean, string]> = [
  [LINE.length <= 200, `line exceeds 200 characters (${LINE.length})`],
  [LINE.length > 0, "line is empty"],
  [LINE === LINE.trim(), "line has leading or trailing whitespace"],
  [!LINE.includes("\n") && !LINE.includes("\r"), "line is not single-line"],
  [!LINE.includes("  "), "line contains a double space"],
  // The excuse must open with the exact phrase it is excusing, and
  // confess at least one concrete difference (the stale .env).
  [LINE.startsWith("It works on my machine"), "line must open with the phrase"],
  [LINE.includes(".env"), "line must name the differing thing"],
];

for (const [ok, message] of rules) {
  if (!ok) throw new Error(message);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR;
if (!dir) throw new Error("MAKEFUN_OUTPUT_DIR is unset");

await mkdir(dir, { recursive: true });
const file = join(dir, "entry.txt");
const bytes = Buffer.from(`${LINE}\n`, "utf8");
await writeFile(file, bytes);

const reread = await readFile(file);
if (!reread.equals(bytes)) {
  throw new Error("entry.txt verification failed: bytes differ");
}

process.stdout.write(LINE + "\n");
