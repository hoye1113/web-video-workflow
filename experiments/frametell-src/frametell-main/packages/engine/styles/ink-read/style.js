/* Ink read · a modern-oriental editorial style for emotional narration.
 * Two skins: warm paper (default) and ink night. The signature is the vertical
 * title column + cinnabar seal, not a tech HUD. */
window.EXTRA_FONTS = (window.EXTRA_FONTS || []).concat(['400 40px "Zhuque Fangsong"']);

const PAPER = {
  ink: '#1D1B17', soft: '#5C564C', muted: '#8C8376', faint: '#D8CCB8',
  red: '#A94836', redF: '#EAD4CC',
  gold: '#B58A4A', goldF: '#EADFCB',
  blue: '#5C7672', blueF: '#D9E2DE',
  green: '#6D8461', greenF: '#DFE6D5',
  yellow: '#C9A15E', paper: '#F4EBDD',
  inkF: '#E7DCCB', softF: '#EFE5D6', mutedF: '#F2E9DB', faintF: '#F7F0E4',
};

const NIGHT = {
  ink: '#E9E1D3', soft: '#B9B0A0', muted: '#837B6D', faint: '#3B3C35',
  red: '#C25B45', redF: '#3B2520',
  gold: '#C9A15E', goldF: '#2D261B',
  blue: '#7C9C96', blueF: '#1F2C2A',
  green: '#93A97C', greenF: '#24301F',
  yellow: '#D6B36C', paper: '#121513',
  inkF: '#1E211D', softF: '#23261F', mutedF: '#282B24', faintF: '#2E3129',
};

window.STYLE = {
  id: 'ink-read',
  roughScale: 0.06, bowScale: 0.04, sw: 1.5, single: true,
  theme: 'paper',
  palettes: { paper: PAPER, night: NIGHT },
  palette: { ...PAPER },
  setTheme(name) {
    if (!this.palettes[name]) throw new Error(`ink-read: unknown theme "${name}"`);
    const p = this.palettes[name];
    this.theme = name;
    this.palette = { ...p };
    if (typeof window !== 'undefined' && window.PV && window.PV.C) Object.assign(window.PV.C, p);
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.dataset.theme = name;
    }
    return this;
  },
  background: (stage) => {
    // rice-paper grain: very fine, warm, almost invisible at 100%
    const grain = encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420">' +
      '<filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="2" seed="13" stitchTiles="stitch"/>' +
      '<feColorMatrix values="0 0 0 0 0.35  0 0 0 0 0.28  0 0 0 0 0.2  0 0 0 0.055 0"/></filter>' +
      '<rect width="420" height="420" filter="url(#n)"/></svg>'
    );
    if (window.STYLE.theme === 'night') {
      return [
        `url("data:image/svg+xml;utf8,${grain}")`,
        `radial-gradient(${stage.w * 0.55}px ${stage.h * 0.5}px at 52% 36%, #24251F, #161915 55%, #0C0F0D)`,
      ].join(',');
    }
    return [
      `url("data:image/svg+xml;utf8,${grain}")`,
      `radial-gradient(${stage.w * 0.95}px ${stage.h * 0.8}px at 50% 36%, #FCF7EE, #F4EBDD 62%, #EDE1CF)`,
    ].join(',');
  },
};
