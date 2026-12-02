ENGINE.visual('p01', (P) => {
  const root = SIG.root(P, 'p01', `
    <div class="frame"></div><div class="grain"></div>
    <div class="topline mono"><span>RELATIONSHIP SIGNAL / 12.2</span><span>REPORT 001</span></div>
    <div class="vlabel">NO-CONTACT / BEHAVIOR STUDY</div>
    <div class="head" id="head">
      <div class="kicker">SAMPLE / 1,000 CHATS</div>
      <div class="h99">99<span style="font-size:110px">%</span></div>
      <h1>的人断联<br><span class="mark">都断反了</span></h1>
    </div>
    <div class="ratio" id="ratio">
      <div class="ratio-bar"><i id="ratioFill"></i><b></b></div>
      <div class="ratio-labels mono"><span>99 FAIL / 100</span><span>1 REAL</span></div>
    </div>
    <div class="notes mono">
      <div><b>01</b><span>NO CONTACT</span><em>99% FAIL</em></div>
      <div><b>02</b><span>REAL NO CONTACT</span><em>1%</em></div>
      <div><b>03</b><span>CONTROL</span><em>0%</em></div>
    </div>
    <div class="callout"><span class="mono">THE 1%</span><div class="callout-line"></div></div>
    <div class="gridwrap" id="gridwrap"><div class="dotgrid" id="grid"></div><div class="scan" id="scan"></div></div>
    <div class="counter"><b id="c99">00</b><span>OF 100</span></div>
    <div class="blackdisc" id="blackdisc"></div>
    <div class="endmark" id="endmark"></div>
    <div class="blackout" id="blackout"></div>
    <div class="footline mono"><span>SOURCE: PRIVATE CHAT SAMPLE</span><span>01 / 05</span></div>
  `);

  const grid = SIG.q(root, '.dotgrid');
  const dots = [];
  for (let i = 0; i < 100; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i < 99 ? ' on' : ' hollow');
    grid.appendChild(d);
    dots.push(d);
  }
  const head = SIG.q(root, '#head');
  const counter = SIG.q(root, '#c99');
  const disc = SIG.q(root, '#blackdisc');
  const endmark = SIG.q(root, '#endmark');
  const blackout = SIG.q(root, '#blackout');
  const ratioFill = SIG.q(root, '#ratioFill');
  const scan = SIG.q(root, '#scan');

  P.tick((lt) => {
    const t = Math.max(0, lt);
    dots.forEach((d, i) => {
      const p = SIG.eo((t - 0.08 - i * 0.008) / 0.35);
      d.style.transform = `scale(${(0.15 + 0.85 * p).toFixed(3)})`;
      d.style.opacity = p > 0 ? '1' : '0';
    });
    const cp = SIG.eo((t - 0.05) / 0.95);
    counter.textContent = String(Math.round(99 * cp)).padStart(2, '0');
    head.style.clipPath = `inset(0 ${(100 - 100 * SIG.eo((t - 0.05) / 0.75)).toFixed(2)}% 0 0)`;
    ratioFill.style.width = `${(99 * SIG.eo((t - 0.15) / 1.25)).toFixed(2)}%`;
    scan.style.transform = `translateY(${(((t * 0.32) % 1) * 390).toFixed(1)}px)`;
    const d = SIG.clamp((t - 2.0) / 1.15);
    const s = d > 0 ? 1 + 95 * SIG.ei(d) : 0;
    disc.style.transform = `translate(-50%, -50%) scale(${s.toFixed(2)})`;
    counter.style.opacity = String(1 - SIG.clamp((t - 2.0) / 0.3));
    endmark.style.opacity = SIG.clamp((t - 2.95) / 0.18).toFixed(3);
    blackout.style.opacity = SIG.clamp((t - 3.35) / 0.2).toFixed(3);
  });
});

