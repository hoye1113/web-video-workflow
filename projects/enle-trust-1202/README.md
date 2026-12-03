# 信任碎了，怎么修（enle-trust-1202）

用 `E:\恩乐\12.2.mp4` 的**原音频**做的 16:9 横屏长片。原声时间轴，无 TTS。

## 规格

| 项 | 值 |
|---|---|
| 画幅 | **16:9 / 1920×1080 / 30fps** |
| 时长 | **07:43.9（43 页）** |
| 音频 | 用户原声，462.9s，AAC 单声道 48k；约 **-16.0 LUFS** |
| 结构 | 43 页 / 281 条 cue / 2457 字 |
| 背景 | **全片统一黑灰** `#0A0B0D`；章节分色（红 / 橙 / 青 / 琥珀 / 青柠 / 蓝 / 珊瑚） |
| 版式 | 标题位置 **左 / 右 / 中 / 底** 轮换；每页章节轨、页码 ghost、网格光晕、数据标签 |
| 插画 | **43 页各自专属 SVG 插画**；同一图形母题最多 5/43（11.6%），低于 20% |
| 节奏 | 6 个章节卡；页面轻 tick + 章节 whoosh/boom；插画 3% 微推 |
| 成片 | `out/enle-trust-1202-color2-sfx-43-无字幕.mp4`（53.9MB） |
| 字幕 | `out/字幕.srt`（外部字幕，不烧录） |
| 交付 | `E:\video-factory\enle-trust-1202\` |

## 内容结构

1. 接纳之后：原谅是真的，怀疑也是真的
2. 怀疑的机制：确定感消失、脑补、内耗
3. 追问的真相：不是找茬，是要安全感
4. 谁破坏谁修复：诚意、认错、耐心、透明
5. 受伤方的功课：看见改变、别困在受害者情绪
6. 警觉与多疑：适度警觉，不是捕风捉影
7. 重建：危机也可能是契机

## 重建

```powershell
cd projects/enle-trust-1202
$env:VF_STAGE="1920x1080"
node engine/tools/render.mjs --skip-subs --fps 30 --workers 4 --name enle-trust-1202-color2-sfx-43
```

原声切条：`tools/audio_film7.py enle-trust-1202 experiments/transcribe/1202-enle-fixed.json experiments/transcribe/1202-enle.wav --style signal-demo --page-sec 11.5 --page-chars 60`

说明：封面未做；母版不带外部字幕，需要时用 `out/字幕.srt`。

