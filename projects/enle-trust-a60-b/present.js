(function (root) {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const eo = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  const PRESENT = {};
  const SUPPORTS = ['ribbon', 'orbit', 'columns', 'fan', 'zigzag', 'matrix', 'gauge'];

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
    const card = (cls, n, x) => `<div class="${cls} build" data-at="${at[n]}"><b>0${n}</b><span>${esc(x.k)}</span><em>${esc(x.v || '—')}</em></div>`;
    if (kind === 'ribbon') {
      return head + `<div class="ribbon">` + card('rb', 1, a) + card('rb', 2, b) + card('rb', 3, c) + `</div>`;
    }
    if (kind === 'orbit') {
      return head + `<div class="orbit"><div class="ocore"></div><i class="oring r1"></i><i class="oring r2"></i><i class="oring r3"></i>` +
        `<div class="ol l1 build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="ol l2 build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="ol l3 build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
    }
    if (kind === 'columns') {
      return head + `<div class="cols">` +
        `<div class="col build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><i style="height:120px"></i><em>${esc(a.v || '—')}</em></div>` +
        `<div class="col build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><i style="height:170px"></i><em>${esc(b.v || '—')}</em></div>` +
        `<div class="col build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><i style="height:220px"></i><em>${esc(c.v || '—')}</em></div>` +
        `</div>`;
    }
    if (kind === 'fan') {
      return head + `<div class="fan">` +
        `<div class="fcard f1 build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="fcard f2 build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="fcard f3 build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
    }
    if (kind === 'zigzag') {
      return head + `<div class="zig">` +
        `<div class="zr z1 build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="zr z2 build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="zr z3 build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
    }
    if (kind === 'matrix') {
      return head + `<div class="matrix">` +
        `<div class="mc build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="mc build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="mc build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div>` +
        `<div class="mc empty"><b>+</b></div></div>`;
    }
    return head + `<div class="gauge"><svg class="garc" viewBox="0 0 820 300"><path d="M90 270 A320 320 0 0 1 730 270" class="draw"/><path d="M170 270 A240 240 0 0 1 650 270" class="thin"/></svg>` +
      `<div class="gn g1 build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
      `<div class="gn g2 build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
      `<div class="gn g3 build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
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
