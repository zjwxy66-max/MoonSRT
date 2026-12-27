#!/usr/bin/env node
// File adapter only. All subtitle parsing and timing decisions run in MoonBit.
import { readFileSync, writeFileSync } from 'node:fs';
import { transform } from '../dist/engine.mjs';

const help = `MoonSRT • Preserve dialogue and repair timing locally

  node bin/moonsrt.mjs check INPUT.srt [options]
  node bin/moonsrt.mjs fix INPUT.srt --out NEW.srt [options]

  --min-ms          1..3600000       minimum duration, default 400
  --gap-ms          0..3600000       gap between cues, default 40
  --shift-ms        signed integer   shift all cues before repair, default 0
  --max-drift-ms    -1 or above      limit extra movement, default 2000
  --json                              machine report without spoken text
  --help                              print this message

The source must be UTF-8. An existing destination is never replaced.
Exit 0 = clean or saved. Exit 1 = proposed changes. Exit 2 = refused or error.`;

const settings = new Map([
  ['--min-ms', [400, 1, 3600000]],
  ['--gap-ms', [40, 0, 3600000]],
  ['--shift-ms', [0, -359999999, 359999999]],
  ['--max-drift-ms', [2000, -1, 359999999]],
]);
const args = process.argv.slice(2);
const machine = args.slice(2).includes('--json');

function parse() {
  const [action, file, ...rest] = args;
  if (!['check', 'fix'].includes(action) || !file) throw Error('Expected check or fix and an input file. See --help.');
  const values = new Map();
  for (let i = 0; i < rest.length; i++) {
    const flag = rest[i];
    if (values.has(flag)) throw Error('Repeated option: ' + flag);
    if (flag === '--json') {
      values.set(flag, true);
      continue;
    }
    if (!settings.has(flag) && flag !== '--out') throw Error('Unknown option. See --help.');
    const word = rest[++i];
    if (!word || word.startsWith('--')) throw Error('Missing value for ' + flag);
    if (flag === '--out') {
      values.set(flag, word);
      continue;
    }
    const [, lo, hi] = settings.get(flag);
    const n = Number(word);
    if (!/^[+-]?\d+$/.test(word) || !Number.isSafeInteger(n) || n < lo || n > hi) {
      throw Error('Out of range or malformed: ' + flag);
    }
    values.set(flag, n);
  }
  if ((action === 'fix') !== values.has('--out')) throw Error('Only fix takes --out and it requires a new destination.');
  const opts = Array.from(settings, ([key, [def]]) => values.get(key) ?? def);
  return { action, file, dest: values.get('--out'), opts };
}

function run() {
  if (args.length === 1 && ['-h', '--help'].includes(args[0])) {
    console.log(help);
    return 0;
  }
  const { action, file, dest, opts } = parse();
  const bytes = readFileSync(file);
  let raw;
  try {
    // ignoreBOM=true means the decoded string includes an existing BOM.
    raw = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(bytes);
  } catch {
    throw Error('Invalid UTF-8. Convert a copy to UTF-8 first.');
  }
  const { output, ...report } = JSON.parse(transform(raw, ...opts));
  const saved = action === 'fix' && report.ok;
  if (saved) writeFileSync(dest, output, { encoding: 'utf8', flag: 'wx' });
  if (machine) {
    console.log(JSON.stringify({ ...report, saved }, null, 2));
  } else {
    console.log([saved ? 'Saved' : report.ok ? 'Checked' : 'Refused',
      report.total + ' cues', report.changed + ' changes',
      report.max_drift_ms + ' ms max drift'].join(' · '));
    for (const issue of report.issues) console.log('Line ' + issue.line + '  ' + issue.code);
    for (const e of report.edits) {
      console.log('Line ' + e.line + '  #' + e.id + '  ' +
        e.before_start + '–' + e.before_end + '  →  ' + e.after_start + '–' + e.after_end +
        ' ms  ' + e.reasons.join(', '));
    }
  }
  return !report.ok ? 2 : saved || !report.changed ? 0 : 1;
}

try {
  process.exitCode = run();
} catch (e) {
  const error = e.code === 'EEXIST' ? 'Output already exists. Pick a new file.' :
    e.code ? 'File operation failed (' + e.code + ').' : e.message;
  if (machine) console.log(JSON.stringify({ ok: false, saved: false, error }));
  else console.error(error);
  process.exitCode = 2;
}
