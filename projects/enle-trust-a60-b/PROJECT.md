# 项目名：他突然提分手，其实蓄谋已久 · 荧光紫 B（12.4）

| 项 | 值 |
|---|---|
| 项目代号 | `enle-trust-a60-b` |
| 客户 / 归属 | 恩乐项目 |
| 目录 | `projects/enle-trust-a60-b/` |
| 源音频 | `E:\恩乐\恩乐恋爱素材\12.4.mp4`（379.4s / 6:19.4） |
| 成片 | `out/enle-trust-a60-b-无字幕.mp4`（247.6MB / 06:20.5） |
| 规格 | 1920×1080 / 60fps / H.264 / AAC 48k |
| 页数 | 35 页 / 186 cue / 1885 字 |
| 码率 / 响度 | 实测约 5.46Mbps；-16.7 LUFS / -1.4 dBTP |
| 视觉 | 荧光紫背景；主图 `c01`–`c40` 新库，按页选 35 个；7 类新组件 ribbon / orbit / columns / fan / zigzag / matrix / gauge |
| 对时 | 标题在页首；三个标签 / 结论按 `timing-map.js` 的语义 cue 出现 |
| 渲染 | `.\render-2w.cmd`（2 workers / 60fps / JPEG 98） |

## 与 a60 / 12.3 的关系

- **a60 不动**：`projects/enle-trust-a60/` 的内容、音频、out 均未修改。
- 12.3 成片已归档到 `out/archive/enle-trust-a60-b-12.3-无字幕.mp4`，源码在提交 `640a458`，可恢复。
- 12.4 使用独立 `audio/` 切片；`content.js` / `art.js` / `present.*` / `script.js` 全部为 12.4 版本。

## 结构

- 35 页，7 章 × 5 页：突然的分手 / 未来的预判 / 固定的模式 / 无声的离开 / 挽回的真相 / 真正的放手 / 把答案收回
- 标题页首（两行 0.18s）；标签 / 结论按语义 cue；主图 0.55s 淡入
- `pageMotion:false` / `fadeDelay:0.02`；无烧录字幕
- 原声时间轴，无 TTS

## 重新渲染

```powershell
cd projects/enle-trust-a60-b
.\render-2w.cmd
```
