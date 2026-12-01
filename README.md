# HistoryHub

An interactive world history timeline for primary classrooms (Years 1–6), with a knowledge organiser for each period.

## What's in it

- **Overview timeline**: eight world lanes (Cyprus, Britain, Europe, Middle East & North Africa, Africa, Asia, the Americas, Oceania), from the Stone Age to today. It is not to scale, so every period has room for its name.
- **True scale**: the same periods drawn to real time scale, so pupils can see how long things lasted. You can choose how far back to show and zoom in.
- **Colour-coded eras**: Prehistory, Ancient, Medieval, Early modern and Modern. Each era also has its own stripe pattern, so the colours aren't the only clue (helpful for colour-blind pupils).
- **Knowledge organisers** (17 so far): big ideas, key moments, key words, key people, where in the world, daily life, how do we know?, legacy, "at the same time…", discussion questions and teacher notes (misconceptions and curriculum links).
- **Summary cards** for every other period, ready to be turned into full organisers later.
- **Reading level toggle**: *Years 1–3* (shorter, simpler text) or *Years 4–6* (fuller text and historian-style questions).
- **Compare mode**: put two periods side by side (for example Roman Britain and Roman Cyprus), with a true-scale bar showing whether they overlapped.
- **Spot a theme**: highlights every period linked to a theme such as Empires, Trade or Writing.
- **Read aloud** on every section, **Print** for any organiser (A4), and **Full screen** for interactive whiteboards.
- Works on laptops, tablets and phones, in light and dark mode.

## Opening it

No installation is needed. Open `index.html` in a web browser (Chrome, Edge, Safari or Firefox).

To share it with staff, you can host the folder for free with GitHub Pages.

A link that ends in a period's id opens its organiser directly, for example `index.html#roman-cyprus`.

## Adding or editing history

All the content lives in `js/data/`, separate from the code:

| File | What it holds |
| --- | --- |
| `core.js` | Eras (and their colours), world regions, theme tags |
| `periods.js` | Every period on the timeline: name, region, era, start and end years, icon, themes, one-line summary |
| `organisers-britain.js` | Full organisers for Britain |
| `organisers-world.js` | Full organisers for the wider world |
| `organisers-cyprus.js` | Full organisers for Cyprus |

- **Years**: negative numbers are BC and positive numbers are AD. For example, `-3100` is 3100 BC. Use `'today'` for periods that continue now.
- **Adding a period**: add a line to `periods.js`. It appears on the timeline straight away as a summary card.
- **Turning a summary card into a full organiser**: copy an existing organiser, give it the same `id` as the period, and fill it in.
  - Text with an `l` and a `u` version is for Years 1–3 (`l`) and Years 4–6 (`u`).
  - In `moments`, `words` and `people`, a `1` at the end means "show this to Years 1–3 too".

## Full organisers so far

- **Britain**: Stone Age, Bronze Age, Iron Age, Roman Britain, Anglo-Saxons & Scots, Vikings
- **Wider world**: Ancient Sumer, Ancient Egypt, Indus Valley, Shang Dynasty, Ancient Greece, Early Islamic civilisation (Baghdad c. AD 900), Maya, Kingdom of Benin
- **Cyprus**: Stone Age Cyprus, Bronze Age Cyprus (the Copper Island), Roman Cyprus
