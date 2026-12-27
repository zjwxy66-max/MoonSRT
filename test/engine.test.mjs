import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { scan, transform } from '../dist/engine.mjs';

const decimal = n => String(n).padStart(2, '0');
function clock(n) {
  return [Math.floor(n / 3600000), Math.floor(n / 60000) % 60, Math.floor(n / 1000) % 60]
    .map(decimal).join(':') + ',' + String(n % 1000).padStart(3, '0');
}

test('release ESM processes 10,000 cues and exposes offsets usable by JavaScript slice', () => {
  const lines = [];
  const expected = [];
  for (let i = 0; i < 10000; ++i) {
    const a = i * 900;
    const b = a + (i % 2 === 0 ? 500 : 200);
    const raw = i % 3 === 0 ? [b, a] : [a, b];
    const s = '0' + i + '\r\n';
    const e = ' X1:79\r\n录音🎧 ' + i + ' <i>“A”</i>\r\n乙：👌\r\n\r\n';
    lines.push(s + raw.map(clock).join(' --> ') + e);
    expected.push(s + [a, Math.max(a + 400, b)].map(clock).join(' --> ') + e);
  }
  const source = '\uFEFF' + lines.join('');
  const { cues, issues } = JSON.parse(scan(source));
  assert.deepEqual(issues, []);
  assert.equal(cues.length, 10000);
  for (const cue of cues) {
    assert.equal(source.slice(cue.start_at, cue.start_at + 12), clock(cue.start_ms));
    assert.equal(source.slice(cue.end_at, cue.end_at + 12), clock(cue.end_ms));
  }
  const result = JSON.parse(transform(source, 400, 40, 0, 200));
  assert.equal(result.ok, true);
  assert.equal(result.total, 10000);
  assert.equal(result.changed, 6667);
  assert.equal(result.max_drift_ms, 200);
  assert.ok(result.output === '\uFEFF' + expected.join(''));
  const repeated = JSON.parse(transform(result.output, 400, 40, 0, 0));
  assert.equal(repeated.ok, true);
  assert.equal(repeated.changed, 0);
  assert.ok(repeated.output === result.output);
});

test('ESM rejects ambiguous, malformed, or out-of-range blocks without a partial plan', () => {
  const first = '\uFEFF1\n00:00:01,000 --> 00:00:00,000\n“🎵” \\<i>文字</i>';
  for (const [tail, reason] of [
    ['\n2\n00:00:02,000 --> 00:00:03,000\n乙', 'missing_separator'],
    ['\n\n2\n00:00:02,000 --> 00:00:03,000', 'missing_text'],
    ['\n\nx\n00:00:02,000 --> 00:00:03,000\n乙', 'bad_index'],
    ['\n\n2\n00:00:02,000 --> 00:00:0🚫,000\n乙', 'bad_time'],
    ['\n\n2\n99:59:59,999 --> 99:59:59,999\n乙', 'range'],
  ]) {
    const input = first + tail;
    const r = JSON.parse(transform(input, 400, 40, 0, 2000));
    assert.equal(r.ok, false);
    assert.equal(r.issues[0].code, reason);
    assert.equal(r.changed, 0);
    assert.equal(r.output, input);
    assert.deepEqual(r.edits, []);
  }
});
