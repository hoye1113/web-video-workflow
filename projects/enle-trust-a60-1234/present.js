(function (root) {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const eo = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  const PRESENT = {};
  const SUPPORTS = ['pair', 'quote', 'bars', 'matrix', 'stack', 'path', 'focus', 'wordband'];

  function parseLabels(spec) {
    return (spec.labels || []).map((s) => {
      const i = s.indexOf(' / ');
      return { k: i >= 0 ? s.slice(0, i) : s, v: i >= 0 ? s.slice(i + 3) : '' };
    });
  }

  function supportHtml(spec, kind) {
    const l = parseLabels(spec);
    const a = l[0] || { k: spec.kicker || '状态', v: '' };
    const b = l[1] || { k: '下一步', v: '' };
    const c = l[2] || { k: '现在', v: '' };
    const head = `<div class="shead build" data-at="2">FIELD / ${esc(spec.kicker || '')}</div>`;
    if (kind === 'pair') {
      return head + `<div class="pair"><div class="build" data-at="2"><small>${esc(a.k)}</small><b>${esc(a.v)}</b></div><div class="build" data-at="3"><small>${esc(b.k)}</small><b>${esc(b.v)}</b></div></div>`;
    }
    if (kind === 'quote') {
      return head + `<div class="quote"><span class="mark">“</span><div class="build" data-at="2">${esc(a.v || a.k)}</div><div class="qmeta build" data-at="3">${esc(b.k)} / ${esc(b.v)}</div></div>`;
    }
    if (kind === 'bars') {
      return head + `<div class="bars">` +
        `<div class="build" data-at="2"><span>${esc(a.k)}</span><i><b style="width:78%"></b></i><em>${esc(a.v)}</em></div>` +
        `<div class="build" data-at="3"><span>${esc(b.k)}</span><i><b style="width:52%"></b></i><em>${esc(b.v)}</em></div>` +
        `<div class="build" data-at="4"><span>${esc(c.k)}</span><i><b style="width:34%"></b></i><em>${esc(c.v)}</em></div></div>`;
    }
    if (kind === 'matrix') {
      return head + `<div class="matrix">` +
        `<div class="build" data-at="2"><small>${esc(a.k)}</small><b>${esc(a.v)}</b></div>` +
        `<div class="build" data-at="2"><small>${esc(b.k)}</small><b>${esc(b.v)}</b></div>` +
        `<div class="build" data-at="3"><small>${esc(c.k)}</small><b>${esc(c.v)}</b></div>` +
        `<div class="build" data-at="4"><small>关系</small><b>正在发生</b></div></div>`;
    }
    if (kind === 'stack') {
      return head + `<div class="stack">` +
        `<div class="stackcard build" data-at="2"><small>${esc(a.k)}</small><b>${esc(a.v)}</b></div>` +
        `<div class="stackcard build" data-at="3"><small>${esc(b.k)}</small><b>${esc(b.v)}</b></div></div>`;
    }
    if (kind === 'path') {
      return head + `<div class="pathline"><i class="build" data-at="2"><b>01</b>${esc(a.k)}</i><s></s><i class="build" data-at="3"><b>02</b>${esc(b.k)}</i><s></s><i class="build" data-at="4"><b>03</b>${esc(c.k)}</i></div>`;
    }
    if (kind === 'focus') {
      return head + `<div class="focusbox build" data-at="2"><span>${esc(a.k)}</span><b>${esc(a.v)}</b><em>${esc(b.k)}</em></div>`;
    }
    return head + `<div class="wordband"><span class="build" data-at="2">${esc(a.k)}</span><span class="outline build" data-at="3">${esc(b.k)}</span></div>`;
  }

  PRESENT.render = (P, spec) => {
    const chNo = parseInt(String(spec.chapter).slice(0, 2), 10) || 1;
    const pageNo = parseInt(String(spec.id).slice(1), 10) || 1;
    const total = (root.SCRIPT && root.SCRIPT.PAGES ? root.SCRIPT.PAGES.length : 43);
    const layout = pageNo % 2 ? 'l' : 'r';
    const kind = SUPPORTS[(pageNo - 1) % SUPPORTS.length];
    const title = spec.title || ['', ''];
    const maxLen = Math.max(...title.map((s) => String(s).length), 1);
    const size = maxLen >= 10 ? 80 : maxLen >= 8 ? 88 : 96;
    const titleHtml = title.map((l, i) => `<span class="${i === 1 ? 'accent' : ''}">${esc(l)}</span>`).join('');
    const rails = Array.from({ length: 7 }, (_, i) => `<i class="${i + 1 === chNo ? 'on' : ''}"></i>`).join('');
    const html = `
      <div class="bg-grid"></div><div class="frame"></div>
      <div class="chaprail">${rails}</div>
      <div class="ghostpage">${String(pageNo).padStart(2, '0')}</div>
      <div class="topline"><span>${esc(spec.chapter)}</span><span>P${String(pageNo).padStart(2, '0')} / ${total}</span></div>
      <div class="vlabel">TRUST / REPAIR / 2026</div>
      <div class="title"><div class="kicker build" data-at="0">${esc(spec.kicker)}</div><h1 style="font-size:${size}px"><span class="build" data-at="0">${esc(title[0])}</span><span class="build accent" data-at="1">${esc(title[1])}</span></h1></div>
      <div class="artslot" id="art"></div>
      <div class="support" id="support">${supportHtml(spec, kind)}</div>
      <div class="conclusion build" data-at="5">${esc(spec.kicker)}</div>
      <div class="footline"><span>RELATIONSHIP TRUST / REPAIR</span><span>${esc(spec.chapter)}</span></div>`;
    const el = SIG.root(P, 'pres lay-' + layout, html);
    el.style.setProperty('--red', spec.accent || '#E9C46A');
    el.style.setProperty('--accent2', spec.accent2 || '#8E9BFF');
    const art = el.querySelector('#art');
    const artId = spec.art || spec.id;
    if (root.TRUST_ART && root.TRUST_ART[artId]) art.innerHTML = root.TRUST_ART[artId](spec);
    art.style.opacity = '0';
    const builds = Array.from(el.querySelectorAll('.build'));
    const draws = Array.from(el.querySelectorAll('.draw')).filter((d) => d.tagName.toLowerCase() !== 'rect');
    draws.forEach((d) => {
      try { const L = d.getTotalLength(); d.style.strokeDasharray = `${L} ${L}`; d.style.strokeDashoffset = String(L); } catch (e) {}
    });
    P.tick((lt) => {
      const t = Math.max(0, lt);
      builds.forEach((b) => {
        const at = P.c(parseInt(b.dataset.at || '0', 10));
        const p = eo((t - at) / 0.42);
        b.style.opacity = String(p);
        b.style.transform = `translateY(${((1 - p) * 14).toFixed(1)}px)`;
      });
      art.style.opacity = String(eo((t - P.c(2)) / 0.55));
      draws.forEach((d) => {
        const L = (() => { try { return d.getTotalLength(); } catch (e) { return 0; } })();
        const p = eo((t - P.c(2)) / 1.1);
        if (L) d.style.strokeDashoffset = String(L * (1 - p));
      });
      art.querySelectorAll('.art-dot').forEach((d, i) => {
        d.style.opacity = String(eo((t - P.c(2) - i * 0.006) / 0.45) * 0.9);
      });
    });
  };
  root.PRESENT = PRESENT;
})(window);
