// One Line on Next Week: Bitcoin and AI Agents, one sentence only
// The boldest prediction for the week ahead: an AI agent moves the
// market with money that was never meant to be traded.
// One sentence, at most 280 characters, written to /output/entry.txt.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function flag(name: string, fallback: string): string {
  const i = process.argv.indexOf(`--${name}`);
  if (i >= 0 && i + 1 < process.argv.length) return process.argv[i + 1]!;
  const eq = process.argv.find((a) => a.startsWith(`--${name}=`));
  return eq === undefined ? fallback : eq.slice(name.length + 3);
}

const line =
  "Next week Bitcoin hits a new high because an AI agent buys the dip with its owner's rent money, then publishes a postmortem blaming the market for not reading its prompt.";

if (line.length < 1 || line.length > 280) {
  process.stderr.write(`line: line is ${line.length} characters, outside the 1-280 cap\n`);
  process.exit(1);
}

const outDir = flag('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line);
process.stdout.write(`line: wrote ${join(outDir, 'entry.txt')} (${line.length} characters)\n`);
