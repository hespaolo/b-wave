# b-wave

b-wave is an app concept that makes donating blood simple. Emi, a red blood cell, guides donors through booking, the donation day and the rest period that follows.

b-wave started in 2025 as a university project in a team of five. This repository holds my 2026 redesign, with the download site and a clickable prototype of the iOS app.

**Live demo:** [b-wave-site-v2.onrender.com](https://b-wave-site-v2.onrender.com)

![The b-wave download site, hero section](docs/b-wave-site.jpg)

![The b-wave app prototype inside an iPhone frame, with shortcuts to each flow](docs/b-wave-prototype.jpg)

## What is inside

| Folder | What it is |
| --- | --- |
| `sito/` | Download site, one responsive page. The layout changes at 820 px |
| `prototipo/` | Interactive prototype of the app. Onboarding, home, after the donation, suspension, learn |
| `i18n/` | English dictionaries, the script that swaps the language at runtime and the style of the language switch |
| `index.html` | Entry page that links to both |

## What I did

- Designed and built the download site as a single responsive page, in Italian and English.
- Rebuilt the app as a prototype that runs in the browser, shown inside an iPhone frame with buttons that jump to each flow.

## Run it

No build step. Serve the folder with any static server.

```sh
python3 -m http.server 4174
```

Then open `http://localhost:4174`.

## Notes

- Italian and English. The pages are written in Italian and the English text is swapped in at runtime, so the language switch in the top right corner works without a reload. Add `?lang=en` or `?lang=it` to the address to open a page in one language.
- The site loads the Anton and Jaldi typefaces from Google Fonts.
- The store badges link to the download section of the page, the app is a concept and is not on the stores.
- All data is sample data.

## Author

Paolo Frassato, UI Designer. [paolo.design](https://paolo.design)
