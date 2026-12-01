/*
  Map locations for each period.
  box:  [west, south, east, north] in degrees (the area the map shows).
  pins: [longitude, latitude, 'Label', options]
        options: 'l' puts the label on the left; 't' shows text only (no dot), e.g. rivers and seas.
  Periods without an entry get a map centred on their summary location (at).
*/
HH.places = {
  /* ---- Cyprus ---- */
  'stone-age-cyprus': { box: [31.9, 34.4, 34.7, 35.75], inset: 'br', pins: [[33.34, 34.8, 'Choirokoitia'], [32.95, 34.58, 'Akrotiri', 'l'], [33.13, 34.73, 'Shillourokambos', 'l'], [32.39, 34.83, 'Lemba'], [32.55, 35.15, 'Pomos'], [33.36, 35.17, 'Nicosia (today)']] },
  'bronze-age-cyprus': { box: [31.9, 34.4, 34.7, 35.75], inset: 'br', pins: [[33.88, 35.16, 'Enkomi'], [33.63, 34.92, 'Kition'], [33.3, 34.77, 'Kalavasos', 'l'], [32.87, 34.98, 'Troodos copper mines', 't']] },
  'roman-cyprus': { box: [31.9, 34.4, 34.7, 35.75], inset: 'br', pins: [[32.41, 34.76, 'Nea Paphos'], [33.9, 35.18, 'Salamis'], [32.89, 34.66, 'Kourion'], [32.81, 35.14, 'Soloi']] },

  /* ---- Britain ---- */
  'stone-age-britain': { box: [-10, 49.8, 3, 59.6], pins: [[1.53, 52.83, 'Happisburgh', 'l'], [-0.4, 54.22, 'Star Carr'], [-2.78, 51.28, 'Cheddar', 'l'], [-3.34, 59.05, 'Skara Brae'], [-1.83, 51.18, 'Stonehenge']] },
  'bronze-age-britain': { box: [-10, 49.8, 4, 57], pins: [[-1.83, 51.18, 'Stonehenge', 'l'], [-3.86, 53.33, 'Great Orme', 'l'], [-5.05, 50.3, 'Cornwall (tin)', 'l'], [-0.17, 52.56, 'Must Farm'], [1.31, 51.13, 'Dover']] },
  'iron-age-britain': { box: [-10, 49.8, 3, 60.4], pins: [[-2.47, 50.69, 'Maiden Castle', 'l'], [-1.54, 51.14, 'Danebury'], [0.9, 51.89, 'Colchester', 'l'], [0.5, 52.88, 'Snettisham', 'l'], [-2.25, 53.32, 'Lindow Moss', 'l'], [-1.17, 60.0, 'Mousa Broch', 'l']] },
  'roman-britain': { box: [-8, 49.8, 3, 57], pins: [[-0.12, 51.5, 'Londinium'], [0.9, 51.89, 'Camulodunum', 'l'], [-1.08, 53.96, 'Eboracum'], [-2.89, 53.19, 'Deva', 'l'], [-2.36, 51.38, 'Aquae Sulis', 'l'], [-2.3, 55.0, 'Hadrian’s Wall']] },
  'anglo-saxons': { box: [-9, 49.8, 4.5, 58], pins: [[1.34, 52.09, 'Sutton Hoo', 'l'], [-1.8, 55.67, 'Lindisfarne'], [-6.41, 56.33, 'Iona'], [1.08, 51.28, 'Canterbury'], [-1.31, 51.06, 'Winchester', 'l'], [-1.48, 54.98, 'Jarrow', 'l']] },
  'vikings': { box: [-10, 49.5, 20, 63], pins: [[-1.08, 53.96, 'York (Jorvik)'], [-1.8, 55.67, 'Lindisfarne'], [-6.26, 53.35, 'Dublin', 'l'], [-2.1, 51.28, 'Edington', 'l'], [9.4, 55.8, 'Denmark'], [7.5, 60.6, 'Norway', 't'], [15, 60.2, 'Sweden', 't']] },
  'normans': { box: [-6, 47.6, 4, 55.6], pins: [[0.49, 50.91, 'Battle of Hastings'], [-0.7, 49.28, 'Bayeux', 'l'], [-0.08, 51.51, 'Tower of London'], [-1.57, 54.78, 'Durham'], [0.5, 49.3, 'Normandy', 't']] },
  'tudors': { box: [-9, 49.6, 3, 57], pins: [[-0.34, 51.4, 'Hampton Court'], [-1.41, 52.59, 'Bosworth', 'l'], [-3.19, 55.95, 'Edinburgh'], [-4.14, 50.37, 'Plymouth', 'l'], [-1.71, 52.19, 'Stratford-upon-Avon'], [-1.1, 50.8, 'Portsmouth', 'l']] },
  'victorians': { box: [-9, 49.6, 3, 57], pins: [[-0.12, 51.5, 'London'], [-2.24, 53.48, 'Manchester'], [-2.99, 53.41, 'Liverpool', 'l'], [-1.45, 54.55, 'Darlington'], [-1.27, 50.75, 'Osborne House', 'l'], [-2.6, 51.45, 'Bristol', 'l']] },
  'ww1': { box: [-5, 46, 15, 55.5], pins: [[-0.12, 51.5, 'London', 'l'], [2.88, 50.85, 'Ypres'], [2.7, 50.0, 'The Somme', 'l'], [5.38, 49.16, 'Verdun'], [2.35, 48.86, 'Paris', 'l'], [13.4, 52.52, 'Berlin']] },
  'ww2': { box: [-10, 42, 22, 60], pins: [[-0.12, 51.5, 'London', 'l'], [2.38, 51.03, 'Dunkirk'], [-0.6, 49.35, 'D-Day beaches', 'l'], [13.4, 52.52, 'Berlin']] },

  /* ---- School topics ---- */
  'pompeii': { box: [11.5, 39.6, 17, 42.4], pins: [[14.49, 40.75, 'Pompeii'], [14.43, 41.05, 'Mount Vesuvius', 't'], [12.5, 41.9, 'Rome'], [15.6, 40.2, 'Bay of Naples', 't']] },
  'lusignan-cyprus': { box: [31.9, 34.4, 34.7, 35.75], inset: 'br', pins: [[32.93, 34.67, 'Kolossi Castle', 'l'], [33.32, 35.34, 'Kyrenia Castle'], [33.28, 35.31, 'St Hilarion', 'l'], [33.94, 35.12, 'Famagusta'], [33.36, 35.17, 'Nicosia'], [33.04, 34.67, 'Limassol']] },
  'pirates': { box: [-90, 8, -58, 30], pins: [[-77.35, 25.06, 'Nassau'], [-76.84, 17.94, 'Port Royal'], [-72.79, 20.05, 'Tortuga'], [-75, 14, 'Caribbean Sea', 't'], [-64, 26, 'Atlantic Ocean', 't']] },
  'space-race': { box: [-125, 5, 95, 65], pins: [[63.3, 45.6, 'Baikonur', 'l'], [-80.6, 28.4, 'Cape Canaveral'], [37.6, 55.75, 'Moscow'], [-95.1, 29.55, 'Houston', 'l']] },
  'first-australians': { box: [110, -45, 157, -9], pins: [[131.04, -25.34, 'Uluru'], [132.4, -12.8, 'Kakadu'], [116.8, -20.6, 'Murujuga', 'l'], [151.2, -34.0, 'Botany Bay', 'l'], [141.95, -38.1, 'Budj Bim', 'l'], [142.5, -9.6, 'Torres Strait', 't']] },

  /* ---- Wider world ---- */
  'ancient-sumer': { box: [39, 28, 51, 37], pins: [[46.1, 30.96, 'Ur'], [45.64, 31.32, 'Uruk', 'l'], [46.4, 31.45, 'Lagash'], [44.6, 32.55, 'Kish', 'l'], [43.6, 35.2, 'River Tigris', 't'], [41.3, 33.9, 'River Euphrates', 't'], [49.5, 29.3, 'Persian Gulf', 't']] },
  'ancient-egypt': { box: [24, 21, 38, 36.2], inset: 'br', pins: [[31.13, 29.98, 'Giza'], [32.6, 25.72, 'Thebes & Valley of the Kings', 'l'], [31.63, 22.34, 'Abu Simbel', 'l'], [29.92, 31.2, 'Alexandria', 'l'], [32.0, 27.5, 'River Nile', 't'], [33.2, 35.1, 'Cyprus', 't'], [27, 33.6, 'Mediterranean Sea', 't']] },
  'indus-valley': { box: [61, 20, 80, 34], pins: [[72.87, 30.63, 'Harappa'], [68.14, 27.33, 'Mohenjo-daro', 'l'], [70.21, 23.89, 'Dholavira', 'l'], [72.25, 22.52, 'Lothal'], [70.6, 28.7, 'River Indus', 't'], [64, 22, 'Arabian Sea', 't']] },
  'shang-dynasty': { box: [104, 28, 124, 42], pins: [[114.35, 36.12, 'Anyang (Yinxu)'], [113.65, 34.75, 'Zhengzhou', 'l'], [116.4, 39.9, 'Beijing (today)'], [109.5, 38.2, 'Yellow River', 't']] },
  'ancient-greece': { box: [12, 33.5, 36, 43], pins: [[23.73, 37.98, 'Athens'], [22.43, 37.07, 'Sparta'], [21.63, 37.64, 'Olympia', 'l'], [22.5, 38.48, 'Delphi', 'l'], [15.29, 37.08, 'Syracuse'], [33.9, 35.18, 'Salamis (Cyprus)', 'l'], [26.5, 36.2, 'Aegean Sea', 't']] },
  'early-islamic': { box: [-12, 12, 72, 46], pins: [[44.36, 33.31, 'Baghdad'], [39.83, 21.42, 'Mecca'], [39.61, 24.47, 'Medina', 'l'], [36.3, 33.51, 'Damascus', 'l'], [-4.78, 37.89, 'Córdoba'], [-5.0, 34.03, 'Fez', 'l'], [31.24, 30.04, 'Cairo', 'l'], [33.2, 35.1, 'Cyprus']] },
  'maya': { box: [-95, 12.5, -85, 22.5], pins: [[-89.62, 17.22, 'Tikal'], [-91.98, 17.48, 'Palenque', 'l'], [-89.14, 14.84, 'Copán'], [-88.57, 20.68, 'Chichén Itzá'], [-89.81, 18.1, 'Calakmul', 'l'], [-93.5, 14, 'Pacific Ocean', 't'], [-86.2, 17.6, 'Caribbean Sea', 't']] },
  'benin': { box: [-1, 2.5, 13, 12.5], pins: [[5.62, 6.34, 'Benin City'], [4.56, 7.49, 'Ife', 'l'], [3.38, 6.52, 'Lagos (today)', 'l'], [6.6, 8.6, 'River Niger', 't'], [5, 3.6, 'Atlantic Ocean', 't']] }
};

/* Summary locations for periods without a full map: [longitude, latitude, 'Label', width of map in degrees] */
HH.at = {
  'cyprus-kingdoms': [33.9, 35.18, 'Salamis', 3], 'hellenistic-cyprus': [32.41, 34.76, 'Nea Paphos', 3], 'byzantine-cyprus': [32.85, 34.95, 'Troodos painted churches', 3],
  'lusignan-cyprus': [33.36, 35.17, 'Nicosia', 3], 'venetian-cyprus': [33.94, 35.12, 'Famagusta', 3], 'ottoman-cyprus': [33.36, 35.17, 'Nicosia', 3],
  'british-cyprus': [33.36, 35.17, 'Nicosia', 3], 'republic-cyprus': [33.36, 35.17, 'Nicosia', 3],
  'medieval-england': [-0.12, 51.5, 'London', 12], 'stuarts': [-0.12, 51.5, 'London', 12], 'georgians': [-2.24, 53.48, 'Manchester', 12],
  'early-1900s': [-0.12, 51.5, 'London', 12], 'interwar': [-0.12, 51.5, 'London', 12], 'britain-since-1945': [-0.12, 51.5, 'London', 12],
  'ice-age-europe': [1.17, 45.05, 'Lascaux', 30], 'first-farmers-europe': [20, 46, 'Europe', 40], 'minoans': [25.16, 35.3, 'Knossos, Crete', 12],
  'mycenaeans': [22.76, 37.73, 'Mycenae', 12], 'ancient-rome': [12.5, 41.9, 'Rome', 40], 'byzantine-empire': [28.98, 41.01, 'Constantinople', 30],
  'medieval-europe': [2.35, 48.86, 'Paris', 30], 'renaissance': [11.26, 43.77, 'Florence', 20], 'enlightenment': [11.88, 45.4, 'Padua (Galileo)', 30],
  'revolutions-europe': [2.35, 48.86, 'Paris', 30], 'world-wars-europe': [10, 50, 'Europe', 35], 'modern-europe': [4.35, 50.85, 'Brussels', 35],
  'fertile-crescent': [38.92, 37.22, 'Göbekli Tepe', 20], 'babylon-assyria': [44.42, 32.54, 'Babylon', 20], 'phoenicians': [35.2, 33.27, 'Tyre', 20],
  'persian-empire': [52.89, 29.93, 'Persepolis', 35], 'parthian-sasanian': [44.58, 33.09, 'Ctesiphon', 35], 'ottoman-empire': [28.98, 41.01, 'Istanbul', 40],
  'modern-mena': [31.24, 30.04, 'Cairo', 45],
  'stone-age-africa': [21.22, -34.43, 'Blombos Cave', 45], 'kush': [33.75, 16.94, 'Meroë', 30], 'nok': [8.2, 9.6, 'Nok', 25], 'aksum': [38.72, 14.13, 'Aksum', 25],
  'ghana-empire': [-7.0, 15.5, 'Koumbi Saleh', 30], 'great-zimbabwe': [30.93, -20.27, 'Great Zimbabwe', 30], 'mali-empire': [-3.0, 16.77, 'Timbuktu', 30],
  'songhai': [-0.04, 16.27, 'Gao', 30], 'atlantic-slave-trade': [-20, 10, 'Atlantic Ocean', 100], 'colonial-africa': [20, 2, 'Africa', 75], 'independent-africa': [-0.19, 5.6, 'Accra, Ghana', 75],
  'first-farmers-asia': [113, 32, 'China', 45], 'zhou': [112.45, 34.62, 'Luoyang', 30], 'indian-empires': [85.14, 25.6, 'Pataliputra', 35],
  'qin-han': [109.27, 34.38, 'Xi’an (Terracotta Army)', 30], 'tang-song': [108.94, 34.34, 'Chang’an', 35], 'khmer': [103.87, 13.41, 'Angkor', 25],
  'samurai-japan': [139.69, 35.69, 'Edo (Tokyo)', 25], 'mongol-empire': [102.8, 47.2, 'Karakorum', 70], 'ming': [116.4, 39.9, 'Beijing', 35],
  'mughal': [78.04, 27.18, 'Agra (Taj Mahal)', 30], 'qing': [116.4, 39.9, 'Beijing', 35], 'modern-asia': [95, 25, 'Asia', 75],
  'first-americans': [-100, 38, 'North America', 80], 'olmec': [-94.9, 18.1, 'San Lorenzo', 20], 'ancestral-puebloans': [-108.46, 37.18, 'Mesa Verde', 25],
  'aztecs': [-99.13, 19.43, 'Tenochtitlan', 25], 'inca': [-71.97, -13.53, 'Cusco', 30], 'colonial-americas': [-75, 10, 'The Americas', 100], 'independent-americas': [-77.04, 38.9, 'Washington DC', 100],
  'first-australians': [134, -25, 'Australia', 50], 'pacific-voyagers': [-175, -15, 'Pacific islands', 90], 'maori': [174.78, -41.29, 'Aotearoa (New Zealand)', 25],
  'colonial-oceania': [151.21, -33.87, 'Sydney', 50], 'modern-oceania': [149.13, -35.28, 'Canberra', 50]
};
