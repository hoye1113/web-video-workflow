# 项目名：信任碎了，怎么修 · 逐层演示 A60

| 项 | 值 |
|---|---|
| 中文名 | **信任碎了，怎么修 · 逐层演示 A60** |
| 项目代号 | `enle-trust-a60` |
| 客户 / 归属 | **恩乐项目** |
| 目录 | `projects/enle-trust-a60/` |
| 源音频 | `E:\恩乐\12.2.mp4`（462.9s / 7:43） |
| 成片 | `out/enle-trust-a60-sfx-43-无字幕.mp4` |
| 交付 | `E:\video-factory\enle-trust-a60\out\enle-trust-a60-sfx-43-无字幕.mp4` |
| 规格 | 1920×1080 / 60fps / H.264 / AAC 192k |
| 时长 / 大小 | 07:43.9 / 189MB |
| 码率 | 目标 8Mbps；实际视频约 3.07Mbps（静态黑底自适应） |
| 页数 | 43 页 |
| 署名 / 系列 | 小天 · 关系修复 / 关系信号报告 |

## 当前要求（后续同项目沿用）

1. **逐层演示**：标题按 cue 分批；主图在 cue2 出现；数据 / 辅助元素在 cue2/3/4 逐条出现；结论在 cue5。不在前 2 秒放完整句。
2. **每页专属主图**：43 页对应 43 个 SVG 主图，不复用；不是 App，不是 PPT 模板。
3. **元素重复率 ≤20%**：辅助元素 7 类循环，单类最高 7/43≈16%；主图 0% 复用；标题左 / 右交替。
4. **小字放大并清晰**：SIGNAL 18px / 600；时间线 30px；审计、步骤、数据列 30px；损耗链 26px；标签 22px。
5. **画面**：中性黑灰 `#0A0C10`；标题和正文用实色；不靠低透明度小字。
6. **交付**：1920×1080 / 60fps；编码目标 8Mbps；无烧录字幕；原声 + 轻音效。
7. **渲染**：`--jpeg-quality 98`；60fps 用 `--fps 60`。A60 的 8M 目标通过临时把 `render-chunk.mjs` 的 CRF16 换成 `-b:v 8M -maxrate 10M -bufsize 16M` 实现，渲染后已恢复共享引擎。

## 跨视频元素规则（2026-12-03 定稿）

- 框架、字体、字号、标题左右布局、逐层节奏保持不变。
- 后续每条视频的**主图形**和**辅助组件**重新生成；与任一历史视频的元素重合率 ≤20%，两类分别计算。
- 主图形建议 0% 复用；辅助组件至少 80% 新结构。
- 不按整帧像素计算；框架不变导致的整帧相似不计入 20%。
- 历史版本：`enle-trust-a60` 保留；`enle-trust-a60-1233` 按用户要求冻结，不重做。
- 完整规则：`docs/恩乐-元素规则.md`。

## 页面结构

- 标题第 1 行：cue0
- 标题第 2 行：cue1
- 专属主图：cue2
- 辅助元素：cue2 / cue3 / cue4
- 结论：cue5
- 每页 10–12 秒，43 页共 7:43.9

## 文件

- `content.js`：43 页标题、kicker、标签
- `art.js`：43 个专属 SVG 主图
- `present.js` / `present.css`：逐层演示渲染器
- `script.js` / `voice.js` / `audio/`：原声时间轴
- `out/`：成片与渲染缓存
  - `enle-trust-a60-sfx-43-无字幕.mp4`：A60 最终交付（60fps）
  - `enle-trust-a60-hq30-sfx-43-无字幕.mp4`：上一版 30fps 高清版
  - `enle-trust-a60-nosfx-43-无字幕.mp4`：无音效母版

## 重新渲染

```powershell
cd projects/enle-trust-a60
node engine/tools/render.mjs --skip-subs --fps 60 --workers 4 --jpeg-quality 98 --name enle-trust-a60
```

音效沿用 `projects/enle-trust-1202/out/sfx-bed.wav`，视频流复制、音频重编码：

```powershell
ffmpeg -y -i out/enle-trust-a60-43-无字幕.mp4 -i ../enle-trust-1202/out/sfx-bed.wav `
  -filter_complex "[0:a]volume=1.0[a0];[1:a]volume=1.0[a1];[a0][a1]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[a]" `
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k out/enle-trust-a60-sfx-43-无字幕.mp4
```

## QC

- 1920×1080 / 60/1
- 07:43.9
- 视频实际约 3.07Mbps；音频约 178kbps；总约 3.26Mbps
- 手机尺寸抽帧：`out/check-a60/`
- 小字放大后已做全分辨率裁切检查；文字边缘清晰
