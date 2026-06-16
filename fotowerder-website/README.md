# Fotowerder — Webseite (Redesign)

Modernes, animiertes Redesign der Webseite von **Fotowerder GmbH** (Daniel Werder),
Immobilien-, Architektur- und Portraitfotografie aus Untersiggenthal.

Erstellt mit dem **UI/UX Pro Max** Design-Intelligence-Skill.

## Vorschau

Einfach `index.html` im Browser öffnen – keine Build-Schritte, keine Abhängigkeiten.

```bash
# optional ein lokaler Server
cd fotowerder-website
python3 -m http.server 8000   # → http://localhost:8000
```

## Struktur

```
fotowerder-website/
├── index.html          # One-Pager (DE): Hero, Leistungen, Portfolio,
│                       #   Bildbearbeitung (Vorher/Nachher), Über mich,
│                       #   Preise, Kontakt
└── assets/
    ├── styles.css      # Design-System (Editorial / cinematic, Dark)
    └── main.js         # Animationen & Interaktionen (Vanilla JS)
```

## Design-Entscheidungen

- **Stil:** Editorial / „Exaggerated Minimalism" – das Bildmaterial steht im
  Mittelpunkt, viel Negativraum, grosse Display-Typografie.
- **Typografie:** Fraunces (Display, Serif) + Inter (Body).
- **Farben:** Tiefes Anthrazit `#0c0b0a` mit warmem Gold-Akzent `#c8a96a`.
- **Inhalte:** Echte Leistungen & Preise (Stand öffentlicher Angaben):
  Immobilienfotografie ab CHF 890, Portrait ab CHF 160, virtuelles Möblieren
  CHF 95/Bild, Objekte entfernen ab CHF 25, virtuell renovieren CHF 250–490.

## Animationen

- Scroll-Reveal (IntersectionObserver, gestaffelt)
- Parallax im Hero, einlaufende Hero-Headline (Zeilen-Masken)
- Sticky-Navigation mit Schrumpf-Effekt + Scroll-Fortschrittsbalken
- Hochzählende Statistik-Zähler
- Interaktiver **Vorher/Nachher-Slider** (Maus, Touch, Tastatur)
- Hover-Zoom in der Galerie, Karten-Hover, Lauftext-Marquee
- **`prefers-reduced-motion`** wird respektiert (alle Bewegungen werden reduziert)

## Hinweise

- Die Galerie- und Portraitbilder sind **Platzhalter** (Unsplash) und sollten
  durch eigene Aufnahmen von Daniel Werder ersetzt werden.
- Das Kontaktformular validiert clientseitig; für den echten Versand muss ein
  Backend / Formular-Dienst (z. B. Formspree, eigenes Mail-Skript) angebunden
  werden — markiert in `main.js`.
