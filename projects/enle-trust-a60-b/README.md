# enle-trust-a60-b · 荧光紫独立版

`enle-trust-a60` 的独立副本，用于第二个会话并行渲染。

## 当前成片（2026-12-04）

- 源音频：`E:\恩乐\恩乐恋爱素材\12.4.mp4`（379.4s / 6:19.4）
- 35 页 / 186 cue / 1885 字；原声时间轴
- 视觉：荧光紫背景 + 霓虹紫光；主图形 c01–c40，新 7 类组件 ribbon / orbit / columns / fan / zigzag / matrix / gauge
- 对时：标题页首，标签与结论按 `timing-map.js` 的语义 cue 出现；不烧字幕
- 成片：`out/enle-trust-a60-b-无字幕.mp4`
- 12.3 成片归档：`out/archive/enle-trust-a60-b-12.3-无字幕.mp4`
- 工程说明：`PROJECT.md`

## 共享 / 独立

| 资源 | 方式 |
|---|---|
| `audio/` | **独立目录**；12.4 的 186 个切片只写在 b |
| `engine/` | Junction → 共享 engine（只读） |
| `engine_modules/` | Junction → 共享 node_modules（只读） |
| `out/` | **独立**；有自己的 `.render.lock`、`chunks`、成片 |
| `pages/` / `content.js` / `art.js` / `present.*` | 独立，可改，不影响 a60 |

## 启动

```powershell
cd projects/enle-trust-a60-b
.\render-2w.cmd
```

默认：

- 60fps
- JPEG 98
- **2 workers**
- 输出：`out/enle-trust-a60-b-无字幕.mp4`

a60 用：

```powershell
cd projects/enle-trust-a60
.\render-2w.cmd
```

## 两个会话并行

两个项目各自 2 workers，可以同时跑：

- 会话 1：`enle-trust-a60`
- 会话 2：`enle-trust-a60-b`

Chromium 由 Playwright 各自启动，不固定端口，不会互相抢端口。  
共享 engine 的 8M 编码补丁由 `tools/render-a60.ps1` 用引用计数管理：两个都跑完才恢复 CRF16。

## 注意

- b 当前是独立成片，不再是 a60 的完整副本；a60 的内容、音频、out 均未改动。
- 要让 b 再出一版不同视频，改 b 的 `content.js` / `art.js` / `script.js` / `voice.js` / `audio`，不要改 a60。
- 不要直接 `node engine/tools/render.mjs` 跑 8M；直接跑不会自动管理共享编码补丁。用 `render-2w.cmd`。
- b 的 `audio` 已是独立目录；要换音频时直接替换 `audio/` 与 `voice.js`。
