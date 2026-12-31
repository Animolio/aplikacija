/* Animolio aplikacija — ulaz za agente (3.11.2026.). Ugovor AG-2026-12c (27.12.2026.) u ugovor-agent.js. */
(function () {
  'use strict';
  const UG = () => window.AnimolioUgovorAgent; // ugovor-agent.js (AG-2026-12c)
  const zastavica = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } };
  try { if (new URLSearchParams(location.search).get('proba') === '1') zastavica('animolio_proba', '1'); } catch (e) {}

  function oibIspravan(oib) {
    if (!/^\d{11}$/.test(oib)) return false;
    let a = 10;
    for (let i = 0; i < 10; i++) { a = (a + Number(oib[i])) % 10; if (a === 0) a = 10; a = (a * 2) % 11; }
    return ((11 - a) % 10) === Number(oib[10]);
  }
  function ibanIspravan(iban) {
    if (!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(iban)) return false;
    const pr = (iban.slice(4) + iban.slice(0, 4)).replace(/[A-Z]/g, (c) => String(c.charCodeAt(0) - 55));
    let ost = 0; for (const z of pr) ost = (ost * 10 + Number(z)) % 97;
    return ost === 1;
  }
  const dobro = (da) => { const p = document.querySelector('.poruka'); if (p) p.style.color = da ? 'var(--tekst)' : ''; };
  const vrhAgent = (A, natrag) => A.vrh(natrag).replace('>ANIMOLIO<', '>ANIMOLIO AGENT<');
  const traka = (k) => `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:5px">${[1, 2, 3, 4].map((i) => `<div style="height:4px;border-radius:4px;background:${i <= k ? 'var(--tekst)' : 'var(--rub)'}"></div>`).join('')}</div>`;

  const AG = {
    vezaUlaz() {
      return '<button class="veza" type="button" id="agentUlaz">Postanite Animolio Agent</button>'; // otvoreno svima 27.12.2026. (Zdravko)
    },
    // Poziva se iz app.js nakon prijave. Vraća true ako agentski dio preuzima.
    async preuzmi(A) {
      const { data: a } = await A.sb.from('agenti').select('*').eq('id', A.S.korisnik.id).maybeSingle();
      if (!a && zastavica('animolio_namjera') !== 'agent') return false;
      AG.A = A; AG.a = a;
      if (!a) return zaslonPodaci(), true;
      if (a.stanje === 'prijava') return zaslonUgovor(), true;
      if (a.stanje === 'potpisano') return zaslonCeka(), true;
      if (a.stanje === 'odobren') return zaslonOdobren(), true;
      zaslonKraj(); return true;
    }
  };

  // Poveznica na ulaznom zaslonu Kluba
  document.addEventListener('click', (e) => {
    if (!e.target.closest || !e.target.closest('#agentUlaz')) return;
    zastavica('animolio_namjera', 'agent');
    const h = document.querySelector('h1.veliki'); if (h) h.textContent = 'Animolio Agent';
    const p = h && h.nextElementSibling; if (p) p.textContent = 'Prijava za suradnju. Nakon prijave e-poštom upisujete podatke i potpisujete ugovor.';
    e.target.closest('#agentUlaz').remove();
  });

  function zaslonPodaci() {
    const A = AG.A; const a = AG.a || {};
    A.prikazi(`${vrhAgent(A, false)}${traka(1)}
      <h1>Vaši podaci</h1>
      <form id="f" style="display:flex;flex-direction:column;gap:14px;flex:1">
        <label class="polje">Ime i prezime<input type="text" id="ime" autocomplete="name" maxlength="80" value="${A.esc(a.ime_prezime || '')}"></label>
        <label class="polje">OIB<input type="text" id="oib" inputmode="numeric" maxlength="11" value="${A.esc(a.oib || '')}"></label>
        <label class="polje">Adresa (ulica i broj, poštanski broj, mjesto)<input type="text" id="adresa" autocomplete="street-address" maxlength="160" value="${A.esc(a.adresa || '')}"></label>
        <label class="polje">E-pošta<input type="email" value="${A.esc(A.S.korisnik.email)}" disabled></label>
        <label class="polje">IBAN za isplatu provizije<input type="text" id="iban" autocapitalize="characters" value="${A.esc(a.iban || '')}"></label>
        <p class="sitno">Ako prijava ne bude odobrena, podatke brišemo.</p>
        <p class="poruka" role="alert"></p>
        <div class="dno"><button class="gumb" type="submit">Dalje</button><button class="veza" type="button" id="odustani">Odustani</button></div>
      </form>`);
    A.app.querySelector('#odustani').addEventListener('click', () => { zastavica('animolio_namjera', null); A.zaslonPocetna(); });
    A.app.querySelector('#f').addEventListener('submit', async (e) => {
      e.preventDefault();
      const b = e.submitter;
      const ime = A.app.querySelector('#ime').value.trim().replace(/\s+/g, ' ');
      const oib = A.app.querySelector('#oib').value.replace(/\D/g, '');
      const adresa = A.app.querySelector('#adresa').value.trim().replace(/\s+/g, ' ');
      const iban = A.app.querySelector('#iban').value.toUpperCase().replace(/\s/g, '');
      if (ime.length < 3 || !ime.includes(' ')) return A.greska('Upišite ime i prezime.');
      if (!oibIspravan(oib)) return A.greska('OIB nije ispravan. Provjerite znamenke.');
      if (adresa.length < 8 || !/\d/.test(adresa)) return A.greska('Upišite adresu: ulicu i broj, poštanski broj i mjesto.');
      if (!ibanIspravan(iban)) return A.greska('IBAN nije ispravan. Provjerite slova i znamenke.');
      A.zauzeto(b, true);
      const r = AG.a
        ? await A.sb.from('agenti').update({ ime_prezime: ime, oib, iban, adresa }).eq('id', A.S.korisnik.id).select('*').single()
        : await A.sb.from('agenti').insert({ ime_prezime: ime, oib, iban, adresa }).select('*').single();
      A.zauzeto(b, false);
      if (r.error) return A.greska(r.error.code === '23505' ? 'Prijava s ovim OIB-om već postoji. Prijavite se adresom e-pošte s kojom ste se prvi put prijavili ili pišite na animolio@mozon.hr.' : 'Podaci nisu spremljeni. Pokušajte ponovno.');
      AG.a = r.data; zaslonUgovor();
    });
  }

  function zaslonUgovor() {
    const A = AG.A; let procitano = false;
    const pod = Object.assign({}, AG.a, { email: A.S.korisnik.email });
    const tekst = UG().html(pod);
    A.prikazi(`${vrhAgent(A, true)}${traka(2)}
      <h1 style="font-size:26px">Ugovor o suradnji</h1>
      <p class="sitno" style="margin:0">Verzija ${UG().VERZIJA}. Pročitajte ugovor i Pravila provizije i razina do kraja.</p>
      <div id="ugovor" tabindex="0" style="height:220px;overflow-y:auto;border:1px solid var(--rub);border-radius:14px;background:var(--kartica);padding:16px;display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:1.5;color:var(--tekst)">${tekst}<div id="pravilaUg" style="display:flex;flex-direction:column;gap:8px"><span class="sitno">Učitavam Pravila provizije i razina…</span></div><span style="font-weight:700;text-align:center;color:var(--tekst)">Kraj ugovora</span></div>
      <label id="korak2" style="display:flex;gap:12px;align-items:flex-start;font-size:14px;line-height:1.45;color:var(--tekst);opacity:.4;pointer-events:none"><input type="checkbox" id="procitao" style="width:22px;height:22px;flex:none;margin:0"> <span>Pročitao/la sam ugovor i Pravila provizije i razina.</span></label>
      <p class="sitno" style="margin:0">Ugovor se potpisuje na papiru. Kad MOZON odobri prijavu, ovdje ispisujete ugovor koji je MOZON već potpisao, potpisujete ga rukom i snimate mobitelom.</p>
      <p class="poruka" role="alert"></p>
      <div class="dno"><button class="gumb" type="button" id="potpisi" disabled>Pročitajte ugovor do kraja</button></div>`, () => { zaslonPodaci(); });
    const ug = A.app.querySelector('#ugovor'); const k2 = A.app.querySelector('#korak2'); const gb = A.app.querySelector('#potpisi'); const cb = A.app.querySelector('#procitao');
    const osvjezi = () => {
      if (!procitano) return;
      k2.style.opacity = 1; k2.style.pointerEvents = 'auto';
      gb.disabled = !cb.checked;
      gb.textContent = cb.checked ? 'Pošalji prijavu' : 'Potvrdite da ste pročitali ugovor';
    };
    const provjeriKraj = () => { if (ug.scrollTop + ug.clientHeight >= ug.scrollHeight - 8) { procitano = true; osvjezi(); } };
    ug.addEventListener('scroll', provjeriKraj);
    cb.addEventListener('change', osvjezi);
    UG().pravila(A.sb).then((h) => { const el = A.app.querySelector('#pravilaUg'); if (el) el.innerHTML = h; setTimeout(provjeriKraj, 50); });

    gb.addEventListener('click', async () => {
      A.zauzeto(gb, true);
      const hash = await UG().sazetak(pod);
      const { data, error } = await A.sb.from('agenti').update({ ugovor_verzija: UG().VERZIJA, ugovor_hash: hash, stanje: 'potpisano' }).eq('id', A.S.korisnik.id).select('*').single();
      A.zauzeto(gb, false);
      if (error) return A.greska('Prijava nije poslana. Pokušajte ponovno.');
      AG.a = data; zastavica('animolio_namjera', null); zaslonCeka();
    });
  }

  function zaslonCeka() {
    const A = AG.A;
    A.prikazi(`${vrhAgent(A, false)}${traka(3)}
      <div class="sredina centar" style="align-items:center">
        <h1>Prijava je poslana</h1>
        <p style="max-width:300px">MOZON pregledava prijavu. Kad je odobri, ovdje ćete vidjeti svoj kod i ispisati ugovor koji je MOZON već potpisao.</p>
      </div>
      <p class="poruka" role="alert"></p>
      <div class="dno"><button class="gumb drugi" id="osvjezi">Provjeri ponovno</button><button class="veza" id="odjava">Odjava</button></div>`);
    A.app.querySelector('#osvjezi').addEventListener('click', async (e) => {
      A.zauzeto(e.target, true);
      const { data } = await A.sb.from('agenti').select('*').eq('id', A.S.korisnik.id).maybeSingle();
      A.zauzeto(e.target, false);
      AG.a = data;
      if (data && data.stanje === 'odobren') zaslonOdobren(); else { A.greska('Prijava još čeka odobrenje.'); dobro(true); }
    });
    A.app.querySelector('#odjava').addEventListener('click', odjava);
  }

  function zaslonOdobren() {
    const A = AG.A; const a = AG.a;
    if (a.akademija_polozena && window.AnimolioTeren) return window.AnimolioTeren.prikazi(A, a, zaslonOdobren);
    A.prikazi(`${A.zaglavlje('ANIMOLIO AGENT')}
      <h1>${A.esc(a.ime_prezime)}</h1>
      <div class="kartica kod-kartica"><span class="oznaka">VAŠ KOD</span>
        <span class="kod-veliki">${A.esc(a.kod)}</span>
        <span class="sitno">Kod se aktivira kad MOZON potvrdi da ste prošli Akademiju.</span></div>
      ${AG.ugovorKartica(A, a)}
      <h2>Akademija</h2>
      <div id="akademija" class="sitno">Učitavanje lekcija…</div>
      <div class="dno"><button class="veza" id="odjava">Odjava</button></div>`);
    A.app.querySelector('#odjava').addEventListener('click', odjava);
    AG.vezUgovor(A, a, zaslonOdobren);
    akademija(A).then((h) => { const el = A.app.querySelector('#akademija'); if (el) { el.className = ''; el.innerHTML = h; } });
    A.vezPostavke(zaslonOdobren);
    const np = A.app.querySelector('#noviPartner');
    if (np) {
      np.addEventListener('click', () => window.AnimolioPartner.agentQR(A, a, zaslonOdobren));
      window.AnimolioPartner.mojiPartneri(A).then((h) => { const el = A.app.querySelector('#mojiP'); if (el) { el.className = ''; el.innerHTML = h; } });
    }
  }

  // Akademija (26.12.2026.): agent čita odobrene lekcije; tablicu u tekstu (retci s |) prikazuje kao tablicu.
  function lekcijaHtml(A, tekst) {
    const blokovi = String(tekst || '').split(/\n\s*\n/);
    return blokovi.map((b) => {
      const r = b.split('\n').map((x) => x.trim()).filter(Boolean);
      if (r.length > 1 && r.every((x) => x.startsWith('|'))) {
        const celije = (x) => x.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => A.esc(c.trim()));
        const tijelo = r.filter((x) => !/^\|[\s|:-]+\|?$/.test(x));
        const [glava, ...ostalo] = tijelo;
        return `<table class="tablica-lekcija"><thead><tr>${celije(glava).map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${ostalo.map((x) => `<tr>${celije(x).map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
      }
      return `<p>${r.map((x) => A.esc(x)).join('<br>')}</p>`;
    }).join('');
  }

  async function akademija(A) {
    const { data, error } = await A.sb.from('akademija_lekcije').select('redni, naslov, tekst').eq('odobreno', true).order('redni');
    if (error) return '<div class="okvir">Lekcije se trenutno ne mogu učitati. Pokušajte ponovno.</div>';
    if (!data || !data.length) return '<div class="okvir">Lekcije Akademije još nisu objavljene.</div>';
    return data.map((l) => `<details class="kartica blog lekcija"><summary><span class="oznaka">LEKCIJA ${l.redni}</span><span class="naslov-sazetak">${A.esc(l.naslov)}</span></summary><div class="lekcija-tekst">${lekcijaHtml(A, l.tekst)}</div></details>`).join('');
  }

  // Ugovor na papiru (27.12.2026., kao kod partnera): agent ispiše ugovor koji je MOZON potpisao, potpiše ga rukom i snimi; MOZON prihvaća u desku.
  // Početni paket TRILOGY (31.12.2026., Zdravko): agent upiše BOX NOW paketomat; MOZON šalje paket i označi „poslano” na stolu.
  function paketKartica(A, a) {
    if (!a || a.stanje !== 'odobren') return '';
    if (a.paket_poslano) return `<div class="kartica"><span class="oznaka">POČETNI PAKET TRILOGY</span><span>Paket je poslan ${datumM(a.paket_poslano)} na BOX NOW paketomat: <b>${A.esc(a.paket_boxnow || '')}</b>. BOX NOW vam javlja kad stigne.</span></div>`;
    if (a.paket_boxnow && !AG.paketUredi) return `<div class="kartica"><span class="oznaka">POČETNI PAKET TRILOGY</span><span>Paketomat: <b>${A.esc(a.paket_boxnow)}</b>. Paket šaljemo uskoro.</span><button class="veza" type="button" id="agPaketUredi" style="align-self:flex-start">Promijeni paketomat</button></div>`;
    return `<div class="kartica"><span class="oznaka">POČETNI PAKET TRILOGY</span>
      <span>Dobivate paket TRILOGY (SVEN, MARCY, FLUFFY) da proizvode možete pokazati u trgovinama. Upišite BOX NOW paketomat na koji ga želite primiti.</span>
      <label class="polje">BOX NOW paketomat (naziv ili adresa)<input type="text" id="agPaketBox" maxlength="200" value="${A.esc(a.paket_boxnow || '')}" placeholder="npr. BOX NOW, Konzum, Ulica 1, Grad"></label>
      <a class="sitno" href="https://boxnow.hr/" target="_blank" rel="noopener">Popis BOX NOW paketomata</a>
      <p class="poruka" id="agPaketPor" role="alert"></p>
      <button class="gumb mali" type="button" id="agPaketSpremi">Spremi paketomat</button></div>`;
  }
  AG.ugovorKartica = (A, a) => paketKartica(A, a) + ugovorKarticaOsn(A, a);
  const ugovorKarticaOsn = (A, a) => {
    if (!a || a.stanje !== 'odobren') return '';
    if (a.ugovor_potpisan) return '<div id="agMjere"></div>';
    if (a.ugovor_sken_poslano) return '<div id="agMjere"></div><div class="kartica"><span class="oznaka">UGOVOR O SURADNJI</span><span>Potpisani ugovor je poslan. MOZON ga pregledava.</span></div>';
    return `<div id="agMjere"></div><div class="kartica"><span class="oznaka">UGOVOR O SURADNJI</span>
      <span>1. Ispišite ugovor. MOZON ga je već potpisao.</span><span>2. Potpišite ga rukom.</span><span>3. Snimite sve stranice mobitelom i pošaljite.</span>
      <span class="sitno">Provizija se isplaćuje tek kad MOZON prihvati potpisani ugovor.</span>
      <button class="gumb mali" type="button" id="agUgIspis">Ispiši ugovor</button>
      <button class="gumb mali drugi" type="button" id="agUgSnimi">Snimi potpisani ugovor</button></div>`;
  };
  // Mjere MOZON-a (opomena, obustava, upozorenje o neaktivnosti) — ugovor čl. 8.3, 8.5, 8.6; dostava kroz aplikaciju (čl. 9)
  const VRSTA = { opomena: 'Opomena', obustava: 'Privremena obustava', neaktivnost: 'Upozorenje o neaktivnosti' };
  const datumM = (d) => { const x = new Date(String(d).length === 10 ? d + 'T12:00:00' : d); return `${x.getDate()}. ${x.getMonth() + 1}. ${x.getFullYear()}.`; };
  async function mjere(A, el) {
    if (!el) return;
    const { data, error } = await A.sb.from('agent_mjere').select('vrsta, razlog, rok, stvoreno').is('zatvoreno', null).order('stvoreno', { ascending: false });
    if (error || !data || !data.length) { el.innerHTML = ''; return; }
    el.innerHTML = data.map((m) => `<div class="kartica" style="border-color:var(--greska)"><span class="oznaka">OBAVIJEST MOZON-a · ${A.esc(VRSTA[m.vrsta] || m.vrsta)}</span><span>${A.esc(m.razlog)}</span><span class="sitno">Poslano ${datumM(m.stvoreno)}${m.rok ? ' · rok ' + datumM(m.rok) : ''} · Pitanja: animolio@mozon.hr</span></div>`).join('');
  }
  AG.vezUgovor = (A, a, natrag) => {
    mjere(A, A.app.querySelector('#agMjere'));
    const pu = A.app.querySelector('#agPaketUredi');
    if (pu) pu.addEventListener('click', () => { AG.paketUredi = true; natrag(); });
    const ps = A.app.querySelector('#agPaketSpremi');
    if (ps) ps.addEventListener('click', async () => {
      const v = (A.app.querySelector('#agPaketBox').value || '').trim(); const por = A.app.querySelector('#agPaketPor');
      if (v.length < 3) { por.textContent = 'Upišite naziv ili adresu paketomata.'; return; }
      A.zauzeto(ps, true);
      const { error } = await A.sb.rpc('agent_paket', { boxnow: v });
      A.zauzeto(ps, false);
      if (error) { por.textContent = 'Paketomat nije spremljen. Pokušajte ponovno.'; return; }
      a.paket_boxnow = v; a.paket_upisano = new Date().toISOString(); AG.paketUredi = false; natrag();
    });
    const ui = A.app.querySelector('#agUgIspis');
    if (ui) ui.addEventListener('click', () => UG().otvoriIspis(Object.assign({ email: A.S.korisnik.email }, a), A.sb.rpc('mozon_potpis').then((r) => r.data), UG().pravila(A.sb)));
    const us = A.app.querySelector('#agUgSnimi');
    if (us) us.addEventListener('click', () => zaslonSnimiUgovor(A, a, natrag));
  };
  const dimenzije = (f) => new Promise((da) => { if (!/^image\//.test(f.type)) return da(null); const u = URL.createObjectURL(f); const i = new Image(); i.onload = () => { URL.revokeObjectURL(u); da([i.naturalWidth, i.naturalHeight]); }; i.onerror = () => { URL.revokeObjectURL(u); da(null); }; i.src = u; });
  function zaslonSnimiUgovor(A, a, natrag) {
    A.prikazi(`${vrhAgent(A, true)}<h1>Potpisani ugovor</h1>
      <p class="sitno">Snimite svaku stranicu posebno, ravno i cijelu, pri dobrom svjetlu. Može i jedan PDF sa svim stranicama.</p>
      <label class="polje">Stranice ugovora (fotografije ili PDF, do 10 MB po datoteci)<input type="file" id="ugDat" accept="image/*,application/pdf" capture="environment" multiple></label>
      <div id="ugPopis" class="sitno"></div>
      <label style="display:flex;gap:12px;align-items:flex-start;font-size:14px;line-height:1.45;color:var(--tekst)"><input type="checkbox" id="ugSve" style="width:22px;height:22px;flex:none;margin:0"> <span>Snimio/la sam sve stranice, a potpis je vidljiv.</span></label>
      <p class="poruka" role="alert"></p>
      <div class="dno"><button class="gumb" type="button" id="ugPosalji">Pošalji</button></div>`, natrag);
    const ul = A.app.querySelector('#ugDat'); let datoteke = [];
    ul.addEventListener('change', () => { datoteke = datoteke.concat(Array.from(ul.files || [])); ul.value = ''; A.app.querySelector('#ugPopis').textContent = datoteke.length ? `Odabrano: ${datoteke.length} ${datoteke.length === 1 ? 'datoteka' : 'datoteke'}.` : ''; });
    A.app.querySelector('#ugPosalji').addEventListener('click', async (e) => {
      if (!datoteke.length) return A.greska('Snimite ili odaberite stranice ugovora.');
      if (datoteke.length > 20) return A.greska('Najviše 20 datoteka.');
      for (const f of datoteke) {
        if (f.size > 10485760) return A.greska('Datoteka je veća od 10 MB.');
        if (!/^image\//.test(f.type) && f.type !== 'application/pdf') return A.greska('Dopuštene su fotografije i PDF.');
        const d = await dimenzije(f); if (d && Math.min(d[0], d[1]) < 900) return A.greska('Fotografija je premale razlučivosti. Snimite stranicu bliže i oštrije.');
      }
      if (!A.app.querySelector('#ugSve').checked) return A.greska('Potvrdite da ste snimili sve stranice.');
      const b = e.currentTarget; A.zauzeto(b, true); const t = Date.now(); const putanje = [];
      for (let i = 0; i < datoteke.length; i++) {
        const f = datoteke[i]; const ext = ((f.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '')) || 'jpg';
        const put = `${A.S.korisnik.id}/ugovor/${t}-${i + 1}.${ext}`;
        const up = await A.sb.storage.from('agenti').upload(put, f, { contentType: f.type || undefined, upsert: false });
        if (up.error) { A.zauzeto(b, false); return A.greska('Datoteka nije učitana. Pokušajte ponovno.'); }
        putanje.push(put);
      }
      const r = await A.sb.rpc('agent_posalji_ugovor', { putanje });
      A.zauzeto(b, false);
      if (r.error) return A.greska('Slanje nije uspjelo. Pokušajte ponovno.');
      a.ugovor_sken = putanje; a.ugovor_sken_poslano = new Date().toISOString(); natrag();
    });
  }

  function zaslonKraj() {
    const A = AG.A;
    A.prikazi(`${vrhAgent(A, false)}
      <div class="sredina centar"><h1>Prijava nije aktivna</h1><p>Za pitanja pišite na animolio@mozon.hr.</p></div>
      <div class="dno"><button class="veza" id="odjava">Odjava</button></div>`);
    A.app.querySelector('#odjava').addEventListener('click', odjava);
  }

  async function odjava() { await AG.A.sb.auth.signOut(); location.reload(); }

  window.AnimolioAgent = AG;
})();
