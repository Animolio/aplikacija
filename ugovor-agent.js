/* Animolio — ugovor o suradnji s agentom (AG-2026-12c, odobrio direktor 27.12.2026.) i Pravila provizije i razina (sastavni dio ugovora, čl. 4.3). */
(function () {
  'use strict';
  const VERZIJA = 'AG-2026-12c';

  function clanci(a) {
    const s = a || {};
    const oblik = s.obrt_potvrdeno ? 'obrt ili tvrtka' : 'fizička osoba bez obrta';
    return [
      ['Ugovorne strane', `Naručitelj: MOZON d.o.o., brend Animolio, Malo Budaševo 86, 44202 Budaševo, OIB 90016851974, e-pošta animolio@mozon.hr, zastupano po Zdravku Medvedu, direktoru.\nAgent: ${s.ime_prezime || ''}, ${s.adresa || ''}, OIB ${s.oib || ''}, IBAN ${s.iban || ''}, e-pošta ${s.email || ''}, oblik suradnje: ${oblik}.`],
      ['Članak 1. — Predmet ugovora', '1.1 Agent samostalno pronalazi i preporučuje nove poslovne partnere brenda Animolio. To su pet shopovi, saloni za njegu ljubimaca, uzgajivači i druga mjesta povezana s kućnim ljubimcima. Agent im pomaže na početku suradnje i ostaje im kontakt. Naručitelj se obvezuje Agentu platiti proviziju prema ovom Ugovoru.\n1.2 Agent ne sklapa ugovore u ime Naručitelja, ne preuzima obveze za Naručitelja, ne prima novac za Naručitelja i ne preuzima robu Naručitelja. Ugovore s partnerima sklapa Naručitelj, a partneri plaćaju izravno Naručitelju.\n1.3 Za suradnju Agent ne plaća nikakvu naknadu niti članarinu. Kupnja proizvoda Naručitelja nije uvjet suradnje.'],
      ['Članak 2. — Samostalnost Agenta', '2.1 Agent sam određuje kada, gdje, kako i koliko radi. Nema radnog vremena ni najmanjeg broja obilazaka, partnera ili prodaja.\n2.2 Ovaj Ugovor ne zasniva radni odnos. Agent nije zaposlenik Naručitelja.\n2.3 Svoje troškove (prijevoz, telefon i slično) Agent snosi sam, osim ako se za pojedini slučaj pisano ne dogovori drukčije.\n2.4 Agent smije raditi i za druge naručitelje. Materijale i podatke Naručitelja smije koristiti samo za suradnju s Naručiteljem.\n2.5 Za svoj porezni i osigurateljni status te za eventualnu registraciju djelatnosti Agent odgovara sam. Naručitelj ispunjava samo obveze koje propisi stavljaju na isplatitelja.'],
      ['Članak 3. — Partneri Agenta', '3.1 Partner pripada Agentu ako ga je Agent prvi prijavio kroz aplikaciju Animolio i ako ga je Naručitelj odobrio. Popis svojih partnera Agent vidi u aplikaciji.\n3.2 Naručitelj slobodno odlučuje hoće li s predloženim partnerom sklopiti ugovor i pod kojim uvjetima.\n3.3 Partner pripada Agentu dok traju i ovaj Ugovor i ugovor tog partnera s Naručiteljem.'],
      ['Članak 4. — Provizija', '4.1 Za svaki serum (SVEN, MARCY, FLUFFY) i svaki komplet TRILOGY koji kupac kupi u web trgovini animolio.eu s promo kodom Agentova partnera, Agent ostvaruje proviziju prema svojoj razini.\n4.2 Za svaku bočicu koju Agentov partner kupi izravno od Naručitelja na veliko, Agent ostvaruje proviziju od 0,50 €. TRILOGY se računa kao tri bočice.\n4.3 Razine, iznosi po razini, bodovi i uvjeti za prelazak na višu razinu navedeni su u Pravilima provizije i razina u aplikaciji Animolio. Pravila su sastavni dio ovog Ugovora. Na dan potpisivanja vrijede ovi iznosi (bruto): Početak i Samostalni 1,00 €, Vodič 1,25 €, Predvodnik 1,50 € po serumu ili kompletu TRILOGY.\n4.4 Naručitelj može izmijeniti Pravila provizije i razina obaviješću Agentu najmanje 30 dana unaprijed. Izmjena vrijedi samo za prodaje nakon njezina stupanja na snagu. Ako Agent ne prihvaća izmjenu, može raskinuti Ugovor prema članku 8.2.\n4.5 Provizija za prodaju postaje konačna kada istekne rok za povrat robe kupcu. Za vraćenu ili otkazanu narudžbu provizija se ne isplaćuje.\n4.6 Svi iznosi u ovom Ugovoru su bruto.'],
      ['Članak 5. — Obračun i isplata', '5.1 Agent bez obrta ostvaruje iznose razine Početak. Naručitelj provizije obračunava kao drugi dohodak, obračunava i uplaćuje porez i doprinose prema propisima te Agentu isplaćuje neto iznos. Obračun je do 15. u mjesecu za prethodni mjesec, a isplata do 20. Agent ne izdaje račun. Agent je dužan Naručitelju dati podatke potrebne za obračun (prebivalište, je li osiguran po drugoj osnovi).\n5.2 Agent s obrtom ili tvrtkom dobiva proviziju na temelju računa koji izdaje kroz aplikaciju Animolio. Račun se smije izdati za saldo stariji od 14 dana, najranije 7 dana nakon prethodne isplate. Naručitelj plaća račun u roku od 15 dana od primitka urednog računa.\n5.3 Provizija se isplaćuje kada ukupni iznos za isplatu dosegne najmanje 20,00 €. Manji iznos prenosi se u sljedeće razdoblje.\n5.4 Isplata se vrši na IBAN Agenta naveden u ovom Ugovoru. Promjena IBAN-a valjana je samo ako je Agent pisano dostavi kroz aplikaciju Animolio.\n5.5 Provizija isplaćena bez osnove (vraćena ili otkazana narudžba, fiktivna prodaja, pogreška u obračunu) prebija se s Agentovim sljedećim provizijama. Ako ih nema, Agent je vraća u roku od 30 dana od pisanog zahtjeva.'],
      ['Članak 6. — Predstavljanje proizvoda i ponašanje', '6.1 O proizvodima Agent iznosi samo točne informacije i tvrdnje koje Naručitelj odobri u Akademiji i ostalim materijalima. Proizvodi su namijenjeni njezi, ne liječe i ne sprječavaju bolesti. FLUFFY i TRILOGY nisu za mačke.\n6.2 Agent ne smije tvrditi da Naručitelj surađuje s veterinarima niti da proizvode preporučuju veterinari.\n6.3 Agent ne smije davati obećanja o cijenama, rabatima, rokovima ili uvjetima koje Naručitelj nije potvrdio.\n6.4 Agent se predstavlja kao samostalni suradnik brenda Animolio, a ne kao zaposlenik Naručitelja ni kao osoba ovlaštena sklapati ugovore.\n6.5 Agent ne smije objavljivati promo kodove na kuponskim stranicama i popust-agregatorima. Ne smije ni slati neželjene poruke u ime brenda Animolio.'],
      ['Članak 7. — Podaci', '7.1 Podatke o partnerima i kupcima koje vidi u aplikaciji Agent koristi samo za ovu suradnju. Ne smije ih prenositi trećima. Obveza traje i nakon prestanka Ugovora.\n7.2 Uvjete suradnje, provizije i poslovne podatke Naručitelja Agent čuva kao poslovnu tajnu, i za vrijeme i nakon prestanka Ugovora.\n7.3 Naručitelj osobne podatke Agenta obrađuje samo radi izvršenja ovog Ugovora i ispunjenja zakonskih obveza, u skladu sa Zaštitom privatnosti objavljenom na animolio.eu.\n7.4 Agent je dužan u roku od 8 dana javiti kroz aplikaciju svaku promjenu svojih podataka iz ovog Ugovora.'],
      ['Članak 8. — Trajanje i prestanak', '8.1 Ugovor se sklapa na neodređeno vrijeme i stupa na snagu danom potpisivanja obiju strana.\n8.2 Svaka strana može raskinuti Ugovor pisanom obaviješću 30 dana unaprijed, bez navođenja razloga.\n8.3 Za lakše povrede Ugovora Naručitelj Agentu šalje pisanu opomenu, u kojoj navodi povredu i rok od 15 dana za njezino otklanjanje. Lakše povrede su, na primjer, netočna informacija o proizvodu bez štete, nepotpuni podaci ili zakašnjela obavijest o promjeni podataka.\n8.4 Naručitelj može raskinuti Ugovor bez otkaznog roka, s opravdanim razlogom za koji odgovara Agent, ako Agent:\na) iznosi neodobrene tvrdnje o proizvodima ili tvrdi da Naručitelj surađuje s veterinarima, i to ponovi nakon pisane opomene, ili time prouzroči štetu, prigovor ili postupak nadležnog tijela;\nb) prijavi fiktivnog partnera, izmisli prodaje ili na drugi način prijevarom utječe na obračun provizije;\nc) zlorabi podatke ili materijale Naručitelja ili ih prenese trećima;\nd) objavi promo kod protivno članku 6.5 ili šalje neželjene poruke u ime brenda, i to ponovi nakon opomene;\ne) pri sklapanju Ugovora navede netočne podatke o sebi;\nf) uvredama, uznemiravanjem partnera ili kupaca ili javnim omalovažavanjem teže našteti ugledu brenda Animolio;\ng) predstavlja se kao zaposlenik ili kao osoba ovlaštena sklapati ugovore ili primati novac za Naručitelja;\nh) unutar 12 mjeseci ponovi lakšu povredu nakon dviju pisanih opomena.\n8.5 Kad postoji osnovana sumnja na težu povredu, Naručitelj smije privremeno obustaviti promo kodove Agentovih partnera i isplatu spornih provizija, najdulje 60 dana, dok provjerava. Obustavu pisano javlja Agentu s razlogom. Ako se sumnja ne potvrdi, obustavljene provizije isplaćuju se odmah.\n8.6 Ugovor prestaje ako Agent 6 uzastopnih mjeseci ne ostvari nijednu proviziju i ne prijavi nijednog novog partnera. Naručitelj Agenta na to upozorava pisano najmanje 30 dana prije prestanka. Agent prestanak može spriječiti ako u tom roku ostvari proviziju ili prijavi partnera.\n8.7 Ako Naručitelj trajno prestane prodavati proizvode Animolio, Ugovor prestaje danom prestanka prodaje. O tome Naručitelj Agenta obavješćuje pisano najmanje 30 dana unaprijed.\n8.8 Agent unaprijed pristaje da Naručitelj ovaj Ugovor prenese na pravnog sljednika ili stjecatelja brenda Animolio. Prijenos se Agentu javlja pisano. Prava Agenta iz ovog Ugovora prijenosom se ne smanjuju.\n8.9 Ako Naručitelj kasni s isplatom ili na drugi način krši Ugovor, Agent mu šalje pisanu opomenu s rokom od 15 dana za otklanjanje. Agent smije raskinuti Ugovor bez otkaznog roka tek ako Naručitelj povredu ne otkloni u tom roku.\n8.10 Ugovor prestaje smrću Agenta ili prestankom Agentova obrta ili tvrtke. Dospjele provizije isplaćuju se nasljednicima ili pravnim sljednicima. Ako Agent otvori ili zatvori obrt, Ugovor se nastavlja uz izmjenu podataka u aplikaciji.\n8.11 Ako Naručitelj raskine Ugovor prema članku 8.2 bez Agentove krivnje, Agent još 12 mjeseci od prestanka Ugovora prima proviziju razine Početak za prodaje svojih partnera prema članku 4. Ugovorne strane suglasne su da se taj iznos uzima u obzir pri utvrđivanju eventualne posebne naknade prema propisima o trgovinskom zastupanju. Ova odredba ne primjenjuje se kad Ugovor prestane prema člancima 8.4, 8.6, 8.7 ili 8.10, ni kad ga raskine Agent, osim prema članku 8.9.\n8.12 U svim ostalim slučajevima Agent zadržava pravo na proviziju za prodaje ostvarene do dana prestanka Ugovora, prema članku 4.5. Partneri ostaju partneri Naručitelja.'],
      ['Članak 9. — Ostale odredbe', '– Zapisi u aplikaciji Animolio služe kao dokaz o prijavama partnera, prodajama, obračunima, opomenama i obavijestima, dok se ne dokaže suprotno.\n– Obavijesti po ovom Ugovoru, uključujući opomene i obavijest o raskidu, dostavljaju se e-poštom na adrese iz ovog Ugovora ili kroz aplikaciju Animolio. Smatraju se primljenima sljedeći radni dan nakon slanja.\n– Ugovorne strane suglasne su da snimka ili skenirana preslika potpisanog Ugovora ima snagu izvornika.\n– Izmjene Ugovora moraju biti pisane i potpisane od obiju strana. Iznimka su Pravila provizije i razina, koja se mijenjaju prema članku 4.4.\n– Ako se promijene propisi koji utječu na ovu suradnju, Naručitelj prilagođava Pravila prema članku 4.4.\n– Ako se neka odredba pokaže nevaljanom, ostale odredbe ostaju na snazi. Strane će nevaljanu odredbu zamijeniti valjanom koja joj je po svrsi najbliža.\n– Spor strane najprije pokušavaju riješiti dogovorom, u roku od 30 dana od pisanog prigovora. Ako u tome ne uspiju, nadležan je sud u Sisku.']
    ];
  }

  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const eur = (v) => Number(v || 0).toLocaleString('hr-HR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const broj = (v) => Number(v || 0).toLocaleString('hr-HR');

  // Pravila provizije i razina — iz baze (razine, agent_postavke); ako se ne učitaju, vrijede vrijednosti iz čl. 4.3.
  async function pravila(sb) {
    let raz = null; let st = null;
    try {
      const [r, s] = await Promise.all([
        sb.from('razine').select('redni, naziv, po_bocici, po_trilogy, prag_ulaz, prag_odrzavanje').order('redni'),
        sb.from('agent_postavke').select('bod_bocica, bod_veleprodaja, bod_novi_partner, bod_aktivni_partner, razdoblje_mjeseci, veleprodaja_po_bocici, najmanja_isplata').maybeSingle()
      ]);
      if (!r.error && r.data && r.data.length) raz = r.data;
      if (!s.error && s.data) st = s.data;
    } catch (e) {}
    const redovi = raz
      ? raz.map((x) => `<tr><td>${esc(x.naziv)}</td><td class="br">${eur(x.po_bocici)} €</td><td class="br">${x.prag_ulaz ? broj(x.prag_ulaz) : '—'}</td><td class="br">${x.prag_odrzavanje ? broj(x.prag_odrzavanje) : '—'}</td></tr>`).join('')
      : '<tr><td>Početak</td><td class="br">1,00 €</td><td class="br">—</td><td class="br">—</td></tr><tr><td>Samostalni</td><td class="br">1,00 €</td><td class="br">—</td><td class="br">—</td></tr><tr><td>Vodič</td><td class="br">1,25 €</td><td class="br">800</td><td class="br">600</td></tr><tr><td>Predvodnik</td><td class="br">1,50 €</td><td class="br">1.500</td><td class="br">1.200</td></tr>';
    const mj = st && st.razdoblje_mjeseci ? st.razdoblje_mjeseci : 3;
    const bod = [
      `${st ? broj(st.bod_bocica) : '1'} bod po serumu ili kompletu TRILOGY prodanom kodom vaših partnera`,
      `${st ? broj(st.bod_veleprodaja) : '0,5'} boda po bočici koju vaši partneri kupe na veliko`,
      `${st ? broj(st.bod_novi_partner) : '15'} bodova jednokratno za novog partnera kad njegovom prodajom ukupno prijeđe 15 bočica`
    ];
    if (st && Number(st.bod_aktivni_partner) > 0) bod.push(`${broj(st.bod_aktivni_partner)} bodova mjesečno po aktivnom partneru`);
    return `<b style="color:var(--tekst)">Pravila provizije i razina</b>
      <span>Sastavni su dio Ugovora (čl. 4.3). Iznosi su bruto, po serumu ili kompletu TRILOGY.</span>
      <table class="tablica-lekcija"><thead><tr><th>Razina</th><th class="br">Po serumu</th><th class="br">Bodova za ulaz</th><th class="br">Bodova za održavanje</th></tr></thead><tbody>${redovi}</tbody></table>
      <span>Bodovi se zbrajaju za zadnja ${mj} mjeseca:</span>
      ${bod.map((t) => `<span>– ${esc(t)}</span>`).join('')}
      <span>Veleprodaja: ${st ? eur(st.veleprodaja_po_bocici) : '0,50'} € po bočici, na svim razinama. Najmanja isplata: ${st ? eur(st.najmanja_isplata) : '20,00'} €.</span>
      <span>Agent bez obrta ostvaruje iznose razine Početak (čl. 5.1). Više razine vrijede za agente s obrtom ili tvrtkom.</span>`;
  }

  async function sazetak(a) {
    const t = VERZIJA + '\n' + clanci(a).map((u) => u.join('\n')).join('\n');
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t));
    return Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, '0')).join('');
  }

  // HTML za okvir u aplikaciji (retci kao zasebni odlomci)
  function html(a) {
    return clanci(a).map(([n, t]) => `<b style="color:var(--tekst)">${esc(n)}</b>${t.split('\n').map((r) => `<span>${esc(r)}</span>`).join('')}`).join('');
  }


  // Ispis za vlastoručni potpis (27.12.2026., kao kod partnera): MOZON je potpisao odobrenjem prijave; Agent potpisuje rukom i snima ugovor u aplikaciji.
  function ispis(a, potpis, pravilaHtml) {
    const s = a || {}; const d = s.odobreno ? new Date(s.odobreno) : new Date();
    const dat = `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}.`;
    const tijelo = clanci(s).map(([n, t]) => `<h3>${esc(n)}</h3>${t.split('\n').map((r) => `<p>${esc(r)}</p>`).join('')}`).join('');
    const pr = String(pravilaHtml || '').replace(/<b[^>]*>/g, '<h3>').replace(/<\/b>/g, '</h3>').replace(/<span[^>]*>/g, '<p>').replace(/<\/span>/g, '</p>');
    return `<!doctype html><html lang="hr"><head><meta charset="utf-8"><title>Ugovor · ${esc(s.ime_prezime || '')}</title><style>
@page{size:A4;margin:16mm 18mm}body{font-family:Arial,sans-serif;color:#3A2A21;font-size:10.5pt;line-height:1.45;margin:0}
h1{font-size:15pt;text-align:center;margin:0 0 2mm}.v{text-align:center;color:#6B5445;margin:0 0 6mm}h3{font-size:11pt;margin:5mm 0 1mm}p{margin:0 0 1mm}
table{border-collapse:collapse;margin:2mm 0}td,th{border:1px solid #BBA996;padding:1mm 2mm;font-size:9.5pt;text-align:left}
.pot{display:flex;gap:12mm;margin-top:12mm;page-break-inside:avoid}.pot div{flex:1}.cr{border-bottom:1px solid #3A2A21;height:16mm;margin:3mm 0 1mm}.pot img{height:16mm;max-width:60mm;object-fit:contain;display:block;margin:3mm 0 1mm}
.s{font-size:8.5pt;color:#6B5445;margin-top:8mm}</style></head><body>
<h1>UGOVOR O SURADNJI — AGENT ANIMOLIO</h1><p class="v">Verzija ${VERZIJA}</p>${tijelo}${pr}
<div class="pot"><div><p><b>Za Naručitelja</b></p><p>MOZON d.o.o., Zdravko Medved, direktor</p>${potpis && /^data:image\/png;base64,/.test(potpis) ? `<img src="${potpis}" alt="">` : '<div class="cr"></div>'}<p>Potpisano u aplikaciji Animolio, ${dat}</p></div>
<div><p><b>Agent</b></p><p>${esc(s.ime_prezime || '')}</p><div class="cr"></div><p>Potpis</p><p>Mjesto i datum: ______________________</p></div></div>
<p class="s">Potpisani ugovor fotografirajte ili skenirajte u aplikaciji Animolio (sve stranice). Verzija ${VERZIJA}.</p></body></html>`;
  }
  // potpisP i pravilaP: obećanja; prozor se otvara odmah zbog blokatora skočnih prozora.
  async function otvoriIspis(a, potpisP, pravilaP) {
    const w = window.open('', '_blank');
    let potpis = null; let pr = ''; try { potpis = await potpisP; } catch (e) {} try { pr = await pravilaP; } catch (e) {}
    const h = ispis(a, potpis, pr);
    if (!w) { location.href = URL.createObjectURL(new Blob([h], { type: 'text/html' })); return; }
    w.document.open(); w.document.write(h); w.document.close();
    setTimeout(() => { try { w.print(); } catch (e) {} }, 700);
  }

  window.AnimolioUgovorAgent = { VERZIJA, clanci, html, sazetak, pravila, ispis, otvoriIspis };
})();
