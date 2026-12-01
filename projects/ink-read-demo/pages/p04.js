/* p04 · a list page with a window, still paper. */
ENGINE.visual('p04', (P) => {
  STYLE.setTheme('paper');
  const H = P.hud;
  H.inkMasthead(4, 5, '关系里的裂缝', { at: 0.08 });
  H.inkFolio('墨读 · 关系叙事', '04 / 05', { at: 1.15 });
  H.inkLiveSubs({ at: 0.6 });

  P.inkVerticalLabel('INK READ / 04', 70, 140, { size: 11 });
  P.inkQuote('三种靠近', { x: 170, y: 230, size: 54, at: 0.3 });
  P.inkList(['听见', '说清', '不逃'], { x: 170, y: 430, gap: 92, size: 32 });
  P.inkBody('不是追问，不是试探，是把话说清。', {
    x: 174, y: 700, w: 760, size: 28, at: 1.2,
  });
  P.inkWindow(1040, 300, 350, 360, { at: 1.0, moonR: 36 });
  P.inkVerticalTitle('方法', { x: 1580, y: 160, size: 92, seal: '读', at: 0.45 });
});
