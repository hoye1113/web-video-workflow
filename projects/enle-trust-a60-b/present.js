(function (root) {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const eo = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  const PRESENT = {};
  const SUPPORTS = ['tension', 'ripple', 'stairs', 'braid', 'chips', 'slider'];

  function parseLabels(spec) {
    return (spec.labels || []).map((s) => {
      const i = s.indexOf(' / ');
      return { k: i >= 0 ? s.slice(0, i) : s, v: i >= 0 ? s.slice(i + 3) : '' };
    });
  }

  function supportHtml(spec, kind, at) {
    const l = parseLabels(spec);
    const a = l[0] || { k: spec.kicker || '状态', v: '' };
    const b = l[1] || { k: '下一步', v: '' };
    const c = l[2] || { k: '现在', v: '' };
    const head = `<div class="shead build" data-at="${at[0]}">SIGNAL / ${esc(spec.chapter || '关系信号')}</div>`;
    if (kind === 'tension') {
      return head + `<div class="tension"><i class="rail l"></i><i class="rail r"></i>` +
        `<div class="trow t1 build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="trow t2 build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="trow t3 build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
    }
    if (kind === 'ripple') {
      return head + `<div class="ripple"><i class="rp p1"></i><i class="rp p2"></i><i class="rp p3"></i><i class="rcore"></i>` +
        `<div class="rlab r1 build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="rlab r2 build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="rlab r3 build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
    }
    if (kind === 'stairs') {
      return head + `<div class="stairs"><i class="sline"></i>` +
        `<div class="st s1 build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="st s2 build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="st s3 build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
    }
    if (kind === 'braid') {
      return head + `<div class="braid"><svg viewBox="0 0 820 300" class="bwave"><path d="M20 90 Q160 20 300 90 T580 90 T800 90" class="thick"/><path d="M20 150 Q160 80 300 150 T580 150 T800 150" class="line"/><path d="M20 210 Q160 140 300 210 T580 210 T800 210" class="thin"/></svg>` +
        `<div class="bl b1 build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="bl b2 build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="bl b3 build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
    }
    if (kind === 'chips') {
      return head + `<div class="chips"><i class="cline c1"></i><i class="cline c2"></i>` +
        `<div class="chip q1 build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="chip q2 build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="chip q3 build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
    }
    return head + `<div class="slider"><i class="track"></i><i class="tfill"></i>` +
      `<div class="tk k1 build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
      `<div class="tk k2 build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
      `<div class="tk k3 build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
  }

  PRESENT.render = (P, spec) => {
    const pages = root.SCRIPT.PAGES || [];
    const total = pages.length || 1;
    const chapters = Array.from(new Set(pages.map((p) => p.chapter)));
    const chNo = Math.max(1, chapters.indexOf(spec.chapter) + 1);
    const pageNo = parseInt(String(spec.id).slice(1), 10) || 1;
    const layout = pageNo % 2 ? 'l' : 'r';
    const kind = SUPPORTS[(pageNo - 1) % SUPPORTS.length];
    const title = spec.title || ['', ''];
    const maxLen = Math.max(...title.map((s) => String(s).length), 1);
    const size = maxLen >= 10 ? 80 : maxLen >= 8 ? 88 : 96;
    const titleHtml = title.map((l, i) => `<span class="${i === 1 ? 'accent' : ''}">${esc(l)}</span>`).join('');
    const rails = Array.from({ length: Math.max(7, chapters.length) }, (_, i) => `<i class="${i + 1 === chNo ? 'on' : ''}"></i>`).join('');
    const meta = root.SCRIPT.META || {};
    const vlabel = meta.vlabel || 'NEON VIOLET / 2026';
    const foot = meta.foot || 'RELATIONSHIP SIGNAL';
    const conclusion = spec.conclusion || spec.kicker;
    const at = (root.TRUST_AT || {})[spec.id] || { title: [0, 1], labels: [2, 3, 4], conclusion: 5 };
    const t0 = P.c(at.title[0]);
    const t1 = P.c(at.title[1]) + (at.title[1] === at.title[0] ? 0.18 : 0);
    const rawLabelAt = at.labels.map((i) => P.c(i));
    const labelAt = rawLabelAt.map((x, i) => x + (i && rawLabelAt[i] === rawLabelAt[i - 1] ? 0.18 : 0));
    const supportAt = [labelAt[0], labelAt[0], labelAt[1], labelAt[2]];
    const conclAt = P.c(at.conclusion) + (at.conclusion === Math.max(...at.labels) ? 0.25 : 0);
    const html = `
      <div class="bg-grid"></div><div class="frame"></div>
      <div class="chaprail">${rails}</div>
      <div class="ghostpage">${String(pageNo).padStart(2, '0')}</div>
      <div class="topline"><span>${esc(spec.chapter)}</span><span>P${String(pageNo).padStart(2, '0')} / ${String(total).padStart(2, '0')}</span></div>
      <div class="vlabel">${esc(vlabel)}</div>
      <div class="title"><div class="kicker build" data-at="${t0}">${esc(spec.kicker)}</div><h1 style="font-size:${size}px"><span class="build" data-at="${t0}">${esc(title[0])}</span><span class="build accent" data-at="${t1}">${esc(title[1])}</span></h1></div>
      <div class="artslot" id="art"></div>
      <div class="support" id="support">${supportHtml(spec, kind, supportAt)}</div>
      <div class="conclusion build" data-at="${conclAt}">${esc(conclusion)}</div>
      <div class="footline"><span>${esc(foot)}</span><span>${esc(spec.chapter)}</span></div>`;
    const el = SIG.root(P, 'pres lay-' + layout, html);
    el.style.setProperty('--red', spec.accent || '#C44DFF');
    el.style.setProperty('--accent2', spec.accent2 || '#FF4DD2');
    const art = el.querySelector('#art');
    const artId = spec.art || spec.id;
    if (root.TRUST_ART && root.TRUST_ART[artId]) art.innerHTML = root.TRUST_ART[artId](spec);
    art.style.opacity = '0';
    const builds = Array.from(el.querySelectorAll('.build'));
    const draws = Array.from(el.querySelectorAll('.draw'));
    draws.forEach((d) => {
      try { const L = d.getTotalLength(); d.style.strokeDasharray = `${L} ${L}`; d.style.strokeDashoffset = String(L); } catch (e) {}
    });
    P.tick((lt) => {
      const t = Math.max(0, lt);
      art.style.opacity = String(eo((t - 0.55) / 0.5));
      builds.forEach((b) => {
        const at = parseFloat(b.dataset.at || '0');
        const p = eo((t - at) / 0.42);
        b.style.opacity = String(p);
        b.style.transform = `translateY(${((1 - p) * 14).toFixed(1)}px)`;
      });
      draws.forEach((d) => {
        const L = (() => { try { return d.getTotalLength(); } catch (e) { return 0; } })();
        const p = eo((t - 0.55) / 1.1);
        if (L) d.style.strokeDashoffset = String(L * (1 - p));
      });
      art.querySelectorAll('.art-dot').forEach((d, i) => {
        d.style.opacity = String(eo((t - 0.55 - i * 0.006) / 0.45) * 0.9);
      });
    });
  };
  root.PRESENT = PRESENT;
})(window);
