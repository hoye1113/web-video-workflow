(function (root) {
  const T = {};
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const eo = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const ei = (x) => { x = clamp(x); return x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; };
  const esc = (s) => String(s == null ? '' : s);

  function labelRows(labels) {
    return (labels || []).map((s) => {
      const i = s.indexOf(' / ');
      const k = i >= 0 ? s.slice(0, i) : '';
      const v = i >= 0 ? s.slice(i + 3) : s;
      return `<div class="row"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`;
    }).join('');
  }

  T.render = (P, spec) => {
    const total = 43;
    const layout = spec.layout || 'l';
    const chNo = parseInt(String(spec.chapter).slice(0, 2), 10) || 1;
    const pageNo = parseInt(String(spec.id).slice(1), 10) || 1;
    const rails = Array.from({ length: 7 }, (_, i) => `<i class="${i + 1 === chNo ? 'on' : ''}"></i>`).join('');
    const title = spec.title || ['', ''];
    const accentLine = spec.accentLine == null ? 1 : spec.accentLine;
    const titleHtml = title.map((line, i) => `<span class="${i === accentLine ? 'accent' : ''}">${esc(line)}</span>`).join('<br>');
    const html = `
      <div class="bg-grid"></div><div class="glow"></div><div class="glow2"></div>
      <div class="frame"></div><div class="grain"></div>
      <div class="chaprail">${rails}</div>
      ${['p05', 'p11', 'p15', 'p23', 'p31', 'p39'].includes(spec.id) ? `<div class="chapcard" id="chapcard"><span>CHAPTER</span><b>${String(chNo).padStart(2, '0')}</b><em>${esc(String(spec.chapter).slice(3))}</em></div>` : ''}
      <div class="ghostpage">${String(pageNo).padStart(2, '0')}</div>
      ${spec.type === 'statement' || spec.type === 'end' ? '' : `<div class="bgword">${esc(spec.word || String(title[1] || '').slice(0, 2))}</div>`}
      <div class="topline"><span>${esc(spec.chapter)}</span><span>${esc(spec.id).toUpperCase()} / ${total}</span></div>
      <div class="vlabel">TRUST / REPAIR / 2026</div>
      <div class="head" id="head">
        <div class="kicker">${esc(spec.kicker)}</div>
        <h1>${titleHtml}</h1>
      </div>
      <div class="motif" id="motif"></div>
      <div class="labels" id="labels">${labelRows(spec.labels)}</div>
      <div class="pullquote" id="note">${esc(spec.note)}</div>
      <div class="footline"><span>RELATIONSHIP TRUST / REPAIR</span><span>${esc(spec.chapter)}</span></div>
    `;
    const rootEl = SIG.root(P, `tr dark lay-${layout} tr-${spec.type}`, html);
    rootEl.style.setProperty('--red', spec.accent || '#FF4D3D');
    rootEl.style.setProperty('--accent', spec.accent || '#FF4D3D');
    rootEl.style.setProperty('--accent2', spec.accent2 || '#6C9BFF');
    const head = rootEl.querySelector('#head');
    const note = rootEl.querySelector('#note');
    const motif = rootEl.querySelector('#motif');
    const labels = rootEl.querySelectorAll('.labels .row');
    const maxLen = Math.max(...title.map((s) => String(s).length), 1);
    const h1 = head.querySelector('h1');
    let size;
    if (spec.type === 'statement' || spec.type === 'end') {
      size = layout === 'c' ? 150 : layout === 'r' ? 120 : layout === 'b' ? 124 : 132;
    } else {
      size = layout === 'c' ? 124 : layout === 'r' ? 104 : layout === 'b' ? 112 : 116;
    }
    if (maxLen >= 11) size = Math.min(size, layout === 'c' ? 104 : 94);
    else if (maxLen >= 9) size = Math.min(size, layout === 'c' ? 114 : 102);
    h1.style.fontSize = size + 'px';
    P.tick((lt) => {
      const t = Math.max(0, lt);
      const p = eo(t / 0.62);
      head.style.clipPath = `inset(0 ${(100 - 100 * p).toFixed(2)}% 0 0)`;
      note.style.opacity = String(0.95 * eo((t - P.c(1)) / 0.55));
      labels.forEach((el, i) => {
        const q = eo((t - P.c(2) - i * 0.12) / 0.45);
        el.style.opacity = String(q * 0.65);
        el.style.transform = `translateY(${((1 - q) * 10).toFixed(1)}px)`;
      });
      const cc = rootEl.querySelector('#chapcard');
      if (cc) {
        const out = clamp((t - 0.72) / 0.28);
        if (t > 1.0) cc.style.display = 'none';
        else {
          cc.style.opacity = String(1 - out);
          cc.style.transform = `translateY(${(-44 * out).toFixed(1)}px)`;
        }
      }
    });
    if (window.TRUST_ART && TRUST_ART[spec.id]) {
      motif.innerHTML = TRUST_ART[spec.id](spec);
      const art = motif.querySelector('.art');
      const draws = Array.from(motif.querySelectorAll('.draw'));
      draws.forEach((d) => {
        try {
          const len = d.getTotalLength();
          d.style.strokeDasharray = `${len} ${len}`;
          d.style.strokeDashoffset = String(len);
        } catch (e) { /* geometry without length */ }
      });
      P.tick((lt) => {
        const p = eo(lt / 1.15);
        draws.forEach((d) => {
          try {
            const len = d.getTotalLength();
            d.style.strokeDashoffset = String(len * (1 - p));
          } catch (e) { /* ignore */ }
        });
        const dots = motif.querySelectorAll('.art-dot');
        dots.forEach((d, i) => {
          const q = eo((lt - 0.1 - i * 0.006) / 0.45);
          d.style.opacity = String(q * 0.9);
        });
        if (art) art.style.opacity = String(0.45 + 0.55 * eo(lt / 0.65));
        if (art) {
          const z = 1 + 0.03 * eo(lt / Math.max(2, P.endT));
          art.style.transform = `scale(${z.toFixed(4)})`;
          art.style.transformOrigin = 'center';
        }
      });
    } else {
      (MOTIF[spec.type] || MOTIF.statement)(P, rootEl, spec, motif, { clamp, eo, ei, esc });
    }
  };

  const MOTIF = {};

  MOTIF.statement = (P, rootEl, spec, motif) => {
    motif.innerHTML = `<div class="ghostword">${esc(spec.word || '信')}</div><div class="redline" id="rl"></div>`;
    const rl = motif.querySelector('#rl');
    const gw = motif.querySelector('.ghostword');
    P.tick((lt) => {
      const p = eo(lt / 0.8);
      rl.style.transform = `scaleY(${p.toFixed(3)})`;
      rl.style.transformOrigin = 'top center';
      gw.style.transform = `translateY(${((1 - eo(lt / 1.2)) * 30).toFixed(1)}px)`;
    });
  };

  MOTIF.crack = (P, rootEl, spec, motif) => {
    const lb = spec.labels || [];
    motif.innerHTML = `
      <div class="ghostword">裂</div>
      <svg class="crack" viewBox="0 0 820 740">
        <path class="ghost" d="M420 20 L380 160 L450 250 L350 360 L440 470 L370 580 L410 720"></path>
        <path id="ck" d="M420 20 L380 160 L450 250 L350 360 L440 470 L370 580 L410 720"></path>
      </svg>
      <div class="block left"><b>BEFORE</b><span>${esc((lb[0] || '').split(' / ')[0] || '信任')}</span></div>
      <div class="block right"><b>AFTER</b><span>${esc((lb[1] || '').split(' / ')[0] || '防备')}</span></div>
      <div class="shards" id="sh"></div>`;
    const ck = motif.querySelector('#ck');
    const len = ck.getTotalLength();
    ck.style.strokeDasharray = `${len} ${len}`;
    ck.style.strokeDashoffset = String(len);
    const sh = motif.querySelector('#sh');
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('i');
      s.style.left = `${40 + Math.random() * 740}px`;
      s.style.top = `${40 + Math.random() * 620}px`;
      s.style.opacity = '0';
      sh.appendChild(s);
    }
    const bits = Array.from(sh.children);
    P.tick((lt) => {
      const t = Math.max(0, lt);
      const p = eo(t / 1.4);
      ck.style.strokeDashoffset = String(len * (1 - p));
      bits.forEach((b, i) => {
        const q = clamp((t - 0.3 - i * 0.04) / 0.7);
        b.style.opacity = String(q * 0.65);
        b.style.transform = `translate(${Math.sin(i) * 20 * q}px, ${q * (20 + (i % 5) * 12)}px)`;
      });
    });
  };

  MOTIF.radar = (P, rootEl, spec, motif) => {
    motif.innerHTML = `
      <div class="radar">
        <div class="ring r1"></div><div class="ring r2"></div><div class="ring r3"></div>
        <div class="cross"></div><div class="cross h"></div>
        <div class="sweep" id="sweep"></div>
        <div class="blip" id="b1" style="left:68%;top:30%"></div>
        <div class="blip" id="b2" style="left:38%;top:64%"></div>
        <div class="blip" id="b3" style="left:72%;top:72%"></div>
        <div class="tag" style="left:6%;top:14%">SIGNAL / 细节</div>
        <div class="tag" style="right:6%;bottom:14%">NOISE / 脑补</div>
      </div>`;
    const sweep = motif.querySelector('#sweep');
    const blips = ['#b1', '#b2', '#b3'].map((s) => motif.querySelector(s));
    P.tick((lt) => {
      const t = Math.max(0, lt);
      sweep.style.transform = `rotate(${(t * 46).toFixed(1)}deg)`;
      blips.forEach((b, i) => {
        const q = 0.35 + 0.65 * Math.max(0, Math.sin(t * 2.2 + i * 2.1));
        b.style.opacity = q.toFixed(2);
        b.style.transform = `scale(${(0.8 + 0.4 * q).toFixed(2)})`;
      });
    });
  };

  MOTIF.loop = (P, rootEl, spec, motif) => {
    const text = spec.steps || spec.title || ['念头', '脑补', '争吵'];
    motif.innerHTML = `
      <div class="loop">
        <div class="loopring" id="ring"></div>
        <div class="node" style="left:50%;top:0"><b>01</b>${esc(text[0] || '念头')}</div>
        <div class="node" style="left:88%;top:72%"><b>02</b>${esc(text[1] || '脑补')}</div>
        <div class="node" style="left:12%;top:72%"><b>03</b>${esc(text[2] || '争吵')}</div>
        <div class="center">${esc(spec.word || '内耗')}</div>
      </div>`;
    const ring = motif.querySelector('#ring');
    const nodes = motif.querySelectorAll('.node');
    P.tick((lt) => {
      const t = Math.max(0, lt);
      ring.style.transform = `rotate(${(t * 8).toFixed(1)}deg)`;
      nodes.forEach((n, i) => {
        const q = eo((t - P.c(i) + 0.2) / 0.5);
        n.style.opacity = String(q);
        n.style.transform = `translate(-50%,-50%) scale(${(0.9 + 0.1 * q).toFixed(2)})`;
      });
    });
  };

  MOTIF.steps = (P, rootEl, spec, motif) => {
    const steps = spec.steps || [spec.title[0], spec.title[1], spec.note];
    motif.innerHTML = `<div class="steps">${steps.slice(0, 4).map((s, i) =>
      `<div class="step"><b>0${i + 1}</b><span>${esc(s)}</span><i></i></div>`).join('')}</div>`;
    const rows = motif.querySelectorAll('.step');
    P.tick((lt) => {
      const t = Math.max(0, lt);
      rows.forEach((r, i) => {
        const q = eo((t - P.c(i) + 0.15) / 0.5);
        r.style.opacity = String(q);
        r.style.transform = `translateY(${((1 - q) * 18).toFixed(1)}px)`;
        const bar = r.querySelector('i');
        bar.style.width = `${(100 * q).toFixed(1)}%`;
      });
    });
  };

  MOTIF.window = (P, rootEl, spec, motif) => {
    const rows = spec.steps || (spec.labels || []).map((s) => s.split(' / ')[0]);
    motif.innerHTML = `
      <div class="win">
        <div class="winbar"><i></i><i></i><i></i><span style="font-family:var(--mono);font-size:11px;letter-spacing:.16em;margin-left:10px;opacity:.6">TRANSPARENCY / OPEN</span></div>
        ${rows.slice(0, 4).map((r, i) => `<div class="row"><span>0${i + 1} / ${esc(r)}</span><b>OPEN</b></div>`).join('')}
        <div class="winbig">OPEN</div>
        <div class="winmeter"><span>TRANSPARENCY</span><b>100%</b><div class="bar"><i></i></div></div>
        <div class="glass"></div>
      </div>
      <div class="scan" id="scan"></div>`;
    const scan = motif.querySelector('#scan');
    P.tick((lt) => {
      const t = Math.max(0, lt);
      scan.style.top = `${(t * 120) % 100}%`;
      scan.style.opacity = String(0.35 + 0.35 * Math.sin(t * 4));
    });
  };

  MOTIF.mirror = (P, rootEl, spec, motif) => {
    const sides = spec.sides || [spec.title[0], spec.title[1]];
    motif.innerHTML = `
      <div class="mirror">
        <div class="panel"><b>LEFT / 你</b><span>${esc(sides[0] || '')}</span></div>
        <div class="panel"><b>RIGHT / 他</b><span>${esc(sides[1] || '')}</span></div>
        <div class="split" id="split"></div>
        <div class="mirrorword">MIRROR / 反照</div>
      </div>`;
    const split = motif.querySelector('#split');
    P.tick((lt) => {
      const p = eo(lt / 0.8);
      split.style.transform = `scaleY(${p.toFixed(3)})`;
      split.style.transformOrigin = 'top center';
    });
  };

  MOTIF.dial = (P, rootEl, spec, motif) => {
    const zones = spec.zones || ['合理警觉', '过度多疑'];
    motif.innerHTML = `
      <div class="ghostword">度</div>
      <div class="dial">
        <svg viewBox="0 0 640 420">
          <path class="arc" d="M60 360 A260 260 0 0 1 580 360"></path>
          <path class="zone" d="M60 360 A260 260 0 0 1 175 145" stroke="#35E0D0"></path>
          <path class="zone" d="M175 145 A260 260 0 0 1 465 145" stroke="#FFA23A"></path>
          <path class="zone" d="M465 145 A260 260 0 0 1 580 360" stroke="#FF3B2F"></path>
          <circle class="hub" cx="320" cy="360" r="10"></circle>
        </svg>
        <div class="needlebar" id="needle"></div>
        <div class="diallabel l">${esc(zones[0])}</div>
        <div class="diallabel r">${esc(zones[1])}</div>
      </div>`;
    const needle = motif.querySelector('#needle');
    P.tick((lt) => {
      const t = Math.max(0, lt);
      const a = -72 + 144 * ei(t / 2.4);
      needle.style.transform = `rotate(${a.toFixed(2)}deg)`;
    });
  };

  MOTIF.bridge = (P, rootEl, spec, motif) => {
    const sides = spec.sides || ['你', '他'];
    motif.innerHTML = `
      <div class="ghostword">信</div>
      <div class="bridge">
        <svg viewBox="0 0 820 740">
          <path id="arc" d="M110 560 Q410 100 710 560"></path>
          <line x1="110" y1="560" x2="110" y2="680" stroke="currentColor" stroke-width="2" opacity=".3"></line>
          <line x1="710" y1="560" x2="710" y2="680" stroke="currentColor" stroke-width="2" opacity=".3"></line>
        </svg>
        <div class="tower left"><b>${esc(sides[0] || '你')}</b><span>THIS SIDE</span></div>
        <div class="tower right"><b>${esc(sides[1] || '他')}</b><span>THAT SIDE</span></div>
        <div class="midlabel">TRUST / 信任</div>
        <div class="dot" id="dot"></div>
      </div>`;
    const arc = motif.querySelector('#arc');
    const len = arc.getTotalLength();
    arc.style.strokeDasharray = `${len} ${len}`;
    arc.style.strokeDashoffset = String(len);
    const dot = motif.querySelector('#dot');
    P.tick((lt) => {
      const t = Math.max(0, lt);
      const p = eo(t / 1.6);
      arc.style.strokeDashoffset = String(len * (1 - p));
      const u = clamp(t / 3.2) % 1;
      const pt = arc.getPointAtLength(u * len);
      dot.style.left = `${(pt.x / 820 * 100).toFixed(2)}%`;
      dot.style.top = `${(pt.y / 740 * 100).toFixed(2)}%`;
      dot.style.opacity = String(0.5 + 0.5 * Math.sin(t * 3));
    });
  };

  MOTIF.end = (P, rootEl, spec, motif) => {
    motif.innerHTML = `<div class="endmark" id="em"></div><div class="cta">来找我聊聊 →</div>`;
    const em = motif.querySelector('#em');
    P.tick((lt) => {
      const t = Math.max(0, lt);
      em.style.transform = `scale(${(0.7 + 0.3 * (0.5 + 0.5 * Math.sin(t * 2.4))).toFixed(2)})`;
    });
  };

  root.TRUST = T;
})(window);

