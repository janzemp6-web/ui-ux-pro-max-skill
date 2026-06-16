# Fotowerder — verbesserte Website (Konzept)

Eine neu gestaltete, durchanimierte Version der Website von **Fotowerder GmbH / Daniel Werder**
(Architektur-, Interior-, Portrait- und Corporate-Fotografie, Untersiggenthal AG).

## Ansehen

Einfach `index.html` im Browser öffnen — keine Installation, kein Build nötig.

```bash
# z. B. lokaler Server (optional, für saubere Pfade)
cd fotowerder-website
python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Design

- **Stil:** Exaggerated Minimalism (editorial) — übergrosse Typografie, viel Weissraum, hoher Kontrast
- **Farben:** Tinten-Schwarz `#14130f` · warmes Galerie-Weiss `#f5f3ee` · Bronze-Akzent `#b06a3f`
- **Schriften:** Fraunces (Display, editorial Serif) + Inter (Body)
- **Pattern:** Portfolio-Grid (visuell zuerst, Kategorie-Filter, schnelle Ladezeiten)

## Animationen

- Preloader mit Wort-Reveal & Balken
- Hero: zeilenweiser Text-Reveal + Parallax-Bild + Scroll-Cue
- Sticky-Header (transparent → blur), Scroll-Fortschrittsbalken
- Scroll-Reveal (IntersectionObserver, gestaffelt) + Clip-Path-Bildmasken
- Service-Karten mit Hover-Invert, Endlos-Marquee
- Portfolio mit Live-Filter, Hover-Zoom/Overlay und Lightbox (Tastatur: ← → Esc)
- Count-up-Statistiken
- Animiertes Floating-Label-Kontaktformular
- Custom-Cursor (nur Desktop)
- Mobiles Drawer-Menü

## Barrierefreiheit & Performance

- `prefers-reduced-motion` wird respektiert (alle Animationen werden deaktiviert)
- Tastaturnavigation, sichtbare Fokuszustände, semantisches HTML, Alt-Texte
- Lazy-Loading der Bilder, `fetchpriority` fürs Hero-Bild, mobile-first/responsive

## Hinweise

- Die verwendeten Bilder sind Platzhalter (Unsplash) und sollten durch echte
  Fotos von Daniel Werder ersetzt werden.
- Das Kontaktformular nutzt aktuell `mailto:` — für den Produktiveinsatz an ein
  Backend / einen Formulardienst anbinden.
