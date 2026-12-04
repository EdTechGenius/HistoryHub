/* HistoryHub timeline app. Plain JavaScript, no build step. */
(function () {
  'use strict';
  const HH = window.HH;
  const TODAY = new Date().getFullYear();
  const OV_START = -12000;           // overview starts here; older periods are shown "torn" at the left
  const LANE_PAD = 8;
  // Lower Primary ruler: [years ago, label]
  const AGO_MARKS = [[100, '100 years ago'], [1000, '1,000 years ago'], [5000, '5,000 years ago'], [10000, '10,000 years ago']];
  const dims = () => ({ row: 74, card: 66, minw: 128 });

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
    if (y <= 0) return num(Math.abs(y) || 1) + ' BCE';
    if (y < 1000) return y + ' CE';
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
    p.hasSec = !!(HH.secondary && HH.secondary[p.id]);
    if (!p.dates) p.dates = 'c. ' + fmtYear(p.start) + ' to ' + (p.ongoing ? 'today' : (p.end < 1500 ? 'c. ' : '') + fmtYear(p.end));
    p.tags = p.tags || [];
  });
  const byId = Object.fromEntries(HH.periods.map(p => [p.id, p]));
  const orgPeriods = HH.periods.filter(p => p.hasOrg && !p.lowerOnly);
  const isSec = () => state.mode === 'secondary';
  // the organiser to show for a period on the current timeline
  const orgOf = p => (isSec() && HH.secondary && HH.secondary[p.id]) || HH.organisers[p.id];
  const hasOrgNow = p => p.hasOrg || (isSec() && p.hasSec);
  // Lower Primary timeline: the chosen topics
  const lowerIds = new Set();
  (HH.lowerTimeline || []).forEach(([id, nm]) => { if (!byId[id]) return; lowerIds.add(id); if (nm) byId[id].lowerName = nm; });
  // On "Explore the Map", the Lower/Upper Primary switch decides which topics show
  const effMode = () => (state.mode === 'map' ? 'upper' : state.mode);
  const nameOf = p => (effMode() === 'lower' && p.lowerName) || p.name;
  const inMode = p => (effMode() === 'lower' ? lowerIds.has(p.id) : !p.lowerOnly);

  /* ---------- state ---------- */
  const state = {
    mode: null,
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
  function overviewScale(periods, zoom, MINW, extra) {
    const s = p => Math.max(p.start, OV_START);
    const set = new Set([OV_START, TODAY, -3200, 1].concat(extra || []));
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
    const sc = state.view === 'true' ? trueScale(state.range, avail, state.zoomTrue) : overviewScale(periods, state.zoomOv, D.minw, state.mode === 'lower' ? AGO_MARKS.map(([n]) => TODAY - n) : []);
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
    const lower = state.mode === 'lower';
    if (lower) {
      if (sc.start <= -12000) ticks.push([0, 'Long, long ago…']);
      AGO_MARKS.slice().reverse().forEach(([n, t]) => { const y = TODAY - n; if (y > sc.start) ticks.push([sc.x(y), t]); });
      // keep the labels from bumping into each other
      let lastX = -1e9;
      for (let i = 0; i < ticks.length; i++) { if (ticks[i][0] - lastX < 140) { ticks.splice(i--, 1); continue; } lastX = ticks[i][0]; }
    } else if (sc.kind === 'overview') {
      let last = -1e9, lastY = -1e9;
      sc.pts.forEach(y => {
        const x = sc.x(y);
        if (y >= TODAY) return;
        if (x - last >= 78 && y - lastY >= 5) { ticks.push([x, y === 1 ? '1 CE' : fmtShort(y)]); last = x; lastY = y; }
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
    const tickHTML = ticks.filter(t => t[1]).map(([x, t]) => `<span class="tick${lower ? ' tick-ago' : ''}" style="left:${x}px">${esc(t)}</span>`).join('');
    const showY1 = adX > 0 && adX < sc.width;
    const y1HTML = lower
      ? `<span class="y1 y1-lower" style="left:${adX}px"><span class="y1-dir">← Counting back (BCE)</span><b>Year 1</b><span class="y1-dir">Counting forward (CE) →</span></span>
         <span class="y1-sub" style="left:${adX}px">about 2,000 years ago <button class="why1" data-why="1">Why Year 1?</button></span>`
      : `<span class="y1" style="left:${adX}px"><span class="y1-dir">← BCE</span><b>Year 1</b><span class="y1-dir">CE →</span><button class="why1" data-why="1" aria-label="Why Year 1?">?</button></span>`;
    const gridHTML = ticks.map(([x]) => `<span class="gl" style="left:${x}px"></span>`).join('');

    stage.innerHTML = `<div class="tl" tabindex="0" aria-label="Timeline. Scroll sideways to move through time.">
      <div class="tl-canvas" style="width:${lw + W}px;--lw:${lw}px;--axh:${lower ? 96 : 62}px">
        <div class="axis">
          <div class="axis-corner">${lower ? 'How long ago?' : 'Years'}</div>
          <div class="axis-track" style="width:${W}px">
            ${writeX > 170 ? `<span class="zone-label" style="width:${writeX}px"><span>Prehistory: before writing</span></span>` : ''}
            ${showY1 ? y1HTML : ''}
            ${tickHTML}
            <span class="tick tick-today${lower ? ' tick-ago' : ''}" style="left:${todayX}px">Today</span>
          </div>
        </div>
        <div class="overlay" style="left:${lw}px;width:${W}px">
          ${writeX > 4 ? `<span class="zone" style="width:${writeX}px"></span>` : ''}
          ${gridHTML}
          ${showY1 ? `<span class="adline" style="left:${adX}px"></span>` : ''}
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
    return HH.regions.filter(r => !state.hidden.has(r.id))
      .map(r => ({ id: r.id, name: r.name, note: r.note, periods: HH.periods.filter(p => p.region === r.id && inMode(p)) }))
      .filter(l => l.periods.length);
  }
  function highlightSet() {
    if (state.tag) return new Set(HH.periods.filter(p => p.tags.includes(state.tag)).map(p => p.id));
    return null;
  }
  function cardHTML(p, x0, x1, row, alt, clipped, hs) {
    const D = dims();
    const w = Math.max(x1 - x0 - 3, 4);
    const size = w >= 92 ? 'full' : w >= 46 ? 'mid' : w >= 24 ? 'icon' : 'thin';
    const cls = ['card', 'era-' + p.era, 'sz-' + size, hasOrgNow(p) ? 'has-org' : 'no-org'];
    if (isSec() && p.hasSec) cls.push('sec-org');
    if (alt) cls.push('alt');
    if (clipped) cls.push('clip');
    if (hs) cls.push(hs.has(p.id) ? 'hit' : 'dim');
    const name = nameOf(p);
    const dates = clipped ? '← began ' + fmtShort(p.start) : fmtShort(p.start) + ' – ' + (p.ongoing ? 'today' : fmtShort(p.end));
    return `<button class="${cls.join(' ')}" style="left:${x0}px;top:${LANE_PAD + row * D.row}px;width:${w}px" data-id="${p.id}"
      title="${esc(name)}: ${esc(p.dates)}" aria-label="${esc(name)}, ${esc(p.dates)}${hasOrgNow(p) ? ', knowledge organiser' : ''}">
      <span class="card-band"></span>
      <span class="card-body">${HH.icon(p.icon)}<span class="card-text"><span class="card-name">${esc(name)}</span><span class="card-dates">${esc(dates)}</span></span></span>
    </button>`;
  }

  /* ---------- control bar ---------- */
  const bar = $('#bar');
  function renderBar(sc) {
    let note = '', controls = '';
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
    const regionList = HH.regions.filter(r => HH.periods.some(p => p.region === r.id && inMode(p)));
    const filters = state.view === 'compare' ? '' : `
      <details class="dd"><summary>${state.tag ? 'Theme: ' + esc(tagsById[state.tag].name) : 'Spot a theme'}</summary>
        <div class="dd-panel"><p class="dd-help">Light up every period linked to a theme.</p><div class="chips">
        ${HH.tags.map(t => `<button class="chip${state.tag === t.id ? ' on' : ''}" data-tag="${t.id}" aria-pressed="${state.tag === t.id}">${esc(t.name)}</button>`).join('')}
        ${state.tag ? '<button class="chip clear" data-tag="">Clear</button>' : ''}</div></div></details>
      <details class="dd"><summary>Regions${regionList.some(r => state.hidden.has(r.id)) ? ' (' + regionList.filter(r => !state.hidden.has(r.id)).length + ')' : ''}</summary>
        <div class="dd-panel"><p class="dd-help">Choose which parts of the world to show.</p><div class="chips">
        ${regionList.map(r => `<button class="chip${state.hidden.has(r.id) ? '' : ' on'}" data-region="${r.id}" aria-pressed="${!state.hidden.has(r.id)}">${esc(r.name)}</button>`).join('')}
        </div></div></details>
      <div class="legend" aria-label="Key">
        ${HH.eras.map(e => `<span class="lg era-${e.id}" title="${esc(e.span)}"><i class="sw"></i>${esc(e.name)}</span>`).join('')}
        <span class="lg lg-org"><i class="box solid"></i>Knowledge organiser</span><span class="lg lg-org"><i class="box dashed"></i>Summary</span>
      </div>`;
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
  const sourcesHTML = list => `<ul class="sources">${list.map(([t, q, x]) => `<li><b>${esc(t)}</b>${x ? `<blockquote>${esc(x)}</blockquote>` : ''}<span class="src-q">${esc(q)}</span></li>`).join('')}</ul>`;
  const galleryHTML = list => `<div class="gallery">${list.map(([f, c]) => `<figure><a href="images/booklet/${esc(f)}" target="_blank" rel="noopener"><img src="images/booklet/${esc(f)}" alt="${esc(c)}" loading="lazy"></a><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>
    <p class="gallery-note">Pictures from the secondary History booklet. Click a picture to see it larger.</p>`;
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
        `<button class="chip era-${o.era} chip-period${hasOrgNow(o) ? ' has-org' : ''}" data-open="${o.id}">${HH.icon(o.icon)}${esc(nameOf(o))}</button>`).join('')}</div></div>`).join('');
  }
  function currentLanesAll() {
    const keep = state.hidden; state.hidden = new Set();
    const l = currentLanes(); state.hidden = keep; return l;
  }

  function sectionsFor(p) {
    const o = orgOf(p);
    const sec = isSec() && p.hasSec;
    const L = state.level;
    const s = [];
    if (o) {
      s.push(['big', 'Big ideas', 'star8', ul(pick(o.big)), 'span']);
      if (o.moments) s.push(['moments', p.region === 'people' ? 'Their life' : 'Key moments', 'scroll', `<ol class="moments">${forLevel(o.moments).map(m => `<li><span class="m-date">${esc(m[0])}</span><span>${esc(m[1])}</span></li>`).join('')}</ol>`]);
      if (o.words) s.push(['words', 'Key words', 'book', `<dl class="words">${forLevel(o.words).map(w => `<div><dt>${esc(w[0])}</dt><dd>${esc(w[1])}</dd></div>`).join('')}</dl>`]);
      if (o.people) s.push(['people', 'Famous people', 'head', `<ul class="people">${forLevel(o.people).map(w => `<li><b>${esc(w[0])}</b><span>${esc(w[1])}</span></li>`).join('')}</ul>`]);
      if (o.where) s.push(['where', 'Where in the world?', 'globe', mapSVG(p) + `<p>${esc(pick(o.where))}</p>`]);
      if (o.life) s.push(['life', sec ? 'Government, society and daily life' : 'Daily life', 'roundhouse', ul(pick(o.life))]);
      if (o.images) s.push(['pictures', 'Pictures from the booklet', 'brush', galleryHTML(o.images), 'span']);
      (o.extras || []).forEach(([h, pts], i) => s.push(['extra' + i, h, 'scroll', ul(pts)]));
      if (o.sources) s.push(['sources', 'Sources and interpretations', 'seal', sourcesHTML(o.sources), 'span']);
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
      s.push(['teacher', 'Teacher notes', 'shield', `${o.myths ? `<h4>Common misconceptions</h4>${ul(o.myths)}` : ''}${o.notes ? `<h4>Teaching notes</h4>${ul(o.notes)}` : ''}${o.curriculum ? `<h4>Curriculum link</h4><p>${esc(o.curriculum)}</p>` : ''}${o.chapter ? `<h4>Source</h4><p>Secondary History booklet: <i>A History of Cyprus: From the Franks to Independence and Occupation</i>, ${esc(o.chapter)}.</p>` : ''}`, 'span']);
    }
    return s;
  }

  function renderOrganiser(p) {
    const o = orgOf(p);
    const sec = isSec() && p.hasSec;
    const region = regionsById[p.region], era = erasById[p.era];
    const secs = sectionsFor(p);
    const canRead = 'speechSynthesis' in window;
    dlg.className = 'org era-' + p.era;
    dlg.innerHTML = `<div class="org-inner">
      <header class="org-head">
        <div class="org-art">${HH.scene(p.id, p.icon)}</div>
        <div class="org-badge">${HH.icon(p.icon)}</div>
        <div class="org-title">
          <p class="org-kicker">${p.region === 'people' ? 'Famous people' : esc(region.name) + ' · ' + esc(era.name) + ' · ' + (sec ? 'Secondary knowledge organiser' : o ? 'Knowledge organiser' : 'Summary card')}</p>
          <h2 id="orgTitle">${esc(sec && o.title ? o.title : nameOf(p))}</h2>
          <p class="org-dates">${esc(p.dates)}</p>
          ${o ? `<p class="org-q"><span>Enquiry question</span>${esc(pick(o.question))}</p>` : ''}
          <div class="org-actions">
            ${sec ? '<span class="sec-badge">Years 7–9</span>' : levelToggleHTML('org-level')}
            ${o && !sec && !p.lowerOnly && state.mode !== 'map' ? `<button class="btn" data-act="compare">${HH.icon('bow')}Compare</button><button class="btn" data-act="print">${HH.icon('scroll')}Print</button>` : ''}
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
      const ps = orgPeriods.filter(p => p.region === r.id && inMode(p));
      return ps.length ? `<optgroup label="${esc(r.name)}">${ps.map(p => `<option value="${p.id}"${p.id === sel ? ' selected' : ''}>${esc(nameOf(p))}</option>`).join('')}</optgroup>` : '';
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
    if (state.mode === 'map') {
      if ($('.mx', stage)) HH.explore.resize(); else HH.explore.mount(stage, mapApi);
      return;
    }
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
  function setMode(m) {
    if (dlg.open) { stopSpeaking(); dlg.close(); }
    state.mode = m;
    state.tag = null; state.view = 'overview'; state.zoomOv = 1; state.hidden = new Set();
    state.cmpA = 'roman-britain'; state.cmpB = m === 'lower' ? 'ancient-egypt' : 'roman-cyprus';
    state.level = m === 'map' || m === 'secondary' ? 'upper' : m;
    store.set('mode', m);
    document.body.dataset.mode = m;
    startEl.hidden = true;
    $('#modeName').textContent = { lower: 'Lower Primary', upper: 'Upper Primary', secondary: 'Secondary', map: 'Explore the Map' }[m];
    $('#modeYears').textContent = { lower: 'Years 1–3', upper: 'Years 4–6', secondary: 'Years 7–9', map: 'World history' }[m];
    if (HH.explore) HH.explore.stop();
    stage.innerHTML = '';
    render(false);
    try { history.replaceState(null, '', '#' + m); } catch (e) { /* ignore */ }
  }
  function showStart() {
    if (dlg.open) closePeriod();
    if (HH.explore) HH.explore.stop();
    state.mode = null;
    document.body.dataset.mode = '';
    startEl.hidden = false;
    renderToday();
    const last = store.get('mode', null);
    $$('.start-card').forEach(b => b.classList.toggle('last', b.dataset.mode === last));
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { /* ignore */ }
  }
  startEl.addEventListener('click', e => {
    const t = e.target.closest('[data-today]');
    if (t) { setMode('map'); HH.explore.focus(t.dataset.today); return; }
    const b = e.target.closest('[data-mode]'); if (b) setMode(b.dataset.mode);
  });

  /* ---------- This day in history ---------- */
  function renderToday() {
    const box = $('#today');
    const dated = (HH.events || []).filter(e => e.month && e.day);
    if (!box || !dated.length) return;
    const now = new Date();
    const dayOfYear = (m, d) => Math.round((Date.UTC(2001, m - 1, d) - Date.UTC(2001, 0, 1)) / 864e5);
    const today = dayOfYear(now.getMonth() + 1, now.getDate());
    let best = null, bestGap = 999;
    dated.forEach(e => {
      const gap = (dayOfYear(e.month, e.day) - today + 365) % 365;
      if (gap < bestGap) { best = e; bestGap = gap; }
    });
    // several events on the same day: pick one that changes each year
    const same = dated.filter(e => e.month === best.month && e.day === best.day);
    const ev = same[now.getFullYear() % same.length];
    const p = byId[ev.period];
    const head = bestGap === 0 ? 'On this day' : 'Coming up on ' + ev.day + ' ' + MONTHS[ev.month - 1];
    const ago = now.getFullYear() - ev.year;
    box.className = 'today era-' + (p ? p.era : 'modern');
    box.innerHTML = `<p class="today-k">${HH.icon('star8')}${bestGap === 0 ? 'This day in history' : 'Coming up in history'}</p>
      <p class="today-head">${esc(head)}, ${esc(fmtYear(ev.year))} <span>(${num(ago)} years ago)</span></p>
      <h2>${esc(ev.title)}</h2>
      <p class="today-text">${esc(ev.text)}</p>
      <button class="btn today-go" data-today="${ev.id}">${HH.icon('globe')}See it on the map</button>`;
  }
  $('#modeBtn').addEventListener('click', showStart);

  // what the map explorer needs from the app
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function eventDate(ev) {
    if (ev.month && ev.day) return ev.day + ' ' + MONTHS[ev.month - 1] + ' ' + fmtYear(ev.year);
    return (ev.year < 0 ? 'about ' : '') + fmtYear(ev.year);
  }
  const mapApi = {
    periods: () => HH.periods,
    byId: id => byId[id],
    eventDate,
    open: id => openPeriod(id),
    nameOf, inMode, esc, num, roundNice, fmtYear, placeFor,
  };

  const whyDlg = $('#why1');
  function openWhy() {
    const L = state.level === 'lower';
    const ps = L ? [
      'Lots of countries count the years from <b>Year 1</b>. That was about 2,000 years ago.',
      'This way of counting was started by Christians, who believe Jesus was born around that time.',
      'Today, people of all religions, and people with no religion, use it. That way the whole world can share the same dates.',
      'Years <b>before</b> Year 1 count backwards. We write them with <b>BCE</b>, which means "Before the Common Era".',
      'Years <b>after</b> Year 1 count forwards. We write them with <b>CE</b>, which means "Common Era".',
      'Some books say <b>BC</b> and <b>AD</b> instead. They mean the same years.',
      'Other calendars are used too, such as the Islamic, Hebrew and Chinese calendars.'
    ] : [
      'Most of the world counts years from <b>Year 1</b>, about 2,000 years ago. Sharing one calendar lets people everywhere use the same dates.',
      'The system was worked out by a Christian monk, Dionysius Exiguus, in 525 CE. He started counting from the year he calculated for the birth of Jesus. Historians now think Jesus was probably born a few years earlier, around 6 to 4 BCE.',
      'Today it is used by people of all religions and none, so we use the neutral labels <b>BCE</b> (Before the Common Era) and <b>CE</b> (Common Era). Older books often say <b>BC</b> (Before Christ) and <b>AD</b> (Anno Domini, Latin for "in the year of the Lord"). They mean exactly the same years.',
      'There is no Year 0: 1 BCE is followed straight by 1 CE.',
      'BCE years count backwards, so 3000 BCE is <i>earlier</i> than 2000 BCE.',
      'Many other calendars are still used, including the Islamic (Hijri), Hebrew, Chinese, Hindu and Persian calendars.'
    ];
    whyDlg.innerHTML = `<div class="why-inner"><button class="btn icon-btn close" data-why-close aria-label="Close">✕</button>
      <h2>Why Year 1?</h2>${ps.map(p => `<p>${p}</p>`).join('')}
      <div class="why-line" aria-hidden="true"><span>← BCE</span><b>Year 1</b><span>CE →</span></div></div>`;
    try { whyDlg.showModal(); } catch (e) { whyDlg.setAttribute('open', ''); }
  }
  whyDlg.addEventListener('click', e => { if (e.target === whyDlg || e.target.closest('[data-why-close]')) whyDlg.close(); });

  stage.addEventListener('click', e => {
    if (e.target.closest('[data-why]')) return openWhy();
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
    if (b.dataset.zoom) {
      const key = state.view === 'true' ? 'zoomTrue' : 'zoomOv';
      const [min, max] = state.view === 'true' ? [1, 256] : [0.5, 3];
      if (b.dataset.zoom === 'fit') state[key] = 1;
      else state[key] = Math.min(max, Math.max(min, state[key] * (b.dataset.zoom === 'in' ? (state.view === 'true' ? 2 : 1.25) : (state.view === 'true' ? 0.5 : 0.8))));
      return renderTimeline('zoom');
    }
    if (b.dataset.tag !== undefined) {
      state.tag = b.dataset.tag && state.tag !== b.dataset.tag ? b.dataset.tag : null;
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
  window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => {
    if (state.mode === 'map') HH.explore.resize();
    else if (state.mode && state.view !== 'compare') renderTimeline(true);
  }, 120); });
  window.addEventListener('hashchange', route);

  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h === 'lower' || h === 'upper' || h === 'secondary' || h === 'map') { if (state.mode !== h) setMode(h); }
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
