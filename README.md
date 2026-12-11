# Preisrechner Laserreinigung – Laserwerk Franken

Kleine Webseite, auf der Kunden einen unverbindlichen Richtpreis für Laserreinigung
(Entrostung, Entlackung, Reinigung, Graffiti) berechnen und direkt eine Anfrage per E-Mail senden.

- Reines HTML/CSS/JavaScript – kein Server, keine Datenbank, keine externen Dienste
- Schrift (Archivo) liegt lokal im Ordner `fonts/` → keine Verbindung zu Google (DSGVO)
- Design nach Laserwerk-Vorgaben: Tiefschwarz `#201E1D`, Strahl-Rot `#EC3013`

## Preise ändern

Alle Preise und Texte stehen in **`config.js`**. Nur diese Datei anpassen.
Preise sind **netto pro m²** als Spanne `[von, bis]`. Faktoren für Material und
Verschmutzung werden multipliziert. Dazu kommen ggf. Anfahrt, Mindestauftrag und MwSt.

**Formel:** `Fläche × Stückzahl × Preis/m² × Materialfaktor × Verschmutzungsfaktor + Anfahrt`,
mindestens der Mindestauftrag, dann + MwSt., aufgerundet auf 10 €.

## Lokal ansehen

`index.html` per Doppelklick im Browser öffnen.

## Offene Punkte

- [ ] Echte Preise in `config.js` eintragen (aktuell Platzhalter!)
- [ ] Echte E-Mail-Adresse in `config.js` eintragen
- [ ] Links zu Impressum und Datenschutz setzen
- [ ] Logo einbauen
