const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const os = require('node:os');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const build = require('../web/build.cjs');

test('bundle is offline, carries its licenses, and uses the committed engine', () => {
  const html = build();
  assert.equal(build(), html);
  assert.doesNotMatch(html, /\r\n|<(?:script|link)\b[^>]*(?:src|href)="(?!data:)/i);
  assert.match(html, /connect-src 'none'/);
  assert.match(html, /MIT License/);
  assert.match(html, /Apache License/);
  const js = html.split('<script type="module">')[1].split('</script>')[0];
  const core = js.split('const $ = id => document.getElementById(id);')[0];
  const api = vm.runInNewContext(core + '\n({transform,scan})', {}, {timeout:3000});
  const fixture = name => fs.readFileSync(path.join(__dirname, '..', 'examples', name + '.srt'), 'utf8');
  const text = fixture('dialogue');
  const scanned = JSON.parse(api.scan(text));
  assert.equal(scanned.cues.length, 4);
  const result = JSON.parse(api.transform(text, 400, 40, 0, 2000));
  assert.equal(result.max_drift_ms, 420);
  assert.equal(result.output, fixture('repaired'));
  assert.equal(JSON.parse(api.transform(text, 400, 40, 0, 419)).ok, false);
});

test('bundler allows rebuilding its own copy, refuses unrelated paths', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'moonsrt-bundle-'));
  t.after(() => fs.rmSync(dir, { recursive:true, force:true }));
  const bundle = path.join(dir, 'standalone.html');
  const run = file => spawnSync(process.execPath, [path.join(__dirname, '..', 'web', 'build.cjs'), file], { encoding:'utf8' });
  assert.equal(run(bundle).status, 0);
  const first = fs.readFileSync(bundle);
  assert.equal(run(bundle).status, 0);
  assert.deepEqual(fs.readFileSync(bundle), first);
  fs.writeFileSync(bundle, 'KEEP');
  assert.notEqual(run(bundle).status, 0);
  assert.equal(fs.readFileSync(bundle, 'utf8'), 'KEEP');
  assert.notEqual(run(path.join(dir,'bad.srt')).status, 0);
});