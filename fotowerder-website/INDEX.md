# Fotowerder — Index & Dokumentation

Übersicht über das Redesign der Webseite von **Fotowerder GmbH**
(Daniel Werder · Immobilien-, Architektur- & Portraitfotografie · Untersiggenthal).

> Erstellt mit dem **UI/UX Pro Max** Design-Intelligence-Skill.
> Branch: `claude/fotowerder-website-improvements-23r75y`

---

## 1. Dateien

| Datei | Zweck |
|-------|-------|
| [`index.html`](index.html) | One-Pager (Deutsch) – gesamtes Markup |
| [`assets/styles.css`](assets/styles.css) | Design-System & Layout (Dark, editorial) |
| [`assets/main.js`](assets/main.js) | Animationen & Interaktionen (Vanilla JS) |
| [`README.md`](README.md) | Kurzanleitung & Setup |
| `INDEX.md` | Dieses Dokument |

**Vorschau:** `index.html` im Browser öffnen — oder lokal:
```bash
cd fotowerder-website && python3 -m http.server 8000   # → http://localhost:8000
```

---

## 2. Seitenstruktur (Sprungmarken)

| # | Abschnitt | Anker | Inhalt |
|---|-----------|-------|--------|
| 1 | Hero | `#hero` | Claim „Räume, die verkaufen.", Haupt-CTAs |
| 2 | Marquee | – | Laufband der Leistungen |
| 3 | Statistik | – | Seit 2013 · 500+ Liegenschaften · 3–4 Werktage · 100 % Nutzungsrechte |
| 4 | Leistungen | `#leistungen` | Immobilien · Architektur/Drohne · Bildbearbeitung · Portrait |
| 5 | Portfolio | `#portfolio` | Galerie (Platzhalterbilder) |
| 6 | Bildbearbeitung | `#bearbeitung` | Interaktiver Vorher/Nachher-Slider |
| 7 | Über mich | `#ueber` | Story: 17 J. Gastronomie → seit 2013 Fotograf |
| 8 | Preise | `#preise` | 3 Pakete: Portrait · Immobilien · Bildbearbeitung |
| 9 | Kontakt | `#kontakt` | Formular + Atelier-/Studio-Angaben |
| – | Footer | – | Copyright, „Nach oben" |

---

## 3. Design-System

| Token | Wert | Verwendung |
|-------|------|-----------|
| `--bg` | `#0c0b0a` | Haupt-Hintergrund (Anthrazit) |
| `--surface` | `#1b1815` | Karten / Flächen |
| `--text` | `#f3efe9` | Fliesstext (Kontrast ≥ 4.5:1) |
| `--muted` | `#a8a097` | Sekundärtext |
| `--gold` | `#c8a96a` | Akzent / CTAs / Hervorhebungen |
| Display-Font | **Fraunces** (Serif) | Überschriften |
| Body-Font | **Inter** (Sans) | Fliesstext |

**Stil:** Editorial / „Exaggerated Minimalism" — Bilder im Fokus, viel
Negativraum, grosse Display-Typografie, warmer Gold-Akzent auf Dunkel.

---

## 4. Inhalte & Preise (Quelle: öffentliche Angaben fotowerder.ch)

| Leistung | Preis |
|----------|-------|
| Immobilien-Fotodokumentation | ab **CHF 890.–** |
| Portrait-Shooting (10 Min.) | ab **CHF 160.–** |
| Beauty-Retusche | CHF 35 / Bild |
| Objekte entfernen | CHF 25 – 39 / Bild |
| Virtuelles Möblieren | CHF 95 / Bild |
| Virtuell möblieren + renovieren | CHF 250 – 490 / Bild |
| Reisekosten | CHF 0.80 / km ab Untersiggenthal + Parkgebühren |

Alle Preise inkl. MwSt. & uneingeschränkter Nutzungsrechte · Lieferung meist
3–4 Werktage · Foto-Termine werktags 17:30–18:30 · Studio Gebenstorf.

**Kontakt:** Fotowerder GmbH · Höhenweg 71 · 5417 Untersiggenthal.

---

## 5. Animationen

| Effekt | Wo | Technik |
|--------|----|---------|
| Hero-Headline läuft ein | Hero | CSS-Keyframes (Zeilen-Masken) |
| Parallax | Hero-Bild | `requestAnimationFrame` + `transform` |
| Scroll-Reveal (gestaffelt) | alle Sektionen | `IntersectionObserver` |
| Sticky-Nav + Schrumpfen | Navigation | Scroll-Klasse |
| Scroll-Fortschrittsbalken | oben | Scroll-Höhe |
| Hochzählende Zähler | Statistik | `IntersectionObserver` + Easing |
| Hover-Zoom | Galerie/Karten | CSS `transform`/`transition` |
| Laufband | Marquee | CSS-Animation |
| Vorher/Nachher-Slider | Bildbearbeitung | Pointer-/Touch-/Tastatur-Events |

> **Barrierefreiheit:** `prefers-reduced-motion` wird respektiert — alle
> Bewegungen werden dann reduziert/deaktiviert. Nur `transform`/`opacity`
> animiert (kein Layout-Shift). Fokus-Ringe, Alt-Texte, Tastaturbedienung.

---

## 6. Offene Punkte (To-do)

- [ ] **Bilder ersetzen:** Galerie + Portrait sind Unsplash-Platzhalter → eigene Aufnahmen einsetzen.
- [ ] **Kontaktformular anbinden:** validiert clientseitig; für echten Versand
      Dienst (Formspree o. ä.) oder Mail-Skript einbinden — Stelle markiert in `main.js`.
- [ ] **Echte Texte** der Unterseiten (Architektur, Corporate, Bearbeitung) einarbeiten.
- [ ] **Impressum / Datenschutz** (rechtlich für CH-GmbH nötig) ergänzen.
- [ ] Optional: helles Theme als Alternative.

---

## 7. Qualität (geprüft)

- ✅ HTML valide, alle Tags geschlossen (392 Zeilen)
- ✅ JavaScript syntaktisch geprüft (`node --check`)
- ✅ Responsive: 1440 / 1024 / 768 / 375 px + Mobile-Menü
- ✅ Kontrast & Fokuszustände, semantische Struktur, `aria`-Attribute
