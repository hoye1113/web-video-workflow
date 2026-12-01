/* Ink read template demo · 5 pages, one line each. */
(function (root) {
  const META = {
    style: 'ink-read',
    title: '墨读 · 关系叙事',
    name: 'ink-read-demo',
    gap: 0.45,
    pageMotion: false,
    voice: { speaker: 'zh-CN-XiaoxiaoNeural', provider: 'edge' },
    extras: ['engine/styles/ink-read/kit.js'],
  };
  const PAGES = [
    { id: 'p01', section: '封面', title: '裂缝', cues: ['关系里最深的伤，往往没有声音。'] },
    { id: 'p02', section: '靠近', title: '靠近', cues: ['我们不是不爱了，是不知道该怎么靠近了。'] },
    { id: 'p03', section: '夜', title: '一盏灯', cues: ['有些夜晚，只需要一盏灯。'] },
    { id: 'p04', section: '方法', title: '三种靠近', cues: ['听见，说清，不逃。'] },
    { id: 'p05', section: '收束', title: '光', cues: ['愿你在裂缝里，看见光。'] },
  ];
  root.SCRIPT = { META, PAGES };
})(typeof window !== 'undefined' ? window : globalThis);
