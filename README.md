# Preisrechner Laserreinigung – Laserwerk Franken

Kleine Webseite, auf der Kunden einen unverbindlichen Richtpreis für Laserreinigung
(Entrostung, Entlackung, Reinigung, Graffiti) berechnen und direkt eine Anfrage per E-Mail senden.

- Reines HTML/CSS/JavaScript – kein Server, keine Datenbank, keine externen Dienste
- Schrift (Archivo) liegt lokal im Ordner `fonts/` → keine Verbindung zu Google (DSGVO)
- Design nach Laserwerk-Vorgaben: Tiefschwarz `#201E1D`, Strahl-Rot `#EC3013`

## Logo & Bilder

Im Ordner `logo/` liegen die Corporate-Design-Dateien:

- `lockup-negativ.svg` – Logo für dunkle Hintergründe (Kopf der Seite), Schrift als Pfade
- `lockup-positiv-pfade.svg` – Logo für helle Hintergründe, Schrift als Pfade
- `lockup-positiv.svg`, `signet-*.svg` – Originaldateien
- `og-bild.png` – Vorschaubild, wenn der Link geteilt wird (WhatsApp, Facebook …)
- `icon-192.png` – Icon in groß

Im Hauptordner: `favicon-32.png` und `apple-touch-icon.png` (Handy-Startbildschirm).

## Preise ändern

Alle Preise und Texte stehen in **`config.js`**. Nur diese Datei anpassen.
Preise sind **netto pro m²** als Spanne `[von, bis]`. Faktoren für Material und
Verschmutzung werden multipliziert. Dazu kommen ggf. Anfahrt, Mindestauftrag und MwSt.

**Formel Fläche:** `Fläche × Stückzahl × Preis/m² × Materialfaktor × Verschmutzungsfaktor + Anfahrt`
**Formel Kleinteile:** `Stückpreis × Stückzahl + Anfahrt` (ohne Material-/Verschmutzungsfaktor)

Jeweils mindestens der Mindestauftrag, dann + MwSt., aufgerundet auf 10 €.
Anfahrt in Zonen (Werkstatt / bis 25 km / bis 50 km), siehe `orte` in `config.js`.

Die Preise stammen aus einer internen Stundensatz-Kalkulation (Excel, **nicht** im Repo,
da dieses öffentlich ist).

## Lokal ansehen

`index.html` per Doppelklick im Browser öffnen.

## Offene Punkte

- [x] Preise aus Kalkulation übernommen (Stand 12/2026)
- [ ] Flächenleistungen weiter messen (Entrostung, glatte Entlackung, Reinigung, Graffiti) und Preise nachschärfen
- [ ] Stückpreise für Felge und Kleinteil messen (aktuell geschätzt)
- [x] Echte E-Mail-Adresse in `config.js` eingetragen
- [ ] Links zu Impressum und Datenschutz setzen
- [x] Logo einbauen (Corporate Design, Ordner `logo/`)
