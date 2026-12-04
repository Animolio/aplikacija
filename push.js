/* Animolio — obavijesti na mobitel (web push) za MOZON, agente i partnere. 3.12.2026. */
(function () {
  'use strict';
  const podrzano = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const ios = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const naPocetnom = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  const bajtovi = (s) => {
    const p = '='.repeat((4 - (s.length % 4)) % 4);
    const b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/'));
    return Uint8Array.from(b, (c) => c.charCodeAt(0));
  };
  async function registracija() {
    let r = await navigator.serviceWorker.getRegistration();
    if (!r) r = await navigator.serviceWorker.register('sw.js');
    await navigator.serviceWorker.ready;
    return navigator.serviceWorker.getRegistration();
  }
  async function pretplata() {
    const r = await navigator.serviceWorker.getRegistration();
    return r ? r.pushManager.getSubscription() : null;
  }

  // 'ukljuceno' | 'iskljuceno' | 'blokirano' | 'ios' | 'nema'
  async function stanje(sb) {
    if (!podrzano()) return ios() && !naPocetnom() ? 'ios' : 'nema';
    if (Notification.permission === 'denied') return 'blokirano';
    const s = await pretplata();
    if (!s || Notification.permission !== 'granted') return 'iskljuceno';
    const { data } = await sb.rpc('push_imam_pretplatu', { p_endpoint: s.endpoint });
    return data === true ? 'ukljuceno' : 'iskljuceno';
  }

  async function ukljuci(sb, pocetna) {
    const dozvola = await Notification.requestPermission();
    if (dozvola !== 'granted') return dozvola === 'denied' ? 'blokirano' : 'iskljuceno';
    const r = await registracija();
    const { data: kljuc, error } = await sb.rpc('push_javni_kljuc');
    if (error || !kljuc) throw new Error('kljuc');
    let s = await r.pushManager.getSubscription();
    if (!s) s = await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bajtovi(kljuc) });
    const j = s.toJSON();
    const { data: ok, error: e2 } = await sb.rpc('push_pretplata_spremi', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_pocetna: pocetna || './' });
    if (e2 || ok !== true) throw new Error('spremi');
    return 'ukljuceno';
  }

  async function iskljuci(sb) {
    const s = await pretplata();
    if (s) { await sb.rpc('push_pretplata_brisi', { p_endpoint: s.endpoint }); await s.unsubscribe(); }
    return 'iskljuceno';
  }

  const TEKST = {
    ukljuceno: 'Obavijesti su uključene na ovom uređaju.',
    iskljuceno: 'Obavijest stiže i kad je aplikacija zatvorena: odobrenja, novi partneri, isplate i važne obavijesti.',
    blokirano: 'Obavijesti su blokirane. Uključite ih u postavkama mobitela ili preglednika za ovu aplikaciju.',
    ios: 'Na iPhoneu obavijesti rade kad je aplikacija na početnom zaslonu. U Safariju dodirnite Dijeli, pa Dodaj na početni zaslon, i otvorite aplikaciju s nove ikone.',
    nema: 'Ovaj preglednik ne podržava obavijesti.'
  };

  function kartica() {
    return '<section class="kartica" id="pushKartica"><span class="oznaka">OBAVIJESTI</span><span class="sitno" id="pushTekst">Provjeravam…</span><div id="pushGumb"></div><p class="poruka" id="pushPoruka" role="alert"></p></section>';
  }

  // Popunjava karticu ili traku (root) i veže gumb. pocetna: './' ili 'mozon.html'.
  async function vezi(root, sb, pocetna, nakon) {
    const t = root.querySelector('#pushTekst'), g = root.querySelector('#pushGumb'), p = root.querySelector('#pushPoruka');
    if (!t || !g) return;
    const crtaj = (st) => {
      t.textContent = TEKST[st] || '';
      g.innerHTML = st === 'ukljuceno' ? '<button class="gumb drugi mali" type="button" data-push="iskljuci">Isključi obavijesti</button>'
        : st === 'iskljuceno' ? '<button class="gumb mali" type="button" data-push="ukljuci">Uključi obavijesti</button>' : '';
      if (nakon) nakon(st);
    };
    let st = 'nema';
    try { st = await stanje(sb); } catch (e) { /* prikaz bez stanja */ }
    crtaj(st);
    g.addEventListener('click', async (e) => {
      const b = e.target.closest('[data-push]'); if (!b) return;
      b.disabled = true; if (p) p.textContent = '';
      try { crtaj(b.dataset.push === 'ukljuci' ? await ukljuci(sb, pocetna) : await iskljuci(sb)); }
      catch (er) { b.disabled = false; if (p) p.textContent = 'Obavijesti se nisu uključile. Pokušajte ponovno.'; }
    });
  }

  // Jednokratna traka na početnim zaslonima dok obavijesti nisu uključene
  const odbijeno = () => { try { return localStorage.getItem('animolio_push_ne') === '1'; } catch (e) { return false; } };
  async function traka(root, sb, pocetna) {
    if (!root || odbijeno() || root.querySelector('#pushTraka')) return;
    let st; try { st = await stanje(sb); } catch (e) { return; }
    if (st !== 'iskljuceno' && st !== 'ios') return;
    const el = document.createElement('section');
    el.className = 'kartica'; el.id = 'pushTraka';
    el.innerHTML = '<span class="oznaka">OBAVIJESTI</span><span class="sitno" id="pushTekst"></span><div id="pushGumb"></div><p class="poruka" id="pushPoruka" role="alert"></p><button class="veza" type="button" data-push-ne>Ne sada</button>';
    const vrh = root.querySelector('.vrh');
    if (vrh && vrh.nextSibling) vrh.parentNode.insertBefore(el, vrh.nextSibling); else root.prepend(el);
    el.querySelector('[data-push-ne]').addEventListener('click', () => { try { localStorage.setItem('animolio_push_ne', '1'); } catch (e) {} el.remove(); });
    vezi(el, sb, pocetna, (s) => { if (s === 'ukljuceno') setTimeout(() => el.remove(), 1500); });
  }

  // Instalacija aplikacije na početni zaslon (4.12.2026.)
  let ponuda = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); ponuda = e; document.querySelectorAll('[data-inst-gumb]').forEach((g) => { g.style.display = ''; }); document.querySelectorAll('[data-inst-tekst]').forEach((t) => { t.textContent = ''; }); });
  window.addEventListener('appinstalled', () => { ponuda = null; document.querySelectorAll('#instKartica, #instTraka').forEach((el) => el.remove()); });
  const instTekst = () => ios()
    ? 'U Safariju dodirnite Dijeli, pa Dodaj na početni zaslon.'
    : 'U izborniku preglednika (tri točkice gore desno) odaberite Instaliraj aplikaciju ili Dodaj na početni zaslon.';
  function instKartica(id) {
    if (naPocetnom()) return '';
    return `<section class="kartica" id="${id || 'instKartica'}"><span class="oznaka">APLIKACIJA NA MOBITELU</span>` +
      `<button class="gumb mali" type="button" data-inst-gumb${ponuda ? '' : ' style="display:none"'}>Instaliraj aplikaciju</button>` +
      `<span class="sitno" data-inst-tekst>${ponuda ? '' : instTekst()}</span></section>`;
  }
  function veziInst(root) {
    root.querySelectorAll('[data-inst-gumb]').forEach((g) => g.addEventListener('click', async () => {
      if (!ponuda) return;
      ponuda.prompt();
      try { await ponuda.userChoice; } catch (e) { /* bez odgovora */ }
      ponuda = null;
    }));
  }
  const instOdbijeno = () => { try { return localStorage.getItem('animolio_inst_ne') === '1'; } catch (e) { return false; } };
  function instTraka(root) {
    if (!root || naPocetnom() || instOdbijeno() || root.querySelector('#instTraka')) return;
    const el = document.createElement('div');
    el.innerHTML = instKartica('instTraka');
    const k = el.firstElementChild; if (!k) return;
    const ne = document.createElement('button'); ne.className = 'veza'; ne.type = 'button'; ne.textContent = 'Ne sada';
    ne.addEventListener('click', () => { try { localStorage.setItem('animolio_inst_ne', '1'); } catch (e) {} k.remove(); });
    k.appendChild(ne);
    const vrh = root.querySelector('.vrh');
    if (vrh && vrh.nextSibling) vrh.parentNode.insertBefore(k, vrh.nextSibling); else root.prepend(k);
    veziInst(k);
  }

  window.AnimolioPush = { podrzano, stanje, ukljuci, iskljuci, kartica, vezi, traka, instKartica, veziInst, instTraka };
})();
