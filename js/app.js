/* HistoryHub timeline app. Plain JavaScript, no build step. */
(function () {
  'use strict';
  const HH = window.HH;
  const TODAY = new Date().getFullYear();
  const OV_START = -12000;           // overview starts here; older periods are shown "torn" at the left
  const LANE_PAD = 8;
  const dims = () => (state.mode === 'lower' ? { row: 162, card: 150, minw: 190 } : { row: 74, card: 66, minw: 128 });

  /* ---------- helpers ---------- */
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get(k, d) { try { const v = localStorage.getItem('hh.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('hh.' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  const num = n => Math.round(n).toLocaleString('en-GB');
  function roundNice(n) {
    n = Math.abs(n);
    if (n < 20) return Math.round(n);
    const mag = Math.pow(10, Math.floor(Math.log10(n)) - 1);
    return Math.round(n / mag) * mag;
  }
  function fmtYear(y) {
    if (y >= TODAY) return 'today';
    if (y <= -20000) return 'about ' + num(roundNice(TODAY - y)) + ' years ago';
    if (y <= 0) return num(Math.abs(y) || 1) + ' BC';
    if (y < 1000) return 'AD ' + y;
    return String(y);
  }
  function fmtShort(y) {
    if (y >= TODAY) return 'today';
    if (y <= -20000) return num(roundNice(TODAY - y)) + ' yrs ago';
    return fmtYear(y);
  }

  /* ---------- data prep ---------- */
  const regionsById = Object.fromEntries(HH.regions.map(r => [r.id, r]));
  const erasById = Object.fromEntries(HH.eras.map(e => [e.id, e]));
  const tagsById = Object.fromEntries(HH.tags.map(t => [t.id, t]));
  HH.periods.forEach(p => {
    if (p.end === 'today') { p.end = TODAY; p.ongoing = true; }
    p.hasOrg = !!HH.organisers[p.id];
    if (!p.dates) p.dates = 'c. ' + fmtYear(p.start) + ' to ' + (p.ongoing ? 'today' : (p.end < 1500 ? 'c. ' : '') + fmtYear(p.end));
    p.tags = p.tags || [];
  });
  const byId = Object.fromEntries(HH.periods.map(p => [p.id, p]));
  const orgPeriods = HH.periods.filter(p => p.hasOrg && !p.lowerOnly);
  // Lower primary timeline: chosen topics plus famous people
  const lowerIds = new Set();
  (HH.lowerTimeline || []).forEach(([id, nm]) => { if (!byId[id]) return; lowerIds.add(id); if (nm) byId[id].lowerName = nm; });
  HH.periods.filter(p => p.region === 'people').forEach(p => lowerIds.add(p.id));
  // which year groups study each period
  const yearsOf = {};
  Object.entries(HH.years || {}).forEach(([y, v]) => v.periods.forEach(id => (yearsOf[id] = yearsOf[id] || []).push(Number(y))));
  const modeYears = () => (state.mode === 'lower' ? [1, 2, 3] : [4, 5, 6]);
  const nameOf = p => (state.mode === 'lower' && p.lowerName) || p.name;
  const inMode = p => (state.mode === 'lower' ? lowerIds.has(p.id) : !p.lowerOnly);

  /* ---------- state ---------- */
  const state = {
    mode: null,
    year: null,
    view: 'overview',
    level: 'lower',
    hidden: new Set(store.get('hidden', [])),
    tag: null,
    range: store.get('range', -10000),
    zoomOv: 1,
    zoomTrue: 1,
    cmpA: 'roman-britain',
    cmpB: 'roman-cyprus',
    openId: null
  };

  /* ---------- scales ---------- */
  function overviewScale(periods, zoom, MINW) {
    const s = p => Math.max(p.start, OV_START);
    const set = new Set([OV_START, TODAY, -3200, 1]);
    periods.forEach(p => { set.add(s(p)); set.add(p.end); });
    const pts = Array.from(set).sort((a, b) => a - b);
    const index = new Map(pts.map((y, i) => [y, i]));
    const w = [];
    for (let i = 0; i < pts.length - 1; i++) w.push(6 + 22 * Math.log10(1 + pts[i + 1] - pts[i]));
    const sorted = periods.slice().sort((a, b) => (a.end - s(a)) - (b.end - s(b)));
    for (let pass = 0; pass < 4; pass++) {
      sorted.forEach(p => {
        const i0 = index.get(s(p)), i1 = index.get(p.end);
        let sum = 0; for (let i = i0; i < i1; i++) sum += w[i];
        if (sum < MINW) { const f = MINW / sum; for (let i = i0; i < i1; i++) w[i] *= f; }
      });
    }
    const cum = [0]; w.forEach((g, i) => cum.push(cum[i] + g * zoom));
    function x(y) {
      if (y <= pts[0]) return 0;
      if (y >= pts[pts.length - 1]) return cum[cum.length - 1];
      let lo = 0, hi = pts.length - 1;
      while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (pts[mid] <= y) lo = mid; else hi = mid; }
      return cum[lo] + (cum[lo + 1] - cum[lo]) * (y - pts[lo]) / (pts[lo + 1] - pts[lo]);
    }
    return { kind: 'overview', x, width: cum[cum.length - 1], start: OV_START, pts };
  }
  function trueScale(start, avail, zoom) {
    const ppy = avail * zoom / (TODAY - start);
    return { kind: 'true', x: y => (Math.max(y, start) - start) * ppy, width: (TODAY - start) * ppy, start, ppy };
  }

  /* ---------- timeline ---------- */
  const stage = $('#stage');
  const labelW = () => (window.innerWidth < 640 ? 96 : 156);

  function renderTimeline(keepScroll) {
    const old = $('.tl', stage);
    const prev = old ? { l: old.scrollLeft, t: old.scrollTop, w: old.scrollWidth, cw: old.clientWidth } : null;
    const lw = labelW();
    const D = dims();
    const lanes = currentLanes();
    const periods = lanes.flatMap(l => l.periods);
    const avail = Math.max(300, stage.clientWidth - lw - 28);
    const sc = state.view === 'true' ? trueScale(state.range, avail, state.zoomTrue) : overviewScale(periods, state.zoomOv, D.minw);
    const W = Math.ceil(sc.width) + 24;
    const hs = highlightSet();

    // lanes
    let lanesHTML = '';
    lanes.forEach(r => {
      const list = r.periods.filter(p => p.end > sc.start).sort((a, b) => a.start - b.start || b.end - a.end);
      const rowEnds = [];
      let cards = '';
      list.forEach((p, i) => {
        const x0 = sc.x(p.start), x1 = sc.x(p.end);
        let row = rowEnds.findIndex(e => e <= x0 + 0.5);
        if (row === -1) { row = rowEnds.length; rowEnds.push(0); }
        rowEnds[row] = x1;
        cards += cardHTML(p, x0, x1, row, i % 2 === 1, p.start < sc.start, hs);
      });
      const rows = Math.max(1, rowEnds.length);
      const h = rows * D.row - (D.row - D.card) + LANE_PAD * 2;
      lanesHTML += `<div class="lane lane-${r.id}" style="height:${h}px">
        <div class="lane-label"><span class="lane-name">${esc(r.name)}</span>${r.note ? `<span class="lane-note">${esc(r.note)}</span>` : ''}</div>
        <div class="lane-track" style="width:${W}px">${cards}</div></div>`;
    });

    // axis ticks
    const ticks = [];
    if (sc.kind === 'overview') {
      let last = -1e9;
      sc.pts.forEach(y => {
        const x = sc.x(y);
        if (y >= TODAY) return;
        if (x - last >= 78) { ticks.push([x, y === 1 ? 'AD 1' : fmtShort(y)]); last = x; }
      });
    } else {
      const raw = 88 / sc.ppy;
      const mag = Math.pow(10, Math.floor(Math.log10(raw)));
      const step = [1, 2, 5, 10].map(m => m * mag).find(s => s >= raw);
      for (let y = Math.ceil(sc.start / step) * step; y < TODAY - step * 0.6; y += step) {
        ticks.push([sc.x(y), y === 0 ? '' : fmtShort(y)]);
      }
    }
    const writeX = sc.x(-3200), adX = sc.x(1), todayX = sc.x(TODAY);
    const tickHTML = ticks.filter(t => t[1]).map(([x, t]) => `<span class="tick" style="left:${x}px">${esc(t)}</span>`).join('');
    const gridHTML = ticks.map(([x]) => `<span class="gl" style="left:${x}px"></span>`).join('');

    stage.innerHTML = `<div class="tl" tabindex="0" aria-label="Timeline. Scroll sideways to move through time.">
      <div class="tl-canvas" style="width:${lw + W}px;--lw:${lw}px">
        <div class="axis">
          <div class="axis-corner">Years</div>
          <div class="axis-track" style="width:${W}px">
            ${writeX > 170 ? `<span class="zone-label" style="width:${writeX}px"><span>Prehistory: before writing</span></span>` : ''}
            ${adX > 0 && adX < sc.width ? `<span class="adbc" style="left:${adX}px">BC <b>|</b> AD</span>` : ''}
            ${tickHTML}
            <span class="tick tick-today" style="left:${todayX}px">Today</span>
          </div>
        </div>
        <div class="overlay" style="left:${lw}px;width:${W}px">
          ${writeX > 4 ? `<span class="zone" style="width:${writeX}px"></span>` : ''}
          ${gridHTML}
          ${adX > 0 && adX < sc.width ? `<span class="adline" style="left:${adX}px"></span>` : ''}
          <span class="todayline" style="left:${todayX}px"></span>
        </div>
        ${lanesHTML}
      </div></div>`;

    const tl = $('.tl', stage);
    if (prev && keepScroll) {
      if (keepScroll === 'zoom') {
        const centre = (prev.l + prev.cw / 2) / prev.w;
        tl.scrollLeft = centre * tl.scrollWidth - tl.clientWidth / 2;
      } else tl.scrollLeft = prev.l;
      tl.scrollTop = prev.t;
    }
    renderBar(sc);
  }

  function currentLanes() {
    if (state.mode === 'lower') {
      return [
        { id: 'topics', name: 'Our topics', note: 'Years 1–3', periods: HH.periods.filter(p => lowerIds.has(p.id) && p.region !== 'people') },
        { id: 'people', name: 'Famous people', note: '', periods: HH.periods.filter(p => lowerIds.has(p.id) && p.region === 'people') }
      ];
    }
    return HH.regions.filter(r => !state.hidden.has(r.id))
      .map(r => ({ id: r.id, name: r.name, note: r.note, periods: HH.periods.filter(p => p.region === r.id && !p.lowerOnly) }));
  }
  function highlightSet() {
    if (state.year && HH.years[state.year]) return new Set(HH.years[state.year].periods);
    if (state.tag) return new Set(HH.periods.filter(p => p.tags.includes(state.tag)).map(p => p.id));
    return null;
  }
  function yearBadge(p) {
    const ys = (yearsOf[p.id] || []).filter(y => modeYears().includes(y));
    if (!ys.length) return '';
    return `<span class="yb">${state.mode === 'lower' ? 'Year ' + ys.join(' & ') : ys.map(y => 'Y' + y).join(' ')}</span>`;
  }
  function cardHTML(p, x0, x1, row, alt, clipped, hs) {
    const D = dims(), big = state.mode === 'lower';
    const w = Math.max(x1 - x0 - 3, 4);
    const size = w >= 92 ? 'full' : w >= 46 ? 'mid' : w >= 24 ? 'icon' : 'thin';
    const badge = yearBadge(p);
    const cls = ['card', 'era-' + p.era, 'sz-' + size, p.hasOrg ? 'has-org' : 'no-org'];
    if (big) cls.push('big');
    if (badge) cls.push('has-yb');
    if (alt) cls.push('alt');
    if (clipped) cls.push('clip');
    if (hs) cls.push(hs.has(p.id) ? 'hit' : 'dim');
    const name = nameOf(p);
    let dates = clipped ? '← began ' + fmtShort(p.start) : fmtShort(p.start) + ' – ' + (p.ongoing ? 'today' : fmtShort(p.end));
    if (big) dates = p.region === 'people'
      ? (/^\d/.test(p.dates) ? 'Lived ' + p.dates : p.dates.charAt(0).toUpperCase() + p.dates.slice(1))
      : 'About ' + num(roundNice(TODAY - p.start)) + ' years ago';
    return `<button class="${cls.join(' ')}" style="left:${x0}px;top:${LANE_PAD + row * D.row}px;width:${w}px" data-id="${p.id}"
      title="${esc(name)}: ${esc(p.dates)}" aria-label="${esc(name)}, ${esc(p.dates)}${p.hasOrg ? ', knowledge organiser' : ''}">
      ${big ? `<span class="card-art">${HH.scene(p.id, p.icon)}</span>` : '<span class="card-band"></span>'}${badge}
      <span class="card-body">${HH.icon(p.icon)}<span class="card-text"><span class="card-name">${esc(name)}</span><span class="card-dates">${esc(dates)}</span></span></span>
    </button>`;
  }

  /* ---------- control bar ---------- */
  const bar = $('#bar');
  function renderBar(sc) {
    let note = '', controls = '';
    const yearBtns = `<div class="seg years" role="group" aria-label="Highlight a year group">
      <button data-year="" aria-pressed="${!state.year}">All</button>
      ${modeYears().map(y => `<button data-year="${y}" aria-pressed="${state.year === y}">Year ${y}</button>`).join('')}</div>`;
    const yearLine = state.year && HH.years[state.year] ? `<p class="year-line"><b>Year ${state.year}:</b> ${HH.years[state.year].topics.map(esc).join(' · ')}</p>` : '';
    if (state.mode === 'lower') {
      bar.innerHTML = `<div class="bar-row"><p class="note"><b>Tap a picture</b> to find out more. Scroll sideways to travel through time.</p>
        <div class="controls"><div class="zoom" role="group" aria-label="Zoom"><button class="btn icon-btn" data-zoom="out" aria-label="Zoom out">−</button><button class="btn" data-zoom="fit">Reset</button><button class="btn icon-btn" data-zoom="in" aria-label="Zoom in">+</button></div></div></div>
        <div class="bar-row filters">${yearBtns}${yearLine}</div>`;
      return;
    }
    if (state.view === 'overview') {
      note = `<b>Not to scale.</b> Long stretches of time are squashed so every period fits. Try <button class="linkbtn" data-view="true">True scale</button> to see how long things really lasted.`;
    } else if (state.view === 'true') {
      const steps = [10, 100, 1000, 10000, 100000];
      const step = steps.find(s => s * sc.ppy >= 36) || 100000;
      const sa = byId['stone-age-britain'], rb = byId['roman-britain'];
      const times = roundNice((sa.end - sa.start) / (rb.end - rb.start));
      note = `<b>True scale.</b> Every year takes the same space. <span class="scalebar"><i style="width:${Math.min(step * sc.ppy, 180)}px"></i>${num(step)} years</span>
        <span class="fact">The Stone Age in Britain lasted about ${num(times)} times longer than Roman Britain!</span>`;
      const ranges = [[-3200, 'Since writing began'], [-10000, 'Since 10,000 BC'], [-100000, 'Last 100,000 years'], [-900000, 'Since the first people in Britain']];
      controls += `<label class="range-pick">Show <select id="rangeSel">${ranges.map(([v, t]) => `<option value="${v}"${v === state.range ? ' selected' : ''}>${t}</option>`).join('')}</select></label>`;
    }
    if (state.view !== 'compare') {
      controls += `<div class="zoom" role="group" aria-label="Zoom">
        <button class="btn icon-btn" data-zoom="out" aria-label="Zoom out">−</button>
        <button class="btn" data-zoom="fit">${state.view === 'true' ? 'Fit' : 'Reset'}</button>
        <button class="btn icon-btn" data-zoom="in" aria-label="Zoom in">+</button></div>`;
    } else {
      note = '<b>Compare.</b> Pick two periods to see them side by side. What is the same? What is different?';
    }
    const filters = state.view === 'compare' ? '' : `${yearBtns}
      <details class="dd"><summary>${state.tag ? 'Theme: ' + esc(tagsById[state.tag].name) : 'Spot a theme'}</summary>
        <div class="dd-panel"><p class="dd-help">Light up every period linked to a theme.</p><div class="chips">
        ${HH.tags.map(t => `<button class="chip${state.tag === t.id ? ' on' : ''}" data-tag="${t.id}" aria-pressed="${state.tag === t.id}">${esc(t.name)}</button>`).join('')}
        ${state.tag ? '<button class="chip clear" data-tag="">Clear</button>' : ''}</div></div></details>
      <details class="dd"><summary>Regions${state.hidden.size ? ' (' + (HH.regions.length - state.hidden.size) + ')' : ''}</summary>
        <div class="dd-panel"><p class="dd-help">Choose which parts of the world to show.</p><div class="chips">
        ${HH.regions.map(r => `<button class="chip${state.hidden.has(r.id) ? '' : ' on'}" data-region="${r.id}" aria-pressed="${!state.hidden.has(r.id)}">${esc(r.name)}</button>`).join('')}
        </div></div></details>
      <div class="legend" aria-label="Key">
        ${HH.eras.map(e => `<span class="lg era-${e.id}" title="${esc(e.span)}"><i class="sw"></i>${esc(e.name)}</span>`).join('')}
        <span class="lg lg-org"><i class="box solid"></i>Knowledge organiser</span><span class="lg lg-org"><i class="box dashed"></i>Summary</span>
      </div>${yearLine}`;
    const wasOpen = $$('details.dd', bar).map(d => d.open);
    bar.innerHTML = `<div class="bar-row"><p class="note">${note}</p><div class="controls">${controls}</div></div>
      <div class="bar-row filters">${filters}</div>`;
    $$('details.dd', bar).forEach((d, i) => { d.open = !!wasOpen[i]; });
  }

  /* ---------- maps ---------- */
  let mapUid = 0;
  function placeFor(p) {
    if (HH.places && HH.places[p.id]) return HH.places[p.id];
    const a = HH.at && HH.at[p.id];
    if (!a) return null;
    const w = a[3] || 30, h = w / 1.6;
    return { box: [a[0] - w / 2, a[1] - h / 2, a[0] + w / 2, a[1] + h / 2], pins: [[a[0], a[1], a[2]]] };
  }
  function mapSVG(p) {
    const pl = placeFor(p);
    if (!pl || !HH.mapData) return '';
    const [w, s, e, n] = pl.box;
    const k = Math.cos(Math.max(-70, Math.min(70, (s + n) / 2)) * Math.PI / 180);
    let x0 = w * 10 * k, y0 = -n * 10, W = (e - w) * 10 * k, H = (n - s) * 10;
    if (W / H < 1.6) { const nw = H * 1.6; x0 -= (nw - W) / 2; W = nw; } else { const nh = W / 1.6; y0 -= (nh - H) / 2; H = nh; }
    const fs = W / 30, r = W / 120, id = 'hhland' + (++mapUid);
    const pins = pl.pins.map(([lon, lat, label, opt]) => {
      const x = lon * 10 * k, y = -lat * 10;
      if (opt === 't') return `<text class="map-water" x="${x}" y="${y}" text-anchor="middle" font-size="${fs * .85}" stroke-width="${fs * .22}">${esc(label)}</text>`;
      const left = opt === 'l';
      return `<g class="pin"><circle cx="${x}" cy="${y}" r="${r * 2}" class="pin-halo"/><circle cx="${x}" cy="${y}" r="${r}" class="pin-dot" stroke-width="${r * .45}"/>
        <text x="${x + (left ? -1 : 1) * r * 2.6}" y="${y + fs * .35}" text-anchor="${left ? 'end' : 'start'}" font-size="${fs}" stroke-width="${fs * .25}">${esc(label)}</text></g>`;
    }).join('');
    let inset = '';
    if (e - w < 100) {
      const iw = W * .25, ih = iw / 2, br = pl.inset === 'br', ix = br ? x0 + W - iw - W * .02 : x0 + W * .02, iy = br ? y0 + H - ih - W * .02 : y0 + W * .02;
      const bw = Math.max((e - w) * 10, 90), bh = Math.max((n - s) * 10, 90), bx = (w + e) * 5 - bw / 2, by = -(n + s) * 5 - bh / 2;
      inset = `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" class="inset-frame" stroke-width="${W / 300}"/>
        <svg x="${ix}" y="${iy}" width="${iw}" height="${ih}" viewBox="-1800 -800 3600 1800" preserveAspectRatio="xMidYMid slice"><path d="${HH.mapData.world}" class="map-land inset-land"/>
        <rect x="${bx}" y="${by}" width="${bw}" height="${bh}" class="map-box" stroke-width="40"/></svg>`;
    }
    const names = pl.pins.filter(q => q[3] !== 't').map(q => q[2]).join(', ');
    return `<svg class="map" viewBox="${x0} ${y0} ${W} ${H}" role="img" aria-label="Map showing ${esc(names)}">
      <rect x="${x0}" y="${y0}" width="${W}" height="${H}" class="map-sea"/>
      <g transform="scale(${k} 1)"><path id="${id}" d="${HH.mapData.land}" class="map-land"/><use href="#${id}" x="3600"/><use href="#${id}" x="-3600"/>${w < 35 && e > 32 && s < 36 && n > 34 ? `<path d="${HH.mapData.cyprus}" transform="scale(.1)" class="map-land map-hi"/>` : ''}</g>
      ${pins}${inset}</svg>`;
  }

  /* ---------- organiser dialog ---------- */
  const dlg = $('#org');
  const pick = v => (v && typeof v === 'object' && !Array.isArray(v)) ? v[state.level === 'lower' ? 'l' : 'u'] : v;
  const forLevel = arr => (state.level === 'lower' ? arr.filter(a => a[2]) : arr);
  const ul = arr => `<ul class="bul">${arr.map(t => `<li>${esc(t)}</li>`).join('')}</ul>`;

  function overlaps(p) {
    return HH.periods.filter(o => o.id !== p.id && inMode(o) && o.start < p.end && o.end > p.start);
  }
  function sameTimeHTML(p) {
    const list = overlaps(p);
    if (!list.length) return '<p>Nothing else on this timeline yet.</p>';
    const groups = currentLanesAll().map(r => [r, list.filter(o => r.periods.includes(o))]).filter(g => g[1].length);
    const intro = p.region === 'people'
      ? `<p>Around the time <b>${esc(p.name)}</b> became famous (${p.start}), these were happening:</p>`
      : `<p>While <b>${esc(nameOf(p))}</b> was happening (${esc(p.dates)}), these were happening too:</p>`;
    return intro +
      groups.map(([r, ps]) => `<div class="same-group"><h4>${esc(r.name)}</h4><div class="chips">${ps.map(o =>
        `<button class="chip era-${o.era} chip-period${o.hasOrg ? ' has-org' : ''}" data-open="${o.id}">${HH.icon(o.icon)}${esc(nameOf(o))}</button>`).join('')}</div></div>`).join('');
  }
  function currentLanesAll() {
    const keep = state.hidden; state.hidden = new Set();
    const l = currentLanes(); state.hidden = keep; return l;
  }

  function sectionsFor(p) {
    const o = HH.organisers[p.id];
    const L = state.level;
    const s = [];
    if (o) {
      s.push(['big', 'Big ideas', 'star8', ul(pick(o.big)), 'span']);
      if (o.moments) s.push(['moments', p.region === 'people' ? 'Their life' : 'Key moments', 'scroll', `<ol class="moments">${forLevel(o.moments).map(m => `<li><span class="m-date">${esc(m[0])}</span><span>${esc(m[1])}</span></li>`).join('')}</ol>`]);
      if (o.words) s.push(['words', 'Key words', 'book', `<dl class="words">${forLevel(o.words).map(w => `<div><dt>${esc(w[0])}</dt><dd>${esc(w[1])}</dd></div>`).join('')}</dl>`]);
      if (o.people) s.push(['people', 'Key people', 'head', `<ul class="people">${forLevel(o.people).map(w => `<li><b>${esc(w[0])}</b><span>${esc(w[1])}</span></li>`).join('')}</ul>`]);
      if (o.where) s.push(['where', 'Where in the world?', 'globe', mapSVG(p) + `<p>${esc(pick(o.where))}</p>`]);
      if (o.life) s.push(['life', 'Daily life', 'roundhouse', ul(pick(o.life))]);
      if (o.evidence) s.push(['evidence', 'How do we know?', 'seal', ul(pick(o.evidence))]);
      if (o.legacy) s.push(['legacy', p.region === 'people' ? 'Why do we remember them?' : 'What did they leave behind?', 'column', ul(pick(o.legacy))]);
    } else {
      s.push(['summary', 'In a nutshell', 'star8', `<p class="nutshell">${esc(p.summary)}</p><p class="soon">A full knowledge organiser for this period is coming soon.</p>`, 'span']);
      const m = mapSVG(p);
      if (m) s.push(['where', 'Where in the world?', 'globe', m]);
    }
    s.push(['same', 'At the same time…', 'compass', sameTimeHTML(p), o || placeFor(p) ? '' : 'span']);
    if (o) {
      if (o.think) s.push(['think', L === 'lower' ? 'Talk about it' : 'Think like a historian', 'bull', ul(pick(o.think))]);
      s.push(['teacher', 'Teacher notes', 'shield', `${o.myths ? `<h4>Common misconceptions</h4>${ul(o.myths)}` : ''}${o.curriculum ? `<h4>Curriculum link</h4><p>${esc(o.curriculum)}</p>` : ''}${(yearsOf[p.id] || []).length ? `<h4>Taught in</h4><p>${yearsOf[p.id].map(y => 'Year ' + y).join(', ')}</p>` : ''}`, 'span']);
    }
    return s;
  }

  function renderOrganiser(p) {
    const o = HH.organisers[p.id];
    const region = regionsById[p.region], era = erasById[p.era];
    const secs = sectionsFor(p);
    const canRead = 'speechSynthesis' in window;
    dlg.className = 'org era-' + p.era;
    dlg.innerHTML = `<div class="org-inner">
      <header class="org-head">
        <div class="org-art">${HH.scene(p.id, p.icon)}</div>
        <div class="org-badge">${HH.icon(p.icon)}</div>
        <div class="org-title">
          <p class="org-kicker">${p.region === 'people' ? 'Famous people' : esc(region.name) + ' · ' + esc(era.name) + ' · ' + (o ? 'Knowledge organiser' : 'Summary card')}</p>
          <h2 id="orgTitle">${esc(nameOf(p))}</h2>
          <p class="org-dates">${esc(p.dates)}</p>
          ${o ? `<p class="org-q"><span>Enquiry question</span>${esc(pick(o.question))}</p>` : ''}
          <div class="org-actions">
            ${levelToggleHTML('org-level')}
            ${o && state.mode === 'upper' && !p.lowerOnly ? `<button class="btn" data-act="compare">${HH.icon('bow')}Compare</button><button class="btn" data-act="print">${HH.icon('scroll')}Print</button>` : ''}
          </div>
        </div>
        <button class="btn icon-btn close" data-act="close" aria-label="Close">✕</button>
      </header>
      <div class="org-body">
        <nav class="org-nav" aria-label="Sections">${secs.map(([id, t]) => `<a href="#sec-${id}" data-sec="${id}">${esc(t)}</a>`).join('')}</nav>
        <div class="org-main"><div class="org-cols">${secs.map(([id, t, ic, body, span]) => `
          <section class="sec sec-${id}${span ? ' span' : ''}" id="sec-${id}">
            <div class="sec-head">${HH.icon(ic)}<h3>${esc(t)}</h3>${canRead ? `<button class="read" data-read="${id}" aria-label="Read ${esc(t)} aloud">${HH.icon('radio')}<span>Read aloud</span></button>` : ''}</div>
            <div class="sec-body">${body}</div>
          </section>`).join('')}</div></div>
      </div></div>`;
  }

  function openPeriod(id) {
    const p = byId[id];
    if (!p) return;
    stopSpeaking();
    state.openId = id;
    renderOrganiser(p);
    if (!dlg.open) { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } }
    $('.org-main', dlg).scrollTop = 0;
    try { history.replaceState(null, '', '#' + id); } catch (e) { /* ignore */ }
  }
  function closePeriod() {
    stopSpeaking();
    state.openId = null;
    if (dlg.open) dlg.close();
    try { history.replaceState(null, '', state.mode ? '#' + state.mode : location.pathname + location.search); } catch (e) { /* ignore */ }
  }
  dlg.addEventListener('close', () => { state.openId = null; stopSpeaking(); });
  dlg.addEventListener('click', e => {
    if (e.target === dlg) return closePeriod();
    const t = e.target.closest('button, a');
    if (!t) return;
    if (t.dataset.act === 'close') closePeriod();
    else if (t.dataset.act === 'print') window.print();
    else if (t.dataset.act === 'compare') {
      if (state.cmpB === state.openId) state.cmpB = state.cmpA;
      state.cmpA = state.openId;
      closePeriod();
      setView('compare');
    } else if (t.dataset.open) openPeriod(t.dataset.open);
    else if (t.dataset.sec) { e.preventDefault(); const sec = $('#sec-' + t.dataset.sec, dlg); if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    else if (t.dataset.read) speak(t);
    else if (t.dataset.level) setLevel(t.dataset.level);
  });

  /* ---------- read aloud ---------- */
  function stopSpeaking() {
    try { window.speechSynthesis && window.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    $$('.read.on').forEach(b => b.classList.remove('on'));
  }
  function speak(btn) {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const wasOn = btn.classList.contains('on');
    stopSpeaking();
    if (wasOn) return;
    const body = btn.closest('.sec').querySelector('.sec-body');
    const title = btn.closest('.sec').querySelector('h3').textContent;
    const u = new SpeechSynthesisUtterance(title + '. ' + body.innerText.replace(/\n+/g, '. '));
    u.lang = 'en-GB';
    u.rate = state.level === 'lower' ? 0.88 : 1;
    const v = synth.getVoices().find(v => /en[-_]GB/i.test(v.lang));
    if (v) u.voice = v;
    u.onend = u.onerror = () => btn.classList.remove('on');
    btn.classList.add('on');
    synth.speak(u);
  }

  /* ---------- compare ---------- */
  function optionsHTML(sel) {
    return HH.regions.map(r => {
      const ps = orgPeriods.filter(p => p.region === r.id);
      return ps.length ? `<optgroup label="${esc(r.name)}">${ps.map(p => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${esc(p.name)}</option>`).join('')}</optgroup>` : '';
    }).join('');
  }
  function compareSentence(a, b) {
    const [first, second] = a.start <= b.start ? [a, b] : [b, a];
    const ov = Math.min(a.end, b.end) - Math.max(a.start, b.start);
    if (ov > 0) {
      const lead = second.start - first.start;
      return `They overlapped for about <b>${num(roundNice(ov))} years</b>. ${lead > 0 ? `${esc(first.name)} began about ${num(roundNice(lead))} years before ${esc(second.name)}.` : 'They began at about the same time.'}`;
    }
    const gap = second.start - first.end;
    return `They did <b>not</b> happen at the same time. There were about <b>${num(roundNice(gap))} years</b> between the end of ${esc(first.name)} and the start of ${esc(second.name)}.`;
  }
  function renderCompare() {
    const a = byId[state.cmpA], b = byId[state.cmpB];
    const oa = HH.organisers[a.id], ob = HH.organisers[b.id];
    const lo = Math.min(a.start, b.start), hi = Math.max(a.end, b.end), span = hi - lo;
    const barRow = p => `<div class="cmp-bar era-${p.era}"><span class="cmp-bar-name">${esc(p.name)}</span>
      <span class="cmp-bar-track"><i style="left:${(p.start - lo) / span * 100}%;width:${Math.max((p.end - p.start) / span * 100, 0.6)}%"></i></span>
      <span class="cmp-bar-dates">${esc(p.dates)}</span></div>`;
    const rows = [
      ['Enquiry question', o => `<p class="q">${esc(pick(o.question))}</p>`],
      ['Where in the world?', (o, p) => mapSVG(p) + `<p>${esc(pick(o.where))}</p>`],
      ['Big ideas', o => ul(pick(o.big))],
      ['Daily life', o => ul(pick(o.life))],
      ['How do we know?', o => ul(pick(o.evidence))],
      ['What did they leave behind?', o => ul(pick(o.legacy))],
      ['Key words', o => `<p class="wordlist">${forLevel(o.words).map(w => `<span>${esc(w[0])}</span>`).join('')}</p>`]
    ];
    const prompts = state.level === 'lower'
      ? ['What is the same about these two?', 'What is different?', 'Which one would you rather visit? Why?']
      : ['Find two similarities and two differences.', 'Why might they be different? Think about place, time, beliefs and resources.', (Math.min(a.end, b.end) > Math.max(a.start, b.start)) ? 'They overlapped in time. Could people from one have known about the other? How?' : 'They never overlapped. Could one have influenced the other in any way?'];
    stage.innerHTML = `<div class="cmp-wrap"><div class="cmp">
      <div class="cmp-pick">
        <label><span>Compare</span><select id="cmpA">${optionsHTML(a.id)}</select></label>
        <button class="btn icon-btn" id="cmpSwap" aria-label="Swap the two periods">⇄</button>
        <label><span>with</span><select id="cmpB">${optionsHTML(b.id)}</select></label>
      </div>
      <div class="cmp-time" aria-label="When they happened, drawn to true scale">${barRow(a)}${barRow(b)}
        <div class="cmp-axis"><span>${esc(fmtYear(lo))}</span><span>${esc(fmtYear(hi))}</span></div></div>
      <p class="cmp-sentence">${compareSentence(a, b)}</p>
      <div class="cmp-table">
        <div class="cmp-headrow">
          <button class="cmp-card era-${a.era}" data-open="${a.id}"><span class="cmp-art">${HH.scene(a.id, a.icon)}</span>${HH.icon(a.icon)}<span><b>${esc(a.name)}</b><small>${esc(regionsById[a.region].name)} · open organiser</small></span></button>
          <button class="cmp-card era-${b.era}" data-open="${b.id}"><span class="cmp-art">${HH.scene(b.id, b.icon)}</span>${HH.icon(b.icon)}<span><b>${esc(b.name)}</b><small>${esc(regionsById[b.region].name)} · open organiser</small></span></button>
        </div>
        ${rows.map(([t, f]) => `<div class="cmp-row"><h3>${esc(t)}</h3>
          <div class="cmp-cell era-${a.era}" data-name="${esc(a.name)}">${f(oa, a)}</div>
          <div class="cmp-cell era-${b.era}" data-name="${esc(b.name)}">${f(ob, b)}</div></div>`).join('')}
      </div>
      <div class="cmp-prompts"><h3>${state.level === 'lower' ? 'Talk about it' : 'Think like a historian'}</h3>${ul(prompts)}</div>
    </div></div>`;
    renderBar(null);
  }

  /* ---------- views, level, routing ---------- */
  function levelToggleHTML(cls) {
    return `<div class="seg ${cls}" role="group" aria-label="Reading level">
      <button data-level="lower" aria-pressed="${state.level === 'lower'}">Years 1–3</button>
      <button data-level="upper" aria-pressed="${state.level === 'upper'}">Years 4–6</button></div>`;
  }
  function render(keepScroll) {
    if (!state.mode) return;
    $$('#views button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
    document.body.dataset.view = state.view;
    if (state.view === 'compare') renderCompare(); else renderTimeline(keepScroll);
  }
  function setView(v) {
    state.view = v;
    render(false);
    try { history.replaceState(null, '', v === 'compare' ? '#compare' : '#' + state.mode); } catch (e) { /* ignore */ }
  }
  function setLevel(l) {
    state.level = l;
    if (state.openId) {
      const main = $('.org-main', dlg), st = main ? main.scrollTop : 0;
      stopSpeaking();
      renderOrganiser(byId[state.openId]);
      $('.org-main', dlg).scrollTop = st;
    }
    if (state.view === 'compare') renderCompare();
  }

  $('#views').addEventListener('click', e => { const b = e.target.closest('[data-view]'); if (b) setView(b.dataset.view); });
  /* ---------- start screen and modes ---------- */
  const startEl = $('#start');
  $('#startLowerArt').innerHTML = HH.scene('lusignan-cyprus', 'castle');
  $('#startUpperArt').innerHTML = HH.scene('ancient-greece', 'column');
  function setMode(m) {
    state.mode = m;
    state.year = null; state.tag = null; state.view = 'overview'; state.zoomOv = 1;
    state.level = m;
    store.set('mode', m);
    document.body.dataset.mode = m;
    startEl.hidden = true;
    $('#modeName').textContent = m === 'lower' ? 'Lower primary' : 'Upper primary';
    $('#modeYears').textContent = m === 'lower' ? 'Years 1–3' : 'Years 4–6';
    render(false);
    try { history.replaceState(null, '', '#' + m); } catch (e) { /* ignore */ }
  }
  function showStart() {
    if (dlg.open) closePeriod();
    state.mode = null;
    document.body.dataset.mode = '';
    startEl.hidden = false;
    const last = store.get('mode', null);
    $$('.start-card').forEach(b => b.classList.toggle('last', b.dataset.mode === last));
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
  }
  startEl.addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (b) setMode(b.dataset.mode); });
  $('#modeBtn').addEventListener('click', showStart);

  stage.addEventListener('click', e => {
    const c = e.target.closest('[data-id], [data-open]');
    if (c) openPeriod(c.dataset.id || c.dataset.open);
    if (e.target.id === 'cmpSwap') { [state.cmpA, state.cmpB] = [state.cmpB, state.cmpA]; renderCompare(); }
  });
  stage.addEventListener('change', e => {
    if (e.target.id === 'cmpA') state.cmpA = e.target.value;
    if (e.target.id === 'cmpB') state.cmpB = e.target.value;
    if (e.target.id === 'cmpA' || e.target.id === 'cmpB') renderCompare();
  });

  bar.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.view) return setView(b.dataset.view);
    if (b.dataset.year !== undefined) {
      const y = Number(b.dataset.year) || null;
      state.year = state.year === y ? null : y;
      renderTimeline(true);
      const first = $$('.card.hit', stage).sort((a, b) => a.offsetLeft - b.offsetLeft)[0], tl = $('.tl', stage);
      if (first && tl) {
        const r = first.getBoundingClientRect(), t = tl.getBoundingClientRect();
        tl.scrollLeft = Math.max(0, first.offsetLeft - 40);
        tl.scrollTop = Math.max(0, r.top - t.top + tl.scrollTop - 70);
      }
      return;
    }
    if (b.dataset.zoom) {
      const key = state.view === 'true' ? 'zoomTrue' : 'zoomOv';
      const [min, max] = state.view === 'true' ? [1, 256] : [0.5, 3];
      if (b.dataset.zoom === 'fit') state[key] = 1;
      else state[key] = Math.min(max, Math.max(min, state[key] * (b.dataset.zoom === 'in' ? (state.view === 'true' ? 2 : 1.25) : (state.view === 'true' ? 0.5 : 0.8))));
      return renderTimeline('zoom');
    }
    if (b.dataset.tag !== undefined) {
      state.tag = b.dataset.tag && state.tag !== b.dataset.tag ? b.dataset.tag : null;
      state.year = null;
      return renderTimeline(true);
    }
    if (b.dataset.region) {
      const id = b.dataset.region;
      if (state.hidden.has(id)) state.hidden.delete(id);
      else if (state.hidden.size < HH.regions.length - 1) state.hidden.add(id);
      store.set('hidden', Array.from(state.hidden));
      return renderTimeline(true);
    }
  });
  bar.addEventListener('change', e => {
    if (e.target.id === 'rangeSel') { state.range = Number(e.target.value); state.zoomTrue = 1; store.set('range', state.range); renderTimeline(false); }
  });
  document.addEventListener('click', e => {
    if (!document.contains(e.target)) return; // the bar was just re-drawn
    $$('details.dd[open]').forEach(d => { if (!d.contains(e.target)) d.open = false; });
  });

  /* ---------- full screen ---------- */
  const fullBtn = $('#fullBtn');
  function updateFull() {
    const on = !!document.fullscreenElement || document.body.classList.contains('presenting');
    fullBtn.innerHTML = HH.icon('mosaic') + (on ? 'Exit full screen' : 'Full screen');
    fullBtn.setAttribute('aria-pressed', String(on));
  }
  fullBtn.addEventListener('click', async () => {
    if (document.fullscreenElement) { try { await document.exitFullscreen(); } catch (e) { /* ignore */ } return; }
    if (document.body.classList.contains('presenting')) { document.body.classList.remove('presenting'); updateFull(); render(true); return; }
    try { await document.documentElement.requestFullscreen(); }
    catch (e) { document.body.classList.add('presenting'); updateFull(); render(true); }
  });
  document.addEventListener('fullscreenchange', () => { updateFull(); render(true); });

  let rt;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (state.mode && state.view !== 'compare') renderTimeline(true); }, 120); });
  window.addEventListener('hashchange', route);

  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === 'lower' || h === 'upper') { if (state.mode !== h) setMode(h); }
    else if (h === 'compare') { if (state.mode !== 'upper') setMode('upper'); if (state.view !== 'compare') setView('compare'); }
    else if (byId[h]) {
      if (!state.mode || (state.mode === 'lower' && !lowerIds.has(h))) setMode(lowerIds.has(h) ? 'lower' : 'upper');
      if (state.openId !== h) openPeriod(h);
    }
  }

  /* ---------- start ---------- */
  updateFull();
  if (location.hash.length > 1) route();
  if (!state.mode) showStart();
})();
