ENGINE.visual('p04', (P) => {
  const root = SIG.root(P, 'p04 dark', `
    <div class="frame"></div><div class="grain"></div>
    <div class="ghost2">2×</div>
    <div class="topline mono"><span>LOSS AVERSION / 2.0×</span><span>04 / 05</span></div>
    <div class="vlabel">WHY LOSING HURTS MORE</div>
    <div class="head">
      <div class="kicker">THE NUMBER BEHIND THE PAIN</div>
      <h1>失去的痛<br>是得到的 <span class="two">2 倍</span></h1>
    </div>
    <div class="scale">
      <div class="beam" id="beam"></div>
      <div class="pivot"></div>
      <div class="pan left" id="panL">
        <div class="orb" id="orb">
          <svg viewBox="0 0 210 210" style="position:absolute;inset:0;width:100%;height:100%">
            <path id="c0" d="M105 18 L92 82 L118 104 L96 138 L112 166 L100 194" fill="none" stroke="#F2ECE1" stroke-width="4" stroke-linecap="round"></path>
            <path id="c1" d="M50 88 L86 98" fill="none" stroke="#F2ECE1" stroke-width="4" stroke-linecap="round"></path>
            <path id="c2" d="M158 112 L124 122" fill="none" stroke="#F2ECE1" stroke-width="4" stroke-linecap="round"></path>
          </svg>
        </div>
        <div class="lbl">LOSS / 失去</div>
      </div>
      <div class="pan right" id="panR">
        <div class="weight" id="weight">2×</div>
        <div class="lbl">GAIN / 得到</div>
      </div>
    </div>
    <div class="chart"><div class="chart-title mono">PAIN / PLEASURE</div><div class="baseline"></div><div class="bar loss" id="barLoss"><span>2.0×</span></div><div class="bar gain" id="barGain"><span>1.0×</span></div><div class="chart-note mono">LOSS → 2.0<br>GAIN → 1.0</div></div>
    <div class="particles" id="particles"></div>
    <div class="footline mono"><span>PAIN / PLEASURE = 2 : 1</span><span>04 / 05</span></div>
  `);

  const beam = SIG.q(root, '#beam');
  const panL = SIG.q(root, '#panL');
  const panR = SIG.q(root, '#panR');
  const orb = SIG.q(root, '#orb');
  const weight = SIG.q(root, '#weight');
  const barLoss = SIG.q(root, '#barLoss');
  const barGain = SIG.q(root, '#barGain');
  const particles = [];
  const box = SIG.q(root, '#particles');
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('i');
    p.style.left = `${20 + Math.random() * 88}%`;
    p.style.top = `${20 + Math.random() * 60}%`;
    p.style.opacity = '0';
    box.appendChild(p);
    particles.push(p);
  }
  const cracks = [0, 1, 2].map((i) => SIG.q(root, '#c' + i));
  cracks.forEach((c) => { const L = c.getTotalLength(); c.style.strokeDasharray = `${L} ${L}`; c.style.strokeDashoffset = String(L); });

  P.tick((lt) => {
    const t = Math.max(0, lt);
    const tilt = SIG.ei(t / 1.15);
    const ang = -9.5 * tilt;
    const rad = ang * Math.PI / 180;
    const c = Math.cos(rad), s = Math.sin(rad);
    const CX = 1170, CY = 650, HALF = 410, PW = 200;
    beam.style.transform = `rotate(${ang.toFixed(2)}deg)`;
    panL.style.left = `${(CX - HALF * c - PW / 2).toFixed(1)}px`;
    panL.style.top = `${(CY - HALF * s + 26).toFixed(1)}px`;
    panR.style.left = `${(CX + HALF * c - PW / 2).toFixed(1)}px`;
    panR.style.top = `${(CY + HALF * s + 26).toFixed(1)}px`;
    orb.style.transform = `scale(${(1 + 0.02 * Math.sin(t * 9)).toFixed(3)})`;
    orb.style.filter = `brightness(${(1 + 0.25 * tilt).toFixed(2)})`;
    weight.style.transform = `rotate(${(-6 - 9 * tilt).toFixed(1)}deg) scale(${(1 - 0.05 * tilt).toFixed(2)})`;

    const bp = SIG.eo(t / 1.05);
    barLoss.style.height = (240 * bp).toFixed(1) + 'px';
    barGain.style.height = (120 * bp).toFixed(1) + 'px';

    const cp = SIG.eo((t - (P.c(1) + 0.1)) / 0.5);
    cracks.forEach((c, i) => {
      const L = c.getTotalLength();
      c.style.strokeDashoffset = String(L * (1 - SIG.clamp(cp - i * 0.08)));
    });

    particles.forEach((p, i) => {
      const q = SIG.clamp((t - P.c(1) - i * 0.015) / 1.2);
      p.style.opacity = String(q > 0 ? (1 - q) * 0.7 : 0);
      p.style.transform = `translate(${Math.sin(i * 2.1) * 40 * q}px, ${(q * (180 + (i % 5) * 40)).toFixed(1)}px)`;
    });
  });
});

