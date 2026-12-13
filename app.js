/* =========================================================
   中文互联网流行语考古局 — 交互层
   模块：导航 / 展厅筛选 / 传播时间轴 / 关系网 / 地层 / 弹窗
   ========================================================= */
(function () {
  'use strict';

  /* ---------- 月份工具 ---------- */
  const months = [];
  for (let y = TIME_START.y; y <= TIME_END.y; y++) {
    for (let m = 1; m <= 12; m++) {
      if (y === TIME_END.y && m > TIME_END.m) break;
      months.push(y + '-' + String(m).padStart(2, '0'));
    }
  }
  const idxOf = (y, m) => (y - TIME_START.y) * 12 + (m - 1);
  const pfColor = id => (PLATFORMS.find(p => p.id === id) || {}).color || '#888';
  const pfName = id => (PLATFORMS.find(p => p.id === id) || {}).name || id;
  const byId = id => CORPUS.find(d => d.id === id);
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const NS = 'http://www.w3.org/2000/svg';
  const el = (t, a) => { const n = document.createElementNS(NS, t); for (const k in a) n.setAttribute(k, a[k]); return n; };

  /* ================= 导航 ================= */
  const tabs = $$('.tab');
  const io = new IntersectionObserver(es => {
    es.forEach(e => { if (e.isIntersecting) { tabs.forEach(t => t.classList.toggle('on', t.dataset.go === e.target.id)); } });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['hall', 'timeline', 'net', 'strata'].forEach(id => { const n = document.getElementById(id); if (n) io.observe(n); });
  tabs.forEach(t => t.addEventListener('click', e => {
    e.preventDefault();
    const n = document.getElementById(t.dataset.go);
    if (n) window.scrollTo({ top: n.getBoundingClientRect().top + window.scrollY - 66, behavior: 'smooth' });
  }));

  /* 通用淡入 */
  const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); }), { threshold: .12 });
  $$('.reveal').forEach(n => rio.observe(n));

  /* ================= 展厅 ================= */
  const grid = $('#grid');
  let fCat = 'all', fPlat = 'all', fStr = 'all', fRank = 'all', kw = '';

  function sparkline(d, w = 60, h = 24) {
    const mx = Math.max(...d.spread) || 1;
    return '<span class="spark">' + d.spread.map(v =>
      `<i style="height:${Math.max(2, Math.round(v / mx * 100))}%"></i>`).join('') + '</span>';
  }
  function pass(d) {
    if (fCat !== 'all' && d.cat !== fCat) return false;
    if (fPlat !== 'all' && d.platform !== fPlat) return false;
    if (fStr !== 'all' && d.stratum !== fStr) return false;
    if (fRank !== 'all' && d.rank !== fRank) return false;
    if (kw && !(d.term + d.meaning + d.origin + d.type).toLowerCase().includes(kw)) return false;
    return true;
  }
  function renderHall() {
    const list = CORPUS.filter(pass).sort((a, b) => b.year - a.year);
    grid.innerHTML = list.length ? list.map(d => `
      <article class="relic" data-id="${d.id}">
        <div class="rk">${d.rank} · ${d.type}</div>
        <div class="term">${d.term}</div>
        <div class="mean">${d.meaning}</div>
        <div class="meta">
          <span class="chip pf" style="background:${pfColor(d.platform)}">${pfName(d.platform)}</span>
          <span class="chip">${d.year}</span>
          <span class="chip">${d.cat}</span>
        </div>
        ${sparkline(d)}
        <div class="yr"><span>出土 ${d.year} 年</span><span>${STRATA.find(s => s.id === d.stratum).name.slice(0, 2)}</span></div>
      </article>`).join('')
      : '<p style="color:#8b8578;font-size:13px;padding:20px 0">没有符合条件的文物，换个筛选项试试。</p>';
    grid.querySelectorAll('.relic').forEach(n => n.addEventListener('click', () => openModal(n.dataset.id)));
    $('#cnt').textContent = list.length;
  }
  function bindGroup(sel, key) {
    $$(sel).forEach(b => b.addEventListener('click', () => {
      $$(sel).forEach(x => x.classList.remove('on')); b.classList.add('on');
      const v = b.dataset.v; if (key === 'fCat') fCat = v; else if (key === 'fPlat') fPlat = v; else if (key === 'fStr') fStr = v; else if (key === 'fRank') fRank = v;
      renderHall();
    }));
  }
  bindGroup('#fcat .fbtn', 'fCat'); bindGroup('#fplat .fbtn', 'fPlat');
  bindGroup('#fstr .fbtn', 'fStr'); bindGroup('#frank .fbtn', 'fRank');
  $('#search').addEventListener('input', e => { kw = e.target.value.trim().toLowerCase(); renderHall(); });

  /* ================= 详情弹窗 ================= */
  const mask = $('#mask'), modalBody = $('#modalBody');
  function openModal(id) {
    const d = byId(id); if (!d) return;
    const mx = Math.max(...d.spread) || 1;
    const rels = RELATIONS.filter(r => r[0] === id || r[1] === id);
    modalBody.innerHTML = `
      <div class="rk">${d.rank} · ${STRATA.find(s => s.id === d.stratum).name}</div>
      <h2>${d.term}</h2>
      <div class="mean">${d.meaning}</div>
      <div class="spark2">${d.spread.map(v => `<i style="height:${Math.max(2, Math.round(v / mx * 100))}%"></i>`).join('')}</div>
      <div class="cap">传播强度曲线 · ${d.year} — 2026 · 峰值 ${mx}</div>
      <div class="mrow"><b>出土位置</b><p>${d.origin}</p></div>
      <div class="mrow"><b>造词机制</b><p>${d.type}</p></div>
      <div class="mrow"><b>语义漂移</b><p>${d.drift}</p></div>
      <div class="mrow"><b>现状</b><p>${d.death}</p></div>
      <div class="mrow"><b>考古批注</b><p>${d.note}</p></div>
      ${rels.length ? `<div class="mrow"><b>谱系关联</b>${rels.map(r => {
        const other = r[0] === id ? r[1] : r[0];
        const o = byId(other);
        return `<div class="nd-rel" style="cursor:pointer" data-go="${other}"><em>${o ? o.term : other}</em> — ${r[2]}</div>`;
      }).join('')}</div>` : ''}
      <div class="mtags"><span>首发 ${d.year} 年</span><span>${pfName(d.platform)}</span><span>${d.cat}</span></div>`;
    mask.classList.add('on');
    modalBody.querySelectorAll('[data-go]').forEach(n => n.addEventListener('click', () => openModal(n.dataset.go)));
  }
  function closeModal() { mask.classList.remove('on'); }
  $('.modal .x').addEventListener('click', closeModal);
  mask.addEventListener('click', e => { if (e.target === mask) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  /* ================= 传播时间轴 ================= */
  function drawTimeline() {
    const host = $('#timeline'); if (!host) return;
    const W = 1120, H = 430, ml = 46, mr = 16, mt = 18, mb = 34;
    const iw = W - ml - mr, ih = H - mt - mb;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMid meet' });
    const X = i => ml + (i / (months.length - 1)) * iw;
    const Y = v => mt + ih - (v / 100) * ih;

    /* 网格 + 年份 */
    months.forEach((mo, i) => {
      const y = +mo.slice(0, 4), m = +mo.slice(5);
      if (m !== 1) return;
      svg.appendChild(el('line', { x1: X(i), x2: X(i), y1: mt, y2: mt + ih, stroke: 'rgba(201,162,39,.13)' }));
      const t = el('text', { x: X(i) + 3, y: H - 12, fill: '#7d776b', 'font-size': 10.5 });
      t.textContent = y; svg.appendChild(t);
    });
    [0, 25, 50, 75, 100].forEach(v => {
      svg.appendChild(el('line', { x1: ml, x2: ml + iw, y1: Y(v), y2: Y(v), stroke: 'rgba(201,162,39,.09)' }));
      const t = el('text', { x: 4, y: Y(v) + 3.5, fill: '#6f6a5e', 'font-size': 9.5 });
      t.textContent = v; svg.appendChild(t);
    });

    /* 演化纪元背景 */
    GENEALOGY.forEach((g, k) => {
      const x0 = X(Math.max(0, idxOf(g.year, 1)));
      const x1 = k < GENEALOGY.length - 1 ? X(idxOf(GENEALOGY[k + 1].year, 1)) : ml + iw;
      svg.appendChild(el('rect', { x: x0, y: mt, width: x1 - x0, height: ih, fill: `rgba(201,162,39,${k % 2 ? .028 : .05})` }));
      const t = el('text', { x: x0 + 6, y: mt + 13, fill: '#8a7433', 'font-size': 9.5, 'letter-spacing': 1.2 });
      t.textContent = g.year + ' ' + g.label; svg.appendChild(t);
    });

    /* 曲线 */
    const palette = ['#c9a227', '#b4622c', '#4a7c59', '#00a1d6', '#e6162d', '#ff2442', '#8f7ad9', '#d98cb3'];
    CORPUS.forEach((d, n) => {
      const pts = d.spread.map((v, i) => `${X(i)},${Y(v)}`).join(' ');
      svg.appendChild(el('polyline', {
        points: pts, fill: 'none', stroke: palette[n % palette.length],
        'stroke-width': d.rank === '一级文物' ? 2.1 : 1.2,
        opacity: d.rank === '一级文物' ? .95 : .42, 'stroke-linejoin': 'round'
      }));
      const li = d.spread.lastIndexOf(Math.max(...d.spread));
      svg.appendChild(el('circle', { cx: X(li), cy: Y(d.spread[li]), r: d.rank === '一级文物' ? 3.4 : 2.2, fill: palette[n % palette.length] }));
      if (d.rank === '一级文物' || d.year >= 2024) {
        const t = el('text', { x: X(li) + 5, y: Y(d.spread[li]) - 4, fill: palette[n % palette.length], 'font-size': 9.5 });
        t.textContent = d.term; svg.appendChild(t);
      }
    });

    /* hover 交互 */
    const tip = $('#tip'); const box0 = host.getBoundingClientRect(); host.style.position='relative';
    const hit = el('rect', { x: ml, y: mt, width: iw, height: ih, fill: 'transparent' });
    svg.appendChild(hit);
    hit.addEventListener('mousemove', e => {
      const r = svg.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width * W;
      let bi = 0, bd = 1e9;
      months.forEach((_, i) => { const dd = Math.abs(X(i) - px); if (dd < bd) { bd = dd; bi = i; } });
      const y = +months[bi].slice(0, 4), m = +months[bi].slice(5);
      const act = CORPUS.map(d => ({ d, v: d.spread[bi] })).filter(o => o.v > 0).sort((a, b) => b.v - a.v).slice(0, 5);
      tip.innerHTML = `<b>${y} 年 ${m} 月</b><span>当月最活跃的梗</span>` +
        (act.length ? act.map(o => `<div style="display:flex;justify-content:space-between;gap:14px;margin-top:5px"><em style="font-style:normal;font-family:'Songti SC',serif">${o.d.term}</em><i style="font-style:normal;color:#b4622c">${o.v}</i></div>`).join('')
          : '<div style="margin-top:5px;color:#8a8375">— 语料静默期 —</div>');
      tip.style.opacity = 1;
      tip.style.left = Math.min(box0.width - 250, Math.max(6, (X(bi) / W) * box0.width + 12)) + 'px';
      tip.style.top = '10px';
      svg.querySelectorAll('.cur').forEach(n => n.remove());
      svg.appendChild(el('line', { class: 'cur', x1: X(bi), x2: X(bi), y1: mt, y2: mt + ih, stroke: 'rgba(201,162,39,.55)', 'stroke-dasharray': '3 3' }));
    });
    hit.addEventListener('mouseleave', () => { tip.style.opacity = 0; svg.querySelectorAll('.cur').forEach(n => n.remove()); });
    host.appendChild(svg);
  }

  /* ================= 关系网 ================= */
  function drawNet() {
    const host = $('#net'); if (!host) return;
    const W = 640, H = 520;
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}` });
    const g = el('g');
    svg.appendChild(g);
    const nodes = CORPUS.map(d => ({ id: d.id, d, x: W / 2 + (Math.random() - .5) * 260, y: H / 2 + (Math.random() - .5) * 260, vx: 0, vy: 0 }));
    const nm = {}; nodes.forEach(n => nm[n.id] = n);
    const links = RELATIONS.map(r => ({ s: nm[r[0]], t: nm[r[1]], kind: r[3], label: r[2] })).filter(l => l.s && l.t);
    const deg = {}; links.forEach(l => { deg[l.s.id] = (deg[l.s.id] || 0) + 1; deg[l.t.id] = (deg[l.t.id] || 0) + 1; });

    const linkEls = links.map(l => {
      const n = el('path', { class: 'net-link ' + (l.kind === 'rival' ? 'rival' : ''), 'stroke-width': 1.2 });
      g.appendChild(n); return { l, n };
    });
    const nodeEls = nodes.map(n => {
      const gr = el('g', { class: 'net-node' });
      const rad = 5 + Math.min(11, (deg[n.id] || 0) * 2.6);
      gr.appendChild(el('circle', {
        r: rad, fill: pfColor(n.d.platform), opacity: .88,
        stroke: n.d.rank === '一级文物' ? '#e3c25c' : 'rgba(255,255,255,.25)', 'stroke-width': n.d.rank === '一级文物' ? 2 : 1
      }));
      const t = el('text', { x: rad + 5, y: 3.5 });
      t.textContent = n.d.term; gr.appendChild(t);
      gr.addEventListener('click', () => showNetDetail(n.d.id));
      gr.addEventListener('mouseenter', () => { gr.querySelector('circle').setAttribute('opacity', 1); tip.style.opacity = 1; });
      gr.addEventListener('mouseleave', () => { gr.querySelector('circle').setAttribute('opacity', .88); tip.style.opacity = 0; });
      const tip = $('#net-tip');
      gr.addEventListener('mousemove', e => {
        const b = host.getBoundingClientRect();
        tip.innerHTML = `<b>${n.d.term}</b><span>${n.d.type} · ${n.d.year} · ${pfName(n.d.platform)}</span>`;
        tip.style.left = (e.clientX - b.left + 14) + 'px'; tip.style.top = (e.clientY - b.top - 10) + 'px';
      });
      g.appendChild(gr); return { n, gr, rad };
    });

    /* 简易力导向 */
    const iters = 260;
    for (let k = 0; k < iters; k++) {
      nodes.forEach(n => {
        let fx = (W / 2 - n.x) * .0016, fy = (H / 2 - n.y) * .0016;
        nodes.forEach(m => {
          if (m === n) return;
          const dx = n.x - m.x, dy = n.y - m.y, dist = Math.hypot(dx, dy) || 1;
          if (dist < 95) { const f = (95 - dist) / dist * .035; fx += dx * f; fy += dy * f; }
        });
        n.vx = (n.vx + fx) * .82; n.vy = (n.vy + fy) * .82;
      });
      links.forEach(l => {
        const dx = l.t.x - l.s.x, dy = l.t.y - l.s.y, dist = Math.hypot(dx, dy) || 1;
        const target = l.kind === 'rival' ? 165 : 118, f = (dist - target) / dist * .017;
        const ax = dx * f, ay = dy * f;
        l.s.vx += ax; l.s.vy += ay; l.t.vx -= ax; l.t.vy -= ay;
      });
      nodes.forEach(n => {
        n.x = Math.max(30, Math.min(W - 30, n.x + n.vx));
        n.y = Math.max(24, Math.min(H - 24, n.y + n.vy));
      });
    }
    function frame() {
      linkEls.forEach(({ l, n }) => {
        const dx = l.t.x - l.s.x, dy = l.t.y - l.s.y, dist = Math.hypot(dx, dy) || 1;
        const ox = dy / dist * 6, oy = -dx / dist * 6;
        n.setAttribute('d', `M${l.s.x},${l.s.y} Q${(l.s.x + l.t.x) / 2 + ox},${(l.s.y + l.t.y) / 2 + oy} ${l.t.x},${l.t.y}`);
      });
      nodeEls.forEach(({ n, gr }) => gr.setAttribute('transform', `translate(${n.x},${n.y})`));
      requestAnimationFrame(frame);
    }
    host.appendChild(svg);
    frame();
    showNetDetail('yyds');
  }
  function showNetDetail(id) {
    const d = byId(id), host = $('#net-detail'); if (!d || !host) return;
    const rels = RELATIONS.filter(r => r[0] === id || r[1] === id);
    host.innerHTML = `
      <h3>${d.term}</h3>
      <div class="sub">${d.rank} · ${d.type} · ${d.year} · ${pfName(d.platform)}</div>
      <div class="nd-row"><b>语义漂移</b><p>${d.drift}</p></div>
      <div class="nd-row"><b>考古批注</b><p>${d.note}</p></div>
      <div class="nd-row"><b>谱系关联 ${rels.length}</b>${rels.map(r => {
        const o = byId(r[0] === id ? r[1] : r[0]);
        return `<div class="nd-rel" style="cursor:pointer" data-go="${o.id}"><em>${o.term}</em> — ${r[2]}</div>`;
      }).join('')}</div>`;
    host.querySelectorAll('[data-go]').forEach(n => n.addEventListener('click', () => showNetDetail(n.dataset.go)));
  }

  /* ================= 地层 ================= */
  function drawStrata() {
    const host = $('#strata'); if (!host) return;
    host.innerHTML = STRATA.map(s => {
      const items = CORPUS.filter(d => d.stratum === s.id).sort((a, b) => a.year - b.year);
      return `<div class="stratum" data-s="${s.id}">
        <div class="hd"><span class="dot" style="background:${s.color}"></span>
          <h3>${s.name}</h3><span>${s.range} · ${items.length} 件</span></div>
        <div class="bd"><p class="note">${s.note}</p>
          <div class="items">${items.map(d => `<button data-id="${d.id}">${d.term}<span style="font-size:9px;opacity:.5"> ${d.year}</span></button>`).join('')}</div>
        </div></div>`;
    }).join('');
    host.querySelectorAll('.hd').forEach(h => h.addEventListener('click', () => h.parentElement.classList.toggle('open')));
    host.querySelectorAll('.items button').forEach(b => b.addEventListener('click', () => openModal(b.dataset.id)));
    host.querySelector('.stratum').classList.add('open');
  }

  /* ================= 启动 ================= */
  renderHall(); drawTimeline(); drawNet(); drawStrata();
  $('#tot').textContent = CORPUS.length;
  $('#heroCnt').textContent = CORPUS.length;
  $('#heroRel').textContent = RELATIONS.length;
})();
