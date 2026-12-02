ENGINE.visual('p02', (P) => {
  const root = SIG.root(P, 'p02 dark', `
    <div class="frame"></div><div class="grain"></div>
    <div class="ghost">LOSS</div>
    <div class="topline mono"><span>SIGNAL / LOSS</span><span>02 / 05</span></div>
    <div class="vlabel">THE THREAD DOES NOT LIE</div>
    <div class="timeline mono"><span>00:00</span><i></i><span>00:03</span><i></i><span>00:07</span><i></i></div>
    <svg class="thread" viewBox="0 0 1920 1080">
      <path class="ghost" d="M1100 880 C1260 700 1580 900 1780 260"></path>
      <path class="base" id="thread" d="M1100 880 C1260 700 1580 900 1780 260"></path>
      <ellipse class="leash" id="leash" cx="1100" cy="880" rx="96" ry="96"></ellipse>
      <circle class="node" cx="1100" cy="880" r="26"></circle>
      <circle class="node redn" cx="1780" cy="260" r="26"></circle>
      <circle class="pulse" id="p0" r="10"></circle>
      <circle class="pulse" id="p1" r="8" opacity=".7"></circle>
      <circle class="pulse" id="p2" r="6" opacity=".45"></circle>
    </svg>
    <div class="stack">
      <div class="line" data-i="0">你越消失</div>
      <div class="line" data-i="1">他越确定</div>
      <div class="line nl2" data-i="2">你离不开他</div>
    </div>
    <div class="ticks mono">PULSE 001<br>DELAY 00:03<br>STATUS: WAITING</div>
    <div class="meter"><span class="mono">TENSION</span><div class="meter-track"><i id="meter"></i></div></div>
    <div class="data mono">MESSAGES <b>0</b><br>DAYS <b>07</b><br>STATUS <b class="red">LOSS</b></div>
    <div class="flash" id="flash"></div>
    <div class="footline mono"><span>ONE LINE / TWO PEOPLE</span><span>02 / 05</span></div>
  `);

  const path = SIG.q(root, '#thread');
  const len = path.getTotalLength();
  path.style.strokeDasharray = `${len} ${len}`;
  path.style.strokeDashoffset = String(len);
  const lines = SIG.qa(root, '.line');
  const leash = SIG.q(root, '#leash');
  const pulses = [SIG.q(root, '#p0'), SIG.q(root, '#p1'), SIG.q(root, '#p2')];
  const flash = SIG.q(root, '#flash');
  const meter = SIG.q(root, '#meter');

  P.tick((lt) => {
    const t = Math.max(0, lt);
    const draw = SIG.eo(t / 0.85);
    path.style.strokeDashoffset = String(len * (1 - draw));

    lines.forEach((el, i) => {
      const at = P.c(i);
      const p = SIG.eo((t - at) / 0.34);
      el.style.opacity = String(p);
      el.style.transform = `translateY(${((1 - p) * 34).toFixed(1)}px) scale(${(1.06 - 0.06 * p).toFixed(3)})`;
    });

    const tight = SIG.clamp((t - P.c(2) + 0.2) / 1.2);
    leash.setAttribute('rx', String(96 - 34 * tight));
    leash.setAttribute('ry', String(96 - 34 * tight));
    leash.style.opacity = String(0.9 - 0.5 * tight);

    pulses.forEach((c, i) => {
      const u = ((t * 0.55 + i * 0.33) % 1 + 1) % 1;
      const pt = path.getPointAtLength(u * len);
      c.setAttribute('cx', pt.x.toFixed(1));
      c.setAttribute('cy', pt.y.toFixed(1));
      c.style.opacity = String((0.9 - i * 0.22) * draw);
    });

    meter.style.width = `${(6 + 86 * SIG.eo(t / 2.6)).toFixed(1)}%`;
    const f = SIG.clamp((t - (P.endT - 0.22)) / 0.22);
    flash.style.opacity = (f * 0.72).toFixed(3);
  });
});

