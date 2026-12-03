(function (root) {
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const eo = (x) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  const PRESENT = {};
  const SUPPORTS = ['timeline', 'audit', 'chain', 'steps', 'meter', 'datacol', 'tagrow'];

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
    const head = `<div class="shead build" data-at="2">SIGNAL / ${esc(spec.kicker || '')}</div>`;
    if (kind === 'timeline') {
      return head + `<div class="timeline"><span class="build" data-at="2">${esc(a.k)}</span><i>→</i><span class="build" data-at="3">${esc(b.k)}</span><i>→</i><span class="build" data-at="4">${esc(c.k || '现在')}</span></div>`;
    }
    if (kind === 'audit') {
      return head + `<div class="audit">` +
        `<div class="ar build" data-at="2"><b>01</b>${esc(a.k)}<em>${esc(a.v)}</em></div>` +
        `<div class="ar build" data-at="3"><b>02</b>${esc(b.k)}<em>${esc(b.v)}</em></div>` +
        `<div class="ar build" data-at="4"><b>03</b>${esc(c.k || '下一步')}<em>${esc(c.v || '—')}</em></div></div>`;
    }
    if (kind === 'chain') {
      return head + `<div class="chain"><span class="build" data-at="2">${esc(a.k)}</span><i>→</i><span class="build" data-at="3">${esc(b.k)}</span><i>→</i><span class="build" data-at="4">${esc(c.k || '行动')}</span></div>`;
    }
    if (kind === 'steps') {
      return head + `<div class="steps">` +
        `<div class="build" data-at="2"><b>01</b>${esc(a.k)}</div>` +
        `<div class="build" data-at="3"><b>02</b>${esc(b.k)}</div>` +
        `<div class="build" data-at="4"><b>03</b>${esc(c.k || '下一步')}</div></div>`;
    }
    if (kind === 'meter') {
      return head + `<div class="meter"><span>${esc(a.k)}</span><div class="bar"><i></i></div><b>${esc(a.v || '100%')}</b></div>`;
    }
    if (kind === 'datacol') {
      return head + `<div class="datacol">` +
        `<div class="build" data-at="2"><b>${esc(a.k)}</b><em>${esc(a.v)}</em></div>` +
        `<div class="build" data-at="3"><b>${esc(b.k)}</b><em>${esc(b.v)}</em></div></div>`;
    }
    return head + `<div class="tagrow"><span class="build" data-at="2">${esc(spec.kicker || '关系')}</span><span class="build" data-at="3">${esc(a.k)}</span><span class="build" data-at="4">${esc(b.k)}</span></div>`;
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
    el.style.setProperty('--red', spec.accent || '#FF6B6B');
    el.style.setProperty('--accent2', spec.accent2 || '#7FB2FF');
    const art = el.querySelector('#art');
    const artId = spec.art || spec.id;
    if (root.TRUST_ART && root.TRUST_ART[artId]) art.innerHTML = root.TRUST_ART[artId](spec);
    art.style.opacity = '0';
    const builds = Array.from(el.querySelectorAll('.build'));
    const draws = Array.from(el.querySelectorAll('.draw')).filter((d) => d.tagName.toLowerCase() !== 'rect');
    draws.forEach((d) => {
      try { const L = d.getTotalLength(); d.style.strokeDasharray = `${L} ${L}`; d.style.strokeDashoffset = String(L); } catch (e) {}
    });
    const meter = el.querySelector('.meter .bar i');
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
      if (meter) meter.style.width = `${(100 * eo((t - P.c(3)) / 0.8)).toFixed(2)}%`;
    });
  };
  root.PRESENT = PRESENT;
})(window);

