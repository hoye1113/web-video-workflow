ENGINE.visual('p05', (P) => {
  const root = SIG.root(P, 'p05 dark', `
    <div class="frame"></div><div class="grain"></div>
    <div class="topline mono"><span>END / SIGNAL</span><span>05 / 05</span></div>
    <div class="vlabel">THE LAST FRAME</div>
    <div class="end">
      <div class="small">ONE LAST THING</div>
      <div class="l1" id="l1">断联不是让他回来</div>
      <div class="l2" id="l2">是让你回来</div>
    </div>
    <div class="subquote" id="subq">真正的失去感，是你有自己的生活。</div>
    <svg class="thread" viewBox="0 0 1920 1080" preserveAspectRatio="none">
      <path id="endpath" d="M100 600 C400 570 800 630 1050 580"></path>
    </svg>
    <div class="wall">
      <div class="wall-title mono">REPLIES / 04</div>
      <div class="card" data-i="0"><span class="no">01</span><b>第 3 天</b><em>他还没动静</em></div>
      <div class="card" data-i="1"><span class="no">02</span><b>第 7 天</b><em>开始找朋友打听</em></div>
      <div class="card" data-i="2"><span class="no">03</span><b>第 30 天</b><em>终于发来长文</em></div>
      <div class="card hot" data-i="3"><span class="no">?</span><b>你断联第几天？</b><em>评论区见</em></div>
    </div>
    <div class="cta" id="cta">写下你的天数 <span>→</span></div>
    <div class="credit mono"><span>梓健 · 夜读</span><span>RELATIONSHIP SIGNAL / 12.2</span></div>
  `);

  const l1 = SIG.q(root, '#l1');
  const l2 = SIG.q(root, '#l2');
  const subq = SIG.q(root, '#subq');
  const cards = SIG.qa(root, '.card');
  const cta = SIG.q(root, '#cta');
  const path = SIG.q(root, '#endpath');
  const len = path.getTotalLength();
  path.style.strokeDasharray = `${len} ${len}`;
  path.style.strokeDashoffset = String(len);

  P.tick((lt) => {
    const t = Math.max(0, lt);
    const p1 = SIG.eo((t - P.c(0)) / 0.45);
    l1.style.opacity = String(p1);
    l1.style.transform = `translateY(${((1 - p1) * 28).toFixed(1)}px)`;
    const p2 = SIG.eo((t - P.c(1)) / 0.5);
    l2.style.opacity = String(p2);
    l2.style.transform = `translateY(${((1 - p2) * 34).toFixed(1)}px) scale(${(1.05 - 0.05 * p2).toFixed(3)})`;

    const dp = SIG.eo(t / 1.35);
    path.style.strokeDashoffset = String(len * (1 - dp));

    cards.forEach((c, i) => {
      const q = SIG.eo((t - P.c(2) - 0.2 - i * 0.12) / 0.42);
      c.style.opacity = String(q);
      c.style.transform = `translateY(${((1 - q) * 18).toFixed(1)}px)`;
    });
    const cp = SIG.eo((t - P.c(2) - 0.8) / 0.5);
    cta.style.opacity = String(cp);
    cta.style.transform = `translateY(${((1 - cp) * 12).toFixed(1)}px)`;
    const sp = SIG.eo((t - P.c(2) - 0.35) / 0.6);
    subq.style.opacity = String(sp * 0.75);
  });
});
