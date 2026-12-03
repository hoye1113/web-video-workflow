# 项目名：罗森塔尔效应 · 婚姻里的正向期待

| 项 | 值 |
|---|---|
| 中文名 | **罗森塔尔效应 · 婚姻里的正向期待** |
| 项目代号 | `enle-trust-a60-1234` |
| 客户 / 归属 | **恩乐项目** |
| 模板来源 | `projects/enle-trust-a60/`（框架 / 字体 / 字号不变） |
| 目录 | `projects/enle-trust-a60-1234/` |
| 源音频 | `E:\恩乐\12.34.mp4`（398.6s / 6:38.6） |
| 成片 | `out/enle-trust-a60-1234-无字幕.mp4` |
| 交付 | `E:\video-factory\enle-trust-a60-1234\out\enle-trust-a60-1234-无字幕.mp4` |
| 规格 | 1920×1080 / 60fps / H.264 / AAC 192k |
| 时长 / 大小 | 06:39.6 / 79.0MB |
| 码率 | 目标 8Mbps；实际视频约 1.39Mbps（静态黑底自适应） |
| 页数 / cue | 39 页 / 268 cue / 2090 字 |
| 转写 | faster-whisper medium / CPU；**15 分 00 秒** |
| 渲染 | 11 分 53 秒（4 workers / 60fps / JPEG 98） |

## 元素规则执行结果

- 主图形：**39 个新 art id `n01`–`n39`**；与 A60 `p01`–`p43`、1233 `p01`–`p25` 的 id 重合 **0/39 = 0%**
- 主图形母题：20 组新几何场景，单组最多 2/39≈5.1%，视频内低于 20%
- 辅助组件：**8 类全新结构** `pair / quote / bars / matrix / stack / path / focus / wordband`；与 A60 的 7 类旧组件重合 **0/8 = 0%**
- 单类辅助组件最多 5/39≈12.8%，低于 20%
- 固定层：黑灰背景、外框、网格、页眉页脚、章节条、页码、字体、字号、标题左右布局、逐层节奏均沿用 A60

验收：

```text
主图形重合：0 / 39 = 0%   （要求 ≤20%）
辅助组件重合：0 / 8 = 0%  （要求 ≤20%）
框架检查：通过
```

## 结构

- 标题第 1 行：cue0
- 标题第 2 行：cue1
- 主图：cue2
- 辅助组件：cue2 / cue3 / cue4
- 结论：cue5
- 39 页，原声，无 TTS，无烧录字幕

## 文件

- `content.js`：39 页标题 / kicker / 标签
- `art.js`：39 个新主图（`n01`–`n39`）
- `present.js` / `present.css`：框架 + 8 类新辅助组件
- `script.js` / `voice.js` / `audio/`：12.34 原声时间轴
- `out/`：成片与抽帧
- `experiments/transcribe/1234-enle.*`：转写文本 / SRT / JSON
- `experiments/transcribe/1234-enle.time.txt`：转写用时

## 重新渲染

```powershell
cd projects/enle-trust-a60-1234
powershell -NoProfile -ExecutionPolicy Bypass -File ..\..\tools\render-a60.ps1 -Project . -Workers 4 -Name enle-trust-a60-1234
```

8M 补丁由 `tools/render-a60.ps1` 管理，渲染后恢复 CRF16。
