# HistoryHub

An interactive world history timeline for primary classrooms (Years 1–6), with a knowledge organiser for each period.

## What's in it

When HistoryHub opens, a **This day in history** card (top right) shows an event from today's date, or the next one coming up, with a button to see it on the map. Pupils or teachers then choose a timeline:

- **Lower Primary (Years 1–3)**: the same timeline, simplified to the whole Cyprus row (the same as Upper Primary) plus the Years 1–3 topics (Stone Age, Bronze Age, Iron Age, Ancient Egypt, Romans, Pompeii, Vikings, Normans, Pirates, Victorians, Past and present, Journey into space), with the Years 1–3 reading level.
- **Upper Primary (Years 4–6)**: the full world timeline, with the Years 4–6 reading level.
- **Secondary (Years 7–9)**: the full Upper Primary timeline, plus five in-depth Cyprus knowledge organisers (Kingdom of Cyprus, Venetian, Ottoman and British Cyprus, and the Republic and the Cyprus Problem). These are based on the secondary History booklet *A History of Cyprus: From the Franks to Independence and Occupation*, and include pictures from it. Cards with a Secondary organiser show a purple "7–9" badge.

The **Change** button in the header goes back to the choice. Links can also open a timeline directly: `index.html#lower` or `index.html#upper`.

- **Kings & Queens**: every monarch from Alfred the Great (871) to King Charles III. It opens with a short **Before England** story map: the Anglo-Saxon kingdoms around 800, the Viking raids and Great Army (793–865), the Danelaw (878) and the first kingdom of England (927). You step through it with Next, and Viking ships sail in. Below that is a vertical timeline, coloured for each royal house. As you scroll, the line grows down the page like dripping water and each monarch pops up when it arrives, as a small round portrait (or a crown) on the line with a box beside it. Each box shows name and nickname, reign dates and length, how they were related to the monarch before, what they are famous for and a **Horrible history!** fact. Every monarch has a short fact file. Twelve key monarchs (Alfred, Athelstan, Cnut, William I, Richard I, John, Richard III, Henry VIII, Elizabeth I, Charles I, Victoria and Elizabeth II) have a full fact file: how they became king or queen, key events, famous for, how the reign ended, a family snapshot and an **interview** with prepared questions and answers (no AI and no logins). A child-friendly chart at the end shows how each reign ended.

- **Explore the Map**: a world map you can drag and zoom with a time slider along the bottom. Drag the slider (or press ▶ Play) to travel through time. Icons pop up where each period happened, and clicking one opens its knowledge organiser. It shows every period and area, as on Upper Primary. **Shaded areas** show how far empires and kingdoms stretched at the chosen date (for example the Roman Empire growing and shrinking), with a switch to turn them off. These outlines are simplified and approximate.

The full timeline includes:

- **Overview timeline**: eight world lanes (Cyprus, Britain, Europe, Middle East & North Africa, Africa, Asia, the Americas, Oceania), from the Stone Age to today. It is not to scale, so every period has room for its name.
- **True scale**: the same periods drawn to real time scale, so pupils can see how long things lasted. You can choose how far back to show and zoom in.
- **Dates use BCE / CE** (Before the Common Era / Common Era), which are neutral for an international school. A bold **Year 1** line marks where the count changes, and a **Why Year 1?** button explains it simply, for all beliefs.
- **Lower Primary ruler**: the top of the Lower Primary timeline counts back in "years ago" (100, 1,000, 5,000, 10,000 years ago) instead of dates, while the cards keep their real dates.
- **Colour-coded eras**: Prehistory, Ancient, Medieval, Early modern and Modern. Each era also has its own stripe pattern, so the colours aren't the only clue (helpful for colour-blind pupils).
- **Knowledge organisers** (28 so far), each with an illustrated header scene and a map: big ideas, key moments, key words, famous people, where in the world, daily life, how do we know?, legacy, "at the same time…", discussion questions and teacher notes (misconceptions and curriculum links).
- **Summary cards** for every other period, each with a map, ready to be turned into full organisers later.
- **Maps** in every "Where in the world?" section, with labelled places and a small world map showing where the area is. Map outlines come from Natural Earth (public domain).
- **Reading level toggle**: *Years 1–3* (shorter, simpler text) or *Years 4–6* (fuller text and historian-style questions).
- **Compare mode**: put two periods side by side (for example Roman Britain and Roman Cyprus), with a true-scale bar showing whether they overlapped.
- **Spot a theme**: highlights every period linked to a theme such as Empires, Trade or Writing.
- **Read aloud** on every section, **Print** for any organiser (A4), and **Full screen** for interactive whiteboards.
- Works on laptops, tablets and phones, in light and dark mode.

## Opening it

No installation is needed. Open `index.html` in a web browser (Chrome, Edge, Safari or Firefox). Fonts load from Google Fonts when online; everything else works offline.

It is published with GitHub Pages at **https://edtechgenius.github.io/HistoryHub/** (it updates a minute or two after changes are merged into `main`).

A link that ends in a period's id opens its organiser directly, for example `index.html#roman-cyprus`.

## Adding or editing history

All the content lives in `js/data/`, separate from the code:

| File | What it holds |
| --- | --- |
| `curriculum.js` | Which periods appear on the Lower Primary timeline (and any simpler names for younger pupils) |
| `core.js` | Eras (and their colours), world regions, theme tags |
| `periods.js` | Every period on the timeline: name, region, era, start and end years, icon, themes, one-line summary |
| `organisers-britain.js` | Full organisers for Britain up to 1066 |
| `organisers-britain-1066.js` | Full organisers for Britain after 1066 |
| `organisers-world.js` | Full organisers for the wider world |
| `organisers-cyprus.js` | Full organisers for Cyprus |
| `organisers-secondary-cyprus.js` | Secondary-only Cyprus organisers (1192 to today), based on the secondary History booklet |
| `organisers-topics.js` | Pompeii, Castles & Crusaders, Pirates, Past and present, Journey into space, History of Australia |
| `events.js` | Curriculum events (for example the Battle of Hastings or Cyprus's independence): title, year, optional month and day, place on the map, linked period and a short description. Events with a month and day can appear in This day in history. |
| `areas.js` | Simplified shaded areas for Explore the Map: which period, the years shown, and the outline points |
| `monarchs.js` | Kings & Queens: royal houses (names, dates and colours) and every monarch. A monarch with `full: true` also has the full fact file and interview. |
| `monarch-portraits.js` | Which monarchs have a portrait in `images/monarchs/`, with each portrait's artist and licence |
| `places.js` | Map areas and labelled places for each period. The first place listed is where the period's icon appears on Explore the Map. |

- **Changing the Lower Primary topics**: edit `curriculum.js`. Add or remove a period id, and optionally give it a simpler name.
- **Hiding a period from Upper Primary**: add `lowerOnly: true` to it in `periods.js` (used for "Past and present").
- **Years**: negative numbers are BC and positive numbers are AD. For example, `-3100` is 3100 BC. Use `'today'` for periods that continue now.
- **Adding a period**: add a line to `periods.js`. It appears on the timeline straight away as a summary card.
- **Changing a map**: edit the period's entry in `places.js`. The box is the area shown, as west, south, east and north in degrees. Each pin is longitude, latitude and a label; add `'l'` to put the label on the left, or `'t'` for text only, such as a river or sea.
- **Turning a summary card into a full organiser**: copy an existing organiser, give it the same `id` as the period, and fill it in.
  - Text with an `l` and a `u` version is for Years 1–3 (`l`) and Years 4–6 (`u`).
  - In `moments`, `words` and `people`, a `1` at the end means "show this to Years 1–3 too".

## Full organisers so far

- **Britain**: Stone Age, Bronze Age, Iron Age, Roman Britain, Anglo-Saxons & Scots, Vikings, Normans, Tudors, Victorians, First World War, Second World War
- **Wider world**: Ancient Sumer, Ancient Egypt, Indus Valley, Shang Dynasty, Ancient Greece, Early Islamic civilisation (Baghdad c. AD 900), Maya, Kingdom of Benin
- **Cyprus**: Stone Age Cyprus, Bronze Age Cyprus (the Copper Island), Roman Cyprus, Castles & Crusaders (Lusignan Cyprus)
- **School topics**: Pompeii and Vesuvius, Pirates, Past and present, Journey into space, History of Australia

Famous people appear in each organiser’s "Famous people" section (for example, Florence Nightingale and Mary Seacole in Victorians, and Yuri Gagarin, Valentina Tereshkova and Neil Armstrong in Journey into space).

## Photo credits

The start screen photos come from Wikimedia Commons:

- [Pyramids of Giza](https://commons.wikimedia.org/wiki/File:All_Gizah_Pyramids.jpg) by Ricardo Liberato, licensed under CC BY-SA 2.0.
- [Lascaux II cave painting replica](https://commons.wikimedia.org/wiki/File:Lascaux_II.jpg) by Jack Versloot, licensed under CC BY 2.0.
- [Othello Tower, Famagusta](https://commons.wikimedia.org/wiki/File:Famagusta_01-2017_img26_city_walls_Othello_Tower.jpg) by A.Savin, licensed under the Free Art License.
- [Portrait of Henry VIII](https://commons.wikimedia.org/wiki/File:Hans_Holbein,_the_Younger,_Around_1497-1543_-_Portrait_of_Henry_VIII_of_England_-_Google_Art_Project.jpg) by Hans Holbein the Younger, public domain.
- [World map, 1570](https://commons.wikimedia.org/wiki/File:OrteliusWorldMap1570.jpg) by Abraham Ortelius, public domain.

The Secondary Cyprus organisers also include pictures from the secondary History booklet (`images/booklet/`). Only the department's own diagrams and historic, public-domain pictures (old maps, portraits, engravings and 19th-century prints) are used. Photos and illustrations from stock-photo or news websites are left out, because they may not be reused online.

The Kings & Queens portraits (`images/monarchs/`) also come from Wikimedia Commons. They are all public domain or under a Creative Commons licence, and each fact file names the artist and licence. Many early portraits were painted long after the monarch died, so they show what later artists imagined.

The credits are also shown on the start screen. Please keep them there if the photos are used.
