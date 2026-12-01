# 通用梓健项目 · 墨读模板（ink-read-demo）

> 项目名：**通用梓健项目**  
> 视觉模板：**墨读 / INK READ**  
> 以后说「通用梓健项目」或「墨读模板」都指这个工程。

**个人风格模板《墨读》的第一支样片。** 5 页 / 18.8 秒，纸面 + 墨夜两种皮肤。

| 项 | 值 |
|---|---|
| 模板名 | **墨读 / INK READ** |
| slug | `ink-read` |
| 风格包 | `experiments/frametell-src/frametell-main/packages/engine/styles/ink-read/` |
| 成片 | `out/ink-read-demo-无字幕.mp4`（内置主题字幕，18.8s） |
| 720p | `out/ink-read-demo-720p.mp4` |
| 字体 | 朱雀仿宋（OFL）/ 霞鹜文楷（OFL）/ JetBrains Mono（OFL） |

> 文件名里的“无字幕”是指没有走外部字幕烧录；实际上字幕由 `inkLiveSubs` 画在页面里，纸页墨色、墨夜骨白，所以是**带字幕成片**。

## 页面类型

| 页 | 类型 | 签名元素 |
|---|---|---|
| p01 | 封面 | 竖排“裂缝” + 印章“安” + 窗/月 |
| p02 | 引文 + 列表 | 竖排“靠近” + 三行“听见/说清/不逃” |
| p03 | 墨夜 | 墨底 + 暖光 + 窗/月 + 骨白字幕 |
| p04 | 方法页 | 竖排“方法” + 编号列表 + 窗 |
| p05 | 结尾 | 居中金句 + 芽 + 印章“安” |

## 怎么开一条新片

1. 复制 `projects/ink-read-demo` 为 `projects/<新片>`（不要复制 `engine`、`engine_modules`、`out`、`audio`、`voice.js`）。
2. 改 `script-source.json` 的页面和 cue；用 `python tools/make_voice.py <新片> --voice zh-CN-XiaoxiaoNeural --rate 0` 生成配音。
3. 改 `pages/pNN.js`，从 `kit.js` 里选组件；一页一个观点。
4. 渲染：`node engine/tools/render.mjs --fps 30 --workers 4 --skip-subs --name <新片>`。

## 主题与字幕

- 纸页：`STYLE.setTheme('paper')`（默认）。
- 墨夜：`STYLE.setTheme('night')`，并在页面最前面 `P.inkGround({ glow: true })` 铺底。
- 字幕：每页调用 `H.inkLiveSubs({ at: 0.6 })`，颜色会按当前主题自动选墨色/骨白。
- 不要再用 `render.mjs` 的外部字幕烧录，否则会双层字幕。

## 说明

- 这是一套“关系/情绪叙事”模板；换题材时保留签名（竖排标题、印章、书页边线、纸/墨双主题），换文案和线稿即可。
- 字体已随风格包本地加载，不依赖网络。
- 页面里的印章字“安”是示例；换成你的品牌字即可（`inkVerticalTitle(..., { seal: '你的字' })`）。
