# 梓健米白色项目 · 失去感（zijian-cream-1202）

用 `E:\彬\12.2.mp4` 的原音频做的 **4:3 米白心理图解**。

## 规格

| 项 | 值 |
|---|---|
| 画幅 | **4:3 / 1920×1440（1440p）/ 30fps** |
| 时长 | **02:14.0（18 页）** |
| 音频 | 用户原声，133.0s，约 **-16.1 LUFS** |
| 风格 | `night-insight` 米白 4:3 变体（`.ni-cream`） |
| 成片 | `out/zijian-cream-1202-43-无字幕.mp4` |
| 封面 | `out/封面A-3x4.png` / `out/封面B-3x4.png` |
| 交付 | `E:\video-factory\zijian-cream-1202\` |

## 内容结构

1. 钩子：越想留住，越留不住
2. 误区：假断联，一点暗示就破功
3. 真断联：不是憋着不联系，是收回情绪
4. 两个好处：神秘感 + 得不到的失去感
5. 收尾：先稳住自己，再谈关系

## 重建

```powershell
python tools/new_night_film.py zijian-cream-1202 --title "梓健 · 失去感"
python tools/audio_film.py zijian-cream-1202 experiments/transcribe/1202-fixed.json experiments/transcribe/1202.wav --style night-insight --page-sec 8.0 --page-chars 40
python projects/zijian-cream-1202/build_spec.py
cd projects/zijian-cream-1202
$env:VF_STAGE="1920x1440"
node engine/tools/render.mjs --skip-subs --fps 30 --workers 4 --name zijian-cream-1202-43
```

米白主题：`script.js` 里的 `META.cream = true`；样式在 `engine/styles/night-insight/` 的 `.ni-cream` 分支。
