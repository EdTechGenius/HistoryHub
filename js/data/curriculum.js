/*
  Your school's history curriculum.
  - HH.lowerTimeline: what appears on the Lower primary timeline (Years 1–3).
    Each entry is [period id, optional simpler name for younger pupils].
  - HH.years: each year group's topics, and the periods that light up
    when that year's button is pressed.
*/
HH.lowerTimeline = [
  ['stone-age-britain', 'Stone Age'],
  ['bronze-age-britain', 'Bronze Age'],
  ['iron-age-britain', 'Iron Age'],
  ['ancient-egypt'],
  ['roman-britain', 'Romans'],
  ['pompeii'],
  ['vikings'],
  ['normans', 'Normans and their castles'],
  ['lusignan-cyprus', 'Castles & Crusaders'],
  ['pirates', 'Pirates'],
  ['living-memory'],
  ['victorians'],
  ['space-race']
];

HH.years = {
  1: { topics: ['Timelines', 'What makes our world wonderful', 'Explore Earth and space', 'Significant people'],
       periods: ['space-race', 'victorians'] },
  2: { topics: ['Castles', 'Pirates', 'Past and present'],
       periods: ['normans', 'lusignan-cyprus', 'pirates', 'living-memory'] },
  3: { topics: ['Ancient Egypt', 'Romans', 'Vikings', 'Extreme Earth'],
       periods: ['ancient-egypt', 'roman-britain', 'vikings', 'pompeii'] },
  4: { topics: ['Stone Age', 'Bronze Age', 'Iron Age', 'Shang Dynasty', 'Cyprus'],
       periods: ['stone-age-britain', 'bronze-age-britain', 'iron-age-britain', 'shang-dynasty', 'stone-age-cyprus', 'bronze-age-cyprus', 'cyprus-kingdoms', 'hellenistic-cyprus', 'roman-cyprus', 'byzantine-cyprus', 'lusignan-cyprus', 'venetian-cyprus', 'ottoman-cyprus', 'british-cyprus', 'republic-cyprus'] },
  5: { topics: ['Victorians', 'Ancient Greece', 'History of Australia'],
       periods: ['victorians', 'ancient-greece', 'first-australians', 'colonial-oceania', 'modern-oceania'] },
  6: { topics: ['Tudors', 'Cyprus'],
       periods: ['tudors', 'stone-age-cyprus', 'bronze-age-cyprus', 'cyprus-kingdoms', 'hellenistic-cyprus', 'roman-cyprus', 'byzantine-cyprus', 'lusignan-cyprus', 'venetian-cyprus', 'ottoman-cyprus', 'british-cyprus', 'republic-cyprus'] }
};
