# b-wave

b-wave is an app concept that makes donating blood simple. Emi, a red blood cell, guides donors through booking, the donation day and the rest period that follows.

b-wave started in 2025 as a university project in a team of five. This repository holds my 2026 redesign, with the download site and a clickable prototype of the iOS app.

| Folder | What it is |
| --- | --- |
| `sito/` | Download site, one responsive page. The layout changes at 820 px |
| `prototipo/` | Interactive prototype of the app. Onboarding, home, after the donation, suspension, learn |
| `index.html` | Entry page that links to both |

## Run it

No build step. Serve the folder with any static server.

```sh
python3 -m http.server 4174
```

Then open `http://localhost:4174`.

## Notes

- The copy is in Italian.
- The site loads the Anton and Jaldi typefaces from Google Fonts.
- The store badges link to the download section of the page, the app is a concept and is not on the stores.
- All data is sample data.

## Author

Paolo Frassato, UI Designer. [paolo.design](https://paolo.design)
