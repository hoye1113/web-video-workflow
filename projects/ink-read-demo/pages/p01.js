/* p01 · cover: vertical title, cinnabar seal, a window and one quiet line. */
ENGINE.visual('p01', (P) => {
  STYLE.setTheme('paper');
  const H = P.hud;
  H.inkMasthead(1, 5, '关系里的裂缝', { at: 0.08 });
  H.inkFolio('墨读 · 关系叙事', '01 / 05', { at: 1.15 });
  H.inkLiveSubs({ at: 0.6 });

  P.inkVerticalLabel('INK READ / 01', 70, 140, { size: 11 });
  P.inkQuote('关系里最深的伤，\n往往没有声音。', {
    x: 170, y: 250, size: 58, w: 900, at: 0.35,
  });
  P.inkBody('不是不爱了，是不知道该怎么靠近了。', {
    x: 174, y: 540, w: 760, size: 30, at: 1.0,
  });
  P.inkWindow(1040, 270, 350, 400, { at: 0.9, moonR: 38 });
  P.inkVerticalTitle('裂缝', { x: 1580, y: 150, size: 96, seal: '安', at: 0.45 });
});
