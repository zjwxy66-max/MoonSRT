# MoonSRT

**只改时间码，保留每条对白。** MoonSRT 是用 MoonBit 编写的 SRT 字幕检查与修复工具。它能发现起止倒置、过短、重叠、间隔不足与时间轴越界，保留中文、说话人、多行对白、标签、定位信息、原编号和原换行。修复结果依然是可编辑的 SRT。

[下载离线网页](https://github.com/zjwxy66-max/MoonSRT/raw/refs/heads/main/dist/MoonSRT-offline.html) · [中文示例](examples/dialogue.srt) · [修复副本](examples/repaired.srt) · [验证记录](VALIDATION.md) · [English quick start](#english-quick-start)

## 先看再保存

从上面的链接下载离线单文件 `MoonSRT-offline.html` 后直接双击打开。用源码时可在仓库根目录运行 `node web/build.cjs`，默认生成 `web/MoonSRT-offline.html`。也可用 `node web/build.cjs my-copy.html` 指定输出位置，或通过本地静态服务器访问 `web/index.html`。命令行和 MoonBit 库可以独立使用。

网页支持打开或拖入 5 MB 以内的 UTF-8 文本文件，也能粘贴原文。内置的“末班渡轮”演示有 5 条字幕。上轨显示原稿，下轨显示修复预览，采用同一个时间标尺。每页最多 30 条，切换“仅看调整”会同步筛选两轨。点选色块会定位到对应台词，点“查看原文”可以检查时间行。点击表中任意一行，或用 Tab 聚焦后按空格，也可以反向定位。按回车进入原文编辑器。

“变化”两行依次表示起点和终点相对原始时间的有符号差值，包含平移和倒置纠正。顶部的“最大修复偏移”只统计排序、平移之后产生的额外位移。倒置的原区间按两个端点之间的范围画出。重叠、压缩到像素以下或完全同刻的片段可通过明细表分别选中。精确数值以表格为准。

修改参数后从原文重新计算。导出的 JSON 报告不包含对白。手动编辑原文后，换行统一为文件中的首种换行符。仅查看和直接修复会保留混合换行。

**文件样例。** 将 [dialogue.srt](examples/dialogue.srt) 导入网页或用命令行运行。 4 条字幕中有 3 条需要调整。第 007 条交换起止时间，第 008 条为避开前一条整体延后 140 毫秒，第 011 条同时延后并延长。第 012 条保持原样。

|原编号|原区间，毫秒|建议区间，毫秒|原因|
|---|---|---|---|
|007|1500 → 250|250 → 1500|倒置|
|008|1400 → 2100|1540 → 2240|重叠|
|011|2160 → 2260|2280 → 2680|过短、与调整后的上一条重叠|
|012|3000 → 4200|3000 → 4200|保留|

合唱、同屏双语和多人抢话可能有意重叠。请优先检查，必要时按原有轨道分别处理。程序只看时间码，无法判断声音口型、断句和说话人是否正确。原始字幕请保留到人工复核完成。

## 命令行

安装 Node.js 后在仓库根目录执行。已附编译好的 JS 引擎，无需 npm 安装或先编译 MoonBit。验证环境使用 Node.js 24。

```sh
node bin/moonsrt.mjs check examples/dialogue.srt
node bin/moonsrt.mjs fix examples/dialogue.srt --out fixed.srt
node bin/moonsrt.mjs check fixed.srt --json
node bin/moonsrt.mjs check examples/malformed.srt --json
```

`check` 只预览，`fix` 必须指定新文件，拒绝覆盖现有路径。`--json` 返回机器可读的统计、行号、修改原因和时间码，不含对白。退出码 `0` 表示无需修改或已保存，`1` 表示预览发现待修改项，`2` 表示输入、参数、漂移限制或文件操作出错。上面四条命令在首次运行时应依次返回 1、0、0、2。

|参数|默认值|允许的整数范围，毫秒|
|---|---:|---|
|`--min-ms` 最短显示时长|400|1 至 3,600,000|
|`--gap-ms` 最小间隔|40|0 至 3,600,000|
|`--shift-ms` 整体平移，负值提前|0|−359,999,999 至 359,999,999|
|`--max-drift-ms` 最大额外位移|2000|0 至 359,999,999，或 −1 关闭上限|

### 调整算法

1. 按原文件顺序处理每条字幕。先把两个端点按时间排序，再应用整体平移，得到基准区间。
2. 若起点早于零则向右平移，保持时长。若与上一条冲突则整体移到满足间隔的最早位置。过短时延长终点，绝不截断前一条。
3. 比较修复后两个端点与对应基准的距离，取全片最大值作为额外位移。示例第 011 条的终点从 2260 变为 2680，因此最大值是 420 毫秒。设置 `--max-drift-ms 419` 会拒绝全部修改。
4. 格式出错、越界或额外位移超过限制时，库返回完整原文和空修改清单，命令行不会写出修复文件。整体平移为零时重复修复不会继续改变时间。非零平移会在每次调用时再执行一次。

### 输入约定与诊断

使用 UTF-8 编码、数字编号、以空行分块的 SRT。支持可选 BOM、LF / CRLF / CR 以及混合换行。时间码固定为 `HH:MM:SS,mmm`，毫秒分隔符也可用点，小时范围 00 到 99。定位字段需用空格或制表符与终点分隔。重复编号和跳号按原文保留。

|诊断|处理建议|
|---|---|
|`empty`、`bad_index`|检查是否为空文件、编号是否为十进制数字|
|`bad_time`|核对两个时间码、分秒范围以及箭头 `-->`|
|`missing_text`、`missing_separator`|检查空对白、相邻字幕间的空行及正文中形似完整时间行的内容|
|`bad_options`|检查四个数值范围|
|`range`、`drift_limit`|核对平移、密集重叠和最后一条字幕的结束时间|

### MoonBit 与 JavaScript

MoonBit 模块名为 `local/moonsrt`。仓库内可参考 [可执行示例](cmd/demo/main.mbt) 与 [公开接口](pkg.generated.mbti)。

- `scan` 返回原始记录及结构错误。物理行号从 1 开始，0 表示全局问题。`start_at` 和 `end_at` 是以 UTF-16 代码单元计数的零基偏移，各字段宽 12。
- `audit` 仅在 MoonBit 提供，独立检查原始区间，不预演修复。它会指出倒置、过短、逆序、编号重复和嵌套冲突。`related_line` 给出一条相关时间行。`amount_ms` 对重叠表示离前面最晚终点还有多久，对间隔表示缺口，对重复编号为零。排序只用于分析，原文不变。
- `repair` 返回 `ok`、`output`、`total`、`changed`、`max_drift_ms`、`issues` 和 `edits`。原因包括 `reversed`、`short`、`overlap`、`gap`、`shift`、`clamp`。应用只应在 `ok` 为真时保存副本。

```js
import { scan, transform } from './dist/engine.mjs';

const text = '1\n00:00:01,500 --> 00:00:00,250\n甲：你好';
const metadata = JSON.parse(scan(text));
const plan = JSON.parse(transform(text, 400, 40, 0, 2000));
if (plan.ok) console.log(plan.output);
```

直接调用 JS 编译接口时请传入字符串和四个已验证的整数，顺序同上表。完整返回值包含对白，外部日志只应记录必要的统计。命令行已做严格的 UTF-8 和整数校验。

## English quick start

MoonSRT fixes timing while preserving every character outside timestamp fields. [Download the standalone HTML editor](https://github.com/zjwxy66-max/MoonSRT/raw/refs/heads/main/dist/MoonSRT-offline.html) for a private offline preview in Chinese. Use the checked-in ES module with Node.js or call the MoonBit library directly. No npm dependencies are required.

```sh
node bin/moonsrt.mjs check examples/dialogue.srt --json
node bin/moonsrt.mjs fix examples/dialogue.srt --out reviewed.srt
node bin/moonsrt.mjs check reviewed.srt
```

Use numbered UTF-8 SubRip blocks separated by blank lines. Exit 1 indicates a proposed change during preview. Exit 2 indicates refusal or an error. The CLI never replaces an existing file. Review intentional overlaps manually. The default minimum duration is 400 ms, the gap is 40 ms, and extra movement is limited to 2000 ms. A shift is applied on every run. See [verification](VALIDATION.md) for build and test commands.

## 开发与许可

开发时使用了 AI 辅助编程。示例对白为合成内容，未使用私人字幕或录音。欢迎以最小合成样例报告问题，请避免上传真实对白。项目代码采用 [MIT 许可](LICENSE)，编译产物包含 MoonBit 标准库代码，见 [第三方许可](THIRD_PARTY.md)。
