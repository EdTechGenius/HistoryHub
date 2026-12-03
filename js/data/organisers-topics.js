/*
  Knowledge organisers for school topics: Pompeii, Castles & Crusaders, Pirates,
  Past and present, Journey into space, History of Australia.
  Each organiser has a Years 1–3 version (l) and a Years 4–6 version (u).
  In moments / words / people, the third value 1 means "also show in Years 1–3".
*/
Object.assign(HH.organisers, {

  'pompeii': {
    question: { l: 'What happened when the volcano erupted?', u: 'What can Pompeii teach us about volcanoes and Roman life?' },
    big: {
      l: [
        'Pompeii was a busy Roman town in Italy, near a mountain called Vesuvius.',
        'Vesuvius was a volcano, but people did not know it could erupt.',
        'In 79 CE it erupted. Hot ash and stones fell on the town and covered it.',
        'Many people escaped, but sadly some did not.',
        'Pompeii stayed buried for over 1,500 years. Now we can walk its streets.'
      ],
      u: [
        'Pompeii was a Roman town of around 11,000 people on the Bay of Naples. Mount Vesuvius had been quiet for centuries, and its slopes were covered in vineyards.',
        'In 79 CE (probably in October), Vesuvius erupted. A huge column of ash and pumice rose into the sky and fell on Pompeii, burying it several metres deep.',
        'The next morning, avalanches of scorching gas and ash called pyroclastic flows swept down the mountain and destroyed nearby Herculaneum and Pompeii.',
        'A young Roman called Pliny the Younger saw the eruption and later described it in letters. These are the first detailed eyewitness accounts of a volcanic eruption.',
        'The ash preserved buildings, paintings, food and even graffiti, so Pompeii shows us everyday Roman life frozen in time.'
      ]
    },
    moments: [
      ['about 600 BCE', 'A town grows up at Pompeii.', 0],
      ['80 BCE', 'Pompeii becomes a Roman town.', 0],
      ['62 CE', 'A big earthquake damages Pompeii. People rebuild.', 1],
      ['79 CE', 'Vesuvius erupts and buries Pompeii and Herculaneum.', 1],
      ['1748', 'People begin digging to uncover Pompeii.', 1],
      ['1863', 'Giuseppe Fiorelli fills hollow spaces in the ash with plaster to make casts of the victims.', 0],
      ['1944', 'Vesuvius erupts again. It is still an active volcano.', 1]
    ],
    words: [
      ['volcano', 'A mountain with an opening where hot melted rock, ash and gas can come out.', 1],
      ['erupt', 'When a volcano suddenly throws out lava, ash or gas.', 1],
      ['lava', 'Hot melted rock that comes out of a volcano.', 1],
      ['ash', 'Tiny pieces of rock and glass blasted out of a volcano.', 1],
      ['crater', 'The bowl-shaped hole at the top of a volcano.', 1],
      ['magma', 'Melted rock under the ground.', 0],
      ['pumice', 'A light rock full of holes, made from frothy lava.', 0],
      ['pyroclastic flow', 'A fast, scorching avalanche of gas, ash and rock.', 0],
      ['active', 'A volcano that has erupted recently or may erupt again.', 0],
      ['fresco', 'A painting made on wet plaster on a wall.', 0]
    ],
    people: [
      ['Pliny the Younger', 'A teenager who watched the eruption from across the bay and wrote about it.', 1],
      ['Pliny the Elder', 'His uncle, a Roman admiral and scientist, who sailed to help people and died.', 0],
      ['Giuseppe Fiorelli', 'An archaeologist who made plaster casts that show the shapes of people and animals.', 0]
    ],
    where: {
      l: 'In the south of Italy, near the city of Naples. Mount Vesuvius is still there today.',
      u: 'On the Bay of Naples in southern Italy, about 10 km from Mount Vesuvius. Nearby towns, including Herculaneum and Stabiae, were also destroyed.'
    },
    life: {
      l: [
        'Pompeii had shops, bakeries, cafés, baths and a big arena.',
        'Houses had colourful paintings on the walls.',
        'People wrote messages on walls, a bit like graffiti today.',
        'Bakers made round loaves of bread. Some loaves were found, burnt, in an oven!'
      ],
      u: [
        'Streets had stepping stones so people could cross without stepping in mud and waste.',
        'There were fast-food counters (thermopolia) selling hot food and drinks.',
        'Rich houses had courtyards, gardens, fountains and mosaics, such as the "Beware of the dog" mosaic.',
        'An amphitheatre held 20,000 people for gladiator shows.',
        'Election notices and jokes painted on walls show what ordinary people cared about.'
      ]
    },
    evidence: {
      l: [
        'Archaeologists have dug up most of the town.',
        'Paintings, pots, bread and tools were kept safe under the ash.',
        'A Roman boy, Pliny, wrote about what he saw.'
      ],
      u: [
        'Pliny the Younger’s letters are an eyewitness account, written about 25 years after the eruption.',
        'Plaster casts show the shapes of victims at the moment they died.',
        'Volcanologists study the layers of ash to work out what happened hour by hour.',
        'Digging still goes on today, and new rooms and paintings are still being found.'
      ]
    },
    legacy: {
      l: [
        'Pompeii is one of the most visited places in the world.',
        'It helps scientists understand volcanoes and keep people safe.'
      ],
      u: [
        'Pompeii is a World Heritage Site and one of the best records of Roman daily life.',
        'Scientists named a type of eruption "Plinian" after Pliny the Younger’s description.',
        'Over half a million people live near Vesuvius today, so scientists watch it carefully.'
      ]
    },
    think: {
      l: [
        'What would you take with you if you had to leave your home quickly?',
        'How do you think the people of Pompeii felt when the mountain started to rumble?'
      ],
      u: [
        'Why did people live so close to a volcano? (cause and consequence)',
        'How useful is Pliny’s letter as evidence? (evidence)',
        'Compare Pompeii with a town today. What is similar and different? (similarity and difference)'
      ]
    },
    myths: [
      'Pompeii was not covered by lava. It was buried by ash, pumice and pyroclastic flows.',
      'Most people did not die instantly while sitting still. Many escaped during the first hours.',
      'Teaching note: the plaster casts show real victims. Introduce them sensitively to younger pupils.'
    ],
    curriculum: 'Cross-curricular link to Year 3 "Extreme Earth" (volcanoes) and the Romans.'
  },

  'lusignan-cyprus': {
    question: { l: 'Why were castles built in Cyprus?', u: 'How did the Crusades change Cyprus?' },
    big: {
      l: [
        'Long ago, armies from Europe called Crusaders travelled to the Holy Land to fight over the city of Jerusalem.',
        'In 1191, King Richard the Lionheart of England captured Cyprus on his way there.',
        'A French family called the Lusignans then ruled Cyprus for 300 years.',
        'They built and strengthened castles, such as Kolossi, Kyrenia and St Hilarion.',
        'Castles had thick walls and tall towers to keep people safe from attack.'
      ],
      u: [
        'The Crusades (1096 to 1291) were wars in which Christian armies from Europe tried to control Jerusalem and the Holy Land, which was also holy to Muslims and Jews.',
        'In 1191, King Richard I of England was sailing to the Third Crusade when some of his ships were wrecked off Cyprus. He conquered the island from its ruler, Isaac Komnenos, and married Berengaria of Navarre in Limassol.',
        'Richard sold Cyprus to the Knights Templar, who passed it to Guy de Lusignan in 1192. His family ruled as kings of Cyprus until 1489.',
        'After the last Crusader city, Acre, fell in 1291, Cyprus became the last Crusader kingdom in the eastern Mediterranean. Military orders such as the Knights Hospitaller were based here.',
        'The Lusignans built Gothic cathedrals and abbeys, and strengthened mountain castles. In 1489 the last queen, Catherine Cornaro, handed Cyprus to Venice.'
      ]
    },
    moments: [
      ['1096', 'The First Crusade begins.', 0],
      ['1191', 'Richard the Lionheart captures Cyprus. He marries Berengaria in Limassol.', 1],
      ['1192', 'Guy de Lusignan becomes ruler of Cyprus.', 1],
      ['1209', 'Work begins on St Sophia Cathedral in Nicosia.', 0],
      ['1291', 'Acre falls. Cyprus becomes the last Crusader kingdom in the east.', 0],
      ['about 1300', 'Famagusta becomes one of the richest ports in the Mediterranean.', 0],
      ['1454', 'The Knights Hospitaller build the castle tower at Kolossi that stands today.', 1],
      ['1489', 'Queen Catherine Cornaro hands Cyprus to Venice.', 1]
    ],
    words: [
      ['castle', 'A large, strong building with thick walls, built for defence.', 1],
      ['knight', 'A soldier who fought on horseback.', 1],
      ['tower', 'A tall, narrow building or part of a castle.', 1],
      ['battlements', 'The top of a castle wall, with gaps to shoot through.', 1],
      ['Crusader', 'A soldier from Europe who fought in the Crusades.', 1],
      ['keep', 'The strongest, safest tower in a castle.', 0],
      ['arrow slit', 'A narrow window for shooting arrows out.', 0],
      ['Crusades', 'Religious wars fought over the Holy Land between 1096 and 1291.', 0],
      ['Knights Hospitaller', 'A group of religious knights who cared for pilgrims and fought in the Crusades.', 0],
      ['Gothic', 'A style of building with pointed arches and tall windows.', 0]
    ],
    people: [
      ['Richard the Lionheart', 'King Richard I of England, who captured Cyprus in 1191.', 1],
      ['Berengaria of Navarre', 'Richard’s wife, crowned Queen of England in Limassol. She is the only English queen crowned outside England.', 1],
      ['Isaac Komnenos', 'The ruler of Cyprus who was defeated by Richard.', 0],
      ['Guy de Lusignan', 'The first Lusignan ruler of Cyprus.', 0],
      ['Catherine Cornaro', 'The last queen of Cyprus, who handed the island to Venice in 1489.', 0],
      ['Saladin', 'The Muslim sultan who recaptured Jerusalem in 1187 and was respected even by his enemies.', 0]
    ],
    where: {
      l: 'All over Cyprus. You can visit Kolossi Castle near Limassol, Kyrenia Castle by the sea, and St Hilarion Castle high in the mountains.',
      u: 'Cyprus, close to the Holy Land, which made it an important base. Key places: Limassol (Richard’s wedding), Kolossi Castle, the mountain castles of St Hilarion, Buffavento and Kantara, Kyrenia Castle, St Sophia Cathedral in Nicosia, Bellapais Abbey and the port of Famagusta.'
    },
    life: {
      l: [
        'Kings, queens and knights lived in castles and palaces.',
        'Soldiers kept watch from the towers.',
        'Most people were farmers who grew wheat, grapes and sugar cane.',
        'People held feasts with music and dancing.'
      ],
      u: [
        'French-speaking lords ruled, while most Cypriots were Greek-speaking Orthodox Christians who farmed the land.',
        'Kolossi produced sugar and a sweet wine still called Commandaria, named after the knights’ "Commandery".',
        'Famagusta was a rich trading port where merchants from Venice, Genoa and the Middle East did business.',
        'Mountain castles could signal to each other with fires to warn of danger.'
      ]
    },
    evidence: {
      l: [
        'Castles such as Kolossi and Kyrenia are still standing.',
        'Coats of arms carved in stone show who built them.',
        'People wrote about the kings and queens of Cyprus.'
      ],
      u: [
        'The Chronicle of Leontios Makhairas, written in Cypriot Greek in the 1400s, tells the story of Lusignan Cyprus.',
        'Carved coats of arms, such as those on Kolossi Castle, show who built or owned buildings.',
        'European writers described Richard’s conquest, often from his point of view.',
        'Archaeology at castles and at Famagusta reveals daily life and trade.'
      ]
    },
    legacy: {
      l: [
        'You can still explore Crusader castles in Cyprus.',
        'Commandaria, a sweet wine from Cyprus, is named after the knights of Kolossi.'
      ],
      u: [
        'Gothic buildings such as Bellapais Abbey and the former cathedrals of Nicosia and Famagusta are among the finest in the eastern Mediterranean.',
        'Commandaria is often called one of the oldest named wines in the world.',
        'The Lusignan period left a mix of French, Greek and Italian influences in Cypriot culture.'
      ]
    },
    think: {
      l: [
        'If you built a castle, where would you put it? Why?',
        'What would it be like to be a guard on top of a castle tower?'
      ],
      u: [
        'Why was Cyprus so important during the Crusades? (significance)',
        'How might Greek Cypriots and Crusader lords have seen Lusignan rule differently? (interpretations)',
        'Compare Kolossi Castle with a Norman motte and bailey castle. (similarity and difference)'
      ]
    },
    myths: [
      'The Crusades were not simply "good against bad". Christians, Muslims and Jews all saw Jerusalem as holy, and there was cruelty on all sides.',
      'Not all castles in Cyprus were built by the Crusaders. Some, such as St Hilarion, began as Byzantine forts.',
      'Richard did not plan to conquer Cyprus. It happened because of a storm and a quarrel.'
    ],
    curriculum: 'Year 2 "Castles": local history (Cyprus). Upper Primary: a study of an aspect of history beyond 1066 and local history of Cyprus.'
  },

  'pirates': {
    question: { l: 'What was life like for a pirate?', u: 'Were real pirates like the pirates in stories?' },
    big: {
      l: [
        'Pirates were sailors who attacked other ships and stole things.',
        'There were lots of pirates in the Caribbean Sea about 300 years ago.',
        'Famous pirates include Blackbeard, Anne Bonny and Mary Read.',
        'Pirates flew scary flags, like the skull and crossbones, to frighten people.',
        'Life on a pirate ship was hard and dangerous.'
      ],
      u: [
        'Pirates have existed for thousands of years, but the "Golden Age of Piracy" (about 1650 to 1730) is the one most stories are based on.',
        'Pirates attacked ships carrying gold, silver, sugar and other goods between Europe, Africa and the Americas.',
        'Some pirates began as privateers, sailors allowed by their government to attack enemy ships in wartime.',
        'Pirate crews often signed "articles", rules that shared out treasure and gave a say to the crew.',
        'Navies hunted pirates down, and by the 1730s most famous pirates had been captured or killed.'
      ]
    },
    moments: [
      ['1650s', 'Pirates called buccaneers attack Spanish ships in the Caribbean.', 1],
      ['1690s', 'Henry Every captures a hugely rich treasure ship in the Indian Ocean.', 0],
      ['1701', 'Captain William Kidd is hanged in London for piracy.', 0],
      ['1717', 'The pirate ship Whydah sinks in a storm off North America.', 0],
      ['1718', 'Blackbeard is killed in a battle with the British navy.', 1],
      ['1720', 'Anne Bonny and Mary Read are captured in the Caribbean.', 1],
      ['1722', 'Bartholomew Roberts, who captured over 400 ships, is killed.', 0],
      ['1883', 'The book Treasure Island is published and makes up many pirate ideas we know today.', 1]
    ],
    words: [
      ['pirate', 'A person who attacks and robs ships at sea.', 1],
      ['captain', 'The leader of a ship and its crew.', 1],
      ['crew', 'The people who work on a ship.', 1],
      ['treasure', 'Gold, silver, jewels and other valuable things.', 1],
      ['Jolly Roger', 'A pirate flag, often a skull and crossbones.', 1],
      ['privateer', 'A sailor allowed by a government to attack enemy ships.', 0],
      ['articles', 'Rules that pirate crews agreed to follow.', 0],
      ['navy', 'A country’s fighting ships and sailors.', 0],
      ['scurvy', 'An illness caused by not eating fresh fruit and vegetables.', 0],
      ['cargo', 'Goods carried by a ship.', 0]
    ],
    people: [
      ['Blackbeard (Edward Teach)', 'A famous pirate who tied slow-burning fuses in his beard to look frightening.', 1],
      ['Anne Bonny and Mary Read', 'Two women who sailed and fought as pirates.', 1],
      ['Bartholomew Roberts', 'One of the most successful pirates, who captured over 400 ships.', 0],
      ['Henry Every', 'A pirate who captured one of the richest prizes ever and was never caught.', 0],
      ['Captain William Kidd', 'A privateer who was accused of piracy and hanged.', 0]
    ],
    where: {
      l: 'Mostly in the Caribbean Sea and the Atlantic Ocean. Pirates also attacked ships and coasts in the Mediterranean, near Cyprus.',
      u: 'The Caribbean (pirate bases such as Nassau in the Bahamas, Tortuga and Port Royal in Jamaica), the Atlantic coasts of North America and Africa, and the Indian Ocean. In the Mediterranean, corsairs from North Africa raided ships and coasts, including Cyprus, for centuries.'
    },
    life: {
      l: [
        'Pirates slept in hammocks and ate hard biscuits and salted meat.',
        'They had to climb the rigging and mend the sails.',
        'Some pirates had a parrot or a ship’s cat.',
        'Pirates shared out the treasure they took.'
      ],
      u: [
        'Food was often ship’s biscuit (hardtack) and salted meat. Without fresh food, sailors could get scurvy.',
        'Crews were made up of people from many countries, including Africans who had escaped slavery.',
        'Pirate articles set rules: for example, sharing treasure fairly and paying crew who were injured.',
        'Most pirates had short careers. Many were caught, killed or died of illness.'
      ]
    },
    evidence: {
      l: [
        'Divers have found real pirate shipwrecks with coins and cannons.',
        'People wrote about pirates in books and newspapers.'
      ],
      u: [
        'Wrecks such as the Whydah (found in 1984) and Blackbeard’s Queen Anne’s Revenge (found in 1996) give real objects.',
        'Trial records include pirates’ own words in court.',
        'A book called A General History of the Pyrates (1724) is very useful but may exaggerate some stories.',
        'Many "pirate facts" come from later novels and films, not from real history.'
      ]
    },
    legacy: {
      l: [
        'People still love pirate stories, films and dressing up.',
        'Divers are still searching for pirate shipwrecks.'
      ],
      u: [
        'Stories such as Treasure Island and Peter Pan shaped how we imagine pirates.',
        'Piracy still happens in some parts of the world today, and navies work together to stop it.',
        'Pirate articles are sometimes seen as an early example of crews voting on decisions.'
      ]
    },
    think: {
      l: [
        'Would you like to be a pirate? Why or why not?',
        'What rules would you make for your pirate crew?'
      ],
      u: [
        'Why did some sailors become pirates? (cause and consequence)',
        'How has Treasure Island changed the way we think about pirates? (interpretations)',
        'How reliable is a book about pirates written in 1724? (evidence)'
      ]
    },
    myths: [
      'Pirates hardly ever buried treasure. They usually spent it quickly.',
      'Walking the plank was very rare. It mostly comes from stories.',
      'Treasure maps with an "X" were invented in stories such as Treasure Island.',
      'Saying "Arrr!" comes from films, not from real pirates.'
    ],
    curriculum: 'Year 2 "Pirates": events beyond living memory; comparing stories with historical evidence.'
  },

  'living-memory': {
    question: { l: 'How was life different when our grandparents were young?', u: 'What has changed and what has stayed the same since the 1950s?' },
    big: {
      l: [
        '"Past" means the time before now. "Present" means now.',
        'When our grandparents were children, life was different in many ways.',
        'Toys, homes, schools, shops and ways of travelling have changed.',
        'Some things have stayed the same, like playing games with friends.',
        'We can find out about the past by asking older people and looking at old photos.'
      ],
      u: [
        '"Living memory" is the time that people alive today can remember, roughly from the 1950s onwards.',
        'Technology has changed fastest: from radios and black-and-white TV to smartphones and the internet.',
        'Homes gained fridges, washing machines and central heating, so housework took less time.',
        'Schools moved from chalkboards and copying to interactive whiteboards and computers.',
        'In Cyprus, the island became independent in 1960, and towns grew quickly as many people moved from villages.'
      ]
    },
    moments: [
      ['1953', 'Many families watch a coronation on TV for the first time.', 1],
      ['1960', 'Cyprus becomes an independent country.', 1],
      ['1969', 'People around the world watch the Moon landing on TV.', 1],
      ['1970s', 'Colour TV becomes common in many homes.', 0],
      ['1980s', 'The first home computers and video games become popular.', 1],
      ['1990s', 'Mobile phones and the internet start to spread.', 0],
      ['2007', 'Smartphones with touchscreens arrive.', 1],
      ['2010s', 'Tablets and video calls become part of everyday life.', 0]
    ],
    words: [
      ['past', 'The time that has already happened.', 1],
      ['present', 'Now, the time we are living in.', 1],
      ['old', 'Made or used a long time ago.', 1],
      ['new', 'Made or used recently.', 1],
      ['change', 'When something becomes different.', 1],
      ['living memory', 'The time that people alive today can remember.', 0],
      ['technology', 'Machines and tools that people invent to help them.', 0],
      ['generation', 'People born at about the same time, such as you, your parents or your grandparents.', 0],
      ['source', 'Something that gives us information about the past.', 0],
      ['continuity', 'When something stays the same over time.', 0]
    ],
    people: [
      ['Grandparents and older relatives', 'The best experts! Ask them what toys they played with and what school was like.', 1],
      ['You', 'One day, your life now will be "the past" for someone else.', 1]
    ],
    where: {
      l: 'Everywhere! Think about your home, your school and your town in Cyprus.',
      u: 'This topic works best when it is local: your family, your school and your town. Compare Cyprus with other countries your families come from.'
    },
    life: {
      l: [
        'Toys: then, spinning tops, marbles, skipping ropes and dolls. Now, video games and tablets too.',
        'Homes: then, fewer machines, so washing clothes took a long time. Now, washing machines do it.',
        'School: then, chalk and blackboards. Now, interactive whiteboards.',
        'Phones: then, a phone was fixed to the wall. Now, many people carry one in their pocket.'
      ],
      u: [
        'Toys: tin and wooden toys, marbles and board games, then plastic toys, games consoles and apps. Outdoor play has stayed popular.',
        'Homes: coal or wood fires and fewer electrical machines, then central heating, fridges, microwaves and smart speakers.',
        'Communication: letters and landline phones, then email, mobile phones and video calls.',
        'Shopping: small local shops and markets, then supermarkets, then online shopping.',
        'School: rows of desks, ink pens and strict rules, then group tables, computers and more ways to learn.'
      ]
    },
    evidence: {
      l: [
        'We can ask grandparents and older people about their childhood.',
        'Old photographs show how things looked.',
        'Museums keep old toys and household objects.'
      ],
      u: [
        'Oral history: interviews with older people. Memories are valuable but can change over time.',
        'Photographs, home videos, adverts and catalogues show objects and fashions.',
        'Objects (artefacts) can be handled and compared with modern versions.',
        'School logbooks and old newspapers record local events.'
      ]
    },
    legacy: {
      l: [
        'Some old games, like hopscotch and skipping, are still played today.',
        'Some old toys and objects are now collected and kept in museums.'
      ],
      u: [
        'Many modern inventions grew from older ones: the smartphone combines the phone, camera, radio and computer.',
        'Recording family memories now preserves them for the future.'
      ]
    },
    think: {
      l: [
        'Would you rather play with a toy from the past or the present? Why?',
        'What would you ask your grandparents about when they were your age?'
      ],
      u: [
        'What has changed most since the 1950s, and what has stayed the same? (change and continuity)',
        'How reliable are people’s memories as evidence? (evidence)',
        'Which invention has changed family life the most? (significance)'
      ]
    },
    myths: [
      'The past was not "black and white". Old photos were, but the world was colourful!',
      'Older toys were not boring. Children invented lots of games with simple objects.',
      'Teaching note: be sensitive to pupils who may not have grandparents nearby. Older family friends, staff or community members can help too.'
    ],
    curriculum: 'KS1: changes within living memory; Year 2 "Past and present".'
  },

  'space-race': {
    question: { l: 'Who were the first people to go into space?', u: 'Why did the USA and the Soviet Union race to space?' },
    big: {
      l: [
        'For thousands of years, people looked up at the stars and dreamed of space.',
        'In 1957, the first satellite, called Sputnik, went into space.',
        'In 1961, Yuri Gagarin from Russia became the first person in space.',
        'In 1963, Valentina Tereshkova became the first woman in space.',
        'In 1969, Neil Armstrong became the first person to walk on the Moon.'
      ],
      u: [
        'After the Second World War, the USA and the Soviet Union (a country that included Russia) were rivals in the "Cold War". Each wanted to show its science and technology was the best.',
        'The Soviet Union took the early lead: the first satellite (Sputnik, 1957), first animal in orbit (the dog Laika, 1957), first person (Yuri Gagarin, 1961), first woman (Valentina Tereshkova, 1963) and first spacewalk (Alexei Leonov, 1965).',
        'The USA set the goal of landing people on the Moon. In July 1969, Apollo 11 landed, and Neil Armstrong and Buzz Aldrin walked on the Moon.',
        'Later, the rivals began working together. Today astronauts and cosmonauts from many countries live and work on the International Space Station.'
      ]
    },
    moments: [
      ['1957', 'Sputnik 1, the first satellite, is launched by the Soviet Union.', 1],
      ['1961', 'Yuri Gagarin becomes the first person in space.', 1],
      ['1963', 'Valentina Tereshkova becomes the first woman in space.', 1],
      ['1965', 'Alexei Leonov makes the first spacewalk.', 0],
      ['20 July 1969', 'Apollo 11 lands on the Moon. Neil Armstrong takes the first steps.', 1],
      ['1998', 'Building of the International Space Station begins.', 0],
      ['2015', 'Tim Peake becomes the first British European Space Agency astronaut to visit the space station.', 0]
    ],
    words: [
      ['space', 'Everything beyond the Earth’s air, including the Moon, planets and stars.', 1],
      ['rocket', 'A powerful machine that blasts off to carry things into space.', 1],
      ['astronaut', 'A person who travels into space (in Russia, called a cosmonaut).', 1],
      ['Moon', 'The large rocky ball that travels around the Earth.', 1],
      ['planet', 'A large object, like Earth, that travels around the Sun.', 1],
      ['satellite', 'An object that travels around a planet. The Moon is a natural one; Sputnik was the first made by people.', 0],
      ['orbit', 'The curved path of an object around a planet or star.', 0],
      ['cosmonaut', 'The Russian word for an astronaut.', 0],
      ['space station', 'A large spacecraft where people live and work in orbit.', 0],
      ['Cold War', 'A long rivalry between the USA and the Soviet Union, without them fighting each other directly.', 0]
    ],
    people: [
      ['Yuri Gagarin', 'A pilot from a village in Russia who became the first person in space on 12 April 1961. He flew once around the Earth in about 1 hour 48 minutes.', 1],
      ['Valentina Tereshkova', 'A factory worker and keen parachutist from Russia who became the first woman in space in 1963. She went around the Earth 48 times.', 1],
      ['Neil Armstrong', 'An American astronaut, the first person to walk on the Moon, in 1969. He said, "That’s one small step for a man, one giant leap for mankind."', 1],
      ['Buzz Aldrin', 'The second person to walk on the Moon.', 0],
      ['Laika', 'A dog who was the first animal to orbit the Earth, in 1957.', 0],
      ['Katherine Johnson', 'A NASA mathematician whose calculations helped astronauts travel safely.', 0]
    ],
    where: {
      l: 'Rockets took off from Russia’s launch site in Kazakhstan and from Florida in the USA. The astronauts travelled to space and to the Moon!',
      u: 'Soviet rockets launched from Baikonur (in today’s Kazakhstan). American rockets launched from Cape Canaveral in Florida. Apollo 11 landed in the Moon’s Sea of Tranquillity.'
    },
    life: {
      l: [
        'Astronauts trained for years to get fit and strong.',
        'In space, everything floats, so astronauts sleep in sleeping bags tied to the wall.',
        'Food comes in packets and tubes.',
        'Astronauts wear special suits to keep them safe.'
      ],
      u: [
        'Early spacecraft were tiny. Gagarin’s capsule had room for just one person.',
        'Astronauts had to cope with g-forces at launch, weightlessness and the dangers of re-entry.',
        'Hundreds of thousands of people, including engineers, scientists and mathematicians, worked on space programmes.',
        'On the space station today, astronauts exercise for about two hours a day to keep their muscles strong.'
      ]
    },
    evidence: {
      l: [
        'People watched the Moon landing on TV all around the world.',
        'Astronauts brought back rocks from the Moon.',
        'There are lots of photos taken in space.'
      ],
      u: [
        'Film, photos and radio recordings were made during the missions.',
        'Apollo astronauts brought back 382 kg of Moon rock, still studied today.',
        'Both countries used space successes as propaganda, so their reports must be read carefully.',
        'Spacecraft such as Gagarin’s Vostok capsule are displayed in museums.'
      ]
    },
    legacy: {
      l: [
        'Satellites help us with weather forecasts, maps and TV.',
        'Astronauts still live on the International Space Station.'
      ],
      u: [
        'Satellites now provide GPS, weather forecasts, TV and internet links.',
        'Space technology led to inventions such as better water filters and memory foam.',
        'The photo "Earthrise" (1968) helped people see Earth as one shared, fragile planet.',
        'Former rivals now cooperate on the International Space Station.'
      ]
    },
    think: {
      l: [
        'Would you like to go into space? What would you take?',
        'Why do you think people wanted to go to the Moon?'
      ],
      u: [
        'Who "won" the space race? Argue both sides. (interpretations)',
        'Was Gagarin’s flight or the Moon landing more significant? (significance)',
        'How did rivalry speed up space exploration? (cause and consequence)'
      ]
    },
    myths: [
      'The Moon landings really happened. There is overwhelming evidence, including Moon rocks and equipment left on the Moon.',
      'You cannot see the Great Wall of China from the Moon.',
      'Yuri Gagarin was not from "Russia" as a separate country; in 1961 it was part of the Soviet Union.'
    ],
    curriculum: 'KS1: significant individuals and events beyond living memory (e.g. the first Moon landing); Year 1 "Explore Earth and space".'
  },

  'first-australians': {
    question: { l: 'Who were the first people in Australia?', u: 'How has Australia’s history been told, and by whom?' },
    big: {
      l: [
        'Aboriginal and Torres Strait Islander peoples have lived in Australia for at least 65,000 years.',
        'They have the oldest continuing cultures in the world.',
        'They passed on knowledge through stories, songs, dance and art.',
        'About 250 years ago, ships from Britain arrived, and people from Britain set up colonies.',
        'Today, Australia is a country with people from all over the world.'
      ],
      u: [
        'Aboriginal and Torres Strait Islander peoples arrived at least 65,000 years ago, crossing the sea from South-East Asia. They spoke around 250 languages and cared for "Country" (their land, waters and sky).',
        'Knowledge, laws and history were passed on through Dreaming stories, songs, dance and art, such as rock art thousands of years old.',
        'In 1770, Captain James Cook claimed the east coast for Britain. In 1788, the First Fleet arrived at Sydney Cove with convicts and soldiers to start a colony.',
        'Colonisation brought disease, violence and loss of land for Aboriginal people, who resisted. Later, many children were taken from their families (the Stolen Generations).',
        'Australia became one country in 1901. In 1967, a vote changed the constitution so Aboriginal people were counted in the census, and in 2008 the government said sorry to the Stolen Generations.'
      ]
    },
    moments: [
      ['at least 65,000 years ago', 'People arrive in Australia.', 1],
      ['about 6,600 years ago', 'The Gunditjmara people build stone eel traps at Budj Bim.', 0],
      ['1606', 'A Dutch ship makes the first recorded European landing in Australia.', 0],
      ['1770', 'James Cook lands at Botany Bay and claims the east coast for Britain.', 1],
      ['1788', 'The First Fleet arrives at Sydney Cove.', 1],
      ['1851', 'Gold is discovered, and many new people arrive.', 0],
      ['1901', 'Australia becomes one country.', 1],
      ['1967', 'Australians vote to change the constitution to include Aboriginal people.', 0],
      ['1992', 'A court recognises that Aboriginal people owned land before colonisation (the Mabo case).', 0],
      ['2008', 'The Australian government says sorry to the Stolen Generations.', 1]
    ],
    words: [
      ['Aboriginal', 'The first peoples of mainland Australia and Tasmania.', 1],
      ['Torres Strait Islander', 'The first peoples of the islands between Australia and Papua New Guinea.', 1],
      ['Elder', 'A respected older person who holds knowledge and teaches others.', 1],
      ['rock art', 'Paintings and carvings on rock, some thousands of years old.', 1],
      ['convict', 'A person sent to prison, sometimes sent far away as punishment.', 1],
      ['Country', 'The land, waters and sky that a group of Aboriginal people belong to and care for.', 0],
      ['Dreaming', 'Aboriginal beliefs and stories about creation, law and how to live.', 0],
      ['colony', 'A place ruled by another country.', 0],
      ['federation', 'When separate colonies join together to form one country.', 0],
      ['Stolen Generations', 'Aboriginal and Torres Strait Islander children taken from their families by governments.', 0]
    ],
    people: [
      ['Aboriginal and Torres Strait Islander Elders', 'Keepers of knowledge, stories and law over thousands of generations.', 1],
      ['James Cook', 'A British explorer who mapped the east coast in 1770.', 1],
      ['Pemulwuy', 'A Bidjigal man who led resistance against the British colony at Sydney.', 0],
      ['Eddie Mabo', 'A Torres Strait Islander man whose court case changed land rights in Australia.', 0],
      ['Cathy Freeman', 'An Aboriginal athlete who won Olympic gold in Sydney in 2000.', 1]
    ],
    where: {
      l: 'Australia, a huge country and continent in the southern half of the world. It is a very long way from Cyprus!',
      u: 'The Australian continent and the Torres Strait Islands. Sites include Uluru, rock art at Murujuga and Kakadu, the eel traps of Budj Bim, and Botany Bay and Sydney Cove, where the British arrived.'
    },
    life: {
      l: [
        'Aboriginal people knew the land very well. They knew where to find food and water.',
        'They hunted, fished and gathered plants, nuts and seeds.',
        'Children learned from Elders through stories, songs and dance.',
        'Art was painted on rocks, bark and bodies.'
      ],
      u: [
        'Aboriginal people managed the land with fire to help plants regrow and to attract animals ("cultural burning").',
        'Communities traded goods such as ochre, stone tools and shells across long distances.',
        'Some groups built stone houses, fish traps and eel farms.',
        'Convicts in the early colonies worked building roads and farms. Many stayed after their sentences ended.'
      ]
    },
    evidence: {
      l: [
        'Aboriginal people tell stories passed down for thousands of years.',
        'Rock art and old tools show how people lived long ago.',
        'Ship diaries tell us about the British arrival.'
      ],
      u: [
        'Oral histories and Dreaming stories preserve knowledge across thousands of generations.',
        'Archaeology, such as the Madjedbebe site, shows people were in Australia at least 65,000 years ago.',
        'The diaries of Cook and the First Fleet give a British view. Aboriginal accounts can give a very different view.',
        'Whether 1788 was a "settlement" or an "invasion" is still debated in Australia.'
      ]
    },
    legacy: {
      l: [
        'Aboriginal and Torres Strait Islander cultures are still alive and strong today.',
        'Many Australian place names come from Aboriginal languages.'
      ],
      u: [
        'Australia now has a national Sorry Day and celebrates NAIDOC Week for Aboriginal and Torres Strait Islander cultures.',
        'Words such as kangaroo, koala and boomerang come from Aboriginal languages.',
        'Debates about land rights, recognition and 26 January (Australia Day) continue today.'
      ]
    },
    think: {
      l: [
        'How do you think people learned so much without writing it down?',
        'Why are stories important for remembering the past?'
      ],
      u: [
        'Should 1788 be called a "settlement" or an "invasion"? Why do people disagree? (interpretations)',
        'How did colonisation change life for Aboriginal people? (cause and consequence)',
        'How reliable is oral history compared with written diaries? (evidence)'
      ]
    },
    myths: [
      'Australia was not "empty" when the British arrived. Hundreds of nations had lived there for tens of thousands of years.',
      'Aboriginal cultures did not disappear. They continue today.',
      'Teaching note: in some Aboriginal communities, showing images or names of people who have died can cause distress. Use trusted, respectful sources.'
    ],
    curriculum: 'Year 5 "History of Australia": a non-European society that provides contrasts with British history.'
  }
});
