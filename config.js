// =====================================================================
//  PREISE & EINSTELLUNGEN – nur diese Datei musst du anpassen.
//  Preise abgeleitet aus der Stundensatz-Kalkulation (Stand 12/2026,
//  Laser-Stundensatz ca. 82 €/h netto). Teilweise noch auf geschätzten
//  Flächenleistungen – nach weiteren Messungen nachschärfen.
//  Alle Beträge sind NETTO in Euro.
// =====================================================================

window.RECHNER_CONFIG = {
  firma: "Laserwerk Franken",
  email: "mail@laserwerk-franken.de",
  telefon: "0176 411 26 732",
  telefonZeiten: "Mo–Fr ab 16 Uhr, Sa ganztägig",
  mwstSatz: 0.19,

  // Leistungen: Preis pro m² als Spanne (von–bis)
  leistungen: [
    { id: "rost",      name: "Entrostung",            info: "Flugrost bis starker Rost",           preisProM2: [40, 80] },
    { id: "lack",      name: "Entlackung",            info: "Lack, Pulverbeschichtung, Farbe",     preisProM2: [70, 205] }, // 205 = gemessen (verziertes Tor)
    { id: "reinigung", name: "Reinigung",             info: "Ruß, Öl, Fett, Verschmutzungen",      preisProM2: [25, 55] },
    { id: "graffiti",  name: "Graffiti-Entfernung",   info: "Farbe auf Stein, Beton, Metall",      preisProM2: [55, 100] },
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
    { name: "Motorradrahmen",  m2: 1.0 },
    { name: "Gartentür",       m2: 1.0 },
    { name: "Gartentor",       m2: 4.0 },
    { name: "Treppengeländer", m2: 6.0 },
  ],

  // Kleinteile: Preis pro Stück (von–bis), unabhängig von der Fläche.
  // Kleine, verwinkelte Teile kosten viel Zeit bei wenig Fläche.
  kleinteile: [
    { id: "deckel", name: "Motorrad-Seitendeckel", info: "innen + außen, bis ca. 30 × 40 cm", preisProStueck: [55, 80] }, // gemessen: 40 min
    { id: "felge",  name: "Felge",                 info: "Pkw oder Motorrad",                preisProStueck: [80, 120] }, // PLATZHALTER – messen
    { id: "klein",  name: "Kleinteil",             info: "bis etwa Handgröße",               preisProStueck: [20, 35] },  // PLATZHALTER – messen
  ],

  // Arbeitsort: Anfahrtspauschale netto (Fahrtkosten + Fahrzeit + Zeltaufbau)
  orte: [
    { id: "werkstatt", name: "In unserer Werkstatt", info: "Du bringst das Teil vorbei",   aufschlag: 0,   vorOrt: false },
    { id: "zone1",     name: "Vor Ort bis 25 km",    info: "Mobiler Einsatz in Franken",   aufschlag: 100, vorOrt: true },
    { id: "zone2",     name: "Vor Ort bis 50 km",    info: "Mobiler Einsatz in Franken",   aufschlag: 170, vorOrt: true },
  ],

  mindestauftrag: 69,  // Netto-Mindestbetrag pro Auftrag (rechnerisch ca. 49 €)
  rundenAuf: 10,       // Ergebnis auf volle 10 € runden
};
