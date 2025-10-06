# Vejledninger og kategorier

Alt indhold (kategorier + guides) defineres i:  
`src/data/guides.ts`

- `guides` = selve vejledningerne (titel, summary, steps, video osv.).

---

## Videoer

- Læg filer i `public/` mappen (fx `public/videos/intro.mp4`).
- Angiv stien i `guides.ts` som `./videos/intro.mp4`.
- Browseren henter dem automatisk fra buildet.

---

## Build & deploy

For at bygge den færdige løsning:

```bash
npm run build
```
