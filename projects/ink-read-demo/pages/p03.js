/* p03 · night page: a warm light in an ink room. */
ENGINE.visual('p03', (P) => {
  STYLE.setTheme('night');
  P.inkGround({ glow: true });
  const H = P.hud;
  H.inkMasthead(3, 5, '关系里的裂缝', { at: 0.08 });
  H.inkFolio('墨读 · 关系叙事', '03 / 05', { at: 1.15 });
  H.inkLiveSubs({ at: 0.6 });

  P.inkVerticalLabel('NIGHT / 03', 70, 140, { size: 11 });
  P.inkQuote('有些夜晚，\n只需要一盏灯。', {
    x: 170, y: 300, size: 58, w: 900, at: 0.35,
  });
  P.inkWindow(1040, 280, 350, 380, { at: 0.9, moonR: 46 });
  P.inkVerticalTitle('夜', { x: 1580, y: 170, size: 120, seal: '安', at: 0.45 });
});
