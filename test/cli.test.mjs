import { strict as assert } from 'node:assert';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dialogue = join(root, 'examples/dialogue.srt');
const malformed = join(root, 'examples/malformed.srt');
const golden = readFileSync(join(root, 'examples/repaired.srt'));

function run(expected, ...args) {
  const result = spawnSync(process.execPath, ['bin/moonsrt.mjs', ...args, '--json'], {
    cwd: root, encoding: 'utf8', shell: false, timeout: 12000,
  });
  assert.equal(result.error, undefined);
  assert.equal(result.status, expected, result.stdout + result.stderr);
  assert.equal(result.stderr, '');
  return JSON.parse(result.stdout);
}

function files(t) {
  const dir = mkdtempSync(join(tmpdir(), 'moonsrt-'));
  const src = join(dir, '原件 1.srt');
  const dest = join(dir, '副本 2.srt');
  t.after(() => {
    for (const name of [src, dest]) if (existsSync(name)) unlinkSync(name);
    rmdirSync(dir);
  });
  return { src, dest };
}

test('check returns pending status and excludes speech from machine output', () => {
  const report = run(1, 'check', dialogue);
  assert.equal(report.total, 4);
  assert.deepEqual(report.edits.map(e => e.id), ['007', '008', '011']);
  assert.equal(report.max_drift_ms, 420);
  assert.equal(report.saved, false);
  assert.ok(!('output' in report));
  assert.doesNotMatch(JSON.stringify(report), /录音棚|听得见|场记/);
});

test('fix writes a distinct copy, recheck is clean, existing paths are protected', t => {
  const { src, dest } = files(t);
  const original = readFileSync(dialogue);
  writeFileSync(src, original);
  const report = run(0, 'fix', src, '--out', dest);
  assert.equal(report.saved, true);
  assert.deepEqual(readFileSync(dest), golden);
  assert.equal(run(0, 'check', dest).changed, 0);
  for (const path of [src, dest]) {
    const blocked = run(2, 'fix', src, '--out', path, '--shift-ms', '100');
    assert.equal(blocked.saved, false);
    assert.match(blocked.error, /already exists/);
  }
  assert.deepEqual(readFileSync(src), original);
  assert.deepEqual(readFileSync(dest), golden);
});

test('reject the whole file on a malformed later cue, drift over budget, invalid UTF-8 or invalid arguments', t => {
  const { src, dest } = files(t);
  writeFileSync(src, Uint8Array.of(0xc3, 0x28));
  const malformedReport = run(2, 'fix', malformed, '--out', dest);
  assert.deepEqual(malformedReport.issues, [{ line: 6, code: 'bad_time' }]);
  const drift = run(2, 'fix', dialogue, '--out', dest, '--max-drift-ms', '419');
  assert.equal(drift.issues[0].code, 'drift_limit');
  assert.equal(drift.edits.length, 0);
  assert.match(run(2, 'fix', src, '--out', dest).error, /UTF-8/);
  for (const args of [
    ['--min-ms', '4.1'], ['--shift-ms', '4294967296'], ['--max-drift-ms', '-2'],
    ['--gap-ms', '2', '--gap-ms', '0'], ['--other'], ['--gap-ms'],
  ]) {
    assert.equal(run(2, 'fix', dialogue, '--out', dest, ...args).saved, false);
  }
  assert.ok(!existsSync(dest));
});

test('a byte comparison preserves BOM, CRLF, emoji, both decimal separators and position tags', t => {
  const { src, dest } = files(t);
  const raw = '\uFEFF0001\r\n\t00:00:01.000\t--> 00:00:01,350 X1:45  \r\n甲：🎤\r\n  [环境音]  ';
  const want = raw.replace('01.000', '00.900').replace('01,350', '01,250');
  writeFileSync(src, raw);
  const report = run(0, 'fix', src, '--min-ms', '350', '--shift-ms', '-100', '--out', dest);
  assert.equal(report.max_drift_ms, 0);
  assert.deepEqual(readFileSync(dest), Buffer.from(want));
  assert.deepEqual(readFileSync(src), Buffer.from(raw));
});
