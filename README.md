# Yoga-Universe

Homepage von Yoga-Universe – Yoga und Entspannung mit Karin Stieglitz-Klug.

Die Seite ist reines HTML, CSS und ein wenig JavaScript (Ordner `site/`), ohne Build-Schritt, ohne Cookies und ohne
externe Inhalte. Jeder Push auf `main` wird per GitHub Actions (`.github/workflows/pages.yml`) auf GitHub Pages
veröffentlicht.

## Noch zu ergänzen

In `site/index.html` sind folgende Stellen mit `[... ergänzen]` markiert:

- **Kontakt**: E-Mail, Telefon, Adresse des Yogaraums (beim Ausfüllen `class="offen"` entfernen, Beispiel steht im Kommentar darüber)
- **Impressum**: Anschrift und E-Mail (in Österreich Pflicht)
- **Kurse**: Die Zeiten im Wochenplan sind Beispiele

## Aufbau

| Datei | Inhalt |
| --- | --- |
| `site/index.html` | Texte und Figuren (als SVG am Seitenanfang) |
| `site/styles.css` | Gestaltung, Farben ganz oben unter `:root` |
| `site/main.js` | Menü und Sonnengruß |
| `site/bilder/` | Porträt, Vorschaubild zum Teilen, App-Symbol |
| `site/fonts/` | Schrift Anek (Ek Type, SIL Open Font License) |

**Neuer Kurs:** In der Liste `woche` ein `<li>` kopieren und den Himmel zur Tageszeit wählen: `himmel-morgen`,
`himmel-abend` oder `himmel-nacht` (die Nacht enthält zusätzlich das Mond-SVG).

**Sonnengruß:** Reihenfolge, Namen und Atmung (`ein`, `aus`, `halt`) stehen in der Liste `rad`. Das Tempo ist `DAUER` in `main.js`.

## Lokal ansehen

```sh
python3 -m http.server -d site 8000
```
