/*
  HistoryHub core data: eras, regions and theme tags.
  Years are whole numbers: negative = BCE, positive = CE (e.g. -3100 is 3100 BCE).
*/
window.HH = window.HH || { periods: [], organisers: {} };

HH.eras = [
  { id: 'prehistory',  name: 'Prehistory',   span: 'before writing',   color: '#B5502C' },
  { id: 'ancient',     name: 'Ancient',      span: 'c. 3000 BCE – 500 CE', color: '#C48A12' },
  { id: 'medieval',    name: 'Medieval',     span: 'c. 500 – 1500',     color: '#2F6DA6' },
  { id: 'earlymodern', name: 'Early modern', span: 'c. 1500 – 1800',    color: '#2B8659' },
  { id: 'modern',      name: 'Modern',       span: '1800 – today',      color: '#A63A68' }
];

HH.regions = [
  { id: 'cyprus',   name: 'Cyprus',                     note: 'Our island' },
  { id: 'britain',  name: 'Britain' },
  { id: 'europe',   name: 'Europe' },
  { id: 'mena',     name: 'Middle East & North Africa' },
  { id: 'africa',   name: 'Africa' },
  { id: 'asia',     name: 'Asia' },
  { id: 'americas', name: 'The Americas' },
  { id: 'oceania',  name: 'Oceania' }
];

HH.tags = [
  { id: 'farming',  name: 'Farming' },
  { id: 'towns',    name: 'Towns & cities' },
  { id: 'trade',    name: 'Trade' },
  { id: 'beliefs',  name: 'Beliefs' },
  { id: 'writing',  name: 'Writing' },
  { id: 'empire',   name: 'Empires' },
  { id: 'conflict', name: 'Invasion & conflict' },
  { id: 'inventions', name: 'Inventions' },
  { id: 'art',      name: 'Art & buildings' }
];
