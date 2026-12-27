// Build a portable ESM module from the MoonBit library. No npm packages or downloads.
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const target = resolve(root, process.env.MOONSRT_BUILD_DIR || '_build');
const child = spawnSync('moon', ['build', '--release', '--target', 'js', '--target-dir', target], {
  cwd: root, stdio: 'inherit', shell: false,
});
if (child.error) throw child.error;
if (child.status !== 0) process.exit(child.status || 1);
const compiled = readFileSync(join(target, 'js', 'release', 'build', 'moonsrt.js'), 'utf8');
if (!/export\s*\{[^}]*\btransform\b/.test(compiled) || !/export\s*\{[^}]*\bscan\b/.test(compiled)) {
  throw new Error('Missing public MoonSRT JavaScript exports.');
}
const destination = join(root, 'dist', 'engine.mjs');
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, compiled.replaceAll('\r\n', '\n'), 'utf8');
console.log('Built dist/engine.mjs');
