# Local verification / 本地验证记录

验证日期为 2026-12-27。环境为 Windows、Node.js 24.24.0、moon 0.1.20261218 (6ec65ea)、moonc v1.0.0-rc3+59b6157b9。使用 [MoonBit 官方工具链](https://www.moonbitlang.com/download/) 与标准库。所有用例均为合成数据。

## 复现

在仓库根目录运行以下命令。复核时使用独立空构建目录，并将 JS 发行构建与仓库附带文件进行 LF 规范化后的文本比较。

```sh
moon check --target wasm-gc
moon test --target wasm-gc
moon check --target js
moon test --target js
moon run cmd/demo --target wasm-gc
node scripts/build.mjs
node --test
node web/build.cjs
```

|检查项|本机结果|
|---|---|
|MoonBit 检查|wasm-gc 和 js 均通过，最终运行无警告|
|MoonBit 测试|同一组 14 个测试在两个后端分别通过 14/14|
|可执行示例|2 条字幕，原始重叠 30 ms，修复 1 条，最大额外位移 70 ms|
|JS 发行构建|空目录重建结果与 `dist/engine.mjs` 一致|
|Node.js 测试|引擎 2/2，命令行 4/4，离线构建 2/2|
|中文样例|4 条中修复 3 条，输出与 `examples/repaired.srt` 字节一致，再检查为 0 条待修改|

本次 `dist/engine.mjs` 的 SHA-256 为 `0b987e907631465a7e3ac68823c0e00e33833dbdd5faa7962aae0ce14450d9ae`。编译器版本变化可能改变生成代码。

## 覆盖场景

- 10,000 个合法时间码格式化与回读。拒绝分秒超过 59、无效格式和时间上界溢出。
- 20 组共 5,000 条混合换行字幕，在不同最短时长和间隔设置下比对完整预期文本，并验证二次执行不再改动。
- 发行版 JS 一次处理 10,000 条带 BOM、双行中文、表情和定位标签的记录，6,667 条调整，最大额外位移 200 ms。逐条验证起止偏移并对照独立生成的全文。
- CLI 子进程实际读写临时文件，检查已有目标保护、源文件字节不变、UTF-8 错误、参数越界、后段损坏、漂移超限和 JSON 中不含对白。

## 离线网页

如有可用的 Playwright 和 Chromium，运行 `node web/verify-browser.cjs` 做可选的浏览器回归。可以用环境变量 `BROWSER_PATH` 指向本机的 Chromium。构建和使用网页都不需要安装 Playwright。

- 双轨预览已检查原稿与建议位置的联动、筛选与跨页刷新、重复编号、零时长、时间上界、键盘定位、原文选中，以及检测到错误时清除旧的时间轴。
- 在断网的 Chromium 中检查了 320 到 1300 像素之间的 9 个视窗宽度，未发出 HTTP 或 HTTPS 请求。测试包含拖入、粘贴修正、错误行定位、翻页、偏移上限、下载独立 SRT 与导出无对白 JSON。
- 将带 BOM、中英文标记、表情、混合换行、定位参数及两种毫秒分隔符的合成样例作为文件导入。打开编辑器而不改动，取得的修复副本与预期文件逐字节一致。
- `node web/build.cjs` 将程序源文件的换行统一为 LF。该步骤不读取用户字幕。更新引擎或网页后，运行 `node web/build.cjs dist/MoonSRT-offline.html` 同步随仓库分发的单页。

## 边界

未做真实音画同步听审、字幕播放器兼容性认证或赛事验收。大文件整份读入内存，时间码检查和修复按输入顺序扫描，额外只读 `audit` 会将记录按时间排序。
