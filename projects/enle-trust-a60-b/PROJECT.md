# 项目名：你越想挽回，他越想逃 · 荧光紫 B（12.41）

| 项 | 值 |
|---|---|
| 项目代号 | `enle-trust-a60-b` |
| 客户 / 归属 | 恩乐项目 |
| 目录 | `projects/enle-trust-a60-b/` |
| 源音频 | `E:\恩乐\恩乐恋爱素材\12.41.mp4`（461.6s / 7:41.6） |
| 成片 | `out/enle-trust-a60-b-无字幕.mp4`（294.1MB / 07:42.6） |
| 规格 | 1920×1080 / 60fps / H.264 / AAC 48k |
| 页数 | 44 页 / 243 cue / 2312 字 |
| 码率 / 响度 | 实测约 5.33Mbps；-16.5 LUFS / -1.3 dBTP |
| 视觉 | 荧光紫背景；主图 `d01`–`d45` 新库，按页选 44 个；6 类新组件 tension / ripple / stairs / braid / chips / slider |
| 对时 | 标题在页首；三个标签 / 结论按 `timing-map.js` 的语义 cue 出现 |
| 渲染 | `.\render-2w.cmd`（2 workers / 60fps / JPEG 98） |

## 与 a60 / 12.3 / 12.4 的关系

- **a60 不动**：`projects/enle-trust-a60/` 的内容、音频、out 均未修改。
- 12.3 成片归档 `out/archive/enle-trust-a60-b-12.3-无字幕.mp4`；12.4 成片归档 `out/archive/enle-trust-a60-b-12.4-无字幕.mp4`。
- 12.41 使用独立 `audio/` 切片；`content.js` / `art.js` / `present.*` / `script.js` 全部为 12.41 版本。

## 结构

- 44 页，7 章：越晚回越想逃 / 情绪退压 / 别急着要结果 / 真正的退压 / 情绪验证 / 慢下来 / 真正的修复
- 标题页首（两行 0.18s）；标签 / 结论按语义 cue；主图 0.55s 淡入
- `pageMotion:false` / `fadeDelay:0.02`；无烧录字幕
- 原声时间轴，无 TTS

## 重新渲染

```powershell
cd projects/enle-trust-a60-b
.\render-2w.cmd
```

