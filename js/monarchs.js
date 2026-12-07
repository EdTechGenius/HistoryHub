/*
  Kings & Queens: a vertical timeline of the monarchs of England (and later Britain).
  app.js calls HH.monarchsView.mount(stage, api).
  Data: js/data/monarchs.js. Portraits: images/monarchs/<id>.jpg (credits in HH.monarchCredits).
*/
(function () {
  'use strict';
  const HH = window.HH;
  const NOW = new Date().getFullYear();
  let api, root, dlg;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const houseOf = id => HH.houses.find(h => h.id === id);
  const fullName = m => m.name + (m.nick ? ' ' + m.nick : '');
  const reignText = m => m.from + (m.to === null ? ' to today' : m.to === m.from ? '' : ' to ' + m.to);
  function reignLength(m) {
    if (m.id === 'jane') return 'Queen for 9 days';
    if (m.id === 'edward5') return 'King for 78 days';
    if (m.id === 'sweyn') return 'King for about 5 weeks';
    const n = (m.to === null ? NOW : m.to) - m.from;
    const word = m.house === 'commonwealth' ? 'Ruled' : 'Reigned';
    if (n < 1) return word + ' for less than a year';
    return word + ' for ' + n + (n === 1 ? ' year' : ' years') + (m.to === null ? ' so far' : '');
  }
  const portrait = (m, cls) => HH.monarchPortraits && HH.monarchPortraits[m.id]
    ? `<img class="${cls}" src="images/monarchs/${m.id}.jpg" alt="Portrait of ${esc(fullName(m))}" loading="lazy">`
    : `<span class="${cls} mk-noportrait" role="img" aria-label="No portrait of ${esc(fullName(m))} survives">${CROWN}</span>`;
  const CROWN = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 46 6 18l15 12 11-18 11 18 15-12-4 28z" fill="currentColor"/><rect x="10" y="49" width="44" height="7" rx="2" fill="currentColor"/></svg>';

  /* ---------- "Before England" story map ---------- */
  const D2R = Math.PI / 180;
  const mercY = lat => -Math.log(Math.tan(Math.PI / 4 + lat * D2R / 2)) / D2R * 10;
  const pt = ([lon, lat]) => (lon * 10).toFixed(1) + ' ' + mercY(lat).toFixed(1);
  const poly = r => 'M' + r.map(pt).join('L') + 'Z';
  const K = {
    northumbria: { name: 'Northumbria', c: '#c9a227', at: [-1.9, 54.9], r: [[-4.6, 55.4], [-3.3, 56.05], [-2.0, 56.05], [-1.6, 55.6], [-1.2, 54.6], [-0.1, 54.1], [0.2, 53.6], [-1.0, 53.4], [-2.2, 53.4], [-3.2, 53.9], [-3.7, 54.5], [-4.9, 54.7]] },
    mercia: { name: 'Mercia', c: '#b5502c', at: [-1.7, 52.6], r: [[-3.1, 53.35], [-2.2, 53.4], [-1.0, 53.4], [0.2, 53.6], [0.3, 52.9], [0.2, 52.3], [-0.4, 51.9], [-0.6, 51.6], [-1.6, 51.6], [-2.6, 51.8], [-3.1, 52.4], [-3.1, 52.9]] },
    eastanglia: { name: 'East Anglia', c: '#2b8659', at: [1.0, 52.55], r: [[0.2, 52.9], [0.5, 53.1], [1.8, 52.95], [1.9, 52.2], [1.2, 51.9], [0.3, 52.0], [0.2, 52.3]] },
    essex: { name: 'Essex', c: '#7a4bb3', at: [0.45, 51.78], r: [[-0.6, 51.6], [-0.4, 51.9], [0.3, 52.0], [1.2, 51.9], [1.0, 51.5], [0.3, 51.48], [-0.2, 51.5]] },
    kent: { name: 'Kent', c: '#a63a68', at: [0.8, 51.22], r: [[0.3, 51.48], [1.0, 51.5], [1.5, 51.4], [1.4, 51.1], [0.8, 51.0], [0.2, 51.1]] },
    sussex: { name: 'Sussex', c: '#4a6b8a', at: [-0.2, 50.92], r: [[-0.9, 50.7], [-0.9, 51.1], [0.2, 51.1], [0.8, 51.0], [0.3, 50.7]] },
    wessex: { name: 'Wessex', c: '#2f6da6', at: [-2.3, 51.05], r: [[-4.3, 50.2], [-4.4, 51.2], [-3.0, 51.3], [-2.6, 51.8], [-1.6, 51.6], [-0.6, 51.6], [-0.2, 51.5], [-0.9, 51.1], [-0.9, 50.7], [-1.5, 50.6], [-3.5, 50.2]] },
    cornwall: { name: 'Cornwall', c: '#8a8a8a', at: [-4.9, 50.45], r: [[-6.2, 49.9], [-6.2, 50.4], [-4.4, 51.2], [-4.3, 50.2]] },
    wales: { name: 'Welsh kingdoms', c: '#8a8a8a', at: [-3.8, 52.35], r: [[-5.6, 51.5], [-4.6, 53.5], [-3.1, 53.35], [-3.1, 52.4], [-2.6, 51.8], [-3.0, 51.3], [-4.4, 51.2], [-5.3, 51.6]] },
    north: { name: 'Picts and Scots', c: '#8a8a8a', at: [-4.2, 57.3], r: [[-8, 56.05], [-8, 59.5], [0, 59.5], [-1.6, 56.6], [-2.0, 56.05], [-3.3, 56.05], [-4.6, 55.4], [-6.5, 55.5]] },
    danelaw: { name: 'The Danelaw (Viking land)', c: '#4a4a4a', at: [-0.7, 53.25], r: [[-3.1, 53.35], [-3.2, 53.9], [-3.0, 54.6], [-1.2, 54.6], [-0.1, 54.1], [0.2, 53.6], [0.5, 53.1], [1.8, 52.95], [1.9, 52.2], [1.2, 51.9], [1.0, 51.5], [0.0, 51.5], [-0.5, 51.8], [-1.2, 52.3], [-2.2, 52.9]] },
    english: { name: 'Kingdom of the Anglo-Saxons', c: '#2f6da6', at: [-2.1, 51.4], r: [[-6.2, 49.9], [-6.2, 50.4], [-4.4, 51.2], [-3.0, 51.3], [-2.6, 51.8], [-3.1, 52.4], [-3.1, 53.35], [-2.2, 52.9], [-1.2, 52.3], [-0.5, 51.8], [0.0, 51.5], [1.0, 51.5], [1.5, 51.4], [1.4, 51.1], [0.3, 50.7], [-1.5, 50.6], [-3.5, 50.2]] },
    bamburgh: { name: 'English Northumbria', c: '#c9a227', at: [-1.9, 55.3], r: [[-3.0, 54.6], [-4.6, 55.4], [-3.3, 56.05], [-2.0, 56.05], [-1.6, 55.6], [-1.2, 54.6]] },
    strathclyde: { name: 'Strathclyde', c: '#8a8a8a', at: [-4.4, 55.55], r: [[-6.5, 54.4], [-6.5, 56.1], [-3.3, 56.05], [-2.6, 55.1], [-3.6, 54.95], [-3.4, 54.2], [-3.2, 53.9]] },
    england: { name: 'ENGLAND', c: '#b03a2e', at: [-1.4, 52.7], r: [[-6.2, 49.9], [-6.2, 50.4], [-4.4, 51.2], [-3.0, 51.3], [-2.6, 51.8], [-3.1, 52.4], [-3.1, 53.35], [-3.4, 54.2], [-3.6, 54.95], [-2.6, 55.1], [-2.0, 55.85], [-1.6, 55.7], [-1.2, 54.6], [-0.1, 54.1], [0.2, 53.6], [0.5, 53.1], [1.8, 52.95], [1.9, 52.2], [1.5, 51.4], [1.4, 51.1], [0.3, 50.7], [-1.5, 50.6], [-3.5, 50.2]] }
  };
  const STEPS = [
    { year: 'About 800', title: 'Seven kingdoms', show: ['northumbria', 'mercia', 'eastanglia', 'essex', 'kent', 'sussex', 'wessex', 'cornwall', 'wales', 'north'], ships: 0,
      text: 'There was no England yet! The Anglo-Saxons lived in seven kingdoms, each with its own king: Northumbria, Mercia, East Anglia, Essex, Kent, Sussex and Wessex. Mercia was the strongest, until King Egbert of Wessex defeated it in 825.' },
    { year: '793 to 865', title: 'The Vikings arrive', show: ['northumbria', 'mercia', 'eastanglia', 'essex', 'kent', 'sussex', 'wessex', 'cornwall', 'wales', 'north'], ships: 1,
      text: 'In 793 Viking raiders attacked the monastery at Lindisfarne. In 865 a huge Viking army, the Great Heathen Army, landed and began conquering the Anglo-Saxon kingdoms one by one. Only Wessex was left standing.' },
    { year: '878', title: 'Alfred fights back', show: ['danelaw', 'english', 'bamburgh', 'wales', 'north'], ships: 2,
      text: 'Alfred, King of Wessex, defeated the Viking leader Guthrum at the Battle of Edington. England was split in two: the Vikings ruled the north and east (the Danelaw), and Alfred ruled the south and west.' },
    { year: '927', title: 'One kingdom: England', show: ['england', 'wales', 'north', 'strathclyde'], ships: 0,
      text: 'Alfred’s children and grandson won back the Danelaw. In 927 Alfred’s grandson Athelstan captured York, and became the first King of England. Scroll down to meet the kings and queens!' }
  ];
  const SHIP = '<g class="mk-ship"><path d="M-22 0h44l-8 9h-28z" fill="#6b4226"/><path d="M0 0v-26" stroke="#4e321d" stroke-width="2.2"/><path d="M1-25h16v16H1z" fill="#f2ead6" stroke="#b03a2e" stroke-width="1.5"/><path d="M5-25v16M10-25v16M14-25v16" stroke="#b03a2e" stroke-width="2.4"/><path d="M-22 0c-4-4-3-9 1-10M22 0c4-4 3-9-1-10" stroke="#6b4226" stroke-width="2.4" fill="none"/></g>';
  const SHIP_PLACES = [[[2.6, 55.4], [-1.6, 55.75]], [[3.2, 53.6], [0.6, 53.6]], [[3.2, 52.0], [1.9, 51.8]]];

  function storyHTML() {
    const [x0, x1] = [-10.6 * 10, 2.6 * 10], [y0, y1] = [mercY(59.0), mercY(49.7)];
    const shapes = Object.entries(K).map(([id, k]) => `<path class="mk-k" data-k="${id}" d="${poly(k.r)}" fill="${k.c}"/>`).join('');
    const labels = Object.entries(K).map(([id, k]) => `<text class="mk-kl${id === 'england' ? ' big' : ''}" data-k="${id}" x="${(k.at[0] * 10).toFixed(1)}" y="${mercY(k.at[1]).toFixed(1)}">${esc(k.name)}</text>`).join('');
    const ships = SHIP_PLACES.map(([from, to], i) => `<g class="mk-shipwrap" data-ship="${i}" style="--fx:${(from[0] * 10).toFixed(1)}px;--fy:${mercY(from[1]).toFixed(1)}px;--tx:${(to[0] * 10).toFixed(1)}px;--ty:${mercY(to[1]).toFixed(1)}px"><g transform="scale(.16)">${SHIP}</g></g>`).join('');
    return `<section class="mk-story" aria-label="Before England: how England began">
      <div class="mk-map"><svg viewBox="${x0} ${y0} ${x1 - x0} ${y1 - y0}" role="img" aria-label="Map of Britain showing the kingdoms at this time">
        <defs><clipPath id="mkLand"><path d="${HH.mercatorData.land}"/></clipPath></defs>
        <rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" class="mk-sea"/>
        <path d="${HH.mercatorData.land}" class="mk-land"/>
        <g clip-path="url(#mkLand)">${shapes}</g>
        ${labels}${ships}
      </svg></div>
      <div class="mk-storytext">
        <p class="mk-kicker">Before England</p>
        <div class="mk-steps" role="tablist">${STEPS.map((s, i) => `<button role="tab" data-step="${i}">${esc(s.year)}</button>`).join('')}</div>
        <h2 class="mk-st-title"></h2>
        <p class="mk-st-text"></p>
        <div class="mk-st-nav"><button class="btn" data-go="-1">← Back</button><button class="btn mk-next" data-go="1">Next →</button></div>
      </div>
    </section>`;
  }
  let step = 0;
  function showStep(i) {
    step = Math.max(0, Math.min(STEPS.length - 1, i));
    const s = STEPS[step];
    root.querySelectorAll('.mk-k, .mk-kl').forEach(el => el.classList.toggle('on', s.show.includes(el.dataset.k)));
    root.querySelectorAll('.mk-shipwrap').forEach(el => {
      const n = Number(el.dataset.ship);
      el.classList.toggle('on', s.ships > 0);
      el.classList.toggle('landed', s.ships >= 1 && n < (s.ships === 2 ? 1 : 3));
    });
    root.querySelector('.mk-st-title').textContent = s.year + ': ' + s.title;
    root.querySelector('.mk-st-text').textContent = s.text;
    root.querySelectorAll('[data-step]').forEach(b => b.setAttribute('aria-selected', String(Number(b.dataset.step) === step)));
    root.querySelector('[data-go="-1"]').disabled = step === 0;
    const next = root.querySelector('.mk-next');
    next.textContent = step === STEPS.length - 1 ? 'Meet the kings and queens ↓' : 'Next →';
  }

  /* ---------- the timeline ---------- */
  function cardHTML(m) {
    const h = houseOf(m.house);
    return `<article class="mk-card${m.full ? ' full' : ''}" style="--hc:${h.color}" id="mk-${m.id}">
      <button class="mk-pbtn" data-open="${m.id}" aria-label="Open the fact file for ${esc(fullName(m))}">${portrait(m, 'mk-portrait')}</button>
      <div class="mk-body">
        ${m.badge ? `<span class="mk-badge">${esc(m.badge)}</span>` : ''}${m.age ? `<span class="mk-age">${esc(m.age)}</span>` : ''}
        <h3><button data-open="${m.id}">${esc(m.name)}${m.nick ? ` <span class="mk-nick">${esc(m.nick)}</span>` : ''}</button></h3>
        <p class="mk-reign"><b>${esc(reignText(m))}</b> · ${esc(reignLength(m))}</p>
        <p class="mk-rel">${HH.icon('head')}${esc(m.rel)}</p>
        <p class="mk-famous">${esc(m.famous)}</p>
        <div class="mk-fun"><b>Horrible history!</b> ${esc(m.fun)}</div>
        <button class="btn mk-open" data-open="${m.id}">${HH.icon('book')}${m.full ? 'Fact file and interview' : 'Fact file'}</button>
      </div>
    </article>`;
  }
  function timelineHTML() {
    let html = '', last = null;
    HH.monarchs.forEach(m => {
      if (m.house !== last) {
        const h = houseOf(m.house);
        if (last) html += '</div>';
        html += `<div class="mk-house" style="--hc:${h.color}" id="house-${h.id}">
          <i class="mk-flow" aria-hidden="true"></i><i class="mk-drop" aria-hidden="true"></i>
          <header class="mk-band"><h2>${esc(h.name)}</h2><span>${esc(h.span)}${h.note ? ' · ' + esc(h.note) : ''}</span></header>`;
        last = m.house;
      }
      html += cardHTML(m);
    });
    return html + '</div>';
  }

  /* The line grows like dripping water as you scroll, and each monarch pops up when it arrives. */
  function grow() {
    if (!root || !root.isConnected) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const box = root.getBoundingClientRect();
    const point = box.top + root.clientHeight * 0.7;
    root.querySelectorAll('.mk-house').forEach(hs => {
      const r = hs.getBoundingClientRect();
      const fill = still ? r.height : Math.max(0, Math.min(r.height, point - r.top));
      hs.style.setProperty('--fill', fill + 'px');
      hs.classList.toggle('dripping', fill > 0 && fill < r.height);
      hs.classList.toggle('in', fill > 0);
    });
    root.querySelectorAll('.mk-card').forEach(c => {
      c.classList.toggle('in', still || c.getBoundingClientRect().top + 30 < point);
    });
  }
  let ticking = false;
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; grow(); }); } };

  function deathChartHTML() {
    const groups = Object.entries(HH.deathTypes).map(([k, [label, color]]) => [k, label, color, HH.monarchs.filter(m => m.death[0] === k)]).filter(g => g[3].length);
    const max = Math.max(...groups.map(g => g[3].length));
    return `<section class="mk-deaths" aria-labelledby="mkDeathTitle">
      <h2 id="mkDeathTitle">How did their reigns end?</h2>
      <p class="mk-sub">Most kings and queens died of illness or old age, but some had more surprising ends!</p>
      ${groups.map(([k, label, color, ms]) => `<div class="mk-drow">
        <div class="mk-dlabel"><b>${esc(label)}</b><span>${ms.length}</span></div>
        <div class="mk-dbar"><i style="width:${ms.length / max * 100}%;background:${color}"></i></div>
        <div class="mk-dnames">${ms.map(m => `<button data-open="${m.id}" title="${esc(m.death[1])}">${esc(m.name)}</button>`).join('')}</div>
      </div>`).join('')}
    </section>`;
  }

  /* ---------- fact file ---------- */
  function familyHTML(m) {
    const f = m.family;
    const box = (t, cls) => `<span class="mk-fbox${cls ? ' ' + cls : ''}">${esc(t)}</span>`;
    return `<div class="mk-family">
      <div class="mk-frow">${f.parents.map(p => box(p)).join('')}</div>
      <div class="mk-fline"></div>
      <div class="mk-frow">${box(fullName(m), 'me')}${f.spouse.length ? `<span class="mk-fplus">married</span>${f.spouse.length > 2 ? box(f.spouse.length + ' wives: ' + f.spouse.join(', ')) : f.spouse.map(s => box(s)).join('')}` : ''}</div>
      ${f.children.length ? `<div class="mk-fline"></div><div class="mk-frow">${f.children.map(c => box(c, /\((king|queen)\)/.test(c) ? 'royal' : '')).join('')}${f.more ? `<span class="mk-fmore">+ ${f.more} more ${f.more === 1 ? 'child' : 'children'}</span>` : ''}</div>`
        : '<p class="mk-fnone">No children.</p>'}
    </div>`;
  }
  function openFile(id) {
    const m = HH.monarchs.find(x => x.id === id);
    if (!m) return;
    const h = houseOf(m.house);
    const i = HH.monarchs.indexOf(m);
    const prev = HH.monarchs[i - 1], next = HH.monarchs[i + 1];
    const sec = (title, icon, body, extra) => `<section class="mk-sec${extra ? ' ' + extra : ''}"><div class="sec-head">${HH.icon(icon)}<h3>${esc(title)}</h3>${'speechSynthesis' in window ? `<button class="read" data-say aria-label="Read ${esc(title)} aloud">${HH.icon('radio')}<span>Read aloud</span></button>` : ''}</div><div class="sec-body">${body}</div></section>`;
    const ul = a => `<ul class="bul">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    let body = '';
    if (m.full) {
      body += sec('How did they become ' + (/queen|Victoria|Elizabeth|Mary|Anne|Jane/.test(m.name) ? 'queen' : 'king') + '?', 'crown', `<p>${esc(m.became)}</p>`);
      body += sec('Key events', 'scroll', ul(m.events));
      body += sec('Famous for', 'star8', ul(m.known));
      body += sec('Horrible history!', 'mask', `<p>${esc(m.fun)}</p>`, 'fun');
      body += sec('How did it end?', 'shield', `<p>${esc(m.ended)}</p>`);
      body += sec('Family snapshot', 'head', familyHTML(m), 'wide');
      body += sec('Interview the ' + (/Cromwell/.test(m.name) ? 'Lord Protector' : 'monarch'), 'radio', `<p class="mk-imagined">An imagined interview. The answers are based on real facts.</p>
        <div class="mk-qs">${m.interview.map(([q, a], n) => `<details class="mk-q"${n === 0 ? ' open' : ''}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</div>`, 'wide');
    } else {
      body += sec('Family', 'head', `<p>${esc(m.rel)}.</p>`);
      body += sec('Famous for', 'star8', `<p>${esc(m.famous)}</p>`);
      body += sec('Horrible history!', 'mask', `<p>${esc(m.fun)}</p>`, 'fun');
      body += sec('How did it end?', 'shield', `<p>${esc(m.death[1])}</p>`);
    }
    const credit = HH.monarchCredits && HH.monarchCredits[m.id];
    dlg.className = 'org mk-dlg';
    dlg.style.setProperty('--hc', h.color);
    dlg.innerHTML = `<div class="mk-file">
      <header class="mk-fhead">
        ${portrait(m, 'mk-fportrait')}
        <div class="mk-ftitle">
          <p class="mk-house-name">${esc(h.name)}${m.age ? ' · ' + esc(m.age) : ''}</p>
          <h2 id="orgTitle">${esc(m.name)}${m.nick ? ` <span class="mk-nick">${esc(m.nick)}</span>` : ''}</h2>
          <p class="mk-reign"><b>${esc(reignText(m))}</b> · ${esc(reignLength(m))}</p>
          <p class="mk-life">Born ${m.born}${m.died ? ' · Died ' + m.died : ''}</p>
          ${m.badge ? `<span class="mk-badge">${esc(m.badge)}</span>` : ''}
          ${credit ? `<p class="mk-credit">Picture: <a href="${esc(credit.page)}" target="_blank" rel="noopener">${esc(credit.artist || 'Wikimedia Commons')}</a>, ${esc(credit.licence)}</p>` : ''}
        </div>
        <button class="btn icon-btn close" data-close aria-label="Close">✕</button>
      </header>
      <div class="mk-fbody">${body}</div>
      <footer class="mk-fnav">
        ${prev ? `<button class="btn" data-open="${prev.id}">← ${esc(prev.name)}</button>` : '<span></span>'}
        ${next ? `<button class="btn" data-open="${next.id}">${esc(next.name)} →</button>` : '<span></span>'}
      </footer>
    </div>`;
    if (!dlg.open) { try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); } }
    dlg.querySelector('.mk-file').scrollTop = 0;
  }
  function say(btn) {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const on = btn.classList.contains('on');
    synth.cancel(); dlg.querySelectorAll('.read.on').forEach(b => b.classList.remove('on'));
    if (on) return;
    const s = btn.closest('.mk-sec');
    const u = new SpeechSynthesisUtterance(s.querySelector('h3').textContent + '. ' + s.querySelector('.sec-body').innerText.replace(/\n+/g, '. '));
    u.lang = 'en-GB'; u.rate = 0.95;
    const v = synth.getVoices().find(v => /en[-_]GB/i.test(v.lang)); if (v) u.voice = v;
    u.onend = u.onerror = () => btn.classList.remove('on');
    btn.classList.add('on'); synth.speak(u);
  }

  /* ---------- mount ---------- */
  function mount(stage, a) {
    api = a;
    dlg = document.getElementById('org');
    stage.innerHTML = `<div class="mk"><div class="mk-inner">
      <header class="mk-top">
        <h1>Kings &amp; Queens</h1>
        <p>From Alfred the Great to King Charles III: more than 1,100 years of monarchs.</p>
        <nav class="mk-jump" aria-label="Jump to a royal house">${HH.houses.map(h => `<a href="#house-${h.id}" data-jump="${h.id}" style="--hc:${h.color}">${esc(h.name.replace('House of ', '').replace('No king! ', ''))}</a>`).join('')}</nav>
      </header>
      ${storyHTML()}
      <div class="mk-line">${timelineHTML()}</div>
      ${deathChartHTML()}
      <p class="mk-credits-note">Portraits are from Wikimedia Commons; each fact file names the artist and licence. Many early portraits were painted long after the monarch died, so they show what later artists imagined.</p>
    </div></div>`;
    root = stage.querySelector('.mk');
    showStep(0);
    root.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    grow();
    root.addEventListener('click', e => {
      const o = e.target.closest('[data-open]'); if (o) return openFile(o.dataset.open);
      const s = e.target.closest('[data-step]'); if (s) return showStep(Number(s.dataset.step));
      const g = e.target.closest('[data-go]');
      if (g) {
        if (Number(g.dataset.go) > 0 && step === STEPS.length - 1) { root.querySelector('.mk-line').scrollIntoView({ behavior: 'smooth' }); return; }
        return showStep(step + Number(g.dataset.go));
      }
      const j = e.target.closest('[data-jump]');
      if (j) { e.preventDefault(); const t = root.querySelector('#house-' + j.dataset.jump); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    if (!dlg._mk) {
      dlg._mk = true;
      dlg.addEventListener('click', e => {
        if (!dlg.classList.contains('mk-dlg')) return;
        e.stopPropagation();
        if (e.target === dlg || e.target.closest('[data-close]')) { window.speechSynthesis && speechSynthesis.cancel(); return dlg.close(); }
        const o = e.target.closest('[data-open]'); if (o) { window.speechSynthesis && speechSynthesis.cancel(); return openFile(o.dataset.open); }
        const r = e.target.closest('[data-say]'); if (r) return say(r);
      }, true);
    }
  }

  HH.monarchsView = { mount, open: openFile };
})();
