import { scan, transform } from '../dist/engine.mjs';

const $ = id => document.getElementById(id);
const sample = `1
00:00:00,400 --> 00:00:02,100
倒计时开始

2
00:00:01,980 --> 00:00:03,420
三 二 一

3
00:00:04,100 --> 00:00:03,890
点火

4
00:00:05,000 --> 00:00:07,300
看 那是我们的第一颗卫星

5
00:00:07,310 --> 00:00:09,650
它已经进入轨道了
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
function empty(message) {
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
  $('list').replaceChildren(...view.slice(start, end).map(cueNode));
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
  render();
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
$('demo').onclick = () => use(sample, '发射日记 · 示例.srt');
$('clear').onclick = () => use('', '');
for (const id of ['all', 'only']) $(id).onclick = () => { only = id === 'only'; page = 0; render(); };
for (const id of ['prev', 'next']) $(id).onclick = () => { page += id === 'prev' ? -1 : 1; render(); };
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
$('demo').click();
