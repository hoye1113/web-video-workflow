# 项目名：信任碎了，怎么修 · 12.33 短版

| 项 | 值 |
|---|---|
| 中文名 | **信任碎了，怎么修 · 12.33 短版** |
| 项目代号 | `enle-trust-a60-1233` |
| 客户 / 归属 | **恩乐项目** |
| 模板来源 | `projects/enle-trust-a60/`（逐层演示 A60） |
| 目录 | `projects/enle-trust-a60-1233/` |
| 源音频 | `E:\恩乐\12.33.mp4`（259.7s / 4:19.7） |
| 成片 | `out/enle-trust-a60-1233-无字幕.mp4` |
| 交付 | `E:\video-factory\enle-trust-a60-1233\out\enle-trust-a60-1233-无字幕.mp4` |
| 规格 | 1920×1080 / 60fps / H.264 / AAC 192k |
| 时长 / 大小 | 04:20.7 / 48.9MB |
| 码率 | 目标 8Mbps；实际视频约 1.31Mbps（静态黑底自适应） |
| 页数 / cue | 25 页 / 166 cue / 1333 字 |
| 转写 | faster-whisper medium / CPU int8；用时 **10 分 02 秒**（约 2.32× 实时） |
| 渲染 | 7 分 55 秒（4 workers / 60fps / JPEG 98） |

## 状态

**已交付，按用户要求冻结，不重新生成。** 本片主图形使用了 A60 的 `p01`–`p25`，属于历史高相似度版本；后续新片执行 `docs/恩乐-元素规则.md` 的 ≤20% 规则。

## 结构

- 25 页，25 个主图（取自 A60 的 43 个 SVG 库，视频内不重复）
- 辅助元素 7 类循环：时间线、审计行、损耗链、步骤、进度条、数据列、标签行
- 标题左 / 右交替；中性黑灰；小字规格沿用 A60
- 逐层节奏：标题 cue0/1；主图 cue2；辅助元素 cue2/3/4；结论 cue5
- 原声，无 TTS；无烧录字幕；未混旧 SFX（旧音效按 12.2 的 43 页节奏制作，和新 25 页节奏不对齐）

## 文件

- `content.js`：25 页标题 / kicker / 标签
- `art.js`：沿用 A60 的 43 个 SVG 主图库
- `present.js` / `present.css`：逐层演示
- `script.js` / `voice.js` / `audio/`：12.33 原声时间轴
- `out/`：成片与抽帧
- `experiments/transcribe/1233-enle.*`：转写文本 / SRT / JSON
- `experiments/transcribe/1233-enle.time.txt`：转写用时记录

## 重新渲染

```powershell
cd projects/enle-trust-a60-1233
node engine/tools/render.mjs --skip-subs --fps 60 --workers 4 --jpeg-quality 98 --name enle-trust-a60-1233
```

A60 的 8M 目标需要临时把共享 `render-chunk.mjs` 的 CRF16 改为 `-b:v 8M -maxrate 10M -bufsize 16M`，渲染后恢复。
