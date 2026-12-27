// Build a single self-contained HTML file without bundlers or network access.
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
function build() {
  const compiled = read('../dist/engine.mjs');
  const exportsLine = /\bexport\s*\{\s*([\w$]+)\s+as\s+transform,\s*([\w$]+)\s+as\s+scan\s*\}\s*;?\s*$/;
  const found = compiled.match(exportsLine);
  if (!found) throw new Error('Unexpected MoonBit exports. Verify transform and scan before packaging.');
  const bridge = 'const { transform, scan } = (() => {\n' + compiled.slice(0, found.index)
    + '\nreturn { transform: ' + found[1] + ', scan: ' + found[2] + ' };\n})();';
  const app = read('app.mjs');
  const dependency = "import { scan, transform } from '../dist/engine.mjs';";
  if (!app.startsWith(dependency)) throw new Error('Browser module entry has changed.');
  const js = bridge + app.slice(dependency.length);
  const css = read('style.css');
  if (/<\/(?:script|style)/i.test(js + css)) throw new Error('Unescaped closing tag.');
  const notices = ['../LICENSE', '../THIRD_PARTY.md', '../licenses/MoonBit-core.txt'].map(read).join('\n\n');
  const html = read('index.html')
    .replace('<link rel="stylesheet" href="style.css">', () => '<style>\n' + css + '\n</style>')
    .replace('<script type="module" src="app.mjs"></script>', () => '<script type="module">\n' + js + '\n</script>')
    .replace('</body>', () => '<pre hidden id="licenses">' + notices.replaceAll('&', '&amp;').replaceAll('<', '&lt;') + '</pre></body>');
  if (/<script[^>]*\ssrc=|<link[^>]*stylesheet/i.test(html) || !html.includes(bridge)) throw new Error('Bundling incomplete.');
  return html;
}
module.exports = build;
if (require.main === module) {
  const dest = path.resolve(process.argv[2] || path.join(__dirname, 'MoonSRT-offline.html'));
  if (!/\.html$/i.test(dest) || dest.toLowerCase() === path.join(__dirname, 'index.html').toLowerCase()) {
    throw new Error('Select a separate HTML output path.');
  }
  if (fs.existsSync(dest) && !fs.readFileSync(dest, 'utf8').includes('id="moonsrt-bundle"')) {
    throw new Error('Refusing to overwrite an unrelated file.');
  }
  fs.writeFileSync(dest, build().replace('<html ', '<html id="moonsrt-bundle" '));
  console.log('Built ' + path.basename(dest));
}
