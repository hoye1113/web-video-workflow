/* emotion-full · 26 页口播稿（由 tools/make_script_js.py 从 script-source.json 生成）。
 * 改文案：改 script-source.json 再重跑，别手改这个文件。 */
(function (root) {
  const META = {
    style: 'signal-demo',
    title: "断联信号 · 动效测试",
    name: "zijian-signal-demo",
    gap: 0,
    pageMotion: false,
    fadeDelay: 0.02,
    voice: { speaker: 'zh-CN-YunxiNeural', provider: 'edge' },
  };
  const PAGES = [
    { id: "p01", section: "钩子", title: "99% 的人断联都断反了", cues: [
      "99% 的人断联，",
      "都断反了。",
    ] },
    { id: "p02", section: "反常识", title: "你越消失，他越确定", cues: [
      "你越消失，",
      "他越确定，",
      "你离不开他。",
    ] },
    { id: "p03", section: "冲突", title: "7 天坚持，3 秒破功", cues: [
      "你忍了 7 天，",
      "他一句“在吗”，",
      "你 3 秒破功。",
    ] },
    { id: "p04", section: "机制", title: "失去的痛，是得到的 2 倍", cues: [
      "失去的痛，",
      "是得到的 2 倍。",
    ] },
    { id: "p05", section: "收尾", title: "断联不是让他回来", cues: [
      "断联不是让他回来，",
      "是让你回来。",
      "你断联第几天？",
    ] },
  ];
  root.SCRIPT = { META, PAGES };
})(typeof window !== 'undefined' ? window : globalThis);
