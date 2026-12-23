/* İngilizce: önce duy, sonra bul. 1. seviyede Türkçesi de söylenir, sonra yalnız İngilizce */
Object.assign(C, {
  sut: { oz: 1, ad: 'süt', s: `<path d="M28 34 40 14h24l10 20z" fill="#cfe4ff"/><path d="M40 6h24v10H40z" fill="#2f7df0"/><path d="M26 34h48v60H26z" fill="#fff"/><path d="M26 34h12v60H26z" fill="#dfe8f7"/><path d="M26 62q12-8 24 0t24 0v32H26z" fill="#2f7df0"/><path d="M50 40q10 12 0 18-10-6 0-18z" fill="#8edcf5"/>` },
  ekmek: { oz: 1, ad: 'ekmek', s: `<path d="M8 46q0-22 24-22h36q24 0 24 22 0 12-8 14v22q0 6-6 6H22q-6 0-6-6V60q-8-2-8-14z" fill="#c9833f"/><path d="M15 46q0-15 18-15h34q18 0 18 15 0 8-8 9v26H23V55q-8-1-8-9z" fill="#f6d19a"/><path d="M34 44v10M50 42v10M66 44v10" stroke="#dda963" stroke-width="5" stroke-linecap="round"/>` },
  su: { oz: 1, ad: 'su', s: `<path d="M22 10h56l-8 84H30z" fill="#e6f7ff"/><path d="M25 36q12-7 25 0t25 0l-5.500 58h-39z" fill="#4db8ee"/><path d="M25 36q12-7 25 0t25 0l-1 9q-12 7-24 0t-24 0z" fill="#8edcf5"/><path d="M33 18l4 66" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/><circle cx="56" cy="62" r="4" fill="#d6f3ff"/><circle cx="62" cy="76" r="3" fill="#d6f3ff"/>` },
  yumurta: { oz: 1, ad: 'yumurta', s: `<path d="M50 8q30 22 30 52 0 32-30 32T20 60Q20 30 50 8z" fill="#fff3df"/><path d="M50 8Q20 30 20 60q0 32 30 32-20-34 0-84z" fill="#ecd6b4"/><ellipse cx="62" cy="38" rx="6" ry="10" fill="#fff" transform="rotate(-24 62 38)"/>` },
  peynir: { oz: 1, ad: 'peynir', s: `<path d="M6 54 66 20q24 6 28 34z" fill="#ffe27a"/><path d="M6 54h88v30H6z" fill="#ffc52e"/><circle cx="28" cy="70" r="7" fill="#e5a100"/><circle cx="56" cy="64" r="5" fill="#e5a100"/><circle cx="76" cy="74" r="6" fill="#e5a100"/><ellipse cx="58" cy="42" rx="9" ry="5" fill="#f2b90c"/>` },
  pasta: { oz: 1, ad: 'pasta', s: `<path d="M47 16h6v18h-6z" fill="#2f7df0"/><path d="M50 2q7 8 0 14-7-6 0-14z" fill="#ff8a1f"/><path d="M12 44q0-12 12-12h52q12 0 12 12v44H12z" fill="#ffb3c4"/><path d="M12 62h76v26H12z" fill="#a5642a"/><path d="M12 44q0-12 12-12h52q12 0 12 12v12q-6 10-13 0-6 10-12 0-7 10-13 0-6 10-13 0-6 10-12 0-6 10-13 0z" fill="#fff"/><circle cx="26" cy="40" r="4" fill="#ef3e4e"/><circle cx="74" cy="40" r="4" fill="#ef3e4e"/><path d="M4 86h92v8H4z" fill="#c9d3ea"/>` }
});
// [kelime, cümle içi hali, Türkçesi]
const EN = {
  renk: { kirmizi: ['Red'], mavi: ['Blue'], sari: ['Yellow'], yesil: ['Green'], turuncu: ['Orange'], mor: ['Purple'] },
  hayvan: { kedi: ['Cat'], kopek: ['Dog'], ordek: ['Duck'], tavsan: ['Rabbit'], maymun: ['Monkey'], ari: ['Bee'], inek: ['Cow'], koyun: ['Sheep'], kurbaga: ['Frog'], balik: ['Fish'], kelebek: ['Butterfly'] },
  yemek: { sut: ['Milk', 'milk'], ekmek: ['Bread', 'bread'], su: ['Water', 'water'], yumurta: ['Egg', 'an egg'], peynir: ['Cheese', 'cheese'], elma: ['Apple', 'an apple'], muz: ['Banana', 'a banana'], havuc: ['Carrot', 'a carrot'], cilek: ['Strawberry', 'a strawberry'], pasta: ['Cake', 'a cake'] },
  meslek: { doktor: ['Doctor'], asci: ['Chef'], ciftci: ['Farmer'], itfaiyeci: ['Firefighter'], polis: ['Police officer'], astronot: ['Astronaut'], ressam: ['Painter'], futbolcu: ['Football player'] },
  esya: { araba: ['Car'], ev: ['House'], top: ['Ball'], gunes: ['Sun'], agac: ['Tree'], cicek: ['Flower'], balon: ['Balloon'], tren: ['Train'], ucak: ['Plane'], gemi: ['Ship'], roket: ['Rocket'] },
  eylem: { zip: ['Jump', 'jumping', 'zıpla'], don: ['Spin', 'spinning', 'dön'], kos: ['Run', 'running', 'koş'], selam: ['Wave', 'waving', 'el salla'], uyku: ['Sleep', 'sleeping', 'uyu'] },
  sayi: Object.fromEntries(['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'].map((x, i) => [i + 1, [x]]))
};
const E = t => `{en|${t}}`, enO = () => sec(['Yes!', 'Great!', 'Good job!', 'Super!']);
// Duyduğun kelimeyi bul
function enSec(r, st, kume, ciz_, tr, sor, on) {
  const S = EN[kume], k = Object.keys(S).slice(0, on || 99), q = taze(k), y = al(k.filter(x => x !== q), [1, 1, 2, 3, 3, 4][r.sv - 1]), n = y.length + 1, w = S[q][0];
  const l = kar([q, ...y]).map(x => ({ h: ciz_(x), ok: x === q, m: r.sv < 3 ? `${E(S[x][0] + '.')} ${bas(tr(x))}. ${E(w + '?')}` : E(`This is ${S[x][0].toLowerCase()}. ${w}?`) }));
  const s = secenek(r, l, Math.max(n, 2.6), 1.7, b => { b.insertAdjacentHTML('beforeend', `<span class="soz" lang="en">${w}</span>`); r.kazan(E(`${enO()} ${w}!`) + (r.sv < 3 ? ` ${bas(tr(q))}!` : '')); }, 'kart'); s.style.gap = '4vmin'; st.append(s);
  return r.sv === 1 ? `${E(w + '!')} ${bas(tr(q))} demek. ${E(w + '?')}` : E(sor(w, S[q]));
}
const nerede = w => sec([`Where is the ${w.toLowerCase()}?`, `Find the ${w.toLowerCase()}!`, `Touch the ${w.toLowerCase()}!`]);
const eylemCiz = k => `<div class="can dngu ${k === 'uyku' ? '' : k}" style="width:100%;height:100%">${svg(k === 'uyku' ? KAHRAMAN_UYKU : KAHRAMAN)}</div>`;
const HALE = [['I am thirsty!', 'su', 'Susamış, su içti.'], ['I am hungry!', 'ekmek', 'Acıkmış, ekmek yedi.'], ['It is my birthday!', 'pasta', 'Doğum günüymüş, pasta geldi.'], ['Let’s play football!', 'top', 'Futbol oynayacakmış.'], ['I want to fly!', 'ucak', 'Uçmak istemiş.'], ['Let’s go home!', 'ev', 'Eve gitmek istemiş.']];
const SEKEN = { daire: 'circle', kare: 'square', ucgen: 'triangle', yildiz: 'star', kalp: 'heart' };
OYUN.push(
  { id: 'en_renk', bol: 3, ad: 'Colors', beceri: 'İngilizce renkler', zemin: '#e2d6ff', ikon: kucuk(boya('kirmizi').replace(/<\/?svg[^>]*>/g, ''), 2, 2, .46) + kucuk(boya('sari').replace(/<\/?svg[^>]*>/g, ''), 52, 2, .46) + kucuk(boya('yesil').replace(/<\/?svg[^>]*>/g, ''), 27, 50, .46), kur: (r, st) => enSec(r, st, 'renk', boya, k => RENK[k][0], w => sec([`Where is ${w.toLowerCase()}?`, `Touch ${w.toLowerCase()}!`])) },
  { id: 'en_sayi', bol: 3, ad: 'Numbers', beceri: 'İngilizce sayılar', zemin: '#ffe9a8', ikon: `<text x="50" y="46" text-anchor="middle" font-size="40" font-weight="800" fill="#2b2350">one</text><text x="50" y="86" text-anchor="middle" font-size="40" font-weight="800" fill="#ef3e4e">two</text>`, kur: (r, st) => enSec(r, st, 'sayi', x => rakam(+x, r.sv < 3), k => SAYI[k], w => sec([`Where is number ${w.toLowerCase()}?`, `Touch number ${w.toLowerCase()}!`]), [3, 5, 5, 10, 10, 10][r.sv - 1]) },
  { id: 'en_hayvan', bol: 3, ad: 'Animals', beceri: 'İngilizce hayvanlar', zemin: '#cdeeb8', ikon: kucuk(C.kopek.s, 0, 2, .54) + kucuk(C.ordek.s, 46, 44, .54), kur: (r, st) => enSec(r, st, 'hayvan', ciz, k => C[k].ad, nerede) },
  { id: 'en_yemek', bol: 3, ad: 'Food', beceri: 'Süt, ekmek, su gibi temel kelimeler', zemin: '#ffd3c4', ikon: kucuk(C.sut.s, -2, 0, .56) + kucuk(C.ekmek.s, 46, 46, .54), kur: (r, st) => enSec(r, st, 'yemek', ciz, k => C[k].ad, nerede) },
  { id: 'en_meslek', bol: 3, ad: 'Jobs', beceri: 'İngilizce meslekler', zemin: '#ffdcb5', ikon: kucuk(C.asci.s, 0, 0, .56) + kucuk(C.polis.s, 44, 42, .56), kur: (r, st) => enSec(r, st, 'meslek', ciz, k => C[k].ad, nerede) },
  { id: 'en_esya', bol: 3, ad: 'Things', beceri: 'Çevredeki eşyalar', zemin: '#c4e4ff', ikon: kucuk(C.araba.s, 0, 2, .54) + kucuk(C.ev.s, 46, 46, .52), kur: (r, st) => enSec(r, st, 'esya', ciz, k => C[k].ad, nerede) },
  { id: 'en_eylem', bol: 3, ad: 'Move!', beceri: 'İngilizce hareketler', zemin: '#ffc9de', ikon: kucuk(KAHRAMAN, 8, 6, .84), kur: (r, st) => enSec(r, st, 'eylem', eylemCiz, k => EN.eylem[k][2], (w, x) => `Who is ${x[1]}?`) },
  { id: 'en_cumle', bol: 3, ad: 'I want…', beceri: 'Kısa cümleleri anlama', zemin: '#b8ece2', ikon: kucuk(KAHRAMAN, -4, 26, .66) + `<circle cx="72" cy="28" r="27" fill="#fff"/>` + kucuk(C.sut.s, 53, 9, .38),
    kur(r, st) {
      const Y_ = EN.yemek, k = Object.keys(Y_), kh = el(svg(KAHRAMAN), 'it can', '--s:min(44vw,40vh)'); let l, soz, son, ist_ = 1, oz;
      if (r.sv <= 2) { const q = taze(k); l = [q, ...al(k.filter(x => x !== q), r.sv)]; oz = x => x === q; soz = E(`I want ${Y_[q][1]}, please!`) + (r.sv === 1 ? ` ${bas(C[q].ad)} istiyor.` : ''); son = E('Thank you!') + ` ${bas(C[q].ad)}!`; }
      else if (r.sv === 3) { const [c, q, t] = taze(HALE, x => x[1]); l = [q, ...al(HALE.map(x => x[1]).filter(x => x !== q), 2)]; oz = x => x === q; soz = E(c); son = E('Thank you!') + ' ' + t; }
      else if (r.sv === 4) { const [c, d] = al(Object.keys(RENK), 2), [a, b] = al(Object.keys(SEKEN), 2); l = [[a, c], [a, d], [b, c]]; oz = x => x === l[0]; const w = `${EN.renk[c][0].toLowerCase()} ${SEKEN[a]}`; soz = E(`Give me the ${w}, please!`); son = E(`Thank you! A ${w}!`); }
      else if (r.sv === 6) { const u = al(k, 3); l = [...u, ...al(k.filter(x => !u.includes(x)), 2)]; oz = x => u.includes(x); ist_ = 3; soz = E(`I want ${Y_[u[0]][1]}, ${Y_[u[1]][1]} and ${Y_[u[2]][1]}, please!`); son = E('Thank you!'); }
      else { const [a, b] = al(k, 2); l = [a, b, ...al(k.filter(x => x !== a && x !== b), 2)]; oz = x => x === a || x === b; ist_ = 2; soz = E(`I want ${Y_[a][1]} and ${Y_[b][1]}, please!`); son = E('Thank you!'); }
      const h = { el: kh, kabul: p => p.ok }, p = kar(l).map(x => { const e = el(Array.isArray(x) ? sekil(x[0], x[1]) : ciz(x), 'it kart', boy(Math.max(l.length, 3), 2.7)); e.ok = oz(x); surukle(r, e, [h], () => { e.style.visibility = 'hidden'; canlandir(kh, 'zip'); ses.hup(); if (!--ist_) r.kazan(son); else soyle(E('And?')); }); return e; });
      st.append(kh, sira(...p)); r.ipucu = () => { const e = p.find(x => x.ok && !x.kilit); return e ? [e, kh] : []; }; return soz;
    } }
);
