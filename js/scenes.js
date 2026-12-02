/*
  Illustrated header scenes for knowledge organisers.
  Each scene is drawn in a 640 × 220 box, with the ground at about y = 185.
  HH.scene(periodId, iconName) returns an SVG string.
*/
(function () {
  let uid = 0;
  const SKIES = {
    day:   ['#a9d8f0', '#eaf6fb', '#ffd45c'],
    warm:  ['#f5cf96', '#fcefd8', '#ffb347'],
    dusk:  ['#f2a97a', '#fbe3c4', '#ffe08a'],
    night: ['#1b2747', '#3d5280', '#f3eed2'],
    grey:  ['#bdbab2', '#e8e4dc', '#f2efe6'],
    mist:  ['#b9dccf', '#eef7f1', '#fff1a8']
  };
  // rolling ground line across the scene
  function hill(y, amp, phase, color, freq) {
    freq = freq || 1;
    let d = 'M0 220 L0 ' + y;
    for (let x = 0; x <= 640; x += 20) {
      const yy = y - amp * (Math.sin((x / 640) * Math.PI * 2 * freq + phase) * 0.6 + Math.sin((x / 640) * Math.PI * 5 * freq + phase * 2) * 0.4);
      d += ' L' + x + ' ' + yy.toFixed(1);
    }
    return `<path d="${d} L640 220Z" fill="${color}"/>`;
  }
  const water = (y, c1, c2) => `<rect x="0" y="${y}" width="640" height="${220 - y}" fill="${c1}"/><path d="M40 ${y + 12}h60M180 ${y + 22}h80M360 ${y + 10}h50M470 ${y + 26}h90M560 ${y + 8}h40" stroke="${c2}" stroke-width="3" stroke-linecap="round"/>`;
  const sun = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r + 10}" fill="${c}" opacity=".25"/>`;
  const cloud = (x, y, s) => `<g fill="#fff" opacity=".85" transform="translate(${x} ${y}) scale(${s || 1})"><ellipse cx="0" cy="0" rx="26" ry="10"/><ellipse cx="16" cy="-7" rx="16" ry="11"/><ellipse cx="-14" cy="-4" rx="12" ry="8"/></g>`;
  const palm = (x, y, h, c) => `<g transform="translate(${x} ${y})"><path d="M0 0 C2 ${-h * .4} 4 ${-h * .7} 2 ${-h}" stroke="#7a5a35" stroke-width="4" fill="none"/><g fill="${c || '#3f7f45'}" transform="translate(2 ${-h})"><path d="M0 0c-10-8-24-6-30 2 10-4 20-3 30-2z"/><path d="M0 0c10-8 24-6 30 2-10-4-20-3-30-2z"/><path d="M0 0c-4-10-16-16-24-12 8 1 16 5 24 12z"/><path d="M0 0c4-10 16-16 24-12-8 1-16 5-24 12z"/><path d="M0 0c-2 6-10 12-18 14 6-5 12-10 18-14z"/><path d="M0 0c2 6 10 12 18 14-6-5-12-10-18-14z"/></g></g>`;
  const pine = (x, y, h, c) => `<path d="M${x} ${y - h}L${x - h * .32} ${y}H${x + h * .32}Z" fill="${c || '#2f6b45'}"/>`;
  const tree = (x, y, r, c) => `<g><rect x="${x - 2.5}" y="${y - r}" width="5" height="${r}" fill="#6d4c2f"/><circle cx="${x}" cy="${y - r - r * .5}" r="${r * .75}" fill="${c || '#4b8a4f'}"/></g>`;
  const smoke = (x, y) => `<g fill="#fff" opacity=".6"><circle cx="${x}" cy="${y}" r="5"/><circle cx="${x + 6}" cy="${y - 11}" r="7"/><circle cx="${x + 2}" cy="${y - 25}" r="9"/></g>`;
  const birds = (x, y) => `<path d="M${x} ${y}q5-5 10 0q5-5 10 0M${x + 30} ${y - 12}q4-4 8 0q4-4 8 0" stroke="#4a4a4a" stroke-width="1.6" fill="none"/>`;
  const stoneHouse = (x, y, r) => `<g><path d="M${x - r} ${y}a${r} ${r * .9} 0 0 1 ${r * 2} 0z" fill="#c9b79a"/><path d="M${x - r} ${y}a${r} ${r * .9} 0 0 1 ${r * 2} 0" fill="none" stroke="#a48f6e" stroke-width="2"/><path d="M${x - r * .5} ${y - r * .45}h${r}M${x - r * .75} ${y - r * .2}h${r * 1.5}" stroke="#a48f6e" stroke-width="1.5"/><rect x="${x - 4}" y="${y - 10}" width="8" height="10" fill="#5b4a37"/></g>`;
  const roundhouse = (x, y, w) => `<g><rect x="${x - w / 2}" y="${y - w * .35}" width="${w}" height="${w * .35}" fill="#c4a27a"/><path d="M${x - w * .62} ${y - w * .33}L${x} ${y - w * .95}L${x + w * .62} ${y - w * .33}Z" fill="#a9823f"/><path d="M${x - w * .62} ${y - w * .33}L${x} ${y - w * .95}L${x + w * .62} ${y - w * .33}" fill="none" stroke="#8a6630" stroke-width="2"/><rect x="${x - 5}" y="${y - 13}" width="10" height="13" fill="#5b4329"/></g>`;

  const L = {
    'stone-age-britain': {
      sky: 'day', draw: () => hill(150, 14, 1, '#9cc58a') + pine(330, 165, 70) + pine(360, 170, 54, '#3a7a50') + pine(600, 168, 66) + hill(185, 6, 3, '#7fb06c') +
        `<path d="M420 188L458 112L496 188Z" fill="#8b5e3c"/><path d="M452 104L466 126M464 104L450 126" stroke="#5a3a22" stroke-width="3"/><path d="M450 188L458 158L466 188Z" fill="#4e321d"/>
        <g transform="translate(528 188)"><path d="M-12 0h24" stroke="#6d4c2f" stroke-width="4"/><path d="M-8 -2c-2-12 8-14 8-26 4 10 10 14 8 26z" fill="#f08a24"/><path d="M-3 -2c0-8 4-8 4-16 3 7 5 9 3 16z" fill="#ffd45c"/></g>
        <g fill="#6b4a2e" transform="translate(575 175)"><ellipse cx="0" cy="0" rx="17" ry="8"/><path d="M-12 4v14M-6 4v14M8 4v14M13 3v15" stroke="#6b4a2e" stroke-width="3"/><path d="M12 -4l8-14 5 2-6 15z"/><ellipse cx="24" cy="-18" rx="7" ry="4"/><path d="M22-21l-4-10m4 10l2-11m-6-1l-4-4m8 3l4-5" stroke="#6b4a2e" stroke-width="2" fill="none"/></g>`
    },
    'bronze-age-britain': {
      sky: 'dusk', draw: () => hill(160, 10, 2, '#9fbf7f') + hill(188, 4, 1, '#88ad69') +
        `<g fill="#9c9a94" stroke="#7d7b75" stroke-width="2">
        <rect x="380" y="118" width="18" height="70"/><rect x="408" y="118" width="18" height="70"/><rect x="374" y="106" width="58" height="14" rx="2"/>
        <rect x="456" y="110" width="20" height="78"/><rect x="486" y="110" width="20" height="78"/><rect x="450" y="97" width="62" height="15" rx="2"/>
        <rect x="536" y="126" width="18" height="62"/><rect x="564" y="140" width="16" height="48" transform="rotate(8 572 188)"/><rect x="340" y="150" width="14" height="38"/><rect x="606" y="148" width="14" height="40"/></g>
        <g fill="#6f6d68" opacity=".35"><rect x="398" y="118" width="6" height="70"/><rect x="476" y="110" width="6" height="78"/></g>`
    },
    'iron-age-britain': {
      sky: 'day', draw: () => hill(170, 6, 0, '#9cc58a') +
        `<path d="M300 190C350 120 560 112 640 150V220H300Z" fill="#86b46f"/><path d="M330 188C380 132 560 126 640 160" fill="none" stroke="#6e9a58" stroke-width="5"/><path d="M360 178C400 140 560 134 640 168" fill="none" stroke="#6e9a58" stroke-width="5"/>
        <path d="M392 150C430 128 560 124 640 140" fill="none" stroke="#5a7f48" stroke-width="4" stroke-dasharray="3 5"/>` +
        roundhouse(450, 138, 34) + roundhouse(500, 132, 40) + roundhouse(556, 134, 32) + smoke(500, 92) + cloud(150, 50) + birds(220, 70)
    },
    'roman-britain': {
      sky: 'day', draw: () => hill(150, 16, 0.5, '#a5c98f') + hill(185, 10, 2, '#8bb877') +
        `<path d="M0 170 C120 150 200 175 300 158 S470 130 640 148" fill="none" stroke="#a49a88" stroke-width="16"/><path d="M0 162 C120 142 200 167 300 150 S470 122 640 140" fill="none" stroke="#c2b8a3" stroke-width="5" stroke-dasharray="7 5"/>
        <g transform="translate(470 92)"><rect x="0" y="0" width="54" height="52" fill="#c2b8a3" stroke="#958b77" stroke-width="2"/><path d="M0 0v-8h9v8h9v-8h9v8h9v-8h9v8h9v-8" fill="#c2b8a3" stroke="#958b77" stroke-width="2"/><path d="M20 52v-18a7 7 0 0 1 14 0v18z" fill="#5d5445"/><rect x="8" y="12" width="8" height="10" fill="#5d5445"/><rect x="38" y="12" width="8" height="10" fill="#5d5445"/></g>
        <g transform="translate(560 70)"><path d="M0 0v30" stroke="#6d4c2f" stroke-width="2"/><path d="M0 2h18v12H0z" fill="#b8312f"/><circle cx="9" cy="8" r="3" fill="#f2c04c"/></g>` + cloud(200, 45)
    },
    'anglo-saxons': {
      sky: 'mist', draw: () => hill(160, 12, 1.5, '#a9c992') + pine(330, 172, 60) + pine(612, 170, 64) + hill(188, 4, 0, '#8db677') +
        `<g transform="translate(390 100)"><rect x="0" y="40" width="170" height="48" fill="#9b7550"/><path d="M0 40h170" stroke="#7b5a3a" stroke-width="3"/><path d="M-12 44L30 0H140L182 44Z" fill="#c9a24e"/><path d="M-12 44L30 0H140L182 44" fill="none" stroke="#a8842f" stroke-width="2"/>
        <path d="M30 0l-8-12M30 0l8-12M140 0l-8-12M140 0l8-12" stroke="#6b4a2e" stroke-width="3"/><path d="M75 88V62a10 10 0 0 1 20 0v26z" fill="#4e3620"/><path d="M20 54v26M150 54v26M48 54v26M122 54v26" stroke="#7b5a3a" stroke-width="2"/></g>` +
        roundhouse(600, 190, 28) + smoke(470, 84)
    },
    'vikings': {
      sky: 'grey', draw: () => hill(150, 18, 2, '#7d9b88', 0.8) + water(158, '#5f8fa8', '#89b5ca') +
        `<g transform="translate(330 112)"><path d="M0 52C40 72 200 72 250 52L262 40C220 56 40 58 -10 40Z" fill="#6b4a2e"/><path d="M-10 40C-22 30 -20 10 -6 6c6 4 2 10-4 10" fill="none" stroke="#6b4a2e" stroke-width="6"/><path d="M262 40c10-6 14-18 6-26" fill="none" stroke="#6b4a2e" stroke-width="6"/>
        <path d="M125 52V-20" stroke="#4e321d" stroke-width="5"/><path d="M70 -14h110v52H70z" fill="#f4efe4"/><path d="M84 -14v52M106 -14v52M128 -14v52M150 -14v52M172 -14v52" stroke="#c0392b" stroke-width="10"/>
        ${[20, 46, 72, 98, 152, 178, 204].map(x => `<circle cx="${x}" cy="50" r="9" fill="${x % 3 ? '#e1b73f' : '#c0392b'}" stroke="#5a3a22" stroke-width="2"/>`).join('')}</g>` + birds(560, 60)
    },
    'normans': {
      sky: 'day', draw: () => hill(165, 8, 1, '#a5c98f') +
        `<path d="M380 190C410 120 520 120 550 190Z" fill="#8bb877"/><path d="M360 190h270" stroke="#7aa766" stroke-width="2"/>
        <g transform="translate(437 64)"><rect x="0" y="16" width="56" height="58" fill="#b8956a" stroke="#8d6d47" stroke-width="2"/><path d="M0 16v-10h10v10h12v-10h12v10h12v-10h10v10" fill="#b8956a" stroke="#8d6d47" stroke-width="2"/><rect x="22" y="44" width="12" height="30" fill="#5b4329"/><rect x="8" y="26" width="8" height="10" fill="#5b4329"/><rect x="40" y="26" width="8" height="10" fill="#5b4329"/><path d="M28 6v-26" stroke="#4e321d" stroke-width="2"/><path d="M28 -20h20l-6 6 6 6H28" fill="#c0392b"/></g>
        <g fill="#a37a4c" stroke="#7f5d37" stroke-width="1">${Array.from({ length: 14 }, (_, i) => `<path d="M${548 + i * 7} 190v-26l3-5 3 5v26z"/>`).join('')}${Array.from({ length: 8 }, (_, i) => `<path d="M${330 + i * 7} 190v-22l3-5 3 5v22z"/>`).join('')}</g>` + cloud(170, 50) + cloud(600, 36, .7)
    },
    'tudors': {
      sky: 'day', draw: () => hill(170, 8, 2, '#a5c98f') +
        `<g transform="translate(400 70)"><rect x="0" y="62" width="150" height="58" fill="#f3ead6"/><rect x="-8" y="20" width="166" height="46" fill="#f3ead6"/>
        <path d="M-14 22L30 -22H130L172 22Z" fill="#8d5a3b"/><rect x="40" y="-38" width="12" height="24" fill="#a0523a"/><rect x="104" y="-38" width="12" height="24" fill="#a0523a"/>
        <g stroke="#2c2622" stroke-width="5" fill="none"><path d="M-8 20h166M-8 66h166M0 120h150M-8 20v46M158 20v46M0 66v54M150 66v54"/><path d="M30 20v46M60 20v46M98 20v46M128 20v46M40 66v54M110 66v54"/><path d="M30 20l30 46M60 20l-30 46M98 20l30 46M128 20l-30 46"/></g>
        <g fill="#9bc2d4" stroke="#2c2622" stroke-width="2"><rect x="8" y="78" width="24" height="22"/><rect x="118" y="78" width="24" height="22"/></g><path d="M64 120V92a11 11 0 0 1 22 0v28z" fill="#4e3620"/></g>
        <g fill="#5b8f4e">${Array.from({ length: 10 }, (_, i) => `<circle cx="${380 + i * 22}" cy="190" r="13"/>`).join('')}</g><g fill="#d94b4b">${[392, 436, 480, 524, 568].map(x => `<circle cx="${x}" cy="184" r="4"/>`).join('')}</g>` + cloud(190, 44)
    },
    'victorians': {
      sky: 'grey', draw: () => `<g fill="#8f8a84">${[[300, 60], [340, 40], [600, 50]].map(([x, h]) => `<rect x="${x}" y="${140 - h}" width="14" height="${h + 40}"/>`).join('')}<rect x="280" y="130" width="120" height="50"/><rect x="570" y="120" width="70" height="60"/></g>` + smoke(305, 74) + smoke(346, 92) + smoke(604, 64) +
        hill(185, 4, 0, '#9cb48a') +
        `<g fill="#a2533c"><rect x="360" y="132" width="280" height="14"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${370 + i * 56} 146h46v44h-8a15 15 0 0 0-30 0h-8z"/>`).join('')}</g>
        <g transform="translate(420 96)"><rect x="0" y="12" width="58" height="26" rx="3" fill="#2f5f45"/><rect x="40" y="0" width="22" height="38" fill="#2f5f45"/><rect x="8" y="2" width="10" height="12" fill="#222"/><rect x="58" y="16" width="6" height="20" fill="#222"/>${[10, 28, 50].map(x => `<circle cx="${x}" cy="40" r="7" fill="#222"/>`).join('')}
        <rect x="70" y="14" width="50" height="24" rx="2" fill="#7a2f2f"/><rect x="126" y="14" width="50" height="24" rx="2" fill="#7a2f2f"/>${[80, 110, 136, 166].map(x => `<circle cx="${x}" cy="40" r="5" fill="#222"/>`).join('')}</g>` + smoke(430, 90)
    },
    'ww1': {
      sky: 'grey', draw: () => hill(150, 6, 1, '#b4ad98') +
        `<g stroke="#6b6155" stroke-width="4" fill="none"><path d="M350 150v-40M350 125l10-10M560 150v-34M560 128l-8-8"/></g>` + hill(178, 5, 2, '#9b9d7e') +
        `<g stroke="#5a5048" stroke-width="2" fill="none"><path d="M300 170v-18M380 168v-18M460 166v-18M540 168v-18M620 170v-18"/><path d="M300 156c13 6 27-6 40 0s27-6 40 0 27-6 40 0 27-6 40 0 27-6 40 0 27-6 40 0 27-6 40 0" stroke-dasharray="4 3"/></g>
        <g>${Array.from({ length: 34 }, (_, i) => { const x = 250 + (i * 37) % 390, y = 188 + (i * 13) % 26; return `<path d="M${x} ${y + 12}v-12" stroke="#4f7a3a" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${5 + (i % 3)}" fill="#d22f27"/><circle cx="${x}" cy="${y}" r="1.8" fill="#1c1c1c"/>`; }).join('')}</g>`
    },
    'ww2': {
      sky: 'night', draw: () => `<g fill="#f7f3da" opacity=".7">${[[60, 30], [140, 60], [250, 24], [330, 50], [600, 30], [520, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6"/>`).join('')}</g>
        <path d="M380 190L300 0H340Z" fill="#fff6c8" opacity=".18"/><path d="M560 190L640 10V60Z" fill="#fff6c8" opacity=".18"/>
        <g fill="#9aa6c4" opacity=".9"><ellipse cx="300" cy="70" rx="22" ry="9"/><path d="M318 70l10-6v12z"/><ellipse cx="600" cy="90" rx="18" ry="7"/><path d="M614 90l8-5v10z"/></g>
        <g fill="#141b30"><path d="M300 220V160h30v-20h24v20h20v-34h28v34h16v-14"/>${''}
        <path d="M410 220V150h20v-8h80v8h20V220z"/><path d="M434 142a36 36 0 0 1 72 0z"/><rect x="465" y="92" width="10" height="16"/><circle cx="470" cy="88" r="5"/><path d="M470 76v6"/>
        <rect x="530" y="140" width="40" height="80"/><rect x="574" y="156" width="30" height="64"/><rect x="606" y="130" width="34" height="90"/><rect x="300" y="160" width="110" height="60"/></g>
        <g fill="#f2c45a" opacity=".8">${[[316, 176], [344, 186], [544, 160], [582, 172], [616, 150], [620, 180]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="6"/>`).join('')}</g>`
    },
    'ancient-sumer': {
      sky: 'warm', draw: () => hill(170, 3, 0, '#e2c58f') + water(186, '#6aa6b8', '#9ccad8') +
        `<g transform="translate(390 70)"><path d="M0 116h200l-12-32H12z" fill="#c99a5b"/><path d="M24 84h152l-12-30H36z" fill="#d4a86c"/><path d="M52 54h96l-10-28H62z" fill="#ddb57c"/><rect x="80" y="10" width="40" height="18" fill="#b9874b"/>
        <path d="M100 116V26" stroke="#a87742" stroke-width="10"/><path d="M95 116V26M105 116V26" stroke="#8c6236" stroke-width="1"/></g>` + palm(340, 186, 60) + palm(615, 186, 70) + palm(595, 186, 50, '#4c8c4f')
    },
    'ancient-egypt': {
      sky: 'warm', draw: () => hill(176, 3, 0, '#e8cf9a') +
        `<path d="M360 178L440 64L520 178Z" fill="#e2b66b"/><path d="M440 64L520 178H458Z" fill="#c79a52"/><path d="M500 178L560 96L620 178Z" fill="#e2b66b"/><path d="M560 96L620 178H574Z" fill="#c79a52"/><path d="M300 178L340 122L380 178Z" fill="#e2b66b"/><path d="M340 122L380 178H350Z" fill="#c79a52"/>` +
        water(186, '#4f95b0', '#8cc3d6') + `<g transform="translate(250 166)"><path d="M0 18h56l-8 9H8z" fill="#7a5a35"/><path d="M28 18V-30" stroke="#5a3a22" stroke-width="2"/><path d="M30 -28L58 14H30z" fill="#f4efe4"/></g>` + palm(620, 186, 56)
    },
    'indus-valley': {
      sky: 'warm', draw: () => hill(172, 3, 0, '#dcc08c') +
        `<path d="M480 150h150v40H470z" fill="#b8744a"/><g fill="#c98256" stroke="#9c5f3a" stroke-width="2"><rect x="500" y="110" width="44" height="40"/><rect x="552" y="96" width="60" height="54"/><rect x="380" y="140" width="40" height="40"/><rect x="424" y="132" width="44" height="48"/><rect x="330" y="148" width="40" height="32"/></g>
        <g fill="#6b3a24">${[[512, 126], [566, 114], [590, 114], [392, 156], [438, 150], [342, 160]].map(([x, y]) => `<rect x="${x}" y="${y}" width="8" height="10"/>`).join('')}</g>
        <g stroke="#a3653f" stroke-width="1" opacity=".6">${[118, 126, 134, 142].map(y => `<path d="M500 ${y}h44"/>`).join('')}${[106, 116, 126, 136, 146].map(y => `<path d="M552 ${y}h60"/>`).join('')}</g>` +
        water(186, '#7aa9a8', '#a8cfcb') + palm(300, 186, 48)
    },
    'shang-dynasty': {
      sky: 'mist', draw: () => hill(140, 18, 1, '#b5c99c', 0.7) + hill(165, 10, 3, '#a2bd85') +
        `<g transform="translate(420 80)"><rect x="-20" y="66" width="200" height="24" fill="#c6a46d"/><path d="M-20 66h200" stroke="#a8864f" stroke-width="2"/><g stroke="#8a2f2f" stroke-width="7">${[10, 50, 110, 150].map(x => `<path d="M${x} 66V28"/>`).join('')}</g><rect x="0" y="28" width="160" height="38" fill="#e8d7b0" opacity=".9"/>${[10, 50, 110, 150].map(x => `<path d="M${x} 66V28" stroke="#8a2f2f" stroke-width="7"/>`).join('')}
        <path d="M-30 30C10 22 30 0 80 -6 130 0 150 22 190 30Z" fill="#c9a24e"/><path d="M-30 30C10 22 30 0 80 -6 130 0 150 22 190 30" fill="none" stroke="#9f7d34" stroke-width="2"/></g>` +
        water(186, '#c9a85a', '#e0c784')
    },
    'ancient-greece': {
      sky: 'day', draw: () => water(170, '#3f88b8', '#7fb6d8') +
        `<path d="M300 190C330 140 380 126 470 118 560 120 610 140 640 160V220H300Z" fill="#c8b38f"/><path d="M300 190C330 150 380 140 470 134 560 136 610 150 640 170" fill="none" stroke="#ab946c" stroke-width="3"/>
        <g transform="translate(400 52)"><path d="M0 26L70 0L140 26Z" fill="#f4eee0" stroke="#cfc4ad" stroke-width="2"/><rect x="-4" y="26" width="148" height="8" fill="#ebe3d0"/><g fill="#f4eee0" stroke="#cfc4ad" stroke-width="1.5">${Array.from({ length: 8 }, (_, i) => `<rect x="${2 + i * 18}" y="34" width="10" height="44"/>`).join('')}</g><rect x="-8" y="78" width="156" height="8" fill="#ebe3d0"/></g>` +
        tree(600, 172, 14, '#7a9a5a') + `<g transform="translate(200 150)"><path d="M0 14h40l-6 8H6z" fill="#6b4a2e"/><path d="M20 14V-20" stroke="#4e321d" stroke-width="2"/><path d="M20 -18h18v26H20z" fill="#f4efe4"/></g>` + sun(110, 50, 18, '#ffd45c')
    },
    'early-islamic': {
      sky: 'dusk', draw: () => hill(176, 3, 0, '#d9c08e') +
        `<ellipse cx="490" cy="176" rx="150" ry="20" fill="#c5a26c"/><path d="M340 176v-20a150 20 0 0 1 300 0v20" fill="#d8b57d"/><path d="M340 156a150 20 0 0 1 300 0" fill="none" stroke="#b08a52" stroke-width="3"/>
        <g fill="#d8b57d" stroke="#b08a52" stroke-width="1.5">${[360, 420, 560, 620].map(x => `<rect x="${x - 7}" y="140" width="14" height="24"/>`).join('')}</g>
        <rect x="455" y="112" width="70" height="44" fill="#eadcbf"/><path d="M450 114a40 40 0 0 1 80 0z" fill="#2f8a6c"/><path d="M490 74v-8" stroke="#c99a2e" stroke-width="3"/><circle cx="490" cy="64" r="3" fill="#c99a2e"/>
        <rect x="548" y="66" width="12" height="90" fill="#eadcbf"/><path d="M544 66h20l-10-16z" fill="#2f8a6c"/><rect x="544" y="96" width="20" height="5" fill="#cdb78d"/>
        <path d="M476 156v-18a14 14 0 0 1 28 0v18z" fill="#7a5a35"/>` + water(190, '#5f9bb0', '#9cc7d6') + palm(330, 190, 62) + palm(632, 190, 54)
    },
    'maya': {
      sky: 'mist', draw: () => `<g fill="#3d7d4f">${[280, 330, 600, 630].map((x, i) => `<circle cx="${x}" cy="${150 - i * 4}" r="${30 + i * 3}"/>`).join('')}</g>` +
        `<g transform="translate(380 54)"><path d="M0 136h200l-14-28H14z" fill="#b9ad97"/><path d="M14 108h172l-14-26H28z" fill="#c8bca5"/><path d="M28 82h144l-12-24H40z" fill="#d3c8b1"/><path d="M40 58h120l-10-22H50z" fill="#ddd2bb"/>
        <rect x="70" y="10" width="60" height="26" fill="#c9bda5"/><path d="M80 -6h40v16H80z" fill="#b9ad97"/><rect x="92" y="18" width="16" height="18" fill="#5a5040"/><path d="M84 136l8-126h16l8 126z" fill="#a79c86"/><path d="M88 136l6-120M112 136l-6-120" stroke="#968b74" stroke-width="1"/></g>
        <g fill="#2f6b45">${[300, 350, 610, 560].map((x, i) => `<circle cx="${x}" cy="${196 - i * 3}" r="${26 + (i % 2) * 8}"/>`).join('')}</g>` + birds(200, 60)
    },
    'benin': {
      sky: 'mist', draw: () => `<g fill="#3d7d4f">${[300, 340, 610].map((x, i) => `<circle cx="${x}" cy="${150 - i * 6}" r="${34}"/>`).join('')}</g>` + hill(185, 3, 0, '#b9603b') +
        `<g transform="translate(390 60)"><rect x="0" y="80" width="230" height="46" fill="#a9512f"/><path d="M0 80h230" stroke="#8a3f24" stroke-width="3"/><path d="M0 92h230M0 104h230M0 116h230" stroke="#94462a" stroke-width="1.5" opacity=".6"/>
        <rect x="88" y="40" width="54" height="86" fill="#b85a35"/><path d="M80 44L115 -26L150 44Z" fill="#8c3d22"/><path d="M80 44L115 -26L150 44" fill="none" stroke="#6e2f1a" stroke-width="2"/>
        <path d="M109 -26c0-8 12-8 12 0" fill="none" stroke="#c9a24e" stroke-width="3"/><path d="M115 -34l-8-6 8 2 8-2z" fill="#c9a24e"/>
        <path d="M100 126V96a15 15 0 0 1 30 0v30z" fill="#4e2515"/><path d="M96 58c8 10 30 10 38 0" fill="none" stroke="#c9a24e" stroke-width="3"/></g>` +
        palm(330, 190, 62, '#2f6b45') + palm(640, 190, 66, '#2f6b45')
    },
    'stone-age-cyprus': {
      sky: 'day', draw: () => water(150, '#3f88b8', '#7fb6d8') +
        `<path d="M260 220C300 170 380 150 460 148 560 146 610 156 640 166V220Z" fill="#cdb48a"/><path d="M300 220C340 186 400 176 470 172 560 170 610 176 640 184V220Z" fill="#bfa47a"/>` +
        stoneHouse(400, 168, 26) + stoneHouse(452, 160, 30) + stoneHouse(510, 164, 24) + stoneHouse(560, 158, 28) + stoneHouse(470, 196, 26) + stoneHouse(536, 198, 22) +
        `<path d="M360 182C420 172 560 168 640 176" fill="none" stroke="#9c8564" stroke-width="5" stroke-dasharray="10 4"/>` + sun(120, 48, 18, '#ffd45c') + `<path d="M620 150c4-3 10-3 14 0" stroke="#4a4a4a" stroke-width="1.6" fill="none"/>`
    },
    'bronze-age-cyprus': {
      sky: 'day', draw: () => `<path d="M300 130L380 70L440 110L520 50L620 120L640 110V160H300Z" fill="#8fa87c"/><path d="M520 50L560 80L540 82Z" fill="#7a9468"/>` + smoke(520, 40) +
        water(146, '#3f88b8', '#7fb6d8') +
        `<g transform="translate(340 110)"><path d="M0 50C40 66 180 66 220 50L230 36C190 50 40 52 -6 36Z" fill="#7a5a35"/><path d="M110 50V-24" stroke="#4e321d" stroke-width="4"/><path d="M62 -22h96v52H62z" fill="#f4ece0"/><path d="M62 -10h96M62 4h96M62 18h96" stroke="#d9cfbf" stroke-width="2"/>
        ${[30, 60, 150, 180].map(x => `<path d="M${x} 46c4 2 14 2 18 0-2 4-2 6 0 10-4-2-14-2-18 0 2-4 2-6 0-10z" fill="#c1693c" stroke="#8d4a26" stroke-width="1"/>`).join('')}</g>` + sun(120, 48, 18, '#ffd45c')
    },
    'roman-cyprus': {
      sky: 'day', draw: () => water(150, '#3f88b8', '#7fb6d8') +
        `<path d="M280 220L320 160C400 140 560 136 640 140V220Z" fill="#d3bf98"/><path d="M280 220L320 160" stroke="#b39d74" stroke-width="3"/>
        <g transform="translate(400 120)"><path d="M0 60A110 52 0 0 1 220 60Z" fill="#e8dcc0"/>${[10, 22, 34, 46].map(r => `<path d="M${r * 1.6} 60A${110 - r * 1.6} ${52 - r} 0 0 1 ${220 - r * 1.6} 60" fill="none" stroke="#c6b48f" stroke-width="2"/>`).join('')}
        <rect x="80" y="50" width="60" height="10" fill="#d9caa6"/></g><g fill="#f4eee0" stroke="#cfc4ad" stroke-width="1.5"><rect x="360" y="110" width="9" height="66"/><rect x="376" y="110" width="9" height="66"/><rect x="354" y="104" width="38" height="7"/><rect x="620" y="118" width="9" height="56"/></g>` +
        sun(120, 48, 18, '#ffd45c') + cloud(250, 40, .8)
    },
    'pompeii': {
      sky: 'dusk', draw: () => `<path d="M330 186L470 58H520L640 170V200H330Z" fill="#7d6a5c"/><path d="M470 58H520L506 76L494 68L482 78Z" fill="#c0392b"/><path d="M482 78c-6 30-14 50-30 90" stroke="#e25c1f" stroke-width="5" fill="none"/>
        <g fill="#5c5249" opacity=".9"><circle cx="495" cy="40" r="22"/><circle cx="470" cy="24" r="18"/><circle cx="520" cy="20" r="20"/><circle cx="545" cy="0" r="26"/><circle cx="490" cy="2" r="24"/><circle cx="455" cy="-6" r="20"/></g>
        <g fill="#f08a24"><circle cx="476" cy="52" r="3"/><circle cx="512" cy="46" r="3"/><circle cx="530" cy="60" r="2.5"/></g>` + hill(196, 3, 0, '#c9b27f') +
        `<g fill="#e8d9b8" stroke="#bda57a" stroke-width="1.5"><rect x="300" y="168" width="40" height="28"/><rect x="346" y="160" width="54" height="36"/><rect x="560" y="166" width="46" height="30"/></g>
        <g fill="#b3533a"><path d="M296 168l24-12 24 12z"/><path d="M342 160l31-14 31 14z"/><path d="M556 166l27-12 27 12z"/></g><g fill="#f4eee0" stroke="#cfc4ad"><rect x="414" y="166" width="7" height="30"/><rect x="428" y="166" width="7" height="30"/><rect x="442" y="166" width="7" height="30"/><rect x="410" y="160" width="43" height="7"/></g>`
    },
    'lusignan-cyprus': {
      sky: 'day', draw: () => `<path d="M260 190L360 90L420 120L500 52L640 150V220H260Z" fill="#9aa57d"/><path d="M500 52L560 100L520 96Z" fill="#87926b"/>
        <g transform="translate(470 30)"><rect x="18" y="8" width="26" height="34" fill="#cbb48c" stroke="#a48c62" stroke-width="2"/><path d="M18 8V2h6v6h7V2h6v6h7V2" fill="#cbb48c" stroke="#a48c62" stroke-width="2"/><rect x="-6" y="26" width="26" height="22" fill="#cbb48c" stroke="#a48c62" stroke-width="2"/><rect x="28" y="20" width="5" height="9" fill="#5b4a37"/></g>` +
        hill(192, 6, 1.5, '#a9bf86') +
        `<g transform="translate(360 92)"><rect x="0" y="0" width="70" height="98" fill="#d9c49b" stroke="#ae9667" stroke-width="2"/><path d="M0 0v-10h10v10h10v-10h10v10h10v-10h10v10h10v-10h10v10" fill="#d9c49b" stroke="#ae9667" stroke-width="2"/>
        <rect x="14" y="20" width="5" height="14" fill="#5b4a37"/><rect x="51" y="20" width="5" height="14" fill="#5b4a37"/><rect x="30" y="44" width="10" height="16" fill="#5b4a37"/><path d="M26 98V80a9 9 0 0 1 18 0v18z" fill="#4e3a28"/><rect x="22" y="62" width="26" height="10" fill="#c0392b"/><path d="M35 63l-3 4h6z" fill="#f2c04c"/></g>
        <g fill="#c99a46">${[600, 620].map(x => `<path d="M${x} 196v-26M${x} 178l-6-6M${x} 182l6-6" stroke="#5c8a3e" stroke-width="2"/>`).join('')}</g>` + birds(250, 60)
    },
    'pirates': {
      sky: 'day', draw: () => water(150, '#2f7fa8', '#7fb6d8') + `<path d="M560 150c10-30 40-30 60-30 10 0 20 20 20 30z" fill="#e6d59b"/>` + palm(600, 140, 40) +
        `<g transform="translate(330 70)"><path d="M0 86C30 112 190 112 210 86L222 66H-8Z" fill="#6b4226"/><path d="M-8 66h230" stroke="#4e2f1a" stroke-width="4"/><path d="M20 84h170" stroke="#4e2f1a" stroke-width="2"/>${[40, 80, 120, 160].map(x => `<circle cx="${x}" cy="76" r="4" fill="#222"/>`).join('')}
        <path d="M70 66V-20M140 66V-30" stroke="#4e321d" stroke-width="5"/><path d="M40 -10h60l-6 30H46zM44 26h52l-4 30H48z" fill="#f2ead6"/><path d="M108 -20h64l-6 32h-52zM112 18h56l-4 34h-48z" fill="#f2ead6"/>
        <path d="M140 -30v-14h34l-6 8 6 8h-34" fill="#1c1c1c"/><circle cx="155" cy="-37" r="3.4" fill="#fff"/><path d="M149 -32l12 2M161 -32l-12 2" stroke="#fff" stroke-width="1.5"/></g>` + cloud(220, 44) + birds(560, 60)
    },
    'living-memory': {
      sky: 'day', draw: () => hill(190, 2, 0, '#9cc58a') +
        `<g transform="translate(330 86)"><rect x="0" y="30" width="120" height="74" fill="#e9c9a1"/><path d="M-8 32L60 -6L128 32Z" fill="#b5533a"/><rect x="14" y="48" width="26" height="24" fill="#bfe3f5" stroke="#fff" stroke-width="3"/><rect x="80" y="48" width="26" height="24" fill="#bfe3f5" stroke="#fff" stroke-width="3"/><path d="M48 104V74h24v30z" fill="#2f6da6"/><path d="M90 -2V-18M82 -18h16M86 -12h8" stroke="#555" stroke-width="2"/></g>
        <g transform="translate(470 150)"><path d="M0 26v-12c4-12 14-16 30-16h30c14 0 22 6 26 16v12z" fill="#3e8e7e"/><rect x="34" y="2" width="22" height="12" rx="3" fill="#bfe3f5"/><circle cx="18" cy="28" r="9" fill="#222"/><circle cx="70" cy="28" r="9" fill="#222"/><circle cx="18" cy="28" r="3" fill="#ccc"/><circle cx="70" cy="28" r="3" fill="#ccc"/></g>
        <g transform="translate(590 160)"><path d="M0 0l12 26L24 0z" fill="#e25c1f"/><ellipse cx="12" cy="0" rx="12" ry="4" fill="#f2c04c"/><path d="M12 -4v-8" stroke="#6d4c2f" stroke-width="3"/></g>` + cloud(200, 50) + sun(250, 46, 14, '#ffd45c')
    },
    'space-race': {
      sky: 'night', draw: () => `<g fill="#f7f3da">${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 97) % 640}" cy="${(i * 53) % 150}" r="${i % 3 ? 1.2 : 2}"/>`).join('')}</g>
        <circle cx="590" cy="50" r="26" fill="#e9e6d8"/><circle cx="582" cy="44" r="5" fill="#cfcbb9"/><circle cx="598" cy="60" r="4" fill="#cfcbb9"/>
        <path d="M0 230C150 150 490 150 640 230Z" fill="#2f7fa8"/><path d="M180 200c40-14 80-10 110 2M420 196c30-8 60-6 90 4" stroke="#4f9b5a" stroke-width="12" stroke-linecap="round"/>
        <g transform="translate(420 40) rotate(20)"><path d="M0 -40c14 12 20 30 20 54v30H-20V14C-20 -10 -14 -28 0 -40z" fill="#f1f1f1"/><circle cx="0" cy="0" r="7" fill="#2f6da6" stroke="#bbb" stroke-width="2"/><path d="M-20 22l-12 18v12l12-8M20 22l12 18v12l-12-8" fill="#c0392b"/><path d="M-12 44c4 20 20 20 24 0z" fill="#f08a24"/><path d="M-6 44c2 12 10 12 12 0z" fill="#ffd45c"/></g>`
    },
    'first-australians': {
      sky: 'dusk', draw: () => hill(190, 3, 0, '#c96f3b') +
        `<path d="M330 186C340 140 360 128 470 124C580 122 600 140 612 186Z" fill="#b8502c"/><path d="M360 186c6-30 20-44 50-50M440 186c2-34 8-50 20-58M520 186c0-32 4-50 14-60" stroke="#94401f" stroke-width="3" fill="none"/>
        <g fill="#fff3e0" opacity=".85">${[[250, 170], [270, 160], [630, 172]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>` +
        `<g fill="#4d7a3d">${[290, 630].map(x => `<path d="M${x} 196c-10-20 0-40 10-40s20 20 10 40z"/>`).join('')}</g>`
    }
  };

  HH.scene = function (id, iconName, era) {
    const n = 's' + (++uid);
    const spec = L[id];
    const sky = SKIES[spec ? spec.sky : 'mist'];
    const art = spec ? spec.draw() :
      hill(160, 14, 1, 'color-mix(in srgb, var(--era) 35%, #cfe2c0)') + hill(186, 6, 2, 'color-mix(in srgb, var(--era) 45%, #b5cf9f)') +
      `<circle cx="400" cy="150" r="44" fill="#fff" opacity=".85"/><g transform="translate(370 120) scale(2.5)" style="color:var(--era)">${HH.icon(iconName).replace(/^<svg[^>]*>|<\/svg>$/g, '').replace(/^/, '<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">') + '</g>'}</g>`;
    return `<svg class="scene" viewBox="0 0 640 220" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <defs><linearGradient id="${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
      <rect width="640" height="220" fill="url(#${n})"/>${spec && !/sun\(|night|ww1/.test(spec.sky) && !['ancient-greece', 'stone-age-cyprus', 'bronze-age-cyprus', 'roman-cyprus', 'ww2', 'ww1', 'victorians', 'living-memory', 'pompeii', 'space-race'].includes(id) ? sun(230, 52, 16, sky[2]) : ''}${spec && spec.sky === 'night' ? '<circle cx="200" cy="44" r="14" fill="#f3eed2"/>' : ''}${art}</svg>`;
  };
})();
