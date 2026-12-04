# 项目名：推开你的人，早就痛过了 · 荧光紫 B

| 项 | 值 |
|---|---|
| 项目代号 | `enle-trust-a60-b` |
| 客户 / 归属 | 恩乐项目 |
| 目录 | `projects/enle-trust-a60-b/` |
| 源音频 | `E:\恩乐\恩乐恋爱素材\12.3.mp4`（477.7s / 7:57.7） |
| 成片 | `out/enle-trust-a60-b-无字幕.mp4`（314.1MB / 07:58.7） |
| 规格 | 1920×1080 / 60fps / H.264 / AAC 48k |
| 页数 | 45 页 / 265 cue / 2404 字 |
| 码率 / 响度 | 实测约 5.50Mbps；-16.6 LUFS / -1.4 dBTP |
| 视觉 | 荧光紫背景（深紫渐变 + 霓虹紫光）；7 类新辅助组件 |
| 主图形 | `art.js` b01–b48 新构图，按页选 45 个，不复用 a60 的 p01–p43 |
| 渲染 | `.\render-2w.cmd`（2 workers / 60fps / JPEG 98） |

## 与 a60 的关系

- **a60 不动**：`projects/enle-trust-a60/` 的内容、音频、out 均未修改。
- b 的 `audio/` 已从 junction 改为独立目录，音频切片只写在 b。
- `content.js` / `art.js` / `script.js` / `voice.js` / `present.css` / `present.js` 全部为 b 独立版本。

## 结构

- 45 页，7 章：分开的真相 / 两种推开 / 清醒的遗憾 / 被留下的你 / 爱的优先级 / 更扎心的真相 / 把答案收回
- 逐层节奏：标题在页首；三个标签 / 结论按 `timing-map.js` 的语义 cue 出现
- **主图整块在 cue2 才淡入**：避免细线在标题阶段提前露出
- 辅助组件换新：ladder / split / pulse / ledger / stack / trio / beacon
- `pageMotion:false` / `fadeDelay:0.02`：页面切换不留 0.3s 淡入延迟
- beacon / stack 已压矮，避免两行结论与卡片重叠
- 原声时间轴；无 TTS、无烧录字幕

## 重新渲染

```powershell
cd projects/enle-trust-a60-b
.\render-2w.cmd
```
