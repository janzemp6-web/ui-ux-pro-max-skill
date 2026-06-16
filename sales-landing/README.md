# Aurum Studio – Verkaufs-Landingpage für Websites

Eine moderne, voll responsive Landingpage, die dafür gemacht ist, **Website-Dienstleistungen zu verkaufen** (Webdesign-Agentur / Freelancer).

## Vorschau

Einfach `index.html` im Browser öffnen – keine Abhängigkeiten, keine Build-Schritte.

```bash
# z. B. mit einem lokalen Server
python3 -m http.server -d sales-landing 8080
# dann http://localhost:8080 öffnen
```

## Aufbau der Seite

1. **Hero** – klare Botschaft + ein primärer CTA + Browser-Mockup
2. **Vertrauens-Logos** – Social Proof direkt unter dem Fold
3. **Leistungen** – 6 Service-Karten
4. **Ablauf** – 4-Schritte-Prozess
5. **Preise** – 3 Festpreis-Pakete (Starter / Business / Premium)
6. **Referenzen** – Kundenstimmen mit Sternebewertung
7. **FAQ** – aufklappbare Fragen
8. **Kontakt-CTA** – Lead-Formular mit Inline-Validierung
9. **Footer**

## Design

- **Stil:** Dark-Premium mit lebendigem Verlaufs-Akzent (Indigo → Violett → Cyan)
- **Schriften:** Sora (Headlines) + Inter (Fließtext), via Google Fonts
- **Technik:** reines HTML + CSS + Vanilla JS, eine einzige Datei
- **Barrierefreiheit:** sichtbare Focus-States, `prefers-reduced-motion`, semantische Labels, Touch-Targets ≥ 48px
- **Responsive:** optimiert für 375 / 768 / 1024 / 1440 px

## Anpassen

- **Marke/Texte:** direkt in `index.html` ändern (Name „Aurum Studio", Preise, Pakete, Kontaktdaten)
- **Farben:** zentral über die CSS-Variablen in `:root` (z. B. `--grad`, `--indigo`, `--cyan`)
- **Formular:** sendet aktuell nur eine Demo-Bestätigung. Für echten Versand `action`/Endpoint (z. B. Formspree, eigenes Backend) im `<form>` ergänzen.
