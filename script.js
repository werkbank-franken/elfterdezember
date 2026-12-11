(function () {
  "use strict";
  const C = window.RECHNER_CONFIG;
  const $ = (id) => document.getElementById(id);
  const eur = (n) => n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const zahl = (n) => n.toLocaleString("de-DE", { maximumFractionDigits: 2 });

  const orte = C.orte;

  // ---------- Auswahl-Elemente aufbauen ----------
  function kacheln(container, name, items, beschreibung) {
    container.innerHTML = items.map((it, i) => `
      <label class="kachel">
        <input type="radio" name="${name}" value="${it.id}" ${i === 0 ? "checked" : ""}>
        <span><strong>${it.name}</strong><small>${beschreibung(it)}</small></span>
      </label>`).join("");
  }
  function chips(container, name, items, startIndex) {
    container.innerHTML = items.map((it, i) => `
      <label class="chip">
        <input type="radio" name="${name}" value="${it.id}" ${i === startIndex ? "checked" : ""}>
        <span>${it.name}</span>
      </label>`).join("");
  }

  kacheln($("leistungen"), "leistung", C.leistungen, (l) => l.info);
  chips($("materialien"), "material", C.materialien, 0);
  kacheln($("grade"), "grad", C.grade, (g) => g.info);
  kacheln($("kleinteile"), "kleinteil", C.kleinteile, (k) => `${k.info} · ${eur(k.preisProStueck[0])}–${eur(k.preisProStueck[1])} netto/Stk.`);
  kacheln($("orte"), "ort", orte, (o) => o.info + (o.aufschlag ? ` · Anfahrt ${eur(o.aufschlag)} netto` : ""));
  $("orte").classList.toggle("drei", orte.length === 3);
  $("orte").classList.toggle("zwei", orte.length !== 3);
  // Standard: mittlere Verschmutzung
  const mittel = document.querySelector('input[name="grad"][value="mittel"]');
  if (mittel) mittel.checked = true;

  $("beispiele").innerHTML = C.beispiele.map((b) =>
    `<button type="button" class="chip-knopf" data-m2="${b.m2}">${b.name} <small>~${zahl(b.m2)} m²</small></button>`
  ).join("");
  $("beispiele").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-m2]");
    if (!btn) return;
    $("flaeche").value = btn.dataset.m2;
    document.querySelectorAll(".chip-knopf").forEach((b) => b.classList.toggle("aktiv", b === btn));
    berechne();
  });
  $("flaeche").addEventListener("input", () =>
    document.querySelectorAll(".chip-knopf").forEach((b) => b.classList.remove("aktiv")));

  $("firma").textContent = "© " + new Date().getFullYear() + " " + C.firma;
  if (C.telefon) {
    $("telefonLink").textContent = C.telefon;
    $("telefonLink").href = "tel:" + C.telefon.replace(/\s/g, "").replace(/^0/, "+49");
    if (C.telefonZeiten) $("telefonZeiten").textContent = ` (${C.telefonZeiten})`;
    $("telefonHinweis").hidden = false;
  }

  // ---------- Berechnung ----------
  const wahl = (name, liste) => {
    const v = document.querySelector(`input[name="${name}"]:checked`)?.value;
    return liste.find((x) => x.id === v) || liste[0];
  };
  const runden = (n) => Math.ceil(n / C.rundenAuf) * C.rundenAuf;

  let stand = null;

  function berechne() {
    const leistung = wahl("leistung", C.leistungen);
    const material = wahl("material", C.materialien);
    const grad = wahl("grad", C.grade);
    const ort = wahl("ort", orte);
    const art = document.querySelector('input[name="art"]:checked')?.value || "flaeche";
    const istKlein = art === "kleinteil";
    const kleinteil = wahl("kleinteil", C.kleinteile);
    const flaeche = Math.max(0, parseFloat(String($("flaeche").value).replace(",", ".")) || 0);
    const stueck = Math.max(1, parseInt($("stueck").value, 10) || 1);
    const gesamtM2 = flaeche * stueck;

    $("bereichFlaeche").hidden = istKlein;
    $("feldFlaeche").hidden = istKlein;
    $("hinweisFlaeche").hidden = istKlein;
    $("bereichKleinteil").hidden = !istKlein;

    const faktor = material.faktor * grad.faktor;
    const arbeit = istKlein
      ? kleinteil.preisProStueck.map((p) => p * stueck)
      : leistung.preisProM2.map((p) => p * gesamtM2 * faktor);
    let netto = arbeit.map((a) => a + ort.aufschlag);
    const mindest = netto[1] < C.mindestauftrag;
    netto = netto.map((n) => Math.max(n, C.mindestauftrag));
    const brutto = netto.map((n) => runden(n * (1 + C.mwstSatz)));
    const nettoR = netto.map(runden);

    stand = { leistung, material, grad, ort, flaeche, stueck, gesamtM2, brutto, nettoR, istKlein, kleinteil };

    const p = $("preis");
    p.textContent = brutto[0] === brutto[1] ? `ca. ${eur(brutto[0])}` : `${eur(brutto[0])} – ${eur(brutto[1])}`;
    p.classList.remove("puls"); void p.offsetWidth; p.classList.add("puls");
    const nettoText = nettoR[0] === nettoR[1] ? eur(nettoR[0]) : `${eur(nettoR[0])} – ${eur(nettoR[1])}`;
    $("netto").textContent = `inkl. ${Math.round(C.mwstSatz * 100)} % MwSt. · netto ${nettoText}`;

    const zeilen = istKlein
      ? [
          ["Leistung", leistung.name],
          ["Kleinteil", `${kleinteil.name} × ${stueck}`],
          ["Ort", ort.name],
        ]
      : [
          ["Leistung", leistung.name],
          ["Material", material.name],
          ["Verschmutzung", grad.name],
          ["Fläche gesamt", `${zahl(gesamtM2)} m²`],
          ["Ort", ort.name],
        ];
    if (ort.aufschlag) zeilen.push(["Anfahrt", `${eur(ort.aufschlag)} netto`]);
    if (mindest) zeilen.push(["Hinweis", `Mindestauftrag ${eur(C.mindestauftrag)} netto`]);
    $("aufstellung").innerHTML = zeilen.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join("");
  }

  $("rechner").addEventListener("input", berechne);
  $("rechner").addEventListener("change", berechne);
  berechne();

  // ---------- Anfrage per E-Mail ----------
  $("anfrageForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const fehler = $("fehler");
    if (!f.name.value.trim() || !f.email.checkValidity() || !f.email.value || !f.dsgvo.checked) {
      fehler.textContent = "Bitte Name, gültige E-Mail und die Einverständnis-Checkbox ausfüllen.";
      fehler.hidden = false;
      return;
    }
    fehler.hidden = true;
    const s = stand;
    const text = [
      "Hallo " + C.firma + ",",
      "",
      "ich interessiere mich für ein Angebot:",
      "",
      `Leistung:       ${s.leistung.name}`,
      ...(s.istKlein
        ? [`Kleinteil:      ${s.kleinteil.name} × ${s.stueck} Stk.`]
        : [
            `Material:       ${s.material.name}`,
            `Verschmutzung:  ${s.grad.name}`,
            `Fläche:         ${zahl(s.flaeche)} m² × ${s.stueck} Stk. = ${zahl(s.gesamtM2)} m²`,
          ]),
      `Ort:            ${s.ort.name}`,
      `Richtpreis:     ${eur(s.brutto[0])} – ${eur(s.brutto[1])} inkl. MwSt.`,
      "",
      "Beschreibung:",
      f.nachricht.value.trim() || "–",
      "",
      `Name:     ${f.name.value.trim()}`,
      `E-Mail:   ${f.email.value.trim()}`,
      `Telefon:  ${f.telefon.value.trim() || "–"}`,
      `PLZ/Ort:  ${f.ort.value.trim() || "–"}`,
      "",
      "(Fotos im Anhang)",
    ].join("\n");
    const umfang = s.istKlein ? `${s.stueck} × ${s.kleinteil.name}` : `${zahl(s.gesamtM2)} m²`;
    const betreff = `Anfrage Laserreinigung: ${s.leistung.name}, ${umfang}`;
    window.location.href = `mailto:${C.email}?subject=${encodeURIComponent(betreff)}&body=${encodeURIComponent(text)}`;

    // Rückfall, falls kein E-Mail-Programm eingerichtet ist (z. B. nur Webmail am PC)
    $("rueckfallBetreff").value = betreff;
    $("rueckfallText").value = text;
    $("rueckfallMail").textContent = C.email;
    $("rueckfallMail").href = `mailto:${C.email}`;
    $("rueckfallTel").textContent = C.telefon
      ? ` Oder ruf uns an: ${C.telefon}${C.telefonZeiten ? ` (${C.telefonZeiten})` : ""}.`
      : "";
    $("kopiert").hidden = true;
    $("rueckfall").hidden = false;
    setTimeout(() => $("rueckfall").scrollIntoView({ behavior: "smooth", block: "start" }), 300);
  });

  $("kopieren").addEventListener("click", async () => {
    const inhalt = `An: ${C.email}\nBetreff: ${$("rueckfallBetreff").value}\n\n${$("rueckfallText").value}`;
    let ok = false;
    try {
      await navigator.clipboard.writeText(inhalt);
      ok = true;
    } catch (_) {
      // Fallback für ältere Browser
      const t = document.createElement("textarea");
      t.value = inhalt;
      t.style.position = "fixed";
      t.style.opacity = "0";
      document.body.appendChild(t);
      t.select();
      try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
      t.remove();
    }
    $("kopiert").textContent = ok
      ? "✓ Kopiert – jetzt in deine E-Mail einfügen."
      : "Kopieren hat nicht geklappt – bitte den Text oben markieren und kopieren.";
    $("kopiert").hidden = false;
  });
})();
