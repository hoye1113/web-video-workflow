(function (root) {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const eo = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  const PRESENT = {};
  const SUPPORTS = ['ladder', 'split', 'pulse', 'ledger', 'stack', 'trio', 'beacon'];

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
    if (kind === 'ladder') {
      return head + `<div class="ladder">` +
        `<div class="lr build" data-at="${at[1]}"><i>01</i><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="lr build" data-at="${at[2]}"><i>02</i><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="lr build" data-at="${at[3]}"><i>03</i><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
    }
    if (kind === 'split') {
      return head + `<div class="split">` +
        `<div class="sp build" data-at="${at[1]}"><b>${esc(a.k)}</b><span>${esc(a.v || '—')}</span></div>` +
        `<i class="build" data-at="${at[2]}"><em>${esc(c.k)}<b>${esc(c.v || '')}</b></em></i>` +
        `<div class="sp build" data-at="${at[3]}"><b>${esc(b.k)}</b><span>${esc(b.v || '—')}</span></div></div>`;
    }
    if (kind === 'pulse') {
      return head + `<div class="pulse"><div class="pline"></div><div class="pnodes">` +
        `<div class="pn build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="pn build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="pn build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div>` +
        `</div></div>`;
    }
    if (kind === 'ledger') {
      return head + `<div class="ledger">` +
        `<div class="lg build" data-at="${at[1]}"><b>${esc(a.k)}</b><i></i><em>${esc(a.v || '—')}</em></div>` +
        `<div class="lg build" data-at="${at[2]}"><b>${esc(b.k)}</b><i></i><em>${esc(b.v || '—')}</em></div>` +
        `<div class="lg build" data-at="${at[3]}"><b>${esc(c.k)}</b><i></i><em>${esc(c.v || '—')}</em></div></div>`;
    }
    if (kind === 'stack') {
      return head + `<div class="stack">` +
        `<div class="scard build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="scard build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="scard build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
    }
    if (kind === 'trio') {
      return head + `<div class="trio">` +
        `<div class="tc build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
        `<div class="tc build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
        `<div class="tc build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
    }
    return head + `<div class="beacon"><div class="bspine"></div>` +
      `<div class="btag left build" data-at="${at[1]}"><b>01</b><span>${esc(a.k)}</span><em>${esc(a.v || '—')}</em></div>` +
      `<div class="btag right build" data-at="${at[2]}"><b>02</b><span>${esc(b.k)}</span><em>${esc(b.v || '—')}</em></div>` +
      `<div class="btag left build" data-at="${at[3]}"><b>03</b><span>${esc(c.k)}</span><em>${esc(c.v || '—')}</em></div></div>`;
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
