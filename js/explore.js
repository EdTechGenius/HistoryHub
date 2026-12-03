/*
  "Explore the Map": a world map you can drag and zoom, with a time slider.
  Periods appear on the map, where they happened, while they were happening.
  app.js calls HH.explore.mount(stage, api) and HH.explore.resize().
*/
(function () {
  'use strict';
  const HH = window.HH;
  const TODAY = new Date().getFullYear();
  const MIN_YEAR = -12000;
  const D2R = Math.PI / 180;

  /* ---------- map projection (same units as mapdata-mercator.js) ---------- */
  const mercY = lat => -Math.log(Math.tan(Math.PI / 4 + Math.max(-82, Math.min(82, lat)) * D2R / 2)) / D2R * 10;
  const proj = (lon, lat) => [lon * 10, mercY(lat)];
  const B = { x0: -1800, x1: 1800, y0: mercY(80), y1: mercY(-58) };

  /* ---------- time scale: squashed so recent centuries get room ---------- */
  const agoT = y => Math.log10(TODAY - y + 60);
  const T0 = agoT(MIN_YEAR), T1 = agoT(TODAY);
  const yearToF = y => Math.min(1, Math.max(0, (T0 - agoT(y)) / (T0 - T1)));
  const fToYear = f => TODAY + 60 - Math.pow(10, T0 - f * (T0 - T1));
  function niceYear(y) {
    const ago = TODAY - y;
    const step = ago > 3000 ? 100 : ago > 1000 ? 50 : ago > 300 ? 10 : 1;
    const r = Math.round(y / step) * step;
    return r === 0 ? 1 : Math.min(r, TODAY);
  }
  // [year, label, keep on small screens]
  const TICKS = [[-10000, '10,000 BCE'], [-5000, '5000 BCE', 1], [-3000, '3000 BCE'], [-1000, '1000 BCE'], [1, 'Year 1', 1],
    [1000, '1000 CE'], [1500, '1500', 1], [1800, '1800'], [1900, '1900'], [2000, '2000', 1]];
  const MINOR = [];
  for (let y = -11000; y < 0; y += 1000) MINOR.push(y);
  for (let y = 100; y < TODAY; y += 100) MINOR.push(y);

  let api, root, svg, pinsEl, sliderEl, handleEl, playBtn;
  let W = 0, H = 0;
  const view = { cx: 250, cy: mercY(32), s: 1 };
  let year = -3000, playing = false, raf = 0, moved = false, showAreas = true, showEvents = true, focusId = null;
  const pinEls = new Map();
  let areas = [];   // { a, p, el (svg path), lab (html label), on, labXY }

  /* ---------- view helpers ---------- */
  function minScale() { return Math.max(W / (B.x1 - B.x0), H / (B.y1 - B.y0)); }
  function clampView() {
    view.s = Math.min(Math.max(view.s, minScale()), W / 20);
    const hw = W / 2 / view.s, hh = H / 2 / view.s;
    view.cx = Math.min(Math.max(view.cx, B.x0 + hw), B.x1 - hw);
    view.cy = Math.min(Math.max(view.cy, B.y0 + hh), B.y1 - hh);
  }
  const toScreen = ([x, y]) => [(x - view.cx) * view.s + W / 2, (y - view.cy) * view.s + H / 2];

  function drawView() {
    clampView();
    const vw = W / view.s, vh = H / view.s;
    svg.setAttribute('viewBox', `${view.cx - vw / 2} ${view.cy - vh / 2} ${vw} ${vh}`);
    placePins();
  }

  /* ---------- pins ---------- */
  function locationOf(p) {
    const pl = api.placeFor(p);
    if (!pl) return null;
    const pin = pl.pins.find(q => q[3] !== 't');
    if (pin) return { lonlat: [pin[0], pin[1]], place: pin[2] };
    const [w, s, e, n] = pl.box;
    return { lonlat: [(w + e) / 2, (s + n) / 2], place: '' };
  }
  function activeNow(p) { return p.start <= year && (year < p.end || (!!p.ongoing && year >= TODAY - 1)); }

  function pinFor(p) {
    if (pinEls.has(p.id)) return pinEls.get(p.id);
    const loc = locationOf(p);
    if (!loc) return null;
    const el = document.createElement('button');
    el.className = 'mx-pin era-' + p.era;
    el.dataset.id = p.id;
    el.setAttribute('aria-label', api.nameOf(p) + ', ' + p.dates + (loc.place ? ', ' + loc.place : ''));
    el.innerHTML = `<span class="mx-dot">${HH.icon(p.icon)}</span><span class="mx-lab"><b>${api.esc(api.nameOf(p))}</b><small>${api.esc(p.dates)}</small></span>`;
    const rec = { el, p, xy: proj(loc.lonlat[0], loc.lonlat[1]), on: false };
    pinEls.set(p.id, rec);
    pinsEl.appendChild(el);
    return rec;
  }

  // events show for a short window around their date (wider for long ago)
  const evWindow = y => Math.min(150, Math.max(3, (TODAY - y) * 0.03));
  function eventPin(ev) {
    const key = 'ev:' + ev.id;
    if (pinEls.has(key)) return pinEls.get(key);
    const p = api.byId(ev.period);
    const el = document.createElement('button');
    el.className = 'mx-pin mx-ev era-' + (p ? p.era : 'modern');
    el.dataset.ev = ev.id;
    el.setAttribute('aria-label', ev.title + ', ' + api.eventDate(ev) + ', ' + ev.place);
    el.innerHTML = `<span class="mx-dot">${'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="currentColor"/></svg>'}</span><span class="mx-lab"><b>${api.esc(ev.title)}</b><small>${api.esc(api.eventDate(ev))}</small></span>`;
    const rec = { el, p, ev, xy: proj(ev.at[0], ev.at[1]), on: false };
    pinEls.set(key, rec);
    pinsEl.appendChild(el);
    return rec;
  }

  function updatePins() {
    let count = 0, evCount = 0;
    (HH.events || []).forEach(ev => {
      const rec = eventPin(ev);
      const on = showEvents && Math.abs(year - ev.year) <= evWindow(ev.year);
      if (on) evCount++;
      if (on !== rec.on) { rec.on = on; rec.el.classList.toggle('on', on); rec.el.tabIndex = on ? 0 : -1; }
    });
    api.periods().forEach(p => {
      const rec = pinFor(p);
      if (!rec) return;
      const on = !!(api.inMode(p) && activeNow(p));
      if (on) count++;
      if (on !== rec.on) { rec.on = on; rec.el.classList.toggle('on', on); rec.el.tabIndex = on ? 0 : -1; }
    });
    // pins from the other reading level are hidden
    pinEls.forEach(rec => { if (!rec.ev && !api.inMode(rec.p) && rec.on) { rec.on = false; rec.el.classList.remove('on'); } });
    root.querySelector('.mx-count').textContent = (count === 1 ? '1 place' : count + ' places') + ' and ' + (evCount === 1 ? '1 event' : evCount + ' events') + ' at this time';
    updateAreas();
    placePins();
  }

  function placePins() {
    const shown = [];
    const rank = r => (r.ev ? (r.ev.id === focusId ? 2 : 1) : 0);
    const order = [...pinEls.values()].sort((a, b) => rank(b) - rank(a));
    order.forEach(rec => {
      if (!rec.on) return;
      let [x, y] = toScreen(rec.xy);
      // nudge pins that would sit on top of each other
      for (let guard = 0; guard < 8; guard++) {
        const hit = shown.find(o => Math.abs(o.x - x) < 34 && Math.abs(o.y - y) < 34);
        if (!hit) break;
        y = hit.y + 38;
      }
      shown.push({ x, y, rec });
      rec.el.style.transform = `translate(${x}px, ${y}px)`;
    });
    // hide labels that would cover another pin's icon or an earlier label
    const dots = shown.map(({ x, y, rec }) => ({ l: x - 21, r: x + 21, t: y - 21, b: y + 21, rec }));
    const boxes = [];
    const hit = (A, o) => A.l < o.r && A.r > o.l && A.t < o.b && A.b > o.t;
    shown.forEach(({ x, y, rec }) => {
      const lab = rec.el.querySelector('.mx-lab');
      const w = rec.labW || (rec.labW = Math.max(lab.offsetWidth, 60));
      const box = { l: x - w / 2, r: x + w / 2, t: y + 21, b: y + 58 };
      const focused = rec.ev && rec.ev.id === focusId;
      rec.el.classList.toggle('focus', !!focused);
      const clash = !focused && (boxes.some(o => hit(box, o)) || dots.some(d => d.rec !== rec && hit(box, d)));
      lab.classList.toggle('hidden-lab', clash);
      if (!clash) boxes.push(box);
    });
    areas.forEach(r => {
      if (!r.lab || !r.on) return;
      const [x0, y0] = toScreen(r.labXY);
      const w = r.labW || (r.labW = r.lab.offsetWidth || 80);
      // try the label's own spot first, then a little above or below it
      let placed = null;
      for (const dy of [0, -32, 32, -60, 60]) {
        const x = x0, y = y0 + dy;
        const box = { l: x - w / 2 - 4, r: x + w / 2 + 4, t: y - 10, b: y + 10 };
        if (x < -w || x > W + w || y < 0 || y > H) continue;
        if (boxes.some(o => hit(box, o)) || dots.some(d => hit(box, d))) continue;
        placed = { x, y, box }; break;
      }
      r.lab.classList.toggle('hidden-lab', !placed);
      if (placed) {
        r.lab.style.transform = `translate(${placed.x}px, ${placed.y}px) translate(-50%, -50%)`;
        boxes.push(placed.box);
      }
    });
  }

  /* ---------- shaded areas ---------- */
  function buildAreas() {
    const byId = {};
    api.periods().forEach(p => { byId[p.id] = p; });
    const g = svg.querySelector('.mx-areas');
    areas = (HH.areas || []).map(a => {
      const p = byId[a.period];
      if (!p) return null;
      const d = a.rings.map(r => 'M' + r.map(([lon, lat]) => proj(lon, lat).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z').join('');
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      el.setAttribute('d', d);
      el.setAttribute('class', 'mx-area era-' + p.era);
      el.dataset.id = p.id;
      g.appendChild(el);
      let lab = null, labXY = null;
      if (!a.quiet) {
        let pt = a.label;
        if (!pt) { const r = a.rings[0]; pt = [r.reduce((t, q) => t + q[0], 0) / r.length, r.reduce((t, q) => t + q[1], 0) / r.length]; }
        labXY = proj(pt[0], pt[1]);
        lab = document.createElement('span');
        lab.className = 'mx-alab era-' + p.era;
        lab.textContent = a.name || p.name;
        pinsEl.appendChild(lab);
      }
      return { a, p, el, lab, labXY, on: false, from: a.from != null ? a.from : p.start, to: a.to != null ? a.to : p.end };
    }).filter(Boolean);
  }
  function updateAreas() {
    areas.forEach(r => {
      const on = !!(showAreas && api.inMode(r.p) && r.from <= year && (year < r.to || (r.p.ongoing && year >= TODAY - 1)));
      if (on === r.on) return;
      r.on = on;
      r.el.classList.toggle('on', on);
      if (r.lab) r.lab.classList.toggle('on', on);
    });
  }

  /* ---------- time slider ---------- */
  function setYear(y, fromPlay, exact) {
    year = exact ? Math.round(y) : niceYear(Math.max(MIN_YEAR, Math.min(TODAY, y)));
    const f = yearToF(year);
    handleEl.style.left = (f * 100) + '%';
    const label = api.fmtYear(year === TODAY ? TODAY - 1 : year);
    const ago = TODAY - year;
    root.querySelector('.mx-year').textContent = year >= TODAY - 1 ? 'Today' : label;
    root.querySelector('.mx-ago').textContent = ago < 2 ? 'now' : 'about ' + api.num(api.roundNice(ago)) + ' years ago';
    sliderEl.setAttribute('aria-valuenow', String(year));
    sliderEl.setAttribute('aria-valuetext', root.querySelector('.mx-year').textContent);
    if (!fromPlay) stopPlay();
    updatePins();
  }
  function yearFromPointer(e) {
    const r = sliderEl.getBoundingClientRect();
    return fToYear(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)));
  }
  function stopPlay() {
    playing = false;
    cancelAnimationFrame(raf);
    playBtn.innerHTML = '▶';
    playBtn.setAttribute('aria-label', 'Play: travel forward through time');
  }
  function startPlay() {
    if (yearToF(year) >= 0.999) setYear(MIN_YEAR);
    playing = true;
    playBtn.innerHTML = '❚❚';
    playBtn.setAttribute('aria-label', 'Pause');
    let last = performance.now();
    const step = now => {
      if (!playing) return;
      const f = Math.min(1, yearToF(year) + (now - last) / 45000);
      last = now;
      setYear(fToYear(f), true);
      if (f >= 1) return stopPlay();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  /* ---------- build ---------- */
  function graticule() {
    let d = '';
    for (let lon = -180; lon <= 180; lon += 30) d += `M${lon * 10} ${B.y0}V${B.y1}`;
    for (let lat = -60; lat <= 75; lat += 15) d += `M${B.x0} ${mercY(lat)}H${B.x1}`;
    return d;
  }

  function mount(stage, a) {
    api = a;
    pinEls.clear();
    stopPlayQuiet();
    stage.innerHTML = `<div class="mx">
      <div class="mx-map" aria-label="World map. Drag to move, scroll or pinch to zoom.">
        <svg class="mx-svg" preserveAspectRatio="none" aria-hidden="true">
          <defs><clipPath id="mxLandClip"><path d="${HH.mercatorData.land}"/><path d="${HH.mercatorData.cyprus}" transform="scale(.1)"/></clipPath></defs>
          <path class="mx-grat" d="${graticule()}"/>
          <path class="mx-land" d="${HH.mercatorData.land}"/>
          <path class="mx-land" d="${HH.mercatorData.cyprus}" transform="scale(.1)"/>
          <g class="mx-areas" clip-path="url(#mxLandClip)"></g>
        </svg>
        <div class="mx-pins"></div>
      </div>
      <div class="mx-panel">
        <p class="mx-count"></p>
        <label class="mx-toggle"><input type="checkbox" class="mx-areas-on" checked> Show shaded areas <span>(approximate)</span></label>
        <label class="mx-toggle"><input type="checkbox" class="mx-events-on" checked> Show events <span class="mx-star">★</span></label>
        <p class="mx-help">Drag the map to move around. Drag the time bar to travel through time.</p>
      </div>
      <section class="mx-card" hidden aria-live="polite"></section>
      <div class="mx-ctrl" role="group" aria-label="Map zoom">
        <button class="btn icon-btn" data-mx="in" aria-label="Zoom in">+</button>
        <button class="btn icon-btn" data-mx="out" aria-label="Zoom out">−</button>
        <button class="btn icon-btn" data-mx="world" aria-label="Show the whole world">${HH.icon('globe')}</button>
        <button class="btn icon-btn" data-mx="home" aria-label="Show Cyprus and the Mediterranean">${HH.icon('compass')}</button>
      </div>
      <div class="mx-time">
        <button class="mx-play" aria-label="Play: travel forward through time">▶</button>
        <div class="mx-slider" role="slider" tabindex="0" aria-label="Year" aria-valuemin="${MIN_YEAR}" aria-valuemax="${TODAY}">
          <div class="mx-track">
            ${MINOR.map(y => `<i class="mx-minor" style="left:${yearToF(y) * 100}%"></i>`).join('')}
            ${TICKS.map(([y, t, k]) => `<span class="mx-tick${y === 1 ? ' mx-tick-y1' : ''}${k ? ' mx-keep' : ''}" style="left:${yearToF(y) * 100}%">${t}</span>`).join('')}
          </div>
          <div class="mx-handle"><span class="mx-flag"><b class="mx-year"></b><small class="mx-ago"></small></span></div>
        </div>
      </div>
    </div>`;
    root = stage.querySelector('.mx');
    svg = root.querySelector('.mx-svg');
    pinsEl = root.querySelector('.mx-pins');
    sliderEl = root.querySelector('.mx-slider');
    handleEl = root.querySelector('.mx-handle');
    playBtn = root.querySelector('.mx-play');
    buildAreas();
    wire();
    measure();
    goHome(false);
    setYear(year);
  }
  function stopPlayQuiet() { playing = false; cancelAnimationFrame(raf); }

  function measure() {
    const m = root.querySelector('.mx-map');
    W = m.clientWidth; H = m.clientHeight;
  }
  function goHome() { view.cx = 250; view.cy = mercY(36); view.s = W / 800; drawView(); }
  function goWorld() { view.cx = 0; view.cy = mercY(20); view.s = minScale(); drawView(); }
  function zoomAt(factor, sx, sy) {
    const wx = (sx - W / 2) / view.s + view.cx, wy = (sy - H / 2) / view.s + view.cy;
    view.s *= factor;
    clampView();
    view.cx = wx - (sx - W / 2) / view.s;
    view.cy = wy - (sy - H / 2) / view.s;
    drawView();
  }

  function wire() {
    const map = root.querySelector('.mx-map');
    const pts = new Map();
    let last = null, pinchD = 0, downAt = null;
    map.addEventListener('pointerdown', e => {
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 1) { last = { x: e.clientX, y: e.clientY }; downAt = { x: e.clientX, y: e.clientY }; moved = false; }
      if (pts.size === 2) { const [a, b] = [...pts.values()]; pinchD = Math.hypot(a.x - b.x, a.y - b.y); }
    });
    map.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 1 && last) {
        if (downAt && Math.hypot(e.clientX - downAt.x, e.clientY - downAt.y) > 5) {
          if (!moved) { moved = true; try { map.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ } map.classList.add('dragging'); }
        }
        if (moved) {
          view.cx -= (e.clientX - last.x) / view.s;
          view.cy -= (e.clientY - last.y) / view.s;
          drawView();
        }
        last = { x: e.clientX, y: e.clientY };
      } else if (pts.size === 2) {
        const [a, b] = [...pts.values()];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        const r = map.getBoundingClientRect();
        if (pinchD) zoomAt(d / pinchD, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
        pinchD = d; moved = true;
      }
    });
    const up = e => {
      pts.delete(e.pointerId);
      if (pts.size < 2) pinchD = 0;
      if (pts.size === 1) last = [...pts.values()][0];
      if (!pts.size) { last = null; map.classList.remove('dragging'); }
    };
    map.addEventListener('pointerup', up);
    map.addEventListener('pointercancel', up);
    map.addEventListener('wheel', e => {
      e.preventDefault();
      const r = map.getBoundingClientRect();
      zoomAt(Math.pow(1.0018, -e.deltaY), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    map.addEventListener('click', e => {
      const pin = e.target.closest('.mx-pin') || e.target.closest('.mx-area.on');
      if (!pin || moved) return;
      stopPlay();
      if (pin.dataset.ev) showCard(pin.dataset.ev); else api.open(pin.dataset.id);
    });
    root.querySelector('.mx-events-on').addEventListener('change', e => { showEvents = e.target.checked; if (!showEvents) hideCard(); updatePins(); });
    root.querySelector('.mx-card').addEventListener('click', e => {
      if (e.target.closest('[data-card-close]')) hideCard();
      const o = e.target.closest('[data-open]');
      if (o) api.open(o.dataset.open);
    });
    root.querySelector('.mx-areas-on').addEventListener('change', e => { showAreas = e.target.checked; updatePins(); });

    root.querySelector('.mx-ctrl').addEventListener('click', e => {
      const b = e.target.closest('[data-mx]');
      if (!b) return;
      if (b.dataset.mx === 'in') zoomAt(1.6, W / 2, H / 2);
      if (b.dataset.mx === 'out') zoomAt(1 / 1.6, W / 2, H / 2);
      if (b.dataset.mx === 'world') goWorld();
      if (b.dataset.mx === 'home') goHome();
    });

    // time slider
    let dragging = false;
    sliderEl.addEventListener('pointerdown', e => {
      dragging = true;
      try { sliderEl.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      setYear(yearFromPointer(e));
    });
    sliderEl.addEventListener('pointermove', e => { if (dragging) setYear(yearFromPointer(e)); });
    sliderEl.addEventListener('pointerup', () => { dragging = false; });
    sliderEl.addEventListener('pointercancel', () => { dragging = false; });
    sliderEl.addEventListener('keydown', e => {
      const f = yearToF(year);
      const d = { ArrowRight: 0.01, ArrowUp: 0.01, ArrowLeft: -0.01, ArrowDown: -0.01, PageUp: 0.08, PageDown: -0.08 }[e.key];
      if (d) { e.preventDefault(); setYear(fToYear(Math.min(1, Math.max(0, f + d)))); }
      if (e.key === 'Home') { e.preventDefault(); setYear(MIN_YEAR); }
      if (e.key === 'End') { e.preventDefault(); setYear(TODAY); }
    });
    playBtn.addEventListener('click', () => (playing ? stopPlay() : startPlay()));
  }

  /* ---------- event card ---------- */
  function showCard(id) {
    const ev = (HH.events || []).find(e => e.id === id);
    if (!ev) return;
    const p = api.byId(ev.period);
    focusId = id;
    const card = root.querySelector('.mx-card');
    card.className = 'mx-card era-' + (p ? p.era : 'modern');
    card.innerHTML = `<button class="btn icon-btn mx-card-x" data-card-close aria-label="Close">✕</button>
      <p class="mx-card-date">${api.esc(api.eventDate(ev))}</p>
      <h3>${api.esc(ev.title)}</h3>
      <p class="mx-card-place">${HH.icon('globe')}${api.esc(ev.place)}</p>
      <p>${api.esc(ev.text)}</p>
      ${p ? `<button class="btn mx-card-open" data-open="${p.id}">${HH.icon(p.icon)}Open: ${api.esc(api.nameOf(p))}</button>` : ''}`;
    card.hidden = false;
    placePins();
  }
  function hideCard() { const c = root && root.querySelector('.mx-card'); if (c) c.hidden = true; focusId = null; if (root) placePins(); }

  // jump to an event: its year, its place, and open its card
  function focus(id) {
    const ev = (HH.events || []).find(e => e.id === id);
    if (!ev || !root) return;
    stopPlay();
    setYear(ev.year, false, true);
    const [x, y] = proj(ev.at[0], ev.at[1]);
    view.cx = x; view.cy = y; view.s = W / 260;
    drawView();
    showCard(id);
  }

  function resize() {
    if (!root || !document.body.contains(root)) return;
    measure();
    drawView();
  }

  HH.explore = { mount, resize, focus, stop: stopPlayQuiet };
})();
