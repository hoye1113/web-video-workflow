/* p02 · the distance between two people: quote + three ways in. */
ENGINE.visual('p02', (P) => {
  STYLE.setTheme('paper');
  const H = P.hud;
  H.inkMasthead(2, 5, '关系里的裂缝', { at: 0.08 });
  H.inkFolio('墨读 · 关系叙事', '02 / 05', { at: 1.15 });
  H.inkLiveSubs({ at: 0.6 });

  P.inkVerticalLabel('INK READ / 02', 70, 140, { size: 11 });
  P.inkQuote('我们不是不爱了，\n是不知道该怎么靠近了。', {
    x: 170, y: 250, size: 48, w: 900, at: 0.35,
  });
  P.inkList(['听见', '说清', '不逃'], { x: 170, y: 530, gap: 80, size: 30 });
  P.inkWindow(1040, 310, 350, 360, { at: 1.0, moonR: 34 });
  P.inkVerticalTitle('靠近', { x: 1580, y: 160, size: 92, seal: '读', at: 0.45 });
});
