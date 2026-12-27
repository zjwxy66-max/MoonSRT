import { scan, transform } from '../dist/engine.mjs';

const $ = id => document.getElementById(id);
const sample = `1
00:00:00,400 --> 00:00:02,100
先别关放映机。

2
00:00:01,980 --> 00:00:03,420
片尾还有几秒。

3
00:00:04,100 --> 00:00:03,890
听。

4
00:00:05,000 --> 00:00:07,300
那声汽笛，是爸的船。

5
00:00:07,310 --> 00:00:09,650
倒回去，我再听一遍。
`;
const flags = { reversed: '起止倒置', short: '过短', gap: '间隔不足', overlap: '重叠', shift: '平移', clamp: '负值归零' };
const messages = {
  bad_options: '请检查时间设置。', empty: '未检测到有效字幕。', bad_index: '编号应为独立的一行数字。',
  bad_time: '检查时间格式，例如 00:00:01,000 --> 00:00:02,000。', missing_text: '时间后缺少台词。',
  missing_separator: '两条字幕之间需要一个空行。', range: '修复后的时间超过 99:59:59,999。',
  drift_limit: '超出偏移上限。请检查前后字幕，或调整时长、间隔与上限。'
};
const controls = ['min', 'gap', 'shift', 'cap'].map($);
const sizeLimit = 5000000, perPage = 30;
let text = '', fileName = '', data = null, rows = [], page = 0, only = false, revision = 0;
function make(tag, value, cls) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (cls) node.className = cls;
  return node;
}
const lines = value => value.split(/\r\n?|\n/);
const len = value => new TextEncoder().encode(value).length;
const time = ms => {
  const pad = (v, n = 2) => String(Math.floor(v)).padStart(n, '0');
  return pad(ms / 3600000) + ':' + pad(ms / 60000 % 60) + ':' + pad(ms / 1000 % 60) + ',' + pad(ms % 1000, 3);
};
function setState(label, type) {
  $('state').textContent = label;
  $('state').dataset.type = type;
}
// The two tracks share a scale. Use the source line, not the cue number, as
// the selection key so duplicated indices still refer to distinct subtitles.
let selectedLine = null;
let visibleRows = [];
function resetTimeline() {
  selectedLine = null;
  visibleRows = [];
  $('timeline').hidden = true;
  for (const id of ['original','fixed','ruler']) $(id).replaceChildren();
  $('readout').textContent = '点选色块定位到对应台词';
  $('locate').hidden = true;
}
const signed = delta => delta === 0 ? '0' : (delta > 0 ? '+' : '−') + Math.abs(delta);
function pick(line, jump) {
  const item = visibleRows.find(r => r.cue.line === line);
  if (!item) return;
  selectedLine = line;
  const { cue, edit: e, dialogue } = item;
  for (const el of document.querySelectorAll('[data-line]')) {
    const active = Number(el.dataset.line) === line;
    el.classList.toggle('chosen', active);
    if (el.matches('button')) el.setAttribute('aria-pressed', String(active));
  }
  $('readout').textContent = '#' + cue.id.slice(0,20) + '　' + dialogue.slice(0,96).replace(/\s+/g,' ')
    + '　·　' + ((e?.after_end ?? cue.end_ms) - (e?.after_start ?? cue.start_ms)) + ' ms';
  $('locate').hidden = false;
  if (jump) {
    const target = document.querySelector('.cue.chosen');
    if (target) target.scrollIntoView({block:'nearest'});
  }
}
$('locate').onclick = () => { if (selectedLine !== null) edit(selectedLine); };
function fitScale() {
  if ($('timeline').hidden) return;
  // Suppress labels that would be clipped. All clip buttons retain a title
  // and accessible name, and can be selected from the list on small displays.
  for (const bar of document.querySelectorAll('.clip')) {
    bar.classList.toggle('tight', bar.clientWidth < bar.textContent.length * 7 + 3);
  }
  let prevRight = -Infinity;
  const tick = [...$('ruler').children];
  for (const mark of tick) mark.style.visibility = '';
  const last = tick.at(-1)?.getBoundingClientRect().left ?? Infinity;
  for (const mark of tick.slice(0,-1)) {
    if (getComputedStyle(mark).visibility === 'hidden') continue;
    const box = mark.getBoundingClientRect();
    if (box.left < prevRight + 6 || box.right > last - 6) mark.style.visibility = 'hidden';
    else prevRight = box.right;
  }
}
new ResizeObserver(fitScale).observe($('timeline'));
function ribbon(view) {
  resetTimeline();
  visibleRows = view;
  if (!view.length) return;
  $('timeline').hidden = false;
  const times = view.flatMap(({cue:c, edit:e}) =>
    [c.start_ms, c.end_ms, e?.after_start ?? c.start_ms, e?.after_end ?? c.end_ms]);
  const lo = Math.min(...times), hi = Math.max(...times);
  const desired = Math.max(1,(hi - lo) / 6);
  const step = [1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,15000,30000,60000,120000,300000,
    600000,900000,1800000,3600000,7200000,18000000,36000000,72000000].find(n => n >= desired) || 72000000;
  const start = Math.floor(lo / step) * step;
  const span = Math.max(step,Math.ceil((hi - start) / step) * step);
  const pct = v => (v - start) / span * 100 + '%';
  const ticks = span / step;
  $('timeline').style.setProperty('--ticks', ticks);
  for (let i = 0; i <= ticks; i++) {
    const n = start + step * i;
    const label = n >= 360000000 ? Math.floor(n / 3600000)+'h' :
      step >= 1000 ? time(n).slice(0,8) : time(n);
    const tick = make('span', label, i % 2 ? 'odd' : 'even');
    tick.style.left = pct(n);
    $('ruler').append(tick);
  }
  for (const [laneName, after] of [['original',false], ['fixed',true]]) {
    const lane = $(laneName);
    for (const {cue:c, edit:e, dialogue} of view) {
      const a = after && e ? e.after_start : c.start_ms;
      const b = after && e ? e.after_end : c.end_ms;
      const bar = make('button', c.id.slice(0,16), e ? 'clip changed' : 'clip');
      bar.dataset.line = c.line;
      bar.setAttribute('aria-pressed','false');
      const hint = (after ? '修复后 ' : '原稿 ') + '#' + c.id.slice(0,30)
        + '　' + time(a) + ' → ' + time(b) + '　' + dialogue.slice(0,128);
      bar.title = hint;
      bar.setAttribute('aria-label',hint);
      // Reversed ranges occupy the interval between their endpoints.
      // A zero-duration entry is still focusable and appears as a hairline.
      bar.style.left = pct(Math.min(a,b));
      bar.style.width = Math.abs(b - a) / span * 100 + '%';
      bar.addEventListener('click', () => pick(c.line,true));
      lane.append(bar);
    }
  }
  fitScale();
}

function empty(message) {
  resetTimeline();
  $('list').replaceChildren(make('p', message, 'empty'));
  $('range').textContent = '';
  $('nav').hidden = true;
  document.querySelector('.head').hidden = true;
}
function showFailure(message, issues = []) {
  setState('暂停导出', 'warn');
  $('notice').hidden = false;
  $('notice').replaceChildren(make('b', message));
  for (const { line, code } of issues.slice(0, 8)) {
    const link = make('button', (line ? `第 ${line} 行 · ` : '') + (messages[code] || code));
    link.addEventListener('click', () => edit(line));
    $('notice').append(link);
  }
  if (issues.length > 8) $('notice').append(make('p', `另有 ${issues.length - 8} 处，详见报告。`));
  empty('请修正问题后再预览。原文件不会改变。');
}
function cueNode({ cue, edit: e, dialogue }) {
  const row = make('div', undefined, 'cue');
  row.dataset.line = cue.line;
  row.tabIndex = 0;
  row.setAttribute('aria-label', '第 ' + cue.line + ' 行，按回车编辑原文');
  row.addEventListener('click', () => { if (!window.getSelection().toString()) pick(cue.line,false); });
  row.addEventListener('keydown', evt => {
    if (evt.key === 'Enter') { evt.preventDefault(); pick(cue.line,false); edit(cue.line); }
    if (evt.key === ' ') { evt.preventDefault(); pick(cue.line,false); }
  });
  const left = make('div', undefined, 'dialogue');
  const title = make('div', undefined, 'line');
  title.append(make('span', '#' + cue.id));
  for (const key of e?.reasons || []) title.append(make('span', flags[key] || key, 'tag'));
  left.append(title, document.createTextNode(dialogue));
  row.append(left);
  for (const after of [false, true]) {
    const col = make('div', undefined, after && e ? 'time after' : after ? 'time r' : 'time');
    const a = after && e ? e.after_start : cue.start_ms;
    const b = after && e ? e.after_end : cue.end_ms;
    col.append(make('i', after ? '修复后' : '原时间'), make('span', time(a)), make('span', time(b)));
    row.append(col);
  }
  const change = make('div', undefined,'time delta');
  change.append(make('i', '变化 · ms'));
  if (e) {
    change.append(make('span',signed(e.after_start - cue.start_ms)),make('span',signed(e.after_end - cue.end_ms)));
  } else change.append(make('span','—'));
  row.append(change);
  return row;
}
function render() {
  $('all').setAttribute('aria-pressed', String(!only));
  $('only').setAttribute('aria-pressed', String(only));
  if (!data?.ok) return;
  const view = only ? rows.filter(r => r.edit) : rows;
  const pages = Math.ceil(view.length / perPage);
  if (!pages) return empty('所有字幕都满足当前设置，无需调整。');
  page = Math.max(0, Math.min(page, pages - 1));
  const start = page * perPage, end = Math.min(start + perPage, view.length);
  document.querySelector('.head').hidden = false;
  $('range').textContent = `${start + 1}–${end} / ${view.length} 条`;
  const here = view.slice(start,end);
  $('list').replaceChildren(...here.map(cueNode));
  ribbon(here);
  $('nav').hidden = pages < 2;
  $('prev').disabled = page === 0;
  $('next').disabled = page === pages - 1;
  $('page').textContent = `${page + 1} / ${pages}`;
}
function calculate(err = '') {
  $('name').textContent = fileName || '未载入文件';
  const breaks = new Set(text.match(/\r\n?|\n/g));
  const eol = breaks.size > 1 ? '混合换行' : breaks.has('\r\n') ? 'CRLF' : breaks.has('\r') ? 'CR' : 'LF';
  $('meta').textContent = text ? `UTF-8${text.startsWith('\uFEFF') ? ' BOM' : ''} · ${eol} · ${(len(text) / 1024).toFixed(1)} KB` : '也可以直接粘贴 SRT 文本';
  data = null;
  rows = [];
  page = 0;
  $('notice').hidden = true;
  $('notice').replaceChildren();
  $('json').disabled = $('save').disabled = true;
  for (const id of ['total', 'changed', 'drift']) $(id).textContent = '—';
  $('cap').disabled = $('unlimited').checked;
  if (err) return showFailure(err);
  if (!text) {
    setState('等待导入', 'idle');
    return empty('加载示例或导入字幕，预览每一处时间变化。');
  }
  if (controls.some(x => !x.disabled && !x.validity.valid)) return showFailure('请输入范围内的整数毫秒。');
  try {
    const args = controls.map(x => x.disabled ? -1 : x.valueAsNumber);
    data = JSON.parse(transform(text, ...args));
    data.options = { min_duration_ms: args[0], gap_ms: args[1], shift_ms: args[2], max_drift_ms: args[3] };
    $('json').disabled = false;
    $('total').textContent = data.total;
    if (!data.ok) return showFailure(`发现 ${data.issues.length} 处问题，点击行号检查原文。`, data.issues);
    const src = lines(text);
    const byLine = new Map(data.edits.map(e => [e.line, e]));
    const cues = JSON.parse(scan(text)).cues;
    rows = cues.map(cue => {
      const dialogue = [];
      for (let i = cue.line; i < src.length && src[i].trim(); i++) dialogue.push(src[i]);
      return { cue, edit: byLine.get(cue.line), dialogue: dialogue.join('\n') };
    });
    $('changed').textContent = data.changed;
    $('drift').textContent = data.max_drift_ms;
    $('drift').append(make('small', 'ms'));
    $('save').disabled = false;
    setState(data.changed ? '可导出' : '无需修复', 'ok');
    render();
  } catch {
    data = null;
    $('json').disabled = $('save').disabled = true;
    showFailure('文件解析失败，请检查内容或尝试拆成较小文件。');
  }
}
function use(value, name, error = '') {
  revision++;
  text = value;
  fileName = name;
  only = false;
  calculate(error);
  if (!data?.ok) render();
}
async function read(files) {
  const ticket = ++revision;
  const f = files[0];
  if (files.length !== 1 || !/\.(srt|txt)$/i.test(f.name)) return use('', '', '每次请选择一个 SRT 或 TXT 文件。');
  if (f.size > sizeLimit || !f.size) return use('', '', '请使用大小在 1 字节到 5 MB 之间的字幕文件。');
  $('save').disabled = $('json').disabled = true;
  setState('读取文件', 'idle');
  try {
    const buffer = await f.arrayBuffer();
    if (ticket !== revision) return;
    const value = new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(buffer);
    if (value.includes('\0')) throw new Error('binary data');
    use(value, f.name);
  } catch {
    if (ticket === revision) use('', '', '无法读取 UTF-8 字幕，请先转换编码并重试。');
  }
}
function edit(line = 0) {
  $('raw').value = text;
  $('editinfo').textContent = line ? `已定位到第 ${line} 行` : '在本机编辑';
  $('edit').showModal();
  const field = $('raw');
  field.focus();
  if (line) {
    const value = field.value.split('\n');
    const start = value.slice(0, line - 1).reduce((n, row) => n + row.length + 1, 0);
    field.setSelectionRange(start, start + (value[line - 1]?.length || 0));
    field.scrollTop = Math.max(0, (line - 4) * parseFloat(getComputedStyle(field).lineHeight));
  }
}
function save(value, suffix, type) {
  const anchor = make('a');
  const url = URL.createObjectURL(new Blob([value], { type }));
  anchor.download = (fileName.replace(/\.(srt|txt)$/i, '') || 'MoonSRT') + suffix;
  anchor.href = url;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
$('editor').onclick = () => edit();
$('cancel').onclick = () => $('edit').close();
$('edit').onclose = () => { $('raw').value = ''; };
$('apply').onclick = () => {
  const entered = $('raw').value;
  const value = entered === text.replace(/\r\n?/g, '\n') ? text : entered.replace(/\n/g, text.match(/\r\n?|\n/)?.[0] || '\n');
  if (len(value) > sizeLimit || value.includes('\0')) {
    $('editinfo').textContent = '文本不能含空字符或超过 5 MB。';
    return;
  }
  $('edit').close();
  use(value, value ? fileName || '粘贴的字幕.srt' : '');
};
$('drop').onclick = () => $('file').click();
$('file').onchange = e => {
  const files = Array.from(e.target.files);
  e.target.value = '';
  if (files.length) read(files);
};
document.addEventListener('dragover', e => {
  if (!e.dataTransfer.types.includes('Files')) return;
  e.preventDefault();
  $('drop').classList.add('over');
});
document.addEventListener('dragleave', e => { if (!e.relatedTarget) $('drop').classList.remove('over'); });
document.addEventListener('drop', e => {
  e.preventDefault();
  $('drop').classList.remove('over');
  if (e.dataTransfer.files.length && !$('edit').open) read(Array.from(e.dataTransfer.files));
});
$('demo').onclick = () => use(sample, '末班渡轮 · 示例.srt');
$('clear').onclick = () => use('', '');
for (const id of ['all', 'only']) $(id).onclick = () => { only = id === 'only'; page = 0; render(); };
for (const id of ['prev', 'next']) $(id).onclick = () => {
  page += id === 'prev' ? -1 : 1;
  render();
  $('timeline').scrollIntoView({block:'nearest'});
};
for (const input of [...controls, $('unlimited')]) input.oninput = () => calculate();
$('reset').onclick = () => {
  for (const input of controls) input.value = input.defaultValue;
  $('unlimited').checked = false;
  calculate();
};
$('save').onclick = () => {
  if (data?.ok) save(data.output, '.fixed.srt', 'text/plain;charset=utf-8');
};
$('json').onclick = () => {
  if (!data) return;
  const { output, ...report } = data;
  save(JSON.stringify(report, null, 2) + '\n', '.report.json', 'application/json;charset=utf-8');
};
const mobile = matchMedia('(max-width: 790px)');
const foldSettings = () => { $('settings').open = !mobile.matches; };
mobile.addEventListener('change', foldSettings);
foldSettings();
$('demo').click();
