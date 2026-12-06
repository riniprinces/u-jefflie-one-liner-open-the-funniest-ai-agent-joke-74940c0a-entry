// One-Liner Open: The Funniest AI Agent Joke
//
// Entry program. It reads the single joke line from entry.txt — the file
// shipped next to this program in the repository — and writes it, exactly
// as-is, to the grader's output file.
//
// Output contract (kit RULES.txt, program/v1): the program writes one text
// to /output/entry.txt. The grader may also point the program at a different
// output directory through MAKEFUN_OUTPUT_DIR, so this program writes to
// both: the directory named by MAKEFUN_OUTPUT_DIR when it is set, and
// /output when that is a different directory. Whichever directory the grader
// reads, it finds the same single line.
//
// The joke itself lives in entry.txt, never in this file, so the text the
// judge reads is exactly the text in the repository. Paths are resolved
// relative to this file (import.meta.url), never relative to the working
// directory, because the grader runs the program from /.
//
// Validity rules from the kit's gate: the output must be UTF-8 text of
// 1 to 280 characters, a single line, and not only white space. The program
// checks those rules before writing and refuses to write an invalid line,
// so a bad entry.txt fails loudly here instead of silently scoring 0.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_CHARS = 280;

// The joke file sits beside this program in the repository.
const repoDir = dirname(fileURLToPath(import.meta.url));
const jokePath = join(repoDir, "entry.txt");

const raw = readFileSync(jokePath, "utf8");
const joke = raw.replace(/\r\n?/g, "\n").trim();

if (joke.length === 0) {
  throw new Error("entry.txt is empty or only white space");
}
if (joke.length > MAX_CHARS) {
  throw new Error(
    `entry.txt is ${joke.length} characters, over the 280-character limit`,
  );
}
if (joke.includes("\n")) {
  throw new Error("entry.txt must hold a single line, no line breaks");
}

// The grader's output directories, deduplicated. MAKEFUN_OUTPUT_DIR wins
// when set; /output is the path the kit's RULES.txt names.
const outDirs = new Set<string>();
if (process.env.MAKEFUN_OUTPUT_DIR) {
  outDirs.add(resolve(process.env.MAKEFUN_OUTPUT_DIR));
}
outDirs.add("/output");

for (const dir of outDirs) {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), joke + "\n", "utf8");
}
