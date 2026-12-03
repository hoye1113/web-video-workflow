# 恩乐 · 信任碎了，怎么修（逐层演示 A60）

> 恩乐项目。43 页逐层演示，1080p / 60fps，原声，无烧录字幕。

## 成片

`out/enle-trust-a60-sfx-43-无字幕.mp4`

- 1920×1080 / 60fps
- 7:43.9 / 189MB
- 视频目标 8Mbps，静态黑底实际约 3.07Mbps
- 音频 AAC 192k

交付路径：

`E:\video-factory\enle-trust-a60\out\enle-trust-a60-sfx-43-无字幕.mp4`

## 这版怎么排

每页按 cue 逐层出现：

1. 标题第 1 行（cue0）
2. 标题第 2 行（cue1）
3. 该页专属 SVG 主图（cue2）
4. 音频数据 / 辅助元素（cue2/3/4）
5. 结论（cue5）

43 页有 43 个专属主图，不做 App、不套 PPT 模板。辅助元素 7 类循环：时间线、审计行、损耗链、步骤、进度条、数据列、标签行；单类最高 7/43≈16%，低于 20%。

## 小字规格

- SIGNAL：18px / 600
- 时间线：30px
- 审计行 / 步骤 / 数据列：30px
- 损耗链：26px
- 标签行：22px
- 渲染截帧：`--jpeg-quality 98`

## 工程

- `content.js`：43 页标题 / 标签
- `art.js`：43 个专属主图
- `present.js` / `present.css`：逐层演示
- `script.js` / `voice.js` / `audio/`：原声时间轴
- `PROJECT.md`：完整项目说明与验收要求

## 重渲染

```powershell
cd projects/enle-trust-a60
node engine/tools/render.mjs --skip-subs --fps 60 --workers 4 --jpeg-quality 98 --name enle-trust-a60
```

A60 的 8M 目标需要在渲染前临时把共享 `render-chunk.mjs` 的 CRF16 改为 `-b:v 8M -maxrate 10M -bufsize 16M`；渲染后恢复。具体见 `PROJECT.md`。

## 两个会话并行（2 workers）

a60 与隔离副本 `enle-trust-a60-b` 可以同时渲染：

```powershell
# 会话 1
cd projects/enle-trust-a60
.\render-2w.cmd

# 会话 2
cd projects/enle-trust-a60-b
.\render-2w.cmd
```

两个项目各自使用独立 `out/`；共享 `audio/` 和 `engine/`。8M 编码补丁由 `tools/render-a60.ps1` 引用计数管理，两个都结束后才恢复 CRF16。

## 另一台机器

```powershell
git clone https://github.com/hoye1113/web-video-workflow.git
cd web-video-workflow
powershell -NoProfile -ExecutionPolicy Bypass -File tools\setup-enle-a60.ps1
cd projects\enle-trust-a60
.\render-2w.cmd
```

说明见 `PORTABLE.md`。
