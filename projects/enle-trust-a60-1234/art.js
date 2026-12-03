(function (root) {
  const S = (body) => `<svg class="art" viewBox="0 0 900 760" preserveAspectRatio="xMidYMid meet">${body}</svg>`;
  const L = (x1, y1, x2, y2, c = 'draw') => `<line class="${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  const P = (d, c = 'draw') => `<path class="${c}" d="${d}"/>`;
  const C = (cx, cy, r, c = 'draw') => `<circle class="${c}" cx="${cx}" cy="${cy}" r="${r}"/>`;
  const R = (x, y, w, h, c = 'draw') => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const E = (cx, cy, rx, ry, c = 'draw') => `<ellipse class="${c}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/>`;
  const DOT = (x, y, r = 8, c = 'art-dot') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
  const A = {};

  const rng = (seed) => {
    let s = (seed * 9301 + 49297) % 233280;
    return () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  };

  function windowScene(seed) {
    const q = rng(seed);
    const ox = 120 + q() * 80, oy = 90 + q() * 50;
    let g = '';
    for (let i = 0; i < 3; i++) {
      const k = i * 36;
      g += R(ox + k, oy + k, 600 - k * 2, 520 - k * 2, i ? 'draw thin' : 'draw');
    }
    g += L(ox + 300, oy, ox + 300, oy + 520, 'draw');
    g += L(ox, oy + 260, ox + 600, oy + 260, 'draw thin');
    g += P(`M${ox + 40} ${oy + 500} L${ox + 430} ${oy + 40} L${ox + 560} ${oy + 40} L${ox + 170} ${oy + 500} Z`, 'draw thin');
    g += DOT(ox + 300, oy + 260, 10, 'fillR');
    g += DOT(ox + 560, oy + 400, 7, 'art-dot small');
    return g;
  }

  function loomScene(seed) {
    const q = rng(seed);
    const x = 120 + q() * 40, y = 100;
    let g = R(x, y, 660, 520, 'draw');
    for (let i = 1; i < 8; i++) g += L(x + i * 82, y, x + i * 82, y + 520, i % 2 ? 'draw thin' : 'draw');
    for (let j = 1; j < 6; j++) g += L(x, y + j * 86, x + 660, y + j * 86, 'draw thin');
    g += P(`M${x + 330} ${y + 90} L${x + 470} ${y + 260} L${x + 330} ${y + 430} L${x + 190} ${y + 260} Z`, 'draw');
    g += DOT(x + 330, y + 260, 14, 'fillR');
    return g;
  }

  function stairsScene(seed) {
    const q = rng(seed);
    const flip = q() > .5;
    const n = 6 + Math.floor(q() * 3);
    let d = `M130 650`;
    let g = '';
    for (let i = 0; i < n; i++) {
      const x = 130 + i * (600 / n);
      const yy = 650 - (i + 1) * (400 / n);
      d += ` L${x} ${yy} L${x + 600 / n} ${yy}`;
      g += DOT(x + 600 / n / 2, yy, 5, 'art-dot small');
    }
    g = (flip ? `<g transform="translate(900 0) scale(-1 1)">` : '<g>') + P(d, 'draw') + '</g>' + g;
    g += R(150, 130, 600, 530, 'thin');
    g += L(120, 680, 780, 680, 'draw thin');
    return g;
  }

  function mirrorScene(seed) {
    const q = rng(seed);
    const dx = 80 + q() * 70;
    const pts = `M180 160 L390 110 L440 360 L330 560 L160 470 Z`;
    let g = `<g transform="translate(${dx} 0)">${P(pts, 'draw')}</g>`;
    g += `<g transform="translate(${900 - dx} 0) scale(-1 1)">${P(pts, 'draw thin')}</g>`;
    g += L(450, 80, 450, 680, 'thin');
    g += DOT(450, 320, 12, 'fillR');
    g += P('M450 160 L400 250 L500 360 L410 470 L480 610', 'draw thin');
    for (let i = 0; i < 4; i++) g += DOT(350 + i * 34, 610 - i * 42, 4, 'art-dot small');
    return g;
  }

  function seedbedScene(seed) {
    const q = rng(seed);
    const x = 450 + (q() - .5) * 90;
    let g = '';
    for (let i = 0; i < 5; i++) {
      g += P(`M120 ${570 + i * 32} C260 ${530 + i * 38} 640 ${620 + i * 20} 790 ${560 + i * 32}`, i % 2 ? 'draw thin' : 'draw');
    }
    g += L(x, 580, x, 180, 'draw');
    g += P(`M${x} 360 C${x - 120} 300 ${x - 170} 250 ${x - 160} 210 C${x - 80} 240 ${x - 25} 290 ${x} 360`, 'draw');
    g += P(`M${x} 300 C${x + 110} 240 ${x + 170} 180 ${x + 150} 140 C${x + 75} 180 ${x + 25} 230 ${x} 300`, 'draw');
    g += C(x, 180, 12, 'fillR');
    for (let i = 0; i < 5; i++) g += DOT(160 + i * 145, 650, 5, 'art-dot small');
    return g;
  }

  function spotlightScene(seed) {
    const q = rng(seed);
    const x = 300 + q() * 300;
    let g = R(100, 80, 700, 600, 'draw thin');
    g += P(`M${x} 80 L${x - 190} 680 L${x + 210} 680 Z`, 'draw');
    for (let i = 0; i < 9; i++) g += DOT(x - 120 + (i % 3) * 90, 210 + Math.floor(i / 3) * 100, 4 + (i % 2) * 3, 'art-dot small');
    g += L(110, 700, 790, 700, 'draw thin');
    return g;
  }

  function ledgerScene(seed) {
    const q = rng(seed);
    let g = L(150, 620, 750, 620, 'draw');
    for (let i = 0; i < 7; i++) {
      const h = 80 + q() * 330;
      const x = 180 + i * 78;
      g += R(x, 620 - h, 34, h, i === 4 ? 'fillR' : 'draw');
      g += L(x - 10, 620 - h, x + 44, 620 - h, 'draw thin');
    }
    g += L(140, 540, 760, 540, 'thin');
    g += L(140, 460, 760, 460, 'thin');
    return g;
  }

  function orbitScene(seed) {
    const q = rng(seed);
    let g = '';
    for (let i = 0; i < 4; i++) g += E(450, 360, 120 + i * 70, 60 + i * 42, i % 2 ? 'thin' : 'draw');
    g += L(120, 360, 780, 360, 'thin');
    g += L(450, 70, 450, 650, 'thin');
    for (let i = 0; i < 6; i++) {
      const a = q() * Math.PI * 2;
      g += DOT(450 + Math.cos(a) * (150 + q() * 170), 360 + Math.sin(a) * (90 + q() * 120), 5, 'art-dot small');
    }
    g += DOT(450, 360, 12, 'fillR');
    return g;
  }

  function mosaicScene(seed) {
    const q = rng(seed);
    let g = R(130, 100, 640, 560, 'draw');
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) {
      const fill = q() > .72;
      g += R(150 + i * 100, 120 + j * 104, 86, 88, fill ? 'fillR' : 'draw thin');
    }
    g += L(130, 380, 770, 380, 'draw');
    return g;
  }

  function ribbonScene(seed) {
    const q = rng(seed);
    const n = 5 + Math.floor(q() * 3);
    let d1 = 'M120 420', d2 = 'M120 500';
    for (let i = 1; i <= n; i++) {
      const x = 120 + i * (660 / n);
      const y = i % 2 ? 250 : 560;
      d1 += ` L${x} ${y}`;
      d2 += ` L${x - 20} ${y + 80}`;
    }
    let g = P(d1, 'draw') + P(d2, 'draw thin');
    for (let i = 0; i <= n; i++) g += DOT(120 + i * (660 / n), i % 2 ? 250 : 560, 5, 'art-dot small');
    g += L(100, 400, 800, 400, 'thin');
    return g;
  }

  function blockScene(seed) {
    const q = rng(seed);
    const x = 260 + q() * 100, y = 200;
    let g = P(`M${x} ${y} L${x + 220} ${y - 90} L${x + 420} ${y} L${x + 200} ${y + 110} Z`, 'draw');
    g += P(`M${x} ${y} L${x} ${y + 230} L${x + 200} ${y + 340} L${x + 200} ${y + 110} Z`, 'draw thin');
    g += P(`M${x + 200} ${y + 110} L${x + 420} ${y} L${x + 420} ${y + 230} L${x + 200} ${y + 340} Z`, 'draw thin');
    g += L(x + 100, y + 170, x + 320, y + 60, 'draw');
    g += DOT(x + 200, y + 110, 10, 'fillR');
    return g;
  }

  function waveScene(seed) {
    const q = rng(seed);
    let d = 'M100 380';
    for (let i = 1; i <= 16; i++) {
      const x = 100 + i * 44;
      const y = 380 + Math.sin(i * (.7 + q() * .2)) * (90 + q() * 60);
      d += ` L${x} ${y}`;
    }
    let g = P(d, 'draw');
    for (let i = 0; i < 17; i++) g += L(100 + i * 44, 330, 100 + i * 44, 430, 'thin');
    g += L(80, 380, 820, 380, 'draw thin');
    return g;
  }

  function ladderScene(seed) {
    const q = rng(seed);
    const tilt = 40 + q() * 70;
    let g = L(240 + tilt, 660, 390, 110, 'draw') + L(620 - tilt, 660, 470, 110, 'draw');
    for (let i = 0; i < 7; i++) {
      const y = 170 + i * 76;
      const left = 390 - (y - 110) / 550 * 150;
      const right = 470 + (y - 110) / 550 * 150;
      g += L(left, y, right, y, i === 4 ? 'draw' : 'thin');
    }
    g += DOT(430, 390, 10, 'fillR');
    return g;
  }

  function prismScene(seed) {
    const q = rng(seed);
    const x = 450;
    let g = P(`M${x} 90 L720 620 L180 620 Z`, 'draw');
    for (let i = 0; i < 5; i++) g += L(x, 380, 170 + i * 140, 650, 'thin');
    g += L(x, 380, x + 20, 100, 'draw');
    for (let i = 0; i < 4; i++) g += DOT(220 + i * 160, 580, 5, 'art-dot small');
    return g;
  }

  function tableScene(seed) {
    const q = rng(seed);
    let g = '';
    for (let i = 0; i < 3; i++) {
      const y = 220 + i * 150;
      g += L(130, y, 770, y, i === 1 ? 'draw' : 'thin');
      for (let j = 0; j < 3; j++) {
        const h = 35 + q() * 55;
        g += R(220 + j * 150, y - h, 54, h, i === 1 && j === 1 ? 'fillR' : 'draw');
      }
    }
    g += L(190, 180, 190, 650, 'thin') + L(710, 180, 710, 650, 'thin');
    return g;
  }

  function echoScene(seed) {
    const q = rng(seed);
    let g = '';
    for (let i = 0; i < 5; i++) {
      const k = 70 + i * 30;
      g += R(450 - k - 120, 380 - k, (k + 120) * 2, k * 2, i % 2 ? 'draw thin' : 'draw');
    }
    g += L(450, 80, 450, 680, 'thin');
    g += DOT(450, 380, 12, 'fillR');
    return g;
  }

  function threadsScene(seed) {
    const q = rng(seed);
    let g = '';
    for (let i = 0; i < 5; i++) {
      const x1 = 120 + i * 150, x2 = 760 - i * 120;
      g += P(`M${x1} 640 C${x1 + 80} ${180 + q() * 100} ${x2 - 80} ${520 + q() * 100} ${x2} 120`, i % 2 ? 'thin' : 'draw');
    }
    for (let i = 0; i < 5; i++) g += DOT(120 + i * 155, 640 - i * 18, 5, 'art-dot small');
    return g;
  }

  function gateScene(seed) {
    const q = rng(seed);
    const gap = 120 + q() * 90;
    let g = R(190, 120, 130, 540, 'draw') + R(580, 120, 130, 540, 'draw');
    g += L(255, 120, 255, 660, 'thin') + L(645, 120, 645, 660, 'thin');
    g += P(`M320 300 Q450 ${180 + q() * 80} 580 300`, 'draw');
    g += L(450, 260, 450, 680, 'thin');
    g += DOT(450, 300, 10, 'fillR');
    return g;
  }

  function compassScene(seed) {
    const q = rng(seed);
    let g = R(170, 120, 560, 560, 'thin');
    g += L(450, 90, 450, 670, 'draw') + L(150, 400, 750, 400, 'draw');
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g += L(450 + Math.cos(a) * 210, 400 + Math.sin(a) * 210, 450 + Math.cos(a) * 240, 400 + Math.sin(a) * 240, 'thin');
    }
    g += P('M450 400 L640 250 L690 430', 'draw');
    g += DOT(640, 250, 7, 'art-dot small');
    return g;
  }

  function columnsScene(seed) {
    const q = rng(seed);
    let g = L(150, 660, 750, 660, 'draw');
    for (let i = 0; i < 5; i++) {
      const x = 190 + i * 130;
      const h = 180 + q() * 260;
      g += R(x, 660 - h, 52, h, i === 2 ? 'fillR' : 'draw');
      g += L(x - 12, 660 - h, x + 64, 660 - h, 'draw');
      g += L(x - 12, 660 - h, x - 12, 620, 'thin');
    }
    return g;
  }

  const scenes = [
    ['window', 11], ['loom', 12], ['stairs', 13], ['mirror', 14], ['seedbed', 15],
    ['spotlight', 16], ['ledger', 17], ['orbit', 18], ['mosaic', 19], ['ribbon', 20],
    ['block', 21], ['wave', 22], ['ladder', 23], ['prism', 24], ['table', 25],
    ['echo', 26], ['threads', 27], ['gate', 28], ['compass', 29], ['columns', 30],
    ['window', 31], ['loom', 32], ['stairs', 33], ['mirror', 34], ['spotlight', 35],
    ['ledger', 36], ['mosaic', 37], ['ribbon', 38], ['block', 39], ['ladder', 40],
    ['prism', 41], ['table', 42], ['echo', 43], ['threads', 44], ['gate', 45],
    ['compass', 46], ['columns', 47], ['wave', 48], ['seedbed', 49]
  ];
  const fns = { window: windowScene, loom: loomScene, stairs: stairsScene, mirror: mirrorScene,
    seedbed: seedbedScene, spotlight: spotlightScene, ledger: ledgerScene, orbit: orbitScene,
    mosaic: mosaicScene, ribbon: ribbonScene, block: blockScene, wave: waveScene,
    ladder: ladderScene, prism: prismScene, table: tableScene, echo: echoScene,
    threads: threadsScene, gate: gateScene, compass: compassScene, columns: columnsScene };
  scenes.forEach(([type, seed], i) => {
    const id = 'n' + String(i + 1).padStart(2, '0');
    A[id] = () => S(fns[type](seed));
  });

  root.TRUST_ART = A;
})(window);
