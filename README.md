# Dr. José Jesús Macías Duvignau

Static site hosted on GitHub Pages at https://drjesusmacias.com/.

- Spanish: `index.html` (source for the shared layout and professional information).
- English: `en/index.html`, generated from the Spanish page and `translations/en.json`.
- After changing Spanish content, layout or credentials, run `node scripts/build-en.mjs` and commit both pages. New visible copy must have a translation or be explicitly listed as an unchanged proper name in the generator.
- Preview locally with a static HTTP server from the repository root; check `/` and `/en/`.

The advertising notice folio has not been supplied. When available, replace `Pendiente de folio` in `index.html` with the exact folio from the receipt, add that value to the generator's unchanged values, and regenerate English. Keep the literal label `Aviso de Publicidad COFEPRIS:` in both languages.
