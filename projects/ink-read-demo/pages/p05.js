/* p05 · closing: a centred wish, a seal and a sprout. */
ENGINE.visual('p05', (P) => {
  STYLE.setTheme('paper');
  const H = P.hud;
  H.inkMasthead(5, 5, '关系里的裂缝', { at: 0.08 });
  H.inkFolio('墨读 · 关系叙事', '05 / 05', { at: 1.15 });
  H.inkLiveSubs({ at: 0.6 });

  P.inkVerticalLabel('INK READ / 05', 70, 140, { size: 11 });
  P.inkQuote('愿你在裂缝里，\n看见光。', {
    x: 960, y: 250, size: 64, w: 1200, align: 'c', at: 0.35,
  });
  P.text('墨读 · 关系叙事', {
    x: 960, y: 600, w: 800, align: 'c', size: 24, font: 'hand',
    color: 'muted', at: 1.2, mode: 'fade', dur: 0.5,
  });
  P.inkRule(360, 1560, 720, { at: 1.25, color: 'faint', opacity: 0.65 });
  P.inkSprout(1450, 520, 240, { at: 1.0 });
  P.inkVerticalTitle('光', { x: 1580, y: 200, size: 120, seal: '安', at: 0.45 });
});
