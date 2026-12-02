ENGINE.visual('p03', (P) => {
  const root = SIG.root(P, 'p03', `
    <div class="frame"></div><div class="grain"></div>
    <div class="ghost">3s</div>
    <div class="topline mono"><span>DAY 07 / 00:03</span><span>03 / 05</span></div>
    <div class="vlabel">SEVEN DAYS / THREE SECONDS</div>
    <div class="head">
      <div class="day7">7</div>
      <div class="txt">天的坚持<br><span class="red">3 秒破功</span></div>
    </div>
    <div class="calclip"><div class="cal" id="cal">
      <div class="cell"><span>MON</span><b>01</b></div>
      <div class="cell"><span>TUE</span><b>02</b></div>
      <div class="cell"><span>WED</span><b>03</b></div>
      <div class="cell"><span>THU</span><b>04</b></div>
      <div class="cell"><span>FRI</span><b>05</b></div>
      <div class="cell"><span>SAT</span><b>06</b></div>
      <div class="cell"><span>SUN</span><b>07</b></div>
    </div></div>
    <div class="shredder"></div>
    <div class="shreds" id="shreds"></div>
    <div class="ringwrap">
      <svg viewBox="0 0 420 420">
        <circle class="ringbg" cx="210" cy="210" r="190"></circle>
        <circle class="ringfg" id="ring" cx="210" cy="210" r="190"></circle>
      </svg>
    </div>
    <div class="count" id="count">3</div>
    <div class="tl" id="tl"><span class="tl-line"></span><span class="tl-dot" id="tlDot"></span><em style="left:0">DAY 01</em><em style="right:0">DAY 07</em></div>
    <div class="readout mono">7 DAYS → 3 SECONDS<br>CONTROL 0%</div>
    <div class="notif" id="notif"><span class="dot"></span>在吗</div>
    <div id="slice" style="position:absolute;left:0;right:0;top:430px;height:2px;background:var(--red);opacity:0;box-shadow:0 0 30px rgba(255,59,47,.8)"></div>
    <svg class="crack" viewBox="0 0 1920 1080">
      <path id="k0" d="M1610 430 L1850 200 L1910 120"></path>
      <path id="k1" d="M1610 430 L1850 680 L1900 820"></path>
      <path id="k2" d="M1610 430 L1380 220 L1250 160"></path>
      <path id="k3" d="M1610 430 L1330 700 L1250 850"></path>
      <path id="k4" d="M1610 430 L1660 760 L1600 920"></path>
    </svg>
    <div class="flash" id="flash"></div>
    <div class="footline mono"><span>CALENDAR / SHREDDED</span><span>03 / 05</span></div>
  `);

  const cal = SIG.q(root, '#cal');
  const ring = SIG.q(root, '#ring');
  const count = SIG.q(root, '#count');
  const notif = SIG.q(root, '#notif');
  const slice = SIG.q(root, '#slice');
  const flash = SIG.q(root, '#flash');
  const shreds = SIG.q(root, '#shreds');
  const C = 2 * Math.PI * 190;
  ring.style.strokeDasharray = `${C} ${C}`;
  const shredBars = [];
  for (let i = 0; i < 18; i++) {
    const b = document.createElement('i');
    b.style.left = `${10 + Math.random() * 230}px`;
    b.style.height = `${70 + Math.random() * 100}px`;
    b.style.opacity = '0';
    shreds.appendChild(b);
    shredBars.push(b);
  }
  const tl = SIG.q(root, '#tl');
  const tlDot = SIG.q(root, '#tlDot');
  for (let i = 0; i < 7; i++) {
    const tick = document.createElement('span');
    tick.className = 'tick';
    tick.style.left = (i / 6 * 100).toFixed(2) + '%';
    tl.appendChild(tick);
  }
  const cracks = [0, 1, 2, 3, 4].map((i) => SIG.q(root, '#k' + i));
  cracks.forEach((c) => { const L = c.getTotalLength(); c.style.strokeDasharray = `${L} ${L}`; c.style.strokeDashoffset = String(L); });

  P.tick((lt) => {
    const t = Math.max(0, lt);
    const sp = SIG.ei(t / 2.3);
    cal.style.transform = `translateY(${(sp * 520).toFixed(1)}px)`;
    cal.style.opacity = String(1 - SIG.clamp((sp - 0.85) / 0.15));

    shredBars.forEach((b, i) => {
      const p = SIG.clamp((t - 0.35 - i * 0.045) / 0.9);
      b.style.opacity = String(p * (0.35 + 0.4 * (i % 3)));
      b.style.transform = `translateY(${(p * (205 + (i % 4) * 45)).toFixed(1)}px)`;
    });

    tlDot.style.left = (SIG.clamp(t / (P.endT || 4)) * 100).toFixed(2) + '%';
    const rp = SIG.clamp(t / 3.3);
    ring.style.strokeDashoffset = String(C * rp);
    const n = t < 0.95 ? '3' : t < 1.85 ? '2' : t < 2.75 ? '1' : '0';
    if (count.textContent !== n) count.textContent = n;
    count.style.color = n === '0' ? 'var(--red)' : 'var(--ink)';
    count.style.transform = `scale(${1 + 0.05 * Math.sin(t * 18)})`;

    const np = SIG.eo((t - P.c(1) + 0.18) / 0.42);
    const y = SIG.lerp(-180, 300, np) + (np > 0 && np < 1 ? Math.sin(np * Math.PI) * 34 : 0);
    notif.style.transform = `translate(-50%, ${y.toFixed(1)}px)`;
    notif.style.opacity = String(SIG.clamp(np * 4));

    const hit = SIG.clamp((t - (P.c(2) - 0.05)) / 0.18);
    slice.style.opacity = (hit * 0.9).toFixed(3);
    slice.style.transform = `scaleX(${hit.toFixed(3)})`;
    cracks.forEach((c, i) => {
      const L = c.getTotalLength();
      const p = SIG.eo((t - (P.c(2) + 0.05 + i * 0.04)) / 0.32);
      c.style.strokeDashoffset = String(L * (1 - p));
      c.style.opacity = String(p);
    });
    flash.style.opacity = (SIG.clamp((t - (P.endT - 0.18)) / 0.18) * 0.55).toFixed(3);
  });
});



