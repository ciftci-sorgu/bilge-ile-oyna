/* Macera: karışık görev zinciri, kahraman hareketleri, eğlence molaları, yaramaz finalleri, pelerinler */

/* ---- günlük yenilikler ---- */
// [renk, gölge, desen]. İlk macerada her gün bir yenisi açılır
const PEL = [['#ffcb1f', '#e5a800', ''], ['#ff7ab0', '#e0508c', 'benek'], ['#7ddc5a', '#55b534', ''], ['#5a4bd0', '#4335a8', 'yildiz'], ['#ff8a1f', '#d96a0b', 'serit'], ['#4fd0e0', '#29a7b8', 'benek'], ['#f5f7ff', '#cfd6ee', ''], ['#2b2350', '#1b1538', 'yildiz'], ['#c3a0ff', '#9d75e6', 'serit'], ['#a5642a', '#7d481a', 'benek'], ['#36b34a', '#258a37', 'yildiz'], ['#ffb3c4', '#f08aa2', 'serit']];
function giy(i) { K.pl = i; const [a, b, d] = PEL[i], s = document.documentElement.style; s.setProperty('--p1', a); s.setProperty('--p2', b); document.body.dataset.ds = d; }
const YSIRA = ['homur', 'kikir', 'gak', 'buzbuz', 'yutyut', 'zirt', 'yarkan', 'toztoz'];
// Oynanan her yeni gün bir yaramaz daha çıkar (dördüyle başlar). Atlanan gün bir şey kaybettirmez
function yeniGun() { if (K.gsT === bugun()) return; K.gsT = bugun(); K.gs++; K.yeniY = ''; const n = YSIRA[K.gs + 2]; if (K.gs > 1 && n) K.yeniY = n; kaydet(); }
const acikYar = () => YSIRA.filter((k, i) => i < 3 + Math.max(1, K.gs) || K.yk[k]);
const gununYar = () => K.yeniY && !K.yk[K.yeniY] ? K.yeniY : acikYar()[(K.gs + Object.values(K.yk).reduce((a, b) => a + b, 0)) % acikYar().length];
const hediyeVar = () => K.hd !== bugun() && K.pel.length < PEL.length;

/* ---- kahraman ---- */
function tepki(e) {
  const [c, s] = sec([['zip', ses.boing], ['don', ses.vin], ['gid', ses.hihi], ['kac', ses.vin], ['selam', ses.hihi]].filter(x => x[0] !== tepki.son)); tepki.son = c;
  e.classList.remove('zip', 'don', 'gid', 'kac', 'selam'); canlandir(e, c); s(); if (c === 'gid') soyle('Hi hi hi!'); else if (c === 'selam') soyle(K.ad ? `Selam ${K.ad}!` : 'Selam!');
}
// Doğru cevaptan sonra kahraman ekrandan geçer
function gecis() {
  const c = sec(['uca', 'kosa', 'tak'].filter(x => x !== gecis.son)); gecis.son = c; $$('.gecs').forEach(x => x.remove());
  const e = el(svg(KAHRAMAN), `gecs can ${c}${c === 'kosa' ? ' kos' : ''}`); document.body.append(e); c === 'tak' ? ses.hup() : setTimeout(ses.vin, 150); setTimeout(() => e.remove(), 1600);
}

/* ---- macera ---- */
const TURU = { dokun: ['farkli', 'parca', 'oruntu', 'meslek', 'hayvan', 'renk', 'duygu', 'sayi'], tasi: ['iliski', 'desen', 'golge', 'sepet', 'say', 'boyut', 'sekil'], hareket: ['balon', 'yol', 'hafiza'], mola: ['ucus', 'zipla', 'davul', 'dis'], ing: ['en_renk', 'en_sayi', 'en_hayvan', 'en_yemek', 'en_meslek', 'en_esya', 'en_eylem', 'en_cumle'], ciz: ['nokta', 'cizgi', 'sekilciz', 'rakamciz', 'harfciz'] };
function macera() {
  if (sureDoldu()) return; const sc = t => { const a = TURU[t].filter(x => !K.sonM.includes(x) && !L.includes(x)), x = sec(a.length ? a : TURU[t].filter(x => !L.includes(x))); L.push(x); }, L = [];
  sc('dokun'); sc('ing'); sc('mola'); sc(sec(['ciz', 'ciz', 'hareket'])); sc(sec(['tasi', 'tasi', 'dokun'])); K.sonM = K.sonM.concat(L).slice(-14); kaydet();
  const liste = L.map(id => OYUN.find(g => g.id === id)); secili = null; O = { liste, g: liste[0], adim: 0, n: L.length, y: gununYar(), kul: [] }; goster('oyun'); tur_();
}
function maceraEkrani(d) {
  const y = gununYar(), kh = dug(svg(KAHRAMAN), 'can', '', () => tepki(kh), 'Süper Kıvılcım'); kh.id = 'mkah';
  const b = dug(`<svg viewBox="0 0 100 100"><path d="M24 14 84 50 24 86z" fill="#fff" stroke="#fff" stroke-width="12" stroke-linejoin="round"/></svg><div>${svg(Y[y].s)}</div><em>Macera</em>`, '', '', () => { ses.vin(); macera(); }, 'Maceraya başla'); b.id = 'mbas';
  const dl = el(''); dl.id = 'dolap';
  dl.append(...K.pel.map(i => dug(svg(`<path d="M34 12Q12 40 10 88q14-7 24-1 16-7 32 0 12-6 24 1-2-48-24-76z" fill="${PEL[i][0]}"/><path d="M34 12q16 8 32 0l-4 12H38z" fill="${PEL[i][1]}"/>` + ({ yildiz: ys(34, 60, 1.6, '#fff') + ys(64, 66, 1.6, '#fff') + ys(50, 42, 1.3, '#fff'), benek: '<g fill="#fff"><circle cx="34" cy="60" r="6"/><circle cx="64" cy="68" r="6"/><circle cx="54" cy="42" r="5"/></g>', serit: '<path d="M14 72q36-8 72 0" fill="none" stroke="#fff" stroke-width="7"/>' }[PEL[i][2]] || '')), i === K.pl ? 'on' : '', '', () => { giy(i); kaydet(); ses.boing(); menu('m'); canlandir($('#mkah'), 'don'); }, 'Pelerin')));
  if (K.pel.length < PEL.length) dl.append(dug(svg(HEDIYE), hediyeVar() ? 'bek' : '', hediyeVar() ? '' : 'opacity:.45', () => { ses.tik(); soyle(hediyeVar() ? 'Macerayı bitir, hediyeni aç!' : 'Yeni hediye yarın!'); }, 'Hediye'));
  d.append(kh, b, dl);
}
const HEDIYE = `<path d="M12 44h76v44q0 6-6 6H18q-6 0-6-6z" fill="#ef3e4e"/><path d="M6 28h88v18H6z" fill="#ff6a78"/><path d="M42 28h16v66H42z" fill="#ffcb1f"/><path d="M50 28Q20 28 24 12q8-12 26 16Q68 0 76 12q4 16-26 16z" fill="none" stroke="#ffcb1f" stroke-width="7"/>`;

/* ---- finaller: her yaramaz başka türlü durdurulur ---- */
// f: sahne, y: yaramaz düğmesi, ok(): bitti. Dönen değer: {soz, coz} (coz: kendiliğinden çözer)
const yerK = (e, x, y) => { e.style.left = x + '%'; e.style.top = y + '%'; return e; };
// Bir parçayı hedefe sürükle ya da dokun
function tasiFin(e, hedef, oldu) {
  let id = null, bx, by; const bit = () => { if (e.kilit) return; e.kilit = 1; e.classList.add('sol'); e.style.transform = ''; oldu(e); };
  e.onpointerdown = v => { if (e.kilit) return; id = v.pointerId; bx = v.clientX; by = v.clientY; try { e.setPointerCapture(id); } catch (_) { } };
  e.onpointermove = v => { if (v.pointerId === id) e.style.transform = `translate(${v.clientX - bx}px,${v.clientY - by}px) scale(1.15)`; };
  e.onpointerup = v => { if (v.pointerId !== id) return; id = null; const a = hedef.getBoundingClientRect(), t = Math.hypot(v.clientX - bx, v.clientY - by) < 12; t || (v.clientX > a.left - 30 && v.clientX < a.right + 30 && v.clientY > a.top - 30 && v.clientY < a.bottom + 30) ? bit() : e.style.transform = ''; };
  e.onpointercancel = () => { id = null; e.style.transform = ''; }; e.bit = bit;
}
// Üstünde parmak gezdirme ya da art arda dokunma: ilerle(0..1)
function ov(y, ilerle, ok, cik) {
  let n = 0, lx = 0, ly = 0, tut = 0; const art = k => { if (n >= 1) return; n = Math.min(1, n + k); ilerle(n); if (n >= 1) ok(); };
  y.onpointerdown = v => { tut = 1; lx = v.clientX; ly = v.clientY; art(.07); cik(); try { y.setPointerCapture(v.pointerId); } catch (_) { } };
  y.onpointermove = v => { if (!tut) return; const d = Math.hypot(v.clientX - lx, v.clientY - ly); if (d < 14) return; lx = v.clientX; ly = v.clientY; art(Math.min(.05, d / 1400)); if (Math.random() < .2) cik(); }; y.onpointerup = y.onpointercancel = () => tut = 0;
  return () => art(1);
}
const FINAL = {
  homur(f, y, ok) { y.insertAdjacentHTML('beforeend', '<i class="fbal"></i>'); let n = 0; const v = () => { if (n >= 3) return; n++; y.lastChild.style.transform = `scale(${[0, .4, .72, 1][n]})`; kay(300 + n * 100, 700 + n * 150, .2); n === 3 ? ok() : soyle(SAYI[n] + '!'); }; y.onclick = v; return { soz: 'Dokun, balona girsin!', coz: () => { v(); v(); v(); } }; },
  kikir(f, y, ok) { const c = ov(y, n => y.firstChild.style.transform = `rotate(${Math.sin(n * 40) * 12}deg) scale(${1 + n * .12})`, () => { y.firstChild.style.transform = ''; ok(); }, () => { ses.hihi(); y.classList.add('iyi'); }); return { soz: 'Gıdıkla onu!', coz: c }; },
  toztoz(f, y, ok) { const c = ov(y, n => y.firstChild.style.transform = `scale(${1 - n * .5})`, ok, () => kay(700, 300, .12, 0, .07)); return { soz: 'Parmağınla sil!', coz: c }; },
  gak(f, y, ok) {
    y.classList.add('gez'); let n = 0; const v = () => { if (n >= 2) return; n++; if (n === 1) { ses.pat(); canlandir(y.firstChild, 'yok'); konfeti(4); soyle('Bir daha!'); return; } y.classList.remove('gez'); ses.hup(); y.insertAdjacentHTML('beforeend', `<div class="file">${svg(`<path d="M84 22 99 2" stroke="#a5642a" stroke-width="6" stroke-linecap="round"/><path d="M14 34h70q2 56-35 58T14 34z" fill="rgba(255,255,255,.25)" stroke="#fff" stroke-width="2"/><path d="M28 36q0 34 12 52M42 36q0 34 4 54M56 36q2 34-4 54M70 36q0 34-12 52M16 50h66M19 64h60M26 78h46" fill="none" stroke="#fff" stroke-width="1.800"/><ellipse cx="49" cy="34" rx="36" ry="7" fill="none" stroke="#ffcb1f" stroke-width="5"/>`)}</div>`); setTimeout(ok, 450); };
    y.addEventListener('pointerdown', v); return { soz: 'Dokun, yakala!', coz: () => { v(); v(); } };
  },
  buzbuz(f, y, ok) { const g = yerK(dug(svg(C.gunes.s), 'fdg', 'width:24vmin;height:24vmin;padding:2vmin', null, 'Güneş'), 36, 4); f.append(g); tasiFin(g, y, () => { kay(300, 900, .8); y.firstChild.style.cssText = 'transition:transform 1.1s;transform:translateY(26%) scale(1.15,.5)'; setTimeout(ok, 1100); }); return { soz: 'Güneşi ona götür, erisin!', coz: () => g.bit() }; },
  yutyut(f, y, ok) { let n = 0; const p = ['cilek', 'muz', 'elma'].map((k, i) => yerK(dug(svg(C[k].s), 'fdg', 'width:18vmin;height:18vmin', null, C[k].ad), [8, 33, 58][i], 2)); p.forEach(e => { f.append(e); tasiFin(e, y, () => { n++; ses.hup(); canlandir(y, 'zip'); y.firstChild.style.transform = `scale(${1 + n * .06})`; if (n === 3) setTimeout(() => { kay(140, 70, .5, 0, .25, 'sawtooth'); ok(); }, 500); }); }); return { soz: 'Karnını doyur!', coz: () => p.forEach(e => e.bit()) }; },
  zirt(f, y, ok) { let n = 0; const p = ['kirmizi', 'sari', 'yesil'].map((k, i) => { const b = yerK(dug('', 'fdg', `background:${RENK[k][1]};border:1.2vmin solid #fff;width:18vmin;height:18vmin`, null, RENK[k][0] + ' düğme'), [10, 35, 60][i], 2); b.onclick = () => { if (b.kilit) return; b.kilit = 1; b.classList.add('sol'); n++; nota(700 - n * 130, 0, .25); canlandir(y.firstChild, 'yok'); if (n === 3) { kay(400, 60, .8, .1, .2, 'square'); y.firstChild.style.cssText = 'transition:transform .8s;transform:rotate(10deg) translateY(4%)'; setTimeout(ok, 850); } }; f.append(b); return b; }); return { soz: 'Bütün düğmelerine bas!', coz: () => p.forEach(b => b.onclick()) }; },
  yarkan(f, y, ok) { let n = 0; const p = [0, 1, 2].map(i => { const b = yerK(dug(svg(sekilIc('yildiz', 'sari')), 'fdg', 'width:18vmin;height:18vmin;background:#2b2350', null, 'Yıldız'), [10, 35, 60][i], 2); b.onclick = () => { if (b.kilit) return; b.kilit = 1; b.classList.add('sol'); n++;[[392, 330], [349, 294], [330, 262]][n - 1].forEach((h, j) => nota(h, j * .3, .6)); if (n === 3) { y.classList.add('uyudu'); setTimeout(ok, 900); } }; f.append(b); return b; }); return { soz: 'Yıldızlara dokun, ninni çalsın!', coz: () => p.forEach(b => b.onclick()) }; }
};
let FIN = null;
function kutla() {
  R = null; const ad = O.y, y = Y[ad], k = $('#kutla'), f = $('#fin'); clearTimeout(sayac); k.className = 'ek'; f.innerHTML = ''; goster('kutla'); ses.vin();
  const h = el(svg(KAHRAMAN), 'fk can selam'), b = dug(svg(y.s), 'fy', '', null, y.ad); f.append(h, b); const no = O; let bitti = false;
  const ok = () => {
    if (bitti || k.hidden || O !== no) return; bitti = true; clearTimeout(sayac); K.yk[ad] = (K.yk[ad] || 0) + 1; b.classList.add('iyi');
    const hd = O.liste && hediyeVar(); k.classList.add('bit'); hd && k.classList.add('hdy'); kaydet(); ses.alkis(); konfeti(30); canlandir(h, 'don');
    soyle(`Yaşasın! ${y.son}`, () => { if (hd && !k.hidden && O === no) hediye(k, f); });
  };
  FIN = FINAL[ad](f, b, ok); sonSoz = FIN.soz; soyle(FIN.soz);
  const hat = () => sayac = setTimeout(() => { if (bitti || k.hidden) return; canlandir(b, 'sal'); soyle(FIN.soz); sayac = setTimeout(() => { if (!bitti && !k.hidden) FIN.coz(); }, 14000); }, 9000); hat(); f.onpointerdown = () => { if (!bitti) { clearTimeout(sayac); hat(); } };
}
function hediye(k, f) {
  const b = dug(svg(HEDIYE), 'kutu', '', () => {
    const i = PEL.findIndex((_, i) => !K.pel.includes(i)); b.remove(); if (i < 0) return k.classList.remove('hdy'); K.pel.push(i); K.hd = bugun(); giy(i); kaydet();
    const e = el(svg(KAHRAMAN), 'yenip can'); f.append(e); canlandir(e, 'don'); ses.alkis(); konfeti(30); soyle('Yeni pelerin! Yarın bir tane daha var.', () => { e.remove(); k.classList.remove('hdy'); });
  }, 'Hediyeyi aç'); f.append(b); soyle('Hediyene dokun!');
}

/* ---- eğlence molaları: doğru yanlış yok ---- */
const dongu = (r, f) => { let t0 = performance.now(); const a = t => { if (!r.canli()) return; f(Math.min(.05, Math.max(0, (t - t0) / 1000))); t0 = t; requestAnimationFrame(a); }; requestAnimationFrame(a); };
const sayi_ = n => el(Array.from({ length: n }, () => `<i>${sekil('yildiz', 'sari')}</i>`).join(''), 'msay');
OYUN.push(
  { id: 'ucus', bol: 2, ad: 'Uçuş', beceri: '', zemin: '#7fd0f7', ikon: '', kur(r, st) {
    const m = el('', 'mola'), vm = Math.min(innerWidth, innerHeight) / 100, W = innerWidth, H = innerHeight, N = 8, sy = sayi_(N); let hx = W * .2, hy = H * .5, px = hx, py = hy, n = 0, sr = 0; st.append(m);
    const bl = Array.from({ length: 4 }, (_, i) => ({ e: el(svg('<g fill="#fff"><ellipse cx="50" cy="66" rx="46" ry="22"/><circle cx="36" cy="46" r="24"/><circle cx="62" cy="40" r="28"/></g>'), 'mb'), x: W * i / 3, y: H * (.12 + .22 * i), h: W * (.07 + .02 * i) })), yl = Array.from({ length: 4 }, (_, i) => ({ e: el(svg(sekilIc('yildiz', 'sari')), 'my'), x: W * (.7 + i * .32), y: H * (.25 + .5 * Math.random()) })), kh = el(svg(KAHRAMAN), 'mk can kos');
    m.append(...bl.map(x => x.e), ...yl.map(x => x.e), kh, sy); const at = v => { px = v.clientX; py = v.clientY; }; m.onpointerdown = v => { at(v); r.bekle(); }; m.onpointermove = at;
    const topla = o => { o.x = W * 1.1 + Math.random() * W * .3; o.y = H * (.2 + .6 * Math.random()); sy.children[n].className = 'on hop'; n++; nota(420 + n * 60, 0, .2, .18); if (n >= N) r.kazan('Hepsini topladın!'); };
    dongu(r, dt => {
      sr += dt; hx += (px - hx) * Math.min(1, dt * 6); hy += (py - hy) * Math.min(1, dt * 6); kh.style.transform = `translate(${hx - 13 * vm}px,${hy - 13 * vm + Math.sin(sr * 4) * vm}px) rotate(${12 + Math.max(-15, Math.min(15, (py - hy) * .06))}deg)`;
      bl.forEach(o => { o.x -= o.h * dt; if (o.x < -40 * vm) o.x = W * 1.05; o.e.style.transform = `translate(${o.x}px,${o.y}px)`; });
      yl.forEach(o => { o.x -= W * .2 * dt; const dx = o.x - hx, dy = o.y - hy, u = Math.hypot(dx, dy); if (sr > 12 && u < 40 * vm) { o.x -= dx * dt * 3; o.y -= dy * dt * 3; } if (o.x < -14 * vm) { o.x = W * 1.1; o.y = H * (.2 + .6 * Math.random()); } o.e.style.transform = `translate(${o.x - 6 * vm}px,${o.y - 6 * vm}px)`; if (u < 17 * vm && r.canli()) topla(o); });
      if (sr > 40) r.kazan('Harika uçtun!');
    });
    r.coz = () => { while (r.canli()) topla(yl[0]); }; return 'Parmağınla uçur, yıldızları topla!';
  } },
  { id: 'zipla', bol: 2, ad: 'Zıpla', beceri: '', zemin: '#4b3fa8', ikon: '', kur(r, st) {
    const N = 6, m = el(`<div class="aym">${svg('<circle cx="50" cy="50" r="44" fill="#ffe9a3"/><g fill="#f2cf6b"><circle cx="34" cy="38" r="9"/><circle cx="64" cy="58" r="12"/><circle cx="42" cy="70" r="6"/></g>')}</div><div class="tramb"></div>`, 'mola'), kh = el(svg(KAHRAMAN), 'zkah can'), sy = sayi_(N); let n = 0, mes = 0; m.append(kh, sy); st.append(m);
    const v = () => { if (mes || !r.canli()) return; mes = 1; n++; r.bekle(); kh.style.setProperty('--h', innerHeight * (.1 + .5 * n / N) + 'px'); kh.style.setProperty('--r', n % 3 === 0 ? '360deg' : '0deg'); kh.classList.remove('zpl'); void kh.offsetWidth; kh.classList.add('zpl'); kay(160, 400 + n * 130, .4, 0, .2); sy.children[n - 1].className = 'on hop'; setTimeout(() => { if (n >= N) { canlandir(m.querySelector('.aym'), 'hop'); r.kazan('Aya kadar zıpladı!'); } mes = 0; }, n >= N ? 480 : 900); };
    m.onpointerdown = v; r.ipucu = () => [m.querySelector('.tramb')]; r.coz = v; return 'Dokun, aya kadar zıplasın!';
  } },
  { id: 'davul', bol: 2, ad: 'Müzik', beceri: '', zemin: '#ffb3d1', ikon: '', kur(r, st) {
    const kh = el(svg(KAHRAMAN), 'dkah can'), d = el('', 'davul'); let n = 0;
    Object.keys(RENK).forEach((k, i) => { const b = dug('', '', `background:${RENK[k][1]}`, null, RENK[k][0]); b.addEventListener('pointerdown', () => { nota([262, 294, 330, 392, 440, 523][i], 0, .5, .25); b.classList.remove('vur'); void b.offsetWidth; b.classList.add('vur'); kh.classList.remove('zip', 'don', 'gid'); void kh.offsetWidth; canlandir(kh, ['zip', 'gid', 'don'][i % 3]); if (!r.canli()) return; r.bekle(); if (++n >= 14) r.kazan('Ne güzel çaldın!'); }); d.append(b); });
    st.append(kh, d); r.ipucu = () => [d.children[rs(6)]]; r.coz = () => { for (let i = 0; i < 14; i++) d.children[i % 6].dispatchEvent(new PointerEvent('pointerdown')); }; return 'Dokun, müzik yap!';
  } }
);
giy(PEL[K.pl] ? K.pl : 0); menu('m');
