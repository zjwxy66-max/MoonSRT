// Optional end-to-end test. Requires Playwright and a Chromium binary.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs');
const { spawnSync } = require('node:child_process');
const os = require('node:os');

async function verify(browser, html) {
  const page = await browser.newPage({ acceptDownloads: true, viewport: {width:1320,height:920} });
  const errors = [], remote = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', req => { if (/^https?:/.test(req.url())) remote.push(req.url()); });
  page.setDefaultTimeout(6000);
  await page.context().setOffline(true);
  await page.goto(pathToFileURL(html).href);
  const text = id => page.locator('#'+id).innerText();
  const on = id => page.locator('#'+id).isEnabled();
  const click = id => page.locator('#'+id).click();
  const fill = (id,value) => page.locator('#'+id).fill(String(value));
  const upload = async (buffer, name = '摄影.srt') => {
    if (typeof buffer === 'string') buffer = Buffer.from(buffer);
    await page.locator('#file').setInputFiles({name,buffer,mimeType:'text/plain'});
    await page.waitForFunction(() => document.getElementById('state').textContent !== '读取文件');
  };
  const download = async id => {
    const [download] = await Promise.all([page.waitForEvent('download'),click(id)]);
    return [download.suggestedFilename(),fs.readFileSync(await download.path())];
  };
  assert.equal(await text('total'),'5');
  assert.equal(await text('changed'),'3');
  await click('only');
  assert.equal(await page.locator('.cue').count(),3);
  await click('clear');
  assert.equal(await on('save'),false);
  const src = '\uFEFF007\r\n00:00:01.000 --> 00:00:00,300 X1:4\r\n甲：<i>🎬</i>\r\n<script>throw 1</script>\r\n\r\n008\n00:00:00,500 --> 00:00:01,200\n乙：好\n';
  const out = src.replace('01.000 --> 00:00:00,300','00.300 --> 00:00:01,000').replace('00,500 --> 00:00:01,200','01,040 --> 00:00:01,740');
  await upload(src);
  assert.equal(await text('changed'),'2');
  assert.ok((await text('meta')).includes('BOM'));
  assert.equal(await page.locator('.dialogue script,.dialogue i').count(),0);
  await click('editor');
  await click('apply'); // Unchanged textarea must not normalize the source.
  const [name,content] = await download('save');
  assert.equal(name,'摄影.fixed.srt');
  assert.deepEqual(content,Buffer.from(out));
  const [reportName,report] = await download('json');
  assert.equal(reportName,'摄影.report.json');
  assert.ok(!report.toString().includes('甲'));
  assert.equal(JSON.parse(report).max_drift_ms,540);
  await fill('cap',539);
  assert.equal(await on('save'),false);
  assert.equal(await on('json'),true);
  assert.deepEqual(JSON.parse((await download('json'))[1]).edits,[]);
  await click('unlimited');
  assert.equal(await on('save'),true);
  await fill('min','0');
  assert.equal(await on('json'),false);
  await click('reset');
  await upload(out);
  assert.equal(await text('changed'),'0');
  await fill('shift',100);
  assert.equal(await text('changed'),'2');
  await click('reset');
  await upload(Buffer.from([255,254,70,0]));
  assert.equal(await on('save'),false);
  assert.match(await text('notice'), /UTF-8/);
  await upload(Buffer.alloc(5000001));
  assert.equal(await on('save'),false);
  await upload('1\nBAD TIME\n独白');
  assert.equal(await on('save'),false);
  await page.locator('#notice button').first().click();
  assert.equal(await page.locator('#raw').evaluate(x=>x.value.slice(x.selectionStart,x.selectionEnd)),'BAD TIME');
  await fill('raw','1\n00:00:00,000 --> 00:00:01,000\n你好');
  await click('apply');
  assert.equal(await text('changed'),'0');
  await click('clear');
  await page.evaluate(() => {
    const dt = new DataTransfer();
    dt.items.add(new File(['1\n00:00:01,000 --> 00:00:02,000\n拖入测试'], '示例.srt'));
    document.getElementById('drop').dispatchEvent(new DragEvent('drop', { bubbles:true, dataTransfer:dt }));
  });
  await page.waitForFunction(() => document.getElementById('total').textContent === '1');
  assert.match(await text('list'),/拖入测试/);
  const many = Array.from({length:61},(_,i) => (i+1)+'\n00:00:'+String(i%60).padStart(2,'0')+',000 --> 00:00:'+String(i%60).padStart(2,'0')+',450\n'+String(i).repeat(50)).join('\n\n');
  await click('unlimited');
  await upload(many);
  assert.equal(await page.locator('.cue').count(),30);
  await click('next');
  await click('next');
  assert.equal(await page.locator('.cue').count(),1);
  await click('prev');
  for (const width of [320,360,390,580,600,780,800,980,1300]) {
    await page.setViewportSize({width,height:844});
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'overflow at ' + width);
  }
  assert.deepEqual(errors,[]);
  assert.deepEqual(remote,[]);
  console.log('Offline Chromium checks passed. Byte-preserving SRT, reports, blocking errors, paste, drop, paging, nine viewport widths, zero network requests.');
}
(async()=>{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'moonsrt-web-'));
  let browser;
  try {
    const file = path.join(dir,'page.html');
    const cmd = spawnSync(process.execPath,[path.join(__dirname,'build.cjs'),file],{encoding:'utf8'});
    assert.equal(cmd.status,0,cmd.stderr);
    browser = await chromium.launch({headless:true,executablePath:process.env.BROWSER_PATH || undefined});
    await verify(browser,file);
  } finally {
    if (browser) await browser.close();
    fs.rmSync(dir,{recursive:true,force:true});
  }
})().catch(err=>{console.error(err);process.exitCode=1;});