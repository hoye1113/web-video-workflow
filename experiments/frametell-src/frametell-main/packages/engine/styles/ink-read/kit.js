/* Ink read kit · vertical titles, seals, book rules, line-art windows and a quiet folio.
 * All motion is a pure function of page time. */
(function () {
  const { s, h, col, clamp, ease, Builder } = PV;
  const B = Builder.prototype;
  const fmt = (n) => (+n).toFixed(2);
  const pad2 = (n) => String(n).padStart(2, '0');

  function line(B, parent, x1, y1, x2, y2, o = {}) {
    const el = s('line', {
      x1, y1, x2, y2,
      stroke: col(o.color || 'faint'),
      'stroke-width': o.sw ?? 1,
      'stroke-linecap': 'round',
    }, parent);
    const at = o.at ?? 0, dur = o.dur ?? 0.7;
    const len = Math.hypot(x2 - x1, y2 - y1) || 1;
    if (o.dashed) {
      el.setAttribute('stroke-dasharray', o.dash || '3 8');
      el.style.opacity = '0';
      B.tick((lt) => { el.style.opacity = ((o.opacity ?? 1) * ease.out(clamp((lt - at) / dur))).toFixed(3); });
    } else {
      el.style.strokeDasharray = `${len} ${len}`;
      el.style.strokeDashoffset = len;
      B.tick((lt) => {
        const k = ease.out(clamp((lt - at) / dur));
        el.style.strokeDashoffset = (len * (1 - k)).toFixed(2);
        el.style.opacity = ((o.opacity ?? 1) * k).toFixed(3);
      });
    }
    return el;
  }

  function path(B, parent, d, o = {}) {
    const el = s('path', {
      d,
      fill: o.fill ? col(o.fill) : 'none',
      stroke: o.stroke === false ? 'none' : col(o.color || 'soft'),
      'stroke-width': o.sw ?? 1.4,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }, parent);
    const at = o.at ?? 0, dur = o.dur ?? 0.8;
    const len = el.getTotalLength() || 1;
    el.style.strokeDasharray = `${len} ${len}`;
    el.style.strokeDashoffset = len;
    B.tick((lt) => {
      const k = ease.out(clamp((lt - at) / dur));
      el.style.strokeDashoffset = (len * (1 - k)).toFixed(2);
      el.style.opacity = ((o.opacity ?? 1) * k).toFixed(3);
    });
    return el;
  }

  function circle(B, parent, cx, cy, r, o = {}) {
    const el = s('circle', {
      cx, cy, r,
      fill: o.fill ? col(o.fill) : 'none',
      stroke: o.stroke === false ? 'none' : col(o.color || 'soft'),
      'stroke-width': o.sw ?? 1.1,
    }, parent);
    const at = o.at ?? 0, dur = o.dur ?? 0.5;
    el.style.opacity = '0';
    B.tick((lt) => {
      const k = ease.out(clamp((lt - at) / dur));
      el.style.opacity = ((o.opacity ?? 1) * k).toFixed(3);
      el.style.transform = `translate(${cx}px ${cy}px) scale(${(0.9 + 0.1 * k).toFixed(3)}) translate(${-cx}px ${-cy}px)`;
    });
    return el;
  }

  /* ── ground for a night page ───────────────────────────── */
  B.inkGround = function (o = {}) {
    const g = s('g', {}, this.svg);
    s('rect', { x: 0, y: 0, width: 1920, height: 1080, fill: col(o.color || 'paper') }, g);
    if (o.glow !== false) {
      s('ellipse', { cx: 980, cy: 330, rx: 680, ry: 360, fill: col('goldF'), opacity: 0.28, filter: 'blur(70px)' }, g);
    }
    return g;
  };

  /* ── masthead + folio (HUD) ────────────────────────────── */
  B.inkMasthead = function (index, total, o = {}) {
    const at = o.at ?? 0.08;
    const top = o.top ?? 62;
    line(this, this.svg, 120, top, 1800, top, { color: 'faint', sw: 1, at, dur: 1.0, opacity: 0.9 });
    line(this, this.svg, 120, top, 300, top, { color: 'red', sw: 1.4, at: at + 0.08, dur: 0.7 });
    circle(this, this.svg, 120, 86, 3.2, { color: 'red', fill: 'red', stroke: false, at: at + 0.05, dur: 0.35 });

    const a = this.text(`${pad2(index)} / ${pad2(total)}`, {
      x: 136, y: 73, size: 14, font: 'mono', color: 'red', at, mode: 'fade', dur: 0.5,
    });
    a.el.style.letterSpacing = '0.16em';

    const b = this.text(o.title || 'INK READ', {
      x: 300, y: 73, size: 12, font: 'mono', color: 'muted', at: at + 0.12, mode: 'fade', dur: 0.6,
    });
    b.el.style.letterSpacing = '0.22em';

    const r = this.text('墨读 / INK READ', {
      x: 1800, y: 73, w: 260, align: 'r', size: 11, font: 'mono', color: 'muted', at: at + 0.2, mode: 'fade', dur: 0.6,
    });
    r.el.style.letterSpacing = '0.16em';
  };

  B.inkFolio = function (left, right, o = {}) {
    const at = o.at ?? 1.0;
    const l = this.text(left, { x: 120, y: 820, size: 11, font: 'mono', color: 'muted', at, mode: 'fade', dur: 0.4 });
    l.el.style.letterSpacing = '0.14em';
    const r = this.text(right, { x: 1800, y: 820, w: 300, align: 'r', size: 11, font: 'mono', color: 'muted', at: at + 0.08, mode: 'fade', dur: 0.4 });
    r.el.style.letterSpacing = '0.14em';
  };

  /* ── vertical title + seal ─────────────────────────────── */
  B.inkVerticalTitle = function (str, o = {}) {
    const x = o.x ?? 1600, y = o.y ?? 150;
    const size = o.size ?? 86;
    const el = h('div', 'tx display vertical', null, this.html);
    Object.assign(el.style, {
      left: x + 'px',
      top: y + 'px',
      fontSize: size + 'px',
      lineHeight: String(o.lh ?? 1.08),
      color: col(o.color || 'gold'),
      letterSpacing: o.track ?? '0.08em',
      fontWeight: '400',
      whiteSpace: 'nowrap',
      opacity: '1',
    });
    const spans = [];
    for (const ch of Array.from(str)) {
      const sp = h('span', 'ch', ch === ' ' ? '&nbsp;' : ch, el);
      sp.style.display = 'inline-block';
      sp.style.opacity = '0';
      sp.style.willChange = 'opacity, transform, filter';
      spans.push(sp);
    }
    const at = o.at ?? 0.35, dur = o.dur ?? 0.55, stagger = o.stagger ?? 0.06;
    this.tick((lt) => {
      for (let i = 0; i < spans.length; i++) {
        const k = ease.out(clamp((lt - at - i * stagger) / dur));
        const sp = spans[i];
        sp.style.opacity = k.toFixed(3);
        sp.style.transform = k >= 1 ? '' : `translateX(${((1 - k) * 0.16).toFixed(3)}em)`;
        sp.style.filter = k >= 0.98 ? 'none' : `blur(${((1 - k) * 4).toFixed(2)}px)`;
      }
    });
    const hh = size * str.length * 1.08 + 20;
    line(this, this.svg, x - 28, y, x - 28, y + hh, { color: 'faint', sw: 1, at: at - 0.1, dur: 0.8, opacity: 0.85 });
    line(this, this.svg, x - 42, y, x - 12, y, { color: 'red', sw: 1.2, at: at + 0.2, dur: 0.35 });
    line(this, this.svg, x - 42, y + hh, x - 12, y + hh, { color: 'faint', sw: 1, at: at + 0.4, dur: 0.35, opacity: 0.7 });
    if (o.seal) {
      this.inkSeal(o.seal, x + size * 0.44, y + hh + 38, o.sealSize ?? 48, { at: at + 0.55 });
    }
    return el;
  };

  B.inkSeal = function (char, x, y, size = 48, o = {}) {
    const el = h('div', 'seal', null, this.html);
    Object.assign(el.style, {
      left: (x - size / 2) + 'px',
      top: (y - size / 2) + 'px',
      width: size + 'px',
      height: size + 'px',
      fontSize: (size * 0.52) + 'px',
      lineHeight: size + 'px',
      opacity: '0',
    });
    el.textContent = char;
    const at = o.at ?? 0, dur = o.dur ?? 0.45;
    this.tick((lt) => {
      const k = ease.out(clamp((lt - at) / dur));
      el.style.opacity = k.toFixed(3);
      const s0 = 1.55 - 0.55 * k;
      el.style.transform = `rotate(${(-2.4).toFixed(1)}deg) scale(${s0.toFixed(3)})`;
      el.style.filter = k >= 0.98 ? 'none' : `blur(${((1 - k) * 2).toFixed(2)}px)`;
    });
    return el;
  };

  /* ── quote + body ──────────────────────────────────────── */
  B.inkQuote = function (str, o = {}) {
    const el = h('div', 'tx display', null, this.html);
    const size = o.size ?? 58;
    Object.assign(el.style, {
      left: (o.x ?? 170) + 'px',
      top: (o.y ?? 260) + 'px',
      fontSize: size + 'px',
      lineHeight: String(o.lh ?? 1.45),
      color: col(o.color || 'ink'),
      letterSpacing: o.track ?? '0.035em',
      whiteSpace: 'pre',
    });
    if (o.w) el.style.width = o.w + 'px';
    if (o.align === 'c') {
      const w = o.w ?? 1200;
      el.style.width = w + 'px';
      el.style.left = (o.x - w / 2) + 'px';
      el.style.textAlign = 'center';
    }
    const spans = [];
    const lines = String(str).split('\n');
    for (const text of lines) {
      const row = h('div', 'line', null, el);
      row.style.whiteSpace = 'pre';
      for (const ch of Array.from(text)) {
        const sp = h('span', 'ch', ch === ' ' ? '&nbsp;' : ch, row);
        sp.style.display = 'inline-block';
        sp.style.opacity = '0';
        sp.style.willChange = 'opacity, transform, filter';
        spans.push(sp);
      }
    }
    const at = o.at ?? 0.4, dur = o.dur ?? 0.55, stagger = o.stagger ?? 0.028;
    this.tick((lt) => {
      for (let i = 0; i < spans.length; i++) {
        const k = ease.out(clamp((lt - at - i * stagger) / dur));
        const sp = spans[i];
        sp.style.opacity = k.toFixed(3);
        sp.style.transform = k >= 1 ? '' : `translateY(${((1 - k) * 0.22).toFixed(3)}em)`;
        sp.style.filter = k >= 0.98 ? 'none' : `blur(${((1 - k) * 4).toFixed(2)}px)`;
      }
    });
    const hh = lines.length * size * (o.lh ?? 1.45) - size * 0.35;
    if (o.align !== 'c') {
      line(this, this.svg, (o.x ?? 170) - 30, (o.y ?? 260) + 4, (o.x ?? 170) - 30, (o.y ?? 260) + hh, {
        color: 'red', sw: 2.2, at: at - 0.1, dur: 0.7,
      });
    }
    return el;
  };

  B.inkBody = function (str, o = {}) {
    return this.text(str, {
      x: o.x ?? 170, y: o.y ?? 500, w: o.w ?? 720, size: o.size ?? 32,
      font: 'hand', color: o.color || 'soft', at: o.at ?? 0.7,
      mode: 'fade', dur: o.dur ?? 0.55, lh: o.lh ?? 1.8,
    });
  };

  B.inkRule = function (x1, x2, y, o = {}) {
    line(this, this.svg, x1, y, x2, y, { color: o.color || 'faint', sw: o.sw ?? 1, at: o.at ?? 0.5, dur: o.dur ?? 0.8, opacity: o.opacity ?? 0.8 });
    if (o.dot !== false) circle(this, this.svg, x1, y, 2.4, { color: o.dotColor || 'red', fill: o.dotColor || 'red', stroke: false, at: (o.at ?? 0.5) + 0.1, dur: 0.3 });
  };

  B.inkList = function (items, o = {}) {
    const x = o.x ?? 170, y = o.y ?? 470, gap = o.gap ?? 88;
    items.forEach((item, i) => {
      const yy = y + i * gap;
      this.text(pad2(i + 1), {
        x, y: yy, size: 12, font: 'mono', color: 'red', at: 0.65 + i * 0.2, mode: 'fade', dur: 0.35,
      });
      this.text(item, {
        x: x + 54, y: yy - 12, size: o.size ?? 32, font: 'display', color: 'ink',
        at: 0.72 + i * 0.2, mode: 'fade', dur: 0.4, w: 700,
      });
      line(this, this.svg, x, yy + 34, x + 620, yy + 34, { color: 'faint', sw: 1, at: 0.8 + i * 0.2, dur: 0.55, opacity: 0.7 });
    });
  };

  /* ── line art ─────────────────────────────────────────── */
  B.inkMoon = function (x, y, r, o = {}) {
    const g = s('g', {}, this.svg);
    circle(this, g, x, y, r, { color: o.color || 'gold', fill: 'goldF', sw: 1.2, at: o.at ?? 0.5, dur: 0.7, opacity: 0.9 });
    circle(this, g, x, y, r * 0.86, { color: 'gold', sw: 0.7, at: (o.at ?? 0.5) + 0.15, dur: 0.5, opacity: 0.35 });
    return g;
  };

  B.inkWindow = function (x, y, w, hh, o = {}) {
    const g = s('g', {}, this.svg);
    if (o.moon !== false) this.inkMoon(x + w * 0.72, y + hh * 0.2, o.moonR ?? 42, { at: (o.at ?? 0.7) - 0.2 });
    path(this, g, `M${x} ${y} H${x + w} V${y + hh} H${x} Z`, { color: o.color || 'gold', sw: 1.5, at: o.at ?? 0.7, dur: 0.8 });
    line(this, g, x + w / 3, y, x + w / 3, y + hh, { color: 'gold', sw: 0.9, at: (o.at ?? 0.7) + 0.25, dur: 0.55, opacity: 0.8 });
    line(this, g, x + w * 2 / 3, y, x + w * 2 / 3, y + hh, { color: 'gold', sw: 0.9, at: (o.at ?? 0.7) + 0.3, dur: 0.55, opacity: 0.8 });
    line(this, g, x, y + hh / 2, x + w, y + hh / 2, { color: 'gold', sw: 0.9, at: (o.at ?? 0.7) + 0.35, dur: 0.55, opacity: 0.8 });
    return g;
  };

  B.inkCrack = function (x, y, w, hh, o = {}) {
    const g = s('g', {}, this.svg);
    const mid = x + w / 2;
    path(this, g, `M${mid} ${y} L${mid - w * 0.1} ${y + hh * 0.22} L${mid + w * 0.07} ${y + hh * 0.42} L${mid - w * 0.12} ${y + hh * 0.6} L${mid + w * 0.05} ${y + hh * 0.78} L${mid} ${y + hh}`, {
      color: 'red', sw: o.sw ?? 1.5, at: o.at ?? 0.7, dur: 0.9,
    });
    path(this, g, `M${mid - w * 0.04} ${y + hh * 0.3} L${mid - w * 0.2} ${y + hh * 0.38}`, { color: 'red', sw: 0.8, at: (o.at ?? 0.7) + 0.4, dur: 0.4, opacity: 0.6 });
    return g;
  };

  B.inkHouse = function (x, y, w, o = {}) {
    const g = s('g', {}, this.svg);
    const hh = o.h ?? w * 0.58;
    path(this, g, `M${x} ${y + 52} L${x + w / 2} ${y} L${x + w} ${y + 52}`, { color: 'gold', sw: 1.5, at: o.at ?? 0.7, dur: 0.8 });
    path(this, g, `M${x + 20} ${y + 52} V${y + hh} H${x + w - 20} V${y + 52}`, { color: 'gold', sw: 1.3, at: (o.at ?? 0.7) + 0.2, dur: 0.8 });
    path(this, g, `M${x + w * 0.43} ${y + hh} V${y + hh - 42} H${x + w * 0.57} V${y + hh}`, { color: 'gold', sw: 1, at: (o.at ?? 0.7) + 0.55, dur: 0.5 });
    line(this, g, x - 16, y + hh + 16, x + w + 16, y + hh + 16, { color: 'soft', sw: 1.1, at: (o.at ?? 0.7) + 0.75, dur: 0.6, opacity: 0.7 });
    return g;
  };

  B.inkSprout = function (x, y, hh, o = {}) {
    const g = s('g', {}, this.svg);
    path(this, g, `M${x} ${y + hh} C${x - 8} ${y + hh * 0.62} ${x + 2} ${y + hh * 0.38} ${x} ${y + hh * 0.12}`, { color: 'green', sw: 1.5, at: o.at ?? 0.7, dur: 0.8 });
    path(this, g, `M${x} ${y + hh * 0.55} C${x - 52} ${y + hh * 0.48} ${x - 64} ${y + hh * 0.28} ${x - 58} ${y + hh * 0.22} C${x - 30} ${y + hh * 0.24} ${x - 12} ${y + hh * 0.38} ${x} ${y + hh * 0.55} Z`, { color: 'green', sw: 1.1, fill: 'greenF', at: (o.at ?? 0.7) + 0.25, dur: 0.7 });
    path(this, g, `M${x} ${y + hh * 0.35} C${x + 42} ${y + hh * 0.3} ${x + 60} ${y + hh * 0.14} ${x + 56} ${y + hh * 0.08} C${x + 30} ${y + hh * 0.1} ${x + 12} ${y + hh * 0.22} ${x} ${y + hh * 0.35} Z`, { color: 'green', sw: 1.1, fill: 'greenF', at: (o.at ?? 0.7) + 0.4, dur: 0.7 });
    return g;
  };

  B.inkScale = function (x, y, w, o = {}) {
    const g = s('g', {}, this.svg);
    const beamY = y + 34;
    line(this, g, x, y + 170, x, beamY, { color: 'soft', sw: 1.1, at: o.at ?? 0.7, dur: 0.6 });
    line(this, g, x - w / 2, beamY, x + w / 2, beamY, { color: 'soft', sw: 1.1, at: (o.at ?? 0.7) + 0.1, dur: 0.7 });
    path(this, g, `M${x - w / 2} ${beamY} L${x - w / 2 + 16} ${beamY + 46} M${x - w / 2 - 20} ${beamY + 46} H${x - w / 2 + 20}`, { color: 'soft', sw: 0.9, at: (o.at ?? 0.7) + 0.35, dur: 0.5 });
    path(this, g, `M${x + w / 2} ${beamY} L${x + w / 2 - 16} ${beamY + 46} M${x + w / 2 - 20} ${beamY + 46} H${x + w / 2 + 20}`, { color: 'soft', sw: 0.9, at: (o.at ?? 0.7) + 0.4, dur: 0.5 });
    circle(this, g, x, beamY, 4, { color: 'red', fill: 'red', stroke: false, at: (o.at ?? 0.7) + 0.2, dur: 0.3 });
    return g;
  };

  B.inkTwoNodes = function (x1, y1, x2, y2, o = {}) {
    const g = s('g', {}, this.svg);
    line(this, g, x1, y1, x2, y2, { color: 'soft', sw: 1, at: o.at ?? 0.7, dur: 0.7, opacity: 0.7 });
    circle(this, g, x1, y1, o.r ?? 8, { color: 'red', sw: 1.2, at: o.at ?? 0.7, dur: 0.5 });
    circle(this, g, x2, y2, o.r ?? 8, { color: 'red', sw: 1.2, at: (o.at ?? 0.7) + 0.12, dur: 0.5 });
    circle(this, g, x1, y1, Math.max(2, (o.r ?? 8) * 0.25), { color: 'red', fill: 'red', stroke: false, at: (o.at ?? 0.7) + 0.2, dur: 0.3 });
    circle(this, g, x2, y2, Math.max(2, (o.r ?? 8) * 0.25), { color: 'red', fill: 'red', stroke: false, at: (o.at ?? 0.7) + 0.32, dur: 0.3 });
    return g;
  };

  /* theme-aware subtitles live on the page, so paper and night can coexist */
  B.inkLiveSubs = function (o = {}) {
    line(this, this.svg, 820, 872, 1100, 872, { color: 'faint', sw: 1, at: o.at ?? 0.6, dur: 0.6, opacity: 0.7 });
    const el = h('div', 'tx hand', null, this.html);
    Object.assign(el.style, {
      left: '120px',
      top: '898px',
      width: '1680px',
      textAlign: 'center',
      fontSize: (o.size ?? 38) + 'px',
      lineHeight: '1.4',
      color: col(o.color || 'ink'),
      letterSpacing: '0.035em',
      whiteSpace: 'normal',
      opacity: '0',
      textShadow: STYLE.theme === 'night'
        ? '0 2px 18px rgba(0,0,0,0.82)'
        : '0 2px 16px rgba(255,248,235,0.55)',
    });
    const cues = this.page.cues || [];
    this.tick((lt) => {
      const abs = this.page.start + lt;
      let cur = null;
      for (const c of cues) {
        if (abs >= c.start && abs < c.end) { cur = c; break; }
      }
      if (cur) {
        if (el._t !== cur.sub) { el._t = cur.sub; el.textContent = cur.sub; }
        el.style.opacity = '1';
      } else {
        el.style.opacity = '0';
      }
    });
    return el;
  };

  B.inkVerticalLabel = function (str, x, y, o = {}) {
    const el = h('div', 'tx mono vertical', null, this.html);
    Object.assign(el.style, {
      left: x + 'px', top: y + 'px', fontSize: (o.size ?? 11) + 'px',
      color: col(o.color || 'muted'), letterSpacing: o.track ?? '0.2em', opacity: '0.8',
    });
    el.textContent = str;
    return el;
  };
})();
