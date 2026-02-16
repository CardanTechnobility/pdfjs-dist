# pdfjs-dist – Cardan fork (struct-tree Lang/Alt)

Fork van veraPDF/pdfjs-dist met uitgebreide Structure Tree support voor CardanPDF Validator.

## Wijzigingen t.o.v. veraPDF

- **Lang**: StructElem.Lang wordt uitgelezen en toegevoegd aan het tree-element
- **Alt/E**: StructElem.Alt of E (expanded form) wordt uitgelezen
- **refStr**: PDF object ref als leesbare string voor de title (bijv. "21R")

Deze attributen leveren volledige `data-lang`, `data-alt`, `title` en `data-mcids` in de Tag Structuur sidebar.

## Build

```bash
npm install
npm run build:worker
```

De worker wordt gebouwd naar `build/pdf.worker.js`.

## Bron

Gebaseerd op [veraPDF/pdfjs-dist](https://github.com/veraPDF/pdfjs-dist) (tag `v2.5.207-taggedPdf-0.1.2`), die ExtendedCatalog al bevat.
