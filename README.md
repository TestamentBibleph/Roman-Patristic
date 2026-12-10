# Roman Patristics (version 1)

The Latin Fathers in Latin and English, side by side. A static website in the style of a legal or scholarly portal: a contents tree on the left, the text in the page, a search engine, and no pop-up windows. Catholic symbols (the Chi-Rho, crosses and an *Ad maiorem Dei gloriam* footer) decorate the pages.

## What is in it
- **3 groups** that follow your volumes: Foundational Latin Fathers (3 volumes), Orthodox Latin Fathers (3 volumes), and Orthodox Latin Fathers: Addenda (12 files).
- **28 authors** from Minucius Felix to Paschasius Radbertus, **119 works**, about **18,800 divisions** (chapters, letters, homilies, paragraphs), roughly 4.6 million English words and 3.0 million Latin words.
- Every work follows one plan: author → work → book or section → numbered division. In each division the English and the Latin sit side by side.

## How to use it
- **Tree on the left:** group → author → work → book or section. Click an author to read the biography you wrote.
- **Language buttons** (English / Both / Latin) switch the view. Each division has its own link (for example `#/w/tertullian-praxeas/…/d12`).
- **Search:** one box searches Latin and English together, in all texts, one group, or one work. Accents are ignored, u/v and i/j count as the same letter, all words must appear in the same division, `"quotation marks"` find a phrase and `word*` matches any ending. Results open at the division with the words highlighted.
- Also: text size buttons, day/night theme, "Source markers" (shows the Migne column numbers kept from the Latin, such as 0755A), print any section, `/` to jump to the search box.

## Start a fresh GitHub site
1. Create a **new public repository** named `roman-patristics` (or `YOUR-USERNAME.github.io`).
2. Unzip this package. In the repository choose **Add file → Upload files** and drag in everything inside the `roman-patristics` folder (`index.html`, `README.md`, `LICENSES.md`, `REPORT.tsv` and the `data`, `fonts` and `tools` folders). The package has about 60 files; if the browser stops you, upload `data/texts` and `data/search` in separate batches.
3. **Settings → Pages → Deploy from a branch → main → / (root) → Save.** After 1-2 minutes the site is at `https://YOUR-USERNAME.github.io/roman-patristics/`.

Opening `index.html` directly from your computer will not work (browsers block loading the data files). Use GitHub Pages, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## How the text was prepared
- **Cleaning:** odd and doubled spaces and spacing before punctuation were fixed; about 3,600 stray footnote numbers left glued to English words (such as "Rome6") were removed, because the notes themselves are not in the files; Migne column numbers were kept as hidden source markers; the order and wording of your text were not changed.
- **Structure:** the 18 files had no heading styles, so the structure was rebuilt from the text. Authors and works were fixed from the headings (see `tools` and `REPORT.tsv`), then chapters, books, letters and homilies were found from markers such as CHAPTER / CAPUT, BOOK / LIBER, EPISTLE / EPISTOLA. Each English division is matched with its Latin one by number, or, where there are no numbers, by the order of the paragraphs.
- **Biographies:** the author notes are kept as you wrote them, with short lines turned into headings.

## Known limits (please read)
- **Matching is automatic and not perfect.** `REPORT.tsv` lists every work with its number of divisions and the share that have both languages. Six works are marked "review pairing", and four have English only (no Latin in the file). Some divisions may be matched or numbered wrongly.
- **Some work titles were supplied by me** from the headings and from what each file contains (for example "Selected Writings" for an untitled work after a biography). Check the titles.
- **Untitled and merged material:** text before the first chapter of a work is shown as "Preliminary matter". Works with no chapter markers are divided into numbered paragraphs.
- **Small glitches remain from the source files,** for example a word run into the next one after a drop capital ("Howeverabsorbing").
- **Dates under the author names** are approximate and were added by me.
- **Rights:** see `LICENSES.md`.

## Data format
- `data/site.json` (groups and authors with biographies), `data/works.json` (works, titles and the list of sections), `data/texts/c1.json`, `c2.json` … (the text, about 1.3 MB each). Each section is a list of divisions `{"n":"Chapter 3","t":"English title","tl":"Latin title","en":[blocks],"la":[blocks]}`. Block kinds: `p` paragraph, `h` heading, `q` quotation, `pl` source marker.
- `data/index.json` and `data/search/<group>.json` are **generated** by `node tools/build-index.mjs` (Node 18 or newer). Rebuild them after any change to the text.

## Adding or changing texts
Easiest: give Claude the zip and the new or corrected file, and upload the new zip it returns.
