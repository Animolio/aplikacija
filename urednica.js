/* Animolio aplikacija — urednica (3.11.2026., prošireno 8.12.2026.)
   Pregled: samo čitanje, bez osobnih podataka (ured_pregled).
   Partneri: vlastiti kod bez provizije, QR za novog partnera, popis njezinih partnera.
   Uređivanje: blog objave, savjeti tjedna i lekcije Akademije — Claude piše nacrt, urednica mijenja i odobrava. */
(function () {
  'use strict';
  const U = { kartica: 'pregled' };
  const datum = (d) => { const [g, m, dan] = String(d).slice(0, 10).split('-'); return `${Number(dan)}. ${Number(m)}. ${g}.`; };
  const kratko = (d) => { const [, m, dan] = String(d).slice(0, 10).split('-'); return `${Number(dan)}. ${Number(m)}.`; };
  const eur = (n) => Number(n || 0).toLocaleString('hr-HR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  const MJ = ['siječanj', 'veljača', 'ožujak', 'travanj', 'svibanj', 'lipanj', 'srpanj', 'kolovoz', 'rujan', 'listopad', 'studeni', 'prosinac'];
  const mjesec = (s) => { const [g, m] = s.split('-'); return `${MJ[Number(m) - 1]} ${g}.`; };
  const narudzbi = (n) => { n = Number(n); const d = n % 10, s = n % 100; return `${n} ${d === 1 && s !== 11 ? 'narudžba' : d >= 2 && d <= 4 && (s < 12 || s > 14) ? 'narudžbe' : 'narudžbi'}`; };
  const svg = (p) => `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">${p}</svg>`;
  const IK = {
    pregled: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    partneri: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.4 6-5.4s5.4 2 6 5.4"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.6c2.6.2 4.4 2 5 5.4"/>',
    uredivanje: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'
  };
  const red = (lijevo, desno) => `<div class="ured-red" style="display:flex;justify-content:space-between;align-items:baseline;gap:10px;padding:8px 0;border-top:1px solid var(--rub)"><span>${lijevo}</span><span class="sitno" style="text-align:right">${desno}</span></div>`;

  function izbornik() {
    return `<nav class="donji-izbornik" aria-label="Glavni izbornik" style="grid-template-columns:repeat(3,minmax(0,1fr))">${[['pregled', 'Pregled'], ['partneri', 'Partneri'], ['uredivanje', 'Uređivanje']]
      .map(([k, t]) => `<button type="button" data-kartica="${k}" ${k === U.kartica ? 'aria-current="page"' : ''}>${svg(IK[k])}<span>${t}</span></button>`).join('')}</nav>`;
  }

  /* ---------- Pregled ---------- */
  async function pregled(A) {
    const { data: d, error } = await A.sb.rpc('ured_pregled');
    if (error || !d) return '<h1>Pregled</h1><div class="okvir">Podaci se trenutno ne mogu učitati.</div>';
    const e = A.esc;
    const stP = { prijava: 'Čeka odobrenje', odobren: 'Aktivan', raskinut: 'Suradnja završena' };
    const stA = { potpisano: 'Čeka odobrenje', odobren: 'Aktivan' };
    const prod = d.prodaje_mj.length
      ? d.prodaje_mj.map((p) => red(`<b>${e(mjesec(p.mj))}</b>`, `${narudzbi(p.narudzbi)} · ${p.komada} kom · ${eur(p.iznos)}`)).join('')
      : '<p class="sitno">Nema prodaja.</p>';
    const partneri = d.partneri.length
      ? d.partneri.map((p) => red(`<b>${e(p.naziv)}</b><br><span class="sitno">${p.kod ? e(p.kod) + ' · ' : ''}${p.agent ? 'agent ' + e(p.agent) : ''}</span>`,
        `${stP[p.stanje] || e(p.stanje)}<br>Ugovor: ${p.ugovor ? 'potpisan' : 'nije potpisan'}<br>${p.komada_30} kom / 30 dana`)).join('')
      : '<p class="sitno">Nema partnera.</p>';
    const agenti = d.agenti.length
      ? d.agenti.map((a) => red(`<b>${e(a.ime)}</b><br><span class="sitno">${e(a.kod || '')}</span>`,
        `${stA[a.stanje] || e(a.stanje)}<br>${a.partnera} aktivnih partnera${a.bez_provizije ? '<br>bez provizije' : ''}`)).join('')
      : '<p class="sitno">Nema agenata.</p>';
    const kodovi = d.po_kodu.filter((k) => Number(k.narudzbi) > 0);
    const kod = kodovi.length
      ? kodovi.map((k) => red(`<b>${e(k.kod)}</b><br><span class="sitno">${e(k.naziv || '')}</span>`, `${narudzbi(k.narudzbi)} · ${k.komada} kom<br>${eur(k.iznos)}`)).join('')
      : '<p class="sitno">Još nema narudžbi s kodom.</p>';
    return `<h1>Pregled</h1>
      <style>.kartica .ured-red:first-child{border-top:0!important}</style>
      <h2>Prodaje s kodovima po mjesecima</h2><section class="kartica">${prod}</section>
      <h2>Kodovi s narudžbama</h2><section class="kartica">${kod}</section>
      <h2>Partneri</h2><section class="kartica">${partneri}</section>
      <h2>Agenti</h2><section class="kartica">${agenti}</section>
      <h2>Isplate</h2><section class="kartica">${red('Isplaćeno agentima', eur(d.isplate.agentima))}${red('Isplaćeno partnerima', eur(d.isplate.partnerima))}${red('Čeka isplatu', eur(d.isplate.ceka))}</section>
      <h2>Animolio klub</h2><section class="kartica">${red('Članova', d.klub.clanova)}${red('Ljubimaca', d.klub.ljubimaca)}</section>`;
  }

  /* ---------- Partneri ---------- */
  async function partneri(A) {
    const { data: kod, error } = await A.sb.rpc('ured_kod');
    if (error || !kod) return '<h1>Partneri</h1><div class="okvir">Kod se trenutno ne može učitati.</div>';
    U.kod = kod;
    const popis = window.AnimolioPartner ? await window.AnimolioPartner.mojiPartneri(A) : '';
    return `<h1>Partneri</h1>
      <section class="kartica"><span class="oznaka">VAŠ KOD</span><b style="font-size:26px;letter-spacing:.04em">${A.esc(kod)}</b>
        <div class="red-gumbi"><button class="gumb naglaseni" type="button" id="noviPartner">Novi partner</button>${navigator.share ? '<button class="gumb" type="button" id="podijeli">Pošalji poveznicu</button>' : ''}</div></section>
      <h2>Vaši partneri</h2><section class="kartica">${popis}</section>`;
  }
  const adresa = () => location.origin + location.pathname.replace(/[^/]*$/, '');

  /* ---------- Uređivanje ---------- */
  async function uredivanje(A) {
    const { sb, esc } = A;
    const od = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
    const [s1, s2, s3] = await Promise.all([
      sb.from('blog_objave').select('id, objava, pregled_do, naslov, uvod, tekst, opis, napomena, odobreno').gte('objava', od).order('objava'),
      sb.from('savjeti').select('id, od, tekst, odobreno').gte('od', od).order('od'),
      sb.from('akademija_lekcije').select('id, redni, naslov, tekst, napomena, odobreno').order('redni')
    ]);
    const stanje = (o) => `<span class="stanje ${o ? 'da' : ''}">${o ? 'Odobreno' : 'Čeka odobrenje'}</span>`;
    const gumbi = (o) => `<div class="red-gumbi"><button class="gumb naglaseni mali" type="button" data-radnja="odobri">${o ? 'Spremi izmjene' : 'Spremi i odobri'}</button>${o ? '<button class="veza" type="button" data-radnja="povuci">Povuci odobrenje</button>' : ''}</div>`;
    const blog = (s1.data || []).map((b) => `<details class="kartica blog" data-tablica="blog_objave" data-id="${b.id}">
        <summary><div class="red-oznaka"><span class="oznaka">OBJAVA ${esc(datum(b.objava))} · PREGLED DO ${esc(kratko(b.pregled_do))}</span>${stanje(b.odobreno)}</div><span class="naslov-sazetak">${esc(b.naslov)}</span></summary>
        <label class="polje">Naslov<input type="text" data-polje="naslov" maxlength="120" value="${esc(b.naslov)}"></label>
        <label class="polje">Uvod<textarea data-polje="uvod" rows="3">${esc(b.uvod)}</textarea></label>
        <label class="polje">Tekst<textarea data-polje="tekst" rows="18">${esc(b.tekst)}</textarea></label>
        <label class="polje">Opis za tražilice<textarea data-polje="opis" rows="2" maxlength="200">${esc(b.opis)}</textarea></label>
        ${b.napomena ? `<p class="sitno"><b>Napomena:</b> ${esc(b.napomena)}</p>` : ''}
        ${gumbi(b.odobreno)}
      </details>`).join('');
    const savjeti = (s2.data || []).map((s) => `<section class="kartica" data-tablica="savjeti" data-id="${s.id}">
        <div class="red-oznaka"><span class="oznaka">TJEDAN OD ${esc(datum(s.od))}</span>${stanje(s.odobreno)}</div>
        <textarea data-polje="tekst" rows="5" maxlength="600" aria-label="Tekst savjeta za tjedan od ${esc(datum(s.od))}">${esc(s.tekst)}</textarea>
        ${gumbi(s.odobreno)}
      </section>`).join('');
    const lekcije = (s3.data || []).map((l) => `<details class="kartica blog" data-tablica="akademija_lekcije" data-id="${l.id}">
        <summary><div class="red-oznaka"><span class="oznaka">LEKCIJA ${l.redni}</span>${stanje(l.odobreno)}</div><span class="naslov-sazetak">${esc(l.naslov)}</span></summary>
        <label class="polje">Naslov<input type="text" data-polje="naslov" maxlength="120" value="${esc(l.naslov)}"></label>
        <label class="polje">Tekst<textarea data-polje="tekst" rows="16">${esc(l.tekst)}</textarea></label>
        ${l.napomena ? `<p class="sitno"><b>Napomena:</b> ${esc(l.napomena)}</p>` : ''}
        ${gumbi(l.odobreno)}
      </details>`).join('');
    const prazno = '<div class="okvir">Trenutno nema prijedloga za pregled.</div>';
    const g = s1.error || s2.error || s3.error;
    return `<h1>Uređivanje</h1>
      <h2>Blog objave</h2>${blog || prazno}
      <h2>Savjeti tjedna</h2>${savjeti || prazno}
      <h2>Akademija</h2>${lekcije || prazno}
      ${g ? '<div class="okvir">Dio sadržaja se nije učitao. Pokušajte ponovno.</div>' : ''}`;
  }

  async function zaslon(A) {
    const fn = { pregled, partneri, uredivanje }[U.kartica] || pregled;
    const sadrzaj = await fn(A);
    A.prikazi(`${A.zaglavlje('ANIMOLIO UREDNICA')}<div class="teren">${sadrzaj}<p class="poruka" role="alert"></p>
      <div class="dno"><button class="veza" type="button" id="odjava">Odjava</button></div></div>${izbornik()}`);
    A.app.classList.add('s-izbornikom');
    A.vezPostavke(() => zaslon(A));
    A.app.querySelector('#odjava').addEventListener('click', A.odjava);
    A.app.querySelectorAll('[data-kartica]').forEach((b) => b.addEventListener('click', () => { U.kartica = b.dataset.kartica; zaslon(A); window.scrollTo(0, 0); }));
    const np = A.app.querySelector('#noviPartner');
    if (np && window.AnimolioPartner) np.addEventListener('click', () => window.AnimolioPartner.agentQR(A, { kod: U.kod }, () => zaslon(A)));
    const pd = A.app.querySelector('#podijeli');
    if (pd) pd.addEventListener('click', () => navigator.share({ title: 'Animolio partner', url: adresa() + '?partner=' + encodeURIComponent(U.kod) }).catch(() => {}));
    A.app.querySelectorAll('[data-radnja]').forEach((b) => b.addEventListener('click', async () => {
      const k = b.closest('[data-id]'); const odobri = b.dataset.radnja === 'odobri';
      const promjena = {};
      k.querySelectorAll('[data-polje]').forEach((p) => { promjena[p.dataset.polje] = p.value.trim(); });
      if (odobri && (promjena.tekst || '').length < 20) return A.greska('Tekst je prekratak.');
      if (odobri && k.dataset.tablica !== 'savjeti' && !promjena.naslov) return A.greska('Upišite naslov.');
      A.zauzeto(b, true);
      const { error: e } = await A.sb.from(k.dataset.tablica).update(odobri ? Object.assign(promjena, { odobreno: true }) : { odobreno: false }).eq('id', Number(k.dataset.id));
      A.zauzeto(b, false);
      if (e) return A.greska('Nije spremljeno. Pokušajte ponovno.');
      zaslon(A);
    }));
  }

  window.AnimolioUrednica = {
    async preuzmi(A) {
      const { data } = await A.sb.rpc('je_urednik');
      if (data !== true) return false;
      await zaslon(A); return true;
    }
  };
})();
