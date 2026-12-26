/* Animolio — ugovor s partnerom (Verzija A, tvrtke i obrti; pravno provjeren tekst, za 2026.) — isti tekst u aplikaciji partnera i u MOZON-desku */
(function () {
  'use strict';
  const VERZIJA = 'A-2026-12c';
  function clanci(p) {
    const s = p || {};
    return [
      ['Ugovorne strane', `Naručitelj: MOZON d.o.o., brend Animolio, Malo Budaševo 86, 44202 Budaševo, OIB 90016851974, e-pošta animolio@mozon.hr, zastupano po Zdravku Medvedu, direktoru.\nSuradnik: ${s.naziv || ''}, ${s.adresa || ''}, OIB ${s.oib || ''}, IBAN ${s.iban || ''}, e-pošta ${s.email || ''}, zastupano po: ${s.potpisnik || ''}.`],
      ['Članak 1. — Predmet ugovora', 'Ovim Ugovorom uređuju se uvjeti poslovne suradnje na temelju koje Suradnik pruža usluge preporuke i promocije proizvoda marke Animolio krajnjim kupcima, a Naručitelj se obvezuje platiti Suradniku novčanu proviziju sukladno uvjetima utvrđenim ovim Ugovorom. Kupnja proizvoda Naručitelja nije uvjet ove suradnje.'],
      ['Članak 2. — Obveze Suradnika', 'Suradnik se obvezuje:\n– Aktivno preporučivati proizvode marke Animolio svojim klijentima i široj publici\n– Koristiti personalizirani promo kod dodijeljen od strane Naručitelja\n– Slobodno promovirati proizvode putem vlastitih kanala (ordinacija, salon, društvene mreže, vlastita web stranica, newsletteri i sl.)\n– Ne objavljivati promo kod na kuponskim platformama, popust-agregatorima i sličnim stranicama na kojima kod postaje anonimno dostupan javnosti bez vezanosti uz Suradnika\n– O proizvodima iznositi samo točne informacije i tvrdnje koje Naručitelj odobri u svojim materijalima: proizvodi su namijenjeni njezi, ne liječe i ne sprječavaju bolesti; FLUFFY i TRILOGY nisu za mačke\n– Postupati u skladu s vrijednostima brenda Animolio\nNaručitelj se obvezuje:\n– Dostaviti Suradniku dobrodošli paket s uzorcima proizvoda\n– Dodijeliti Suradniku jedinstveni personalizirani promo kod\n– Redovito isplaćivati proviziju sukladno ovom Ugovoru\n– Pružati Suradniku potrebne informacije i materijale o proizvodima'],
      ['Članak 3. — Provizija i uvjeti isplate', '3.1 Provizija. Za svaku prodaju ostvarenu putem Suradnikovog promo koda Suradnik ostvaruje proviziju od 1,00 € po serumu (SVEN, MARCY, FLUFFY) i 3,00 € po Trilogiji.\n3.2 Popust za kupce. Svaki kupac koji koristi Suradnikov promo kod ostvaruje popust od 1,00 € po komadu.\n3.3 Isplata provizije.\n– Provizija se obračunava mjesečno, na temelju prodaja ostvarenih u kalendarskom mjesecu\n– Suradnik ispostavlja račun za uslugu promocije/preporuke do 5. u tekućem mjesecu za prethodni mjesec\n– Naručitelj plaća račun u roku od 15 dana od primitka urednog računa\n– Isplata se vrši na IBAN Suradnika naveden u ovom Ugovoru\n– Promjena IBAN-a valjana je samo ako je Suradnik pisano dostavi kroz aplikaciju Animolio\n3.4 Minimalni prag isplate. Provizija se isplaćuje samo ako ukupni iznos u obračunskom mjesecu iznosi najmanje 20,00 €. Iznosi ispod praga prenose se u sljedeći obračunski period.'],
      ['Članak 4. — Promo kod', '– Naručitelj dodjeljuje Suradniku jedinstveni promo kod\n– Promo kod je namijenjen za korištenje isključivo od strane Suradnika i njegove publike (klijenti, pratitelji, posjetitelji)\n– Zabranjena je objava promo koda na kuponskim platformama i popust-agregatorima gdje kod postaje javno dostupan anonimnoj javnosti\n– U slučaju zlouporabe, Naručitelj zadržava pravo poništavanja promo koda i raskida Ugovora'],
      ['Članak 5. — Dobrodošli paket', 'Po potpisivanju Ugovora, Naručitelj dostavlja Suradniku:\n– 1x uzorak seruma SVEN\n– 1x uzorak seruma MARCY\n– 1x uzorak seruma FLUFFY\n– Informativni materijal o proizvodima'],
      ['Članak 6. — Zahvale i nagrade top partnerima', 'Naručitelj može, prema vlastitoj procjeni, nagraditi Suradnike s izvanrednim rezultatima putem:\n– Javnog isticanja na društvenim mrežama Animolio\n– Certifikata Animolio partnera\n– Bonus proizvoda ili povećane provizije\nOve nagrade nisu ugovorna obveza Naručitelja i ne stvaraju pravna potraživanja.'],
      ['Članak 7. — Trajanje i raskid ugovora', '– Ugovor se sklapa na neodređeno vrijeme i stupa na snagu danom potpisivanja\n– Svaka strana može raskinuti Ugovor uz pisanu obavijest 30 dana unaprijed\n– Naručitelj može trenutno raskinuti Ugovor u slučaju zlouporabe promo koda, kršenja uvjeta ili nanošenja štete brendu Animolio\n– Danom prestanka Ugovora prestaje pravo Suradnika na proviziju za prodaje ostvarene nakon tog dana'],
      ['Članak 8. — Povjerljivost', 'Suradnik se obvezuje čuvati kao poslovnu tajnu sve informacije o uvjetima suradnje, provizijama i poslovnoj strategiji Naručitelja. Obveza čuvanja poslovne tajne ostaje na snazi i nakon prestanka ovog Ugovora.'],
      ['Članak 9. — Ostale odredbe', '– Ugovor je sastavljen u skladu s važećim propisima Republike Hrvatske\n– Za sve sporove nadležan je sud u Sisku\n– Sve izmjene moraju biti pisane i potpisane od obje strane\n– Obavijesti po ovom Ugovoru, uključujući obavijest o raskidu, mogu se dostaviti e-poštom na adrese navedene u ovom Ugovoru\n– Ugovorne strane suglasne su da snimka ili skenirana preslika potpisanog Ugovora ima snagu izvornika\n– Naručitelj osobne podatke Suradnika obrađuje samo radi izvršenja ovog Ugovora, u skladu sa Zaštitom privatnosti objavljenom na animolio.eu']
    ];
  }
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // HTML ugovora: naslovi podebljani, retci kao zasebni odlomci
  function html(p) {
    return `<b style="color:var(--tekst,#3A2A21);text-align:center">UGOVOR O POSLOVNOJ SURADNJI</b><span style="text-align:center">Verzija A — za tvrtke i obrte (novčana provizija)</span>`
      + clanci(p).map(([n, t]) => `<b style="color:var(--tekst,#3A2A21);margin-top:6px">${esc(n)}</b>${t.split('\n').map((r) => `<span>${esc(r)}</span>`).join('')}`).join('');
  }
  async function sazetak(p) {
    const t = VERZIJA + '\n' + clanci(p).map((u) => u.join('\n')).join('\n');
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
    return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
  }

  // Ispis za vlastoručni potpis (26.12.2026.): MOZON je potpisao odobrenjem u aplikaciji; Suradnik potpisuje rukom i snima ugovor u aplikaciji.
  function ispis(p, potpis) {
    const s = p || {}; const d = s.odobreno ? new Date(s.odobreno) : new Date();
    const dat = `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}.`;
    const tijelo = clanci(s).map(([n, t]) => `<h3>${esc(n)}</h3>${t.split('\n').map((r) => `<p>${esc(r)}</p>`).join('')}`).join('');
    return `<!doctype html><html lang="hr"><head><meta charset="utf-8"><title>Ugovor · ${esc(s.naziv || '')}</title>
<style>@page{size:A4;margin:16mm 18mm}body{font-family:Arial,sans-serif;color:#3A2A21;font-size:10.5pt;line-height:1.45;margin:0}
h1{font-size:15pt;text-align:center;margin:0 0 2mm}.v{text-align:center;color:#6B5445;margin:0 0 6mm}h3{font-size:11pt;margin:5mm 0 1mm}p{margin:0 0 1mm}
.pot{display:flex;gap:12mm;margin-top:12mm;page-break-inside:avoid}.pot div{flex:1}.cr{border-bottom:1px solid #3A2A21;height:16mm;margin:3mm 0 1mm}
.s{font-size:8.5pt;color:#6B5445;margin-top:8mm}</style></head><body>
<h1>UGOVOR O POSLOVNOJ SURADNJI</h1><p class="v">Verzija ${VERZIJA} — za tvrtke i obrte (novčana provizija)</p>${tijelo}
<div class="pot"><div><b>Za Naručitelja</b><p>MOZON d.o.o., Zdravko Medved, direktor</p>${potpis && /^data:image\/png;base64,/.test(potpis) ? `<img src="${potpis}" alt="Potpis" style="height:20mm;display:block;margin:1mm 0">` : ''}<p>Potpisano u aplikaciji Animolio, ${dat}</p></div>
<div><b>Za Suradnika</b><p>${esc(s.naziv || '')}</p><div class="cr"></div><p>Ime i prezime, potpis</p><p>Mjesto i datum: ______________________</p></div></div>
<p class="s">Potpisani ugovor fotografirajte ili skenirajte u aplikaciji Animolio (sve stranice). Verzija ${VERZIJA}.</p></body></html>`;
  }
  // potpisP: obećanje s potpisom MOZON-a (data URI); prozor se otvara odmah zbog blokatora skočnih prozora.
  async function otvoriIspis(p, potpisP) {
    const w = window.open('', '_blank');
    let potpis = null; try { potpis = await potpisP; } catch (e) {}
    const h = ispis(p, potpis);
    if (!w) { location.href = URL.createObjectURL(new Blob([h], { type: 'text/html' })); return; }
    w.document.open(); w.document.write(h); w.document.close();
    setTimeout(() => { try { w.print(); } catch (e) {} }, 700);
  }
  window.AnimolioUgovorPartner = { VERZIJA, clanci, html, sazetak, ispis, otvoriIspis };
})();
