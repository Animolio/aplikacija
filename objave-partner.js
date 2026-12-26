/* Animolio — objave za društvene mreže s partnerovim kodom (zimski komplet, odobreno 26.12.2026.)
   Osnovna slika je gotova objava bez retka s kodom; kod i „1 € manje po bočici” crtaju se ovdje. */
(function () {
  'use strict';
  const KRAJ = ' Kod {kod}: 1 € manje po bočici na animolio.eu.';
  // [datoteka, naslov, y pilule u objavi 1:1, y u storyju, tekst objave]
  const OBJAVE = [
    ['Main', 'Begi odobrava', 937, 1690.8, 'Begi je odobrio sva tri seruma. SVEN, MARCY i FLUFFY: ozonizirana ulja, ručno punjena u Budaševu.' + KRAJ + ' FLUFFY i TRILOGY sadrže eterično ulje čajevca i nisu za mačke. #oglas #animolio'],
    ['Sven', 'SVEN · Daj šapu', 937, 1613.3, 'Daj šapu! SVEN je serum s lavandom. Njeguje ispucane šape i njuškicu i stvara zaštitnu barijeru.' + KRAJ + ' SVEN je za pse, za mačke preporučujemo MARCY. #oglas #animolio'],
    ['Marcy', 'MARCY', 973, 1613.3, 'MARCY je nježan serum bez eteričnih ulja. Njeguje šape i njuškicu, za mačke i osjetljive ljubimce, i smije se polizati.' + KRAJ + ' #oglas #animolio'],
    ['Fluffy', 'FLUFFY', 937, 1613.3, 'FLUFFY njeguje suhu i nadraženu kožu i dlaku, i kožu sklonu svrbežu.' + KRAJ + ' FLUFFY sadrži eterično ulje čajevca, zato je samo za pse. #oglas #animolio'],
    ['Zima', 'Zimska njega', 973, 1613.3, 'Vani hladno, šape na toplom. Poslije zimske šetnje: SVEN za pse, MARCY za pse i mačke.' + KRAJ + ' #oglas #animolio'],
    ['Budasevo', 'Iz Budaševa', 973, 1613.3, 'Ozonizirana ulja iz Budaševa. Svaku šaržu prije punjenja analizira ovlašteni laboratorij.' + KRAJ + ' #oglas #animolio'],
    ['Spava', 'SVEN s lavandom', 973, 1613.3, 'SVEN s lavandom njeguje ispucane šape i njuškicu i stvara zaštitnu barijeru.' + KRAJ + ' SVEN je za pse. #oglas #animolio'],
    ['Portret', 'Njuškica', 973, 1613.3, 'Njuškica zna što je dobro. MARCY njeguje šape i njuškicu, bez eteričnih ulja, i smije se polizati.' + KRAJ + ' #oglas #animolio'],
    ['Sapa', 'Prvo pomiriši', 937, 1613.3, 'Prvo pomiriši, onda šape. SVEN, serum s lavandom, njeguje ispucane šape i njuškicu.' + KRAJ + ' SVEN je za pse, za mačke preporučujemo MARCY. #oglas #animolio'],
    ['Kap', 'Kap po kap', 937, 1613.3, 'Kap po kap za kožu i dlaku. FLUFFY njeguje suhu i nadraženu kožu i dlaku.' + KRAJ + ' FLUFFY sadrži eterično ulje čajevca i nije za mačke. #oglas #animolio']
  ];
  const V = '20261227a';
  const fontovi = () => Promise.all(['600 22px "Hanken Grotesk"', '400 21px "Hanken Grotesk"'].map((f) => document.fonts ? document.fonts.load(f) : 0)).catch(() => {});
  const slika = (src) => new Promise((ok, ne) => { const i = new Image(); i.onload = () => ok(i); i.onerror = ne; i.src = src; });

  // Tekst s razmakom slova (canvas letterSpacing nije svugdje podržan)
  function sirina(c, t, raz) { let w = 0; for (const z of t) w += c.measureText(z).width + raz; return w - raz; }
  function pisi(c, t, x, y, raz) { for (const z of t) { c.fillText(z, x, y); x += c.measureText(z).width + raz; } }

  async function nacrtaj(o, story, kod) {
    await fontovi();
    const img = await slika(`objave/${story ? 'story-' : ''}${o[0]}.jpg?v=${V}`);
    const cv = document.createElement('canvas'); cv.width = img.naturalWidth; cv.height = img.naturalHeight;
    const c = cv.getContext('2d'); c.drawImage(img, 0, 0);
    const x = story ? 72 : 64, y = story ? o[3] : o[2], h = story ? 53 : 51, fs = story ? 22 : 21, tfs = story ? 21 : 20;
    const t = 'KOD ' + kod, raz = fs * 0.04;
    c.font = `600 ${fs}px "Hanken Grotesk", system-ui, sans-serif`;
    const w = sirina(c, t, raz) + 48;
    c.fillStyle = '#F7E1D7'; c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, h, h / 2); else { const r = h / 2; c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); }
    c.fill();
    c.fillStyle = '#3A2A21'; c.textBaseline = 'middle'; pisi(c, t, x + 24, y + h / 2 + 1, raz);
    c.font = `400 ${tfs}px "Hanken Grotesk", system-ui, sans-serif`; c.fillStyle = '#F6EDE6';
    c.fillText('1 € manje po bočici', x + w + 16, y + h / 2 + 1);
    return new Promise((ok) => cv.toBlob(ok, 'image/jpeg', 0.9));
  }

  function zaslon(A, p, vrh, natrag) {
    let story = false;
    const kod = p.kod;
    const crtaj = () => {
      A.prikazi(`${vrh}<h1>Objave za društvene mreže</h1>
        <p class="sitno" style="margin:0">Na svakoj objavi već je vaš kod ${A.esc(kod)}. Uz objavu kopirajte i gotov tekst. Oznaka #oglas mora ostati jer se radi o plaćenoj suradnji.</p>
        <div style="display:flex;gap:8px"><button class="gumb ${story ? 'drugi' : ''} mali" type="button" id="kv">Objava 1:1</button><button class="gumb ${story ? '' : 'drugi'} mali" type="button" id="st">Story 9:16</button></div>
        <div id="objave" style="display:flex;flex-direction:column;gap:16px"></div>
        <p class="sitno">Smijete objavljivati i vlastite fotografije i tekstove, ali samo s odobrenim tvrdnjama iz Akademije i s oznakom #oglas.</p>
        <p class="poruka" role="alert"></p>`, natrag);
      window.scrollTo(0, 0);
      A.app.querySelector('#kv').addEventListener('click', () => { if (story) { story = false; crtaj(); } });
      A.app.querySelector('#st').addEventListener('click', () => { if (!story) { story = true; crtaj(); } });
      const el = A.app.querySelector('#objave');
      el.innerHTML = OBJAVE.map((o, i) => `<div class="kartica" data-i="${i}"><span class="oznaka">${i + 1} · ${A.esc(o[1])}</span>
        <div class="ob-slika" style="aspect-ratio:${story ? '9/16' : '1/1'};background:#2A1F18;border-radius:10px;overflow:hidden${story ? ';max-width:280px;width:100%;align-self:center' : ''}"></div>
        <p style="margin:0;font-size:14px;line-height:1.45;white-space:pre-wrap">${A.esc(o[4].replace('{kod}', kod))}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="gumb mali" type="button" data-preuzmi="${i}">Spremi sliku</button><button class="gumb drugi mali" type="button" data-tekst="${i}">Kopiraj tekst</button></div></div>`).join('');
      const blobovi = {};
      OBJAVE.forEach((o, i) => {
        blobovi[i] = nacrtaj(o, story, kod).then((b) => {
          const u = URL.createObjectURL(b);
          const okvir = el.querySelector(`[data-i="${i}"] .ob-slika`);
          if (okvir) okvir.innerHTML = `<img src="${u}" alt="${A.esc(o[1])}" style="width:100%;height:100%;display:block;object-fit:cover">`;
          return b;
        }).catch(() => null);
      });
      el.querySelectorAll('[data-preuzmi]').forEach((b) => b.addEventListener('click', async () => {
        const i = Number(b.dataset.preuzmi); const o = OBJAVE[i];
        const blob = await blobovi[i]; if (!blob) return A.greska('Slika se nije učitala. Pokušajte ponovno.');
        const ime = `animolio-${i + 1}-${o[0].toLowerCase()}${story ? '-story' : ''}-${kod}.jpg`;
        const f = new File([blob], ime, { type: 'image/jpeg' });
        try { if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = ime; document.body.appendChild(a); a.click(); a.remove();
      }));
      el.querySelectorAll('[data-tekst]').forEach((b) => b.addEventListener('click', async () => {
        const t = OBJAVE[Number(b.dataset.tekst)][4].replace('{kod}', kod);
        try { await navigator.clipboard.writeText(t); b.textContent = 'Kopirano'; setTimeout(() => { b.textContent = 'Kopiraj tekst'; }, 1800); } catch (e) { A.greska('Tekst nije kopiran. Označite ga i kopirajte ručno.'); }
      }));
    };
    crtaj();
  }
  window.AnimolioObjave = { zaslon, OBJAVE, nacrtaj };
})();
