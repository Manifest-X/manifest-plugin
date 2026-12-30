#!/usr/bin/env node
// Fails when skills/ or commands/ differ from what Manifest-MCP's build-plugin.mjs generated,
// or when the README's package pins differ from theirs.
// Edit the source in Manifest-MCP claude-payload/, then run: node scripts/build-plugin.mjs <this checkout>
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const manifestPath = join(root, 'scripts/generated.json');
if (!existsSync(manifestPath)) { console.error('scripts/generated.json is missing: regenerate with build-plugin.mjs'); process.exit(1); }
const { files } = JSON.parse(readFileSync(manifestPath, 'utf8'));
const walk = (dir) => !existsSync(dir) ? [] : readdirSync(dir).filter((n) => !n.startsWith('.')).flatMap((n) => {
  const p = join(dir, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});
const have = new Map(['skills', 'commands'].flatMap((d) => walk(join(root, d))).map((p) => [relative(root, p).split('\\').join('/'), p]));
const problems = [];
for (const [rel, hash] of Object.entries(files)) {
  if (!have.has(rel)) problems.push(`missing  ${rel}`);
  else if (createHash('sha256').update(readFileSync(have.get(rel), 'utf8')).digest('hex') !== hash) problems.push(`edited   ${rel}`);
}
for (const rel of have.keys()) if (!(rel in files)) problems.push(`extra    ${rel}`);
if (problems.length) {
  console.error(`skills/ and commands/ are generated from Manifest-MCP claude-payload/. Make these changes there and regenerate:\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
// README pins
const PIN = /(?<![\w@/.-])(mnfst-[a-z]+)@(\d+\.\d+\.\d+)/g;
const pinsIn = (text) => new Set([...text.matchAll(PIN)].map((m) => `${m[1]}@${m[2]}`));
const used = new Set([...have.values()].flatMap((p) => [...pinsIn(readFileSync(p, 'utf8'))]));
const listed = pinsIn(readFileSync(join(root, 'README.md'), 'utf8'));
const drift = [...[...listed].filter((p) => !used.has(p)).map((p) => `README only              ${p}`), ...[...used].filter((p) => !listed.has(p)).map((p) => `skills or commands only  ${p}`)];
if (drift.length) {
  console.error(`README.md names different package versions than skills/ and commands/. Fix README.md, or run in Manifest-MCP: pnpm plugin:pins --plugin <this checkout>\n  ${drift.join('\n  ')}`);
  process.exit(1);
}
console.log(`skills/ and commands/ match the generated build (${Object.keys(files).length} files)`);
