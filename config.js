// =====================================================================
//  PREISE & EINSTELLUNGEN – nur diese Datei musst du anpassen.
//  ACHTUNG: Alle Preise sind PLATZHALTER und noch nicht geprüft!
//  Alle Beträge sind NETTO in Euro.
// =====================================================================

window.RECHNER_CONFIG = {
  firma: "Laserwerk Franken",
  email: "anfrage@example.de", // TODO: echte Adresse für Anfragen eintragen
  telefon: "",                 // optional, z. B. "+49 911 123456"
  mwstSatz: 0.19,

  // Leistungen: Preis pro m² als Spanne (von–bis)
  leistungen: [
    { id: "rost",      name: "Entrostung",            info: "Flugrost bis starker Rost",           preisProM2: [60, 90] },
    { id: "lack",      name: "Entlackung",            info: "Lack, Pulverbeschichtung, Farbe",     preisProM2: [80, 130] },
    { id: "reinigung", name: "Reinigung",             info: "Ruß, Öl, Fett, Verschmutzungen",      preisProM2: [40, 70] },
    { id: "graffiti",  name: "Graffiti-Entfernung",   info: "Farbe auf Stein, Beton, Metall",      preisProM2: [70, 110] },
  ],

  // Material: Faktor auf den Preis (1.0 = normal)
  materialien: [
    { id: "stahl",  name: "Stahl / Eisen",            faktor: 1.0 },
    { id: "alu",    name: "Aluminium / Edelstahl",    faktor: 1.1 },
    { id: "stein",  name: "Stein / Beton",            faktor: 1.2 },
    { id: "holz",   name: "Holz",                     faktor: 1.3 },
    { id: "andere", name: "Sonstiges / weiß nicht",   faktor: 1.2 },
  ],

  // Verschmutzungsgrad: Faktor auf den Preis
  grade: [
    { id: "leicht", name: "Leicht",  info: "dünne Schicht, Flugrost",         faktor: 0.8 },
    { id: "mittel", name: "Mittel",  info: "deutlich sichtbar, eine Schicht", faktor: 1.0 },
    { id: "stark",  name: "Stark",   info: "dick, mehrlagig, verkrustet",     faktor: 1.5 },
  ],

  // Schnellauswahl für die Größe (Fläche pro Stück in m²)
  beispiele: [
    { name: "Kleinteil",       m2: 0.1 },
    { name: "Felge",           m2: 0.3 },
    { name: "Motorradrahmen",  m2: 1.0 },
    { name: "Gartentor",       m2: 4.0 },
    { name: "Treppengeländer", m2: 6.0 },
  ],

  werkstatt: { name: "In unserer Werkstatt", info: "Du bringst das Teil vorbei", aufschlag: 0 },
  vorOrt:    { name: "Bei dir vor Ort",      info: "Mobiler Einsatz in Franken", aufschlag: 89 },

  mindestauftrag: 79,  // Netto-Mindestbetrag pro Auftrag
  rundenAuf: 10,       // Ergebnis auf volle 10 € runden
};
