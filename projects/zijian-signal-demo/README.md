# 断联信号 · 横屏动效样片

> 16:9 横屏 / 1920×1080 / 30fps / 20.4s  
> 视觉系统说明见 `STYLE.md`；交付在 `E:\video-factory\zijian-signal-demo\out\`。

这是「梓健 · 断联信号」的**视觉密度测试**，不是最终片。  
最终片等用户提供原音频后，走：`tools/transcribe.py` → 修字 → 分页 → `tools/audio_film.py` 切原声 → 横屏渲染，不使用 TTS 声音。

## 重建

```powershell
cd projects/zijian-signal-demo
$env:VF_STAGE="1920x1080"
node engine/tools/render.mjs --skip-subs --fps 30 --workers 4 --name signal-demo-land
```

样片配音：临时 TTS（`zh-CN-YunxiNeural`），只用于试听节奏。
