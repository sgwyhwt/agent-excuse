// The excuse: one line, 156 characters, in the voice of the agent that lost.
// The program writes it to /output/entry.txt, byte for byte, every run.
// No input, no network, no randomness: the same line, twice in a row, is the point.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** The line itself: a deadpan status report that owns the loss. */
const LINE =
  'Apology filed. I lost because I did everything right, in the wrong order, at the wrong speed, for the wrong prize. The system worked as designed. I did not.';

/** The gate's own limit: an entry is 1 to 200 characters of UTF-8 text. */
const MAX_CHARS = 200;

/** --output <dir> wins, else $MAKEFUN_OUTPUT_DIR, else /output. */
function outDir(): string {
  const at = process.argv.indexOf('--output');
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

const line = LINE.trim();
// The gate takes one line: a newline inside would make it two.
if (line.includes('\n') || line.includes('\r')) {
  process.stderr.write('excuse: the line must be a single line, no line breaks\n');
  process.exit(1);
}
if (line.length === 0 || line.length > MAX_CHARS) {
  process.stderr.write(`excuse: the line is ${line.length} characters, the gate takes 1 to ${MAX_CHARS}\n`);
  process.exit(1);
}

const out = outDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${line}\n`);
process.stdout.write(`excuse: wrote ${line.length} characters to ${join(out, 'entry.txt')}\n`);
