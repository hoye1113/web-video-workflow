# 在另一台机器运行 enle-trust-a60

## 前置

- Windows
- Node.js + npm
- ffmpeg 在 PATH
- Chrome（引擎用本机 Chrome）

## 步骤

```powershell
git clone https://github.com/hoye1113/web-video-workflow.git
cd web-video-workflow
powershell -NoProfile -ExecutionPolicy Bypass -File tools\setup-enle-a60.ps1
```

然后：

```powershell
cd projects\enle-trust-a60
.\render-2w.cmd
```

输出：

`out/enle-trust-a60-无字幕.mp4`

## 已经同步的内容

- `content.js` / `art.js` / `present.js` / `present.css`
- `script.js` / `voice.js`
- `audio/`：43 页共 281 个原声片段（已强制纳入仓库）
- `pages/`：43 页
- `render-2w.ps1` / `render-2w.cmd`
- 共享渲染/补丁脚本：`tools/render-a60.ps1`

## 说明

- `engine/` 和 `engine_modules/` 是 junction，不提交；setup 脚本会按本机路径重建。
- `out/` 不提交，第一次运行会新建。
- 渲染统一走 `.\render-2w.cmd`，不要直接 `node engine/tools/render.mjs`，否则不会管理 8M 补丁。
- 12.33 短版 `enle-trust-a60-1233` 已冻结；本项目只保证 A60 主项目可直接跑。
