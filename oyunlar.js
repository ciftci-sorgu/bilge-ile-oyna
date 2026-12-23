const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const rs = n => Math.floor(Math.random() * n), sec = a => a[rs(a.length)];
const kar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = rs(i + 1);[a[i], a[j]] = [a[j], a[i]]; } return a; };
const al = (a, n) => kar(a).slice(0, n);
const HEP = Object.keys(C).filter(k => !C[k].oz), tur = t => HEP.filter(k => C[k].tur === t), YONLU = HEP.filter(k => C[k].yon);
const SAYI = ['sıfır', 'bir', 'iki', 'üç', 'dört', 'beş', 'altı', 'yedi', 'sekiz', 'dokuz', 'on', 'on bir', 'on iki', 'on üç', 'on dört', 'on beş', 'on altı', 'on yedi', 'on sekiz', 'on dokuz', 'yirmi'];
const bas = s => s.charAt(0).toLocaleUpperCase('tr') + s.slice(1);

/* ---- kayıt (yalnızca bu cihazda) ---- */
let K = { ad: '', ses: true, dk: 20, tavan: 5, zv: 0, g: {}, od: [], yk: {}, pel: [0], pl: 0, gs: 0, hd: '', sonM: [], gun: '', sn: 0 };
try { K = Object.assign(K, JSON.parse(localStorage.getItem('bilge') || '{}')); } catch (e) { }
// 4-5 yaş ölçeği: eski 2. seviye artık 1. seviye
if (K.zv !== 2) { K.zv = 2; K.tavan = 5; Object.values(K.g).forEach(s => { s.sv = Math.max(1, s.sv - 1); s.ok = s.kotu = 0; }); }
let zorSv = 0; // yalnız deneme için: 1-6 arası sabit iç seviye
const kaydet = () => { try { localStorage.setItem('bilge', JSON.stringify(K)); } catch (e) { } };
const ist = id => K.g[id] || (K.g[id] = { sv: 1, ok: 0, kotu: 0, tur: 0, ilk: 0 });
const bugun = () => new Date().toLocaleDateString('tr-TR');

/* ---- ses ---- */
let AC, sonSoz = '', konus = 0, tutU;
function sesAc() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); } catch (e) { } }
function nota(f, t = 0, u = .22, v = .16) {
  if (!K.ses || !AC) return;
  const o = AC.createOscillator(), g = AC.createGain(), z = AC.currentTime + t;
  o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(0, z); g.gain.linearRampToValueAtTime(v, z + .015); g.gain.exponentialRampToValueAtTime(.001, z + u);
  o.connect(g).connect(AC.destination); o.start(z); o.stop(z + u + .02);
}
const ses = { tik: () => nota(520, 0, .12), dogru: () => [523, 659, 784].forEach((f, i) => nota(f, i * .09)), yanlis: () => nota(240, 0, .2, .1), alkis: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => nota(f, i * .13, .35)) };
// f1'den f2'ye kayan ses: vınlama, zıplama, pat
function kay(f1, f2, u = .3, t = 0, v = .14, tip = 'sine') {
  if (!K.ses || !AC) return; const o = AC.createOscillator(), g = AC.createGain(), z = AC.currentTime + t;
  o.type = tip; o.frequency.setValueAtTime(f1, z); o.frequency.exponentialRampToValueAtTime(f2, z + u); g.gain.setValueAtTime(v, z); g.gain.exponentialRampToValueAtTime(.001, z + u); o.connect(g).connect(AC.destination); o.start(z); o.stop(z + u + .02);
}
Object.assign(ses, { vin: () => kay(250, 1100, .45, 0, .1), boing: () => kay(180, 620, .22), pat: () => kay(900, 120, .1, 0, .22, 'triangle'), hihi: () => [0, .11, .22, .33].forEach((t, i) => kay(620 + i * 60, 880 + i * 60, .08, t, .13)), hup: () => { kay(500, 160, .18, 0, .2); kay(160, 420, .14, .2, .16); } });
let trSes = null, enSes = null;
const sesBul = () => { try { const v = speechSynthesis.getVoices().filter(x => /^tr/i.test(x.lang)); const w = speechSynthesis.getVoices().filter(x => /^en[-_](US|GB)/i.test(x.lang)); enSes = w.find(x => /enhanced|premium/i.test(x.name)) || w.find(x => /samantha|daniel|karen|google us/i.test(x.name)) || w[0] || null; trSes = v.find(x => /enhanced|premium|geliş/i.test(x.name)) || v[0] || null; } catch (e) { } };
if ('speechSynthesis' in window) { sesBul(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', sesBul); }
// Konuşur; bitince (ya da süre dolunca) sonra() bir kez çağrılır
function soyle(m, sonra) {
  const no = ++konus; let bitti = false;
  const son = () => { if (bitti) return; bitti = true; if (no === konus) $('#tekrar').classList.remove('k'); sonra && sonra(); };
  if (!K.ses || !('speechSynthesis' in window)) { setTimeout(son, 1100); return; }
  try {
    speechSynthesis.cancel(); const p = m.split(/(\{en\|[^}]*\})/).map(x => x.trim()).filter(x => /[\p{L}\d]/u.test(x));
    tutU = p.map((x, i) => {
      const en = x.startsWith('{en|'), u = new SpeechSynthesisUtterance(en ? x.slice(4, -1) : x); u.lang = en ? 'en-US' : 'tr-TR'; const v = en ? enSes : trSes; if (v) u.voice = v; u.rate = en ? .78 : .88; u.pitch = 1.15;
      if (!i) u.onstart = () => no === konus && $('#tekrar').classList.add('k'); if (i === p.length - 1) u.onend = son; u.onerror = son; speechSynthesis.speak(u); return u;
    });
  } catch (e) { }
  setTimeout(son, 1500 + m.length * 95);
}
const OVGU = ['Aferin!', 'Harika!', 'Süper kahraman!', 'Çok güzel!', 'Bravo!', 'İşte bu!'];
const ovgu = () => sec(OVGU).replace('!', K.ad && Math.random() < .4 ? ' ' + K.ad + '!' : '!');

/* ---- ekranlar ---- */
const goster = id => ['bas', 'ana', 'oyun', 'kutla', 'uyku'].forEach(x => $('#' + x).hidden = x !== id);
const bina = (x, y, w, r, p) => `<path d="M${x} ${y}h${w}V760H${x}z" fill="${r}"/>` + (p ? Array.from({ length: Math.floor((w - 16) / 26) * 5 }, (_, i) => { const k = Math.floor((w - 16) / 26); return `<rect x="${x + 14 + i % k * 26}" y="${y + 20 + (i / k | 0) * 36}" width="13" height="19" rx="2" fill="${(i * 7 + x) % 5 < 2 ? '#ffe27a' : p}"/>`; }).join('') : '');
const manzara = `<svg viewBox="0 0 1000 750" preserveAspectRatio="xMidYMax slice"><rect width="1000" height="750" fill="#8edcf5"/><circle cx="170" cy="150" r="105" fill="#c9f0f7"/><circle cx="170" cy="150" r="66" fill="#fff3b8"/><g fill="#fff"><path d="M640 150q0-30 34-30 12-34 52-28 30 4 36 32 38-2 38 26z"/><path d="M340 90q0-22 24-22 10-22 36-18 22 4 26 22 26-2 26 18z"/></g>${bina(30, 340, 90, '#74c5e6')}${bina(150, 270, 80, '#74c5e6')}${bina(290, 330, 110, '#74c5e6')}${bina(440, 250, 80, '#74c5e6')}${bina(560, 310, 100, '#74c5e6')}${bina(720, 260, 90, '#74c5e6')}${bina(860, 320, 110, '#74c5e6')}${bina(-10, 440, 120, '#ff9a76', '#d9694a')}${bina(125, 390, 96, '#f6c453', '#d79a26')}${bina(236, 460, 122, '#5f8fe0', '#3d68b4')}${bina(372, 410, 96, '#e8829f', '#bf5675')}${bina(482, 470, 122, '#6ac2a4', '#3f957a')}${bina(618, 400, 96, '#ff9a76', '#d9694a')}${bina(728, 450, 122, '#f6c453', '#d79a26')}${bina(864, 400, 146, '#5f8fe0', '#3d68b4')}<path d="M0 655q250-40 500-10t500-5v110H0z" fill="#4bb05c"/><path d="M0 700q300-30 560-6t440-8v64H0z" fill="#3b944c"/></svg>`;
$$('.manzara').forEach(e => e.innerHTML = manzara);
$$('#bas .m').forEach(e => e.classList.add('can')); $$('#bas .m,#selam').forEach(e => e.innerHTML = svg(KAHRAMAN)); $('#uyku .m').innerHTML = svg(KAHRAMAN_UYKU); $('#tekrar').innerHTML = svg(KAHRAMAN);
$('#eve').innerHTML = $('#evet2').innerHTML = svg(`<path d="M50 10 94 50H82v38H60V62H40v26H18V50H6z" fill="${D}" stroke="${D}" stroke-width="5" stroke-linejoin="round"/>`);

/* ---- oyun akışı ---- */
let O = null; // {g, adim, no}
let R = null; // etkin tur
let sayac = 0;
const adimSay = () => O.n;
function baslat(id) {
  if (sureDoldu()) return;
  const g = OYUN.find(x => x.id === id); secili = null; const y = sec(acikYar().filter(k => k !== (O && O.y))); O = { g, adim: 0, y, kul: [], n: g.adim || 4 }; $('#oyun').style.background = g.zemin; goster('oyun'); tur_();
}
function tur_() {
  if (sureDoldu()) return;
  if (O.liste) { O.g = O.liste[O.adim]; $('#oyun').style.background = O.g.zemin; }
  const g = O.g, st = $('#sahne'), mola = g.bol === 2 || g.serbest; clearTimeout(sayac); st.innerHTML = '';
  $('#ilerle').innerHTML = `<div class="kh can" style="left:${O.adim / adimSay(g) * 78}%">${svg(KAHRAMAN)}</div><div class="yr">${svg(Y[O.y].s)}</div>` + Array.from({ length: adimSay(g) }, (_, i) => `<span class="${i < O.adim ? 'on' : ''}">${svg('<g>' + SEKIL.yildiz[1] + '</g>')}</span>`).join('');
  // Görev kolaydan zora gider: ilk tur bir alt, son tur bir üst seviye. Oyunlar r.sv = 1..6 kullanır (ebeveyn seviyesi + 1)
  const lv = mola ? 0 : Math.max(0, Math.min(K.tavan, ist(g.id).sv + (O.n < 3 ? 0 : O.adim === 0 ? -1 : O.adim === O.n - 1 ? 1 : 0)));
  const r = R = {
    sv: zorSv || lv + 1, lv, hata: 0, bitti: false, ipucu: () => [], tolerans: 1,
    canli: () => R === r && !r.bitti,
    yanlis(el, m) { if (!r.canli()) return; r.hata++; ses.yanlis(); canlandir(el, 'yok'); if (r.hata >= 2) r.goster(); soyle(m || 'Bir daha!'); r.bekle(); },
    goster() { [].concat(r.ipucu()).forEach(e => e && canlandir(e, 'sal')); },
    bekle() { clearTimeout(sayac); sayac = setTimeout(() => { if (!r.canli()) return; r.goster(); soyle(sonSoz); r.bekle(); }, 14000); },
    kazan(m) {
      if (!r.canli()) return; r.bitti = true; clearTimeout(sayac); mola || olc(g.id, r); O.adim++; canlandir($('#ilerle .kh'), 'kos'); O.adim < O.n && g.bol !== 4 && gecis(); ses.dogru(); $('#ilerle .kh').style.left = O.adim / adimSay(g) * 78 + '%'; canlandir($('#ilerle .yr'), 'yok'); konfeti(O.adim === adimSay(g) ? 26 : 10);
      const y = $$('#ilerle span')[O.adim - 1]; if (y) { y.className = 'on hop'; }
      soyle(m || ovgu(), () => setTimeout(() => { if (R !== r) return; O.adim >= adimSay(g) ? kutla() : tur_(); }, 350));
    }
  };
  const q = g.kur(r, st); sonSoz = q; soyle(O.adim ? q : `${Y[O.y].suc} ${q}`); r.bekle();
}
function canlandir(e, c) { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); setTimeout(() => e.classList.remove(c), 1400); }
// Uyarlanan zorluk (K.tavan'ı aşmaz): kendi seviyesinde ya da üstünde 3 temiz tur → bir üst seviye; kendi seviyesinde ya da altında 2 zor tur → bir alt seviye
function olc(id, r) {
  const s = ist(id); s.tur++;
  if (r.hata < r.tolerans) { s.ilk++; s.kotu = 0; if (r.lv >= s.sv && ++s.ok >= 3) { s.sv = Math.max(s.sv, Math.min(K.tavan, s.sv + 1)); s.ok = 0; } }
  else if (r.hata >= r.tolerans + 1 && r.lv <= s.sv) { s.ok = 0; if (++s.kotu >= 2) { s.sv = Math.max(1, s.sv - 1); s.kotu = 0; } }
  kaydet();
}
function konfeti(n) {
  const rk = Object.keys(RENK), sk = Object.keys(SEKIL);
  for (let i = 0; i < n; i++) {
    const e = document.createElement('div'); e.className = 'konf'; e.innerHTML = sekil(sec(sk), sec(rk)); e.style.left = 45 + rs(10) + '%'; e.style.top = '45%'; document.body.append(e);
    requestAnimationFrame(() => requestAnimationFrame(() => { e.style.transform = `translate(${rs(90) - 45}vw,${rs(90) - 50}vh) rotate(${rs(500)}deg)`; e.style.opacity = 0; })); setTimeout(() => e.remove(), 1500);
  }
}
function ana() {
  R = null; clearTimeout(sayac); if (sureDoldu()) return;
  $('#cayir').hidden = bolum === 'm'; if (bolum === 'm') menu('m'); $('#cayir').innerHTML = YAR.filter(k => K.yk[k]).map(k => `<div class="iyi">${svg(Y[k].s)}<b>${K.yk[k]}</b></div>`).join(''); goster('ana'); if (guncelle()) return; soyle('Hazır mısın?');
}

/* ---- süre sınırı ---- */
let cik = 0; // son görülme
setInterval(() => { if (document.hidden || $('#oyun').hidden) return; if (K.gun !== bugun()) { K.gun = bugun(); K.sn = 0; } K.sn += 5; if (!(++cik % 3)) kaydet(); }, 5000);
function sureDoldu() {
  if (K.gun !== bugun()) { K.gun = bugun(); K.sn = 0; }
  if (!K.dk || K.sn < K.dk * 60) return false;
  R = null; clearTimeout(sayac); kaydet(); goster('uyku'); soyle('Bugün çok güzel oynadık. Kıvılcım’ın uykusu geldi. Yarın yeni görevler var!'); return true;
}

/* ---- yardımcılar ---- */
const el = (h, c = '', st = '') => { const d = document.createElement('div'); d.className = c; if (st) d.style.cssText = st; d.innerHTML = h; return d; };
const dug = (h, c, st, f, ad) => { const b = document.createElement('button'); b.className = c; b.style.cssText = st; b.innerHTML = h; b.setAttribute('aria-label', ad || 'seçenek'); b.onclick = f; return b; };
const sira = (...e) => { const d = el('', 'sira'); d.append(...e); return d; };
const boy = (n, satir, k = 1) => `--s:min(${(84 / n * k).toFixed(2)}vw,${(72 / satir * k).toFixed(2)}vh)`; // n yan yana, satir üst üste
// Sürükle bırak + dokun-seç, dokun-bırak. hedefler: [{el, kabul(p)}]
let secili = null;
function surukle(r, p, hedefler, oldu) {
  let bx, by, dx, dy, id = null;
  const birak = h => { const d = hedefler.find(x => x.el === h); if (!d) return; if (d.kabul(p)) { p.style.transform = ''; p.classList.remove('sur', 'tut', 'sec'); p.kilit = 1; secili = null; ses.tik(); oldu(p, d); } else { geri(); r.yanlis(p); } };
  const geri = () => { p.style.transition = 'transform .3s'; p.style.transform = ''; setTimeout(() => p.style.transition = '', 320); };
  p.classList.add('sur');
  p.addEventListener('pointerdown', e => { if (p.kilit || !r.canli() || id !== null) return; e.preventDefault(); id = e.pointerId; try { p.setPointerCapture(id); } catch (_) { } bx = e.clientX; by = e.clientY; dx = dy = 0; p.style.transition = ''; p.classList.add('tut'); r.bekle(); });
  p.addEventListener('pointermove', e => { if (e.pointerId !== id) return; dx = e.clientX - bx; dy = e.clientY - by; p.style.transform = `translate(${dx}px,${dy}px)`; });
  const bitir = e => {
    if (e.pointerId !== id) return; id = null; p.classList.remove('tut'); if (!r.canli()) return;
    if (Math.hypot(dx, dy) < 9 && hedefler.length === 1) { birak(hedefler[0].el); return; } // tek hedef varsa dokunmak yeter
    if (Math.hypot(dx, dy) < 9) { geri(); $$('.sec').forEach(x => x.classList.remove('sec')); secili = p; p.classList.add('sec'); ses.tik(); return; }
    const a = p.getBoundingClientRect(), mx = a.left + a.width / 2, my = a.top + a.height / 2; let iyi = null, uz = 1e9;
    for (const h of hedefler) { if (h.dolu) continue; const b = h.el.getBoundingClientRect(), qx = Math.max(b.left - mx, 0, mx - b.right), qy = Math.max(b.top - my, 0, my - b.bottom), q = Math.hypot(qx, qy); const m = q * 10 + Math.hypot(mx - b.left - b.width / 2, my - b.top - b.height / 2) * .01; if (q < Math.max(a.width * .4, 40) && m < uz) { uz = m; iyi = h; } }
    iyi ? birak(iyi.el) : geri();
  };
  p.addEventListener('pointerup', bitir); p.addEventListener('pointercancel', e => { if (e.pointerId === id) { id = null; p.classList.remove('tut'); geri(); } });
  p.birak = birak;
}
const hedefDokun = h => h.forEach(d => d.el.addEventListener('click', () => { if (secili && !secili.kilit && secili.isConnected && !d.dolu) secili.birak(d.el); }));
// Seçenek satırı: doğru olan ipucu olur
function secenek(r, liste, n, satir, dogru, kls, k = 1) {
  const s = sira(); let d;
  liste.forEach(x => { const b = dug(x.h, 'it ' + kls, boy(Math.max(n, liste.length), satir, k), () => { if (!r.canli()) return; r.bekle(); x.ok ? (canlandir(b, 'hop'), dogru(b, x)) : r.yanlis(b, x.m); }); if (x.ok) d = b; s.append(b); });
  r.ipucu = () => [d]; return s;
}

/* ---- oyunlar ---- */
// Kim - ne ilişkileri: [kim, ne, soru, cevap]
const HAYV = [['tavsan', 'havuc', 'Tavşan acıktı. Ne yer?', 'Tavşan havuç yer.'], ['maymun', 'muz', 'Maymun acıktı. Ne yer?', 'Maymun muz yer.'], ['kopek', 'kemik', 'Köpek ne ister?', 'Köpek kemik ister.'], ['kedi', 'balik', 'Kedi acıktı. Ne yer?', 'Kedi balık yer.'], ['ari', 'cicek', 'Arı nereye konmak ister?', 'Arı çiçeğe konar.']];
const MES = [['itfaiyeci', 'sondurucu', 'İtfaiyeci ateşi neyle söndürür?', 'İtfaiyeci yangın söndürücü kullanır.'], ['ressam', 'palet', 'Ressam resim yapacak. Ona ne lazım?', 'Ressam boya kullanır.'], ['futbolcu', 'top', 'Futbolcu maç yapacak. Ona ne lazım?', 'Futbolcu topla oynar.'], ['doktor', 'steteskop', 'Doktor kalbimizi dinleyecek. Ona ne lazım?', 'Doktor bununla kalbimizi dinler.'], ['asci', 'tencere', 'Aşçı yemek pişirecek. Ona ne lazım?', 'Aşçı tencerede yemek pişirir.'], ['ciftci', 'traktor', 'Çiftçi tarlaya gidecek. Ona ne lazım?', 'Çiftçi traktör kullanır.'], ['astronot', 'roket', 'Astronot uzaya gidecek. Ona ne lazım?', 'Astronot roketle uzaya gider.']];
const TAS = [['araba', 'direksiyon', '', 'Araba direksiyonla sürülür.'], ['gemi', 'dumen', '', 'Gemi dümenle sürülür.'], ['tren', 'ray', '', 'Tren rayda gider.']];
// Sayarak besleme: "Tavşana iki havuç ver"
function besle(r, st) {
  const [a, b, kime] = sec([['tavsan', 'havuc', 'Tavşana'], ['maymun', 'muz', 'Maymuna'], ['kopek', 'kemik', 'Köpeğe'], ['kedi', 'balik', 'Kediye'], ['ari', 'cicek', 'Arıya']]), n = r.sv === 1 ? 1 + rs(2) : 2 + rs(2), t = n + 1; let k = 0;
  const h = { el: el(ciz(a), 'it', `--s:min(40vw,38vh)`), kabul: () => 1 }, tabak = el('', 'tabak'); for (let i = 0; i < n; i++) tabak.append(el('', 'it bos', '--s:min(15vw,14vh)'));
  const p = Array.from({ length: t }, () => { const e = el(ciz(b), 'it', boy(Math.max(t, 4), 3.2)); surukle(r, e, [h], e => { const y = tabak.children[k++]; e.style.cssText = '--s:100%'; y.style.padding = '6%'; y.append(e); canlandir(h.el, 'hop'); nota(400 + k * 60); k === n ? r.kazan(`${bas(SAYI[n])} tane verdin.`) : soyle(bas(SAYI[k]) + '!'); }); return e; });
  st.append(sira(h.el, tabak), sira(...p)); r.ipucu = () => { const e = p.find(x => !x.kilit); return e ? [e, h.el] : []; };
  return `${kime} ${SAYI[n]} tane ${C[b].ad} ver.`;
}
// Kumaş desenleri: 160x100 örtü üstünde
let desNo = 0;
function desen(t, a, b) {
  const id = 'd' + (++desNo), P = (w, h, ic, d = '') => `<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse" ${d}><rect width="${w}" height="${h}" fill="${a}"/>${ic}</pattern>`, y = `fill="${b}"`;
  const t2 = {
    duz: () => P(20, 20, ''), dikey: () => P(20, 20, `<rect x="5" width="10" height="20" ${y}/>`), yatay: () => P(20, 20, `<rect y="5" width="20" height="10" ${y}/>`), ince: () => P(8, 8, `<rect x="2" width="4" height="8" ${y}/>`),
    benek: () => P(20, 20, `<circle cx="10" cy="10" r="6" ${y}/>`), minik: () => P(10, 10, `<circle cx="5" cy="5" r="2.500" ${y}/>`), kare: () => P(20, 20, `<path d="M0 0h10v10H0zM10 10h10v10H10z" ${y}/>`), capraz: () => P(20, 20, `<rect x="5" width="10" height="20" ${y}/>`, 'patternTransform="rotate(45)"'),
    orgu: () => P(28, 28, `<path d="M7 1.500v11M15.500 7h11M21 15.500v11M1.500 21h11" stroke="${b}" stroke-width="4" stroke-linecap="round"/>`), orguT: () => P(28, 28, `<path d="M21 1.500v11M1.500 7h11M7 15.500v11M15.500 21h11" stroke="${b}" stroke-width="4" stroke-linecap="round"/>`)
  };
  return [t2[t](), `url(#${id})`];
}
// Aynı turda sorulmayanlardan seçer
const taze = (a, f = x => x) => { const k = a.filter(x => !O.kul.includes(f(x))), x = sec(k.length ? k : a); O.kul.push(f(x)); return x; };
// "Doğru resme dokun" oyunu: üstte isteğe bağlı bir resim, altta seçenekler
function dokunSec(r, st, dogru, yanlis, ciz_, soz, son, ust) {
  const l = kar([{ h: ciz_(dogru), ok: 1 }, ...yanlis.map(x => ({ h: ciz_(x) }))]), n = l.length;
  if (ust) st.append(ust); st.append(secenek(r, l, Math.max(n, ust ? 3.4 : 2.6), ust ? 2.4 : 1.7, () => r.kazan(son), 'kart')); return soz;
}
const MESB = { itfaiyeci: ['İtfaiyeci', 'Yangınları kim söndürür?'], ressam: ['Ressam', 'Resimleri kim yapar?'], futbolcu: ['Futbolcu', 'Kim gol atar?'], doktor: ['Doktor', 'Hasta olunca bizi kim iyileştirir?'], asci: ['Aşçı', 'Lokantada yemekleri kim pişirir?'], ciftci: ['Çiftçi', 'Tarlada sebzeleri kim yetiştirir?'], astronot: ['Astronot', 'Uzaya kim gider?'], polis: ['Polis', 'Hırsızı kim yakalar?'] };
const SEKE = { daire: 'Daireye', kare: 'Kareye', ucgen: 'Üçgene', yildiz: 'Yıldıza', kalp: 'Kalbe' };
const RENKE = { kirmizi: 'Kırmızı', mavi: 'Mavi', sari: 'Sarı', yesil: 'Yeşil', turuncu: 'Turuncu', mor: 'Mor' };
const HAYE = { kedi: ['Kediye', 'Miyav miyav'], kopek: ['Köpeğe', 'Hav hav'], ordek: ['Ördeğe', 'Vak vak'], ari: ['Arıya', 'Vız vız'], inek: ['İneğe', 'Möö'], koyun: ['Koyuna', 'Mee mee'], kurbaga: ['Kurbağaya', 'Vırak vırak'], tavsan: ['Tavşana'], maymun: ['Maymuna'], balik: ['Balığa'], kelebek: ['Kelebeğe'] };
const HAYB = [['Uzun kulaklı, havuç seven hayvan hangisi?', 'tavsan'], ['Suyun içinde yüzen, yüzgeçli hayvan hangisi?', 'balik'], ['Bize süt veren, boynuzlu hayvan hangisi?', 'inek'], ['Yünü kıvır kıvır olan hayvan hangisi?', 'koyun'], ['Bal yapan hayvan hangisi?', 'ari'], ['Renkli kanatlarıyla uçan hayvan hangisi?', 'kelebek'], ['Ağaçlarda sallanan, muz seven hayvan hangisi?', 'maymun'], ['Zıplayan yeşil hayvan hangisi?', 'kurbaga']];
const DUYB = [['Çocuğun dondurması yere düştü. Nasıl hisseder?', 'uzgun'], ['Çocuğa güzel bir hediye verdiler. Nasıl hisseder?', 'mutlu'], ['Kulesini bilerek yıktılar. Nasıl hisseder?', 'kizgin'], ['Kutudan birden bir kurbağa zıpladı! Nasıl hisseder?', 'saskin'], ['Gece oldu, çok yoruldu. Nasıl hisseder?', 'uykulu']];
const NESR = [['cilek', 'kirmizi', 'Çilek'], ['muz', 'sari', 'Muz'], ['havuc', 'turuncu', 'Havuç'], ['agac', 'yesil', 'Ağaç yaprağı'], ['ordek', 'sari', 'Ördek'], ['kurbaga', 'yesil', 'Kurbağa']];
const KARI = [['kirmizi', 'sari', 'turuncu'], ['sari', 'mavi', 'yesil'], ['kirmizi', 'mavi', 'mor']];
const boya = k => svg(`<path d="M50 6q14-6 20 8 16-4 18 12 12 10 2 24 6 16-10 22-2 16-18 14-12 12-24 0-18 2-18-14Q4 64 12 48 2 34 16 24q2-18 18-12Q42 0 50 6z" fill="${RENK[k][1]}"/><circle cx="34" cy="32" r="7" fill="#fff" opacity=".55"/>`);
const rakam = (n, nokta) => svg(`<text x="50" y="${nokta ? 62 : 78}" text-anchor="middle" font-size="${nokta ? 66 : 84}" font-weight="800" fill="${['#ef3e4e', '#2f7df0', '#36b34a', '#8b5cf0', '#ff8a1f'][n % 5]}" font-family="ui-rounded,SF Pro Rounded,Arial Rounded MT Bold,system-ui,sans-serif">${n}</text>` + (nokta ? Array.from({ length: n }, (_, i) => `<circle cx="${50 + (i - (n - 1) / 2) * 15}" cy="84" r="5.500" fill="${D}"/>`).join('') : ''));
// Eşini yerine taşı: hedefler ve parçalar [anahtar, hedefÇizimi, parçaÇizimi, söz]
function yerlestir(r, st, l, sirali, son) {
  const n = l.length, s = boy(Math.max(n, 2.6), 2.3, .92); let kalan = n;
  const h = (sirali ? l : kar(l)).map(x => ({ k: x[0], el: el(x[1], 'it yuva', s), kabul: p => p.k === x[0] })); let kr; do kr = kar(l); while (n > 2 && kr.every((x, i) => x === l[i]));
  const p = kr.map(x => { const e = el(x[2], 'it', s); e.k = x[0]; surukle(r, e, h, (e, d) => { d.dolu = 1; d.el.append(e); d.el.classList.add('dol'); canlandir(d.el, 'hop'); --kalan ? soyle(x[3]) : r.kazan(son || x[3]); }); return e; });
  hedefDokun(h); st.append(sira(...h.map(x => x.el)), sira(...p)); r.ipucu = () => { const e = p.find(x => !x.kilit); return e ? [e, h.find(x => x.k === e.k).el] : []; };
}
const YOLLAR = [
  ['tavsan', 'havuc', 'Tavşanı havuca götür.'], ['kedi', 'balik', 'Kediyi balığa götür.'], ['ari', 'cicek', 'Arıyı çiçeğe götür.'], ['maymun', 'muz', 'Maymunu muza götür.'], ['kopek', 'kemik', 'Köpeği kemiğe götür.'], ['araba', 'ev', 'Arabayı eve götür.']
];
const IZ = [
  [[[.1, .5], [.9, .5]], [[.1, .75], [.9, .25]], [[.1, .7], [.5, .2], [.9, .7]]],
  [[[.1, .75], [.3, .15], [.65, .9], [.9, .25]], [[.1, .2], [.5, .15], [.55, .85], [.9, .8]]],
  [[[.1, .18], [.62, .1], [.8, .42], [.3, .55], [.3, .9], [.9, .85]]],
  [[[.1, .14], [.92, .1], [.94, .5], [.5, .5], [.06, .5], [.08, .9], [.9, .87]]],
  [[[.1, .5], [.3, .5], [.32, .14], [.62, .1], [.62, .5], [.64, .86], [.9, .84]]],
  [[[.08, .5], [.22, .5], [.24, .12], [.48, .1], [.48, .5], [.48, .88], [.72, .88], [.75, .5], [.77, .14], [.92, .14]]]
];
const DAL2 = [[[.22, .5], [.22, .88], [.36, .88]], [[.48, .1], [.62, .1], [.62, .34]], [[.72, .88], [.92, .88], [.92, .6]]];
const DAL = [[[.3, .5], [.3, .88], [.46, .88]], [[.6, .12], [.8, .12], [.9, .4]]];
const izD = q => { let d = `M${q[0]}`; for (let i = 1; i < q.length - 1; i++) { const m = i === q.length - 2 ? q[i + 1] : [(q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2]; d += `Q${q[i]} ${m}`; } return q.length === 2 ? d + `L${q[1]}` : d; };
const kucuk = (ic, x, y, o) => `<g transform="translate(${x} ${y}) scale(${o})">${ic}</g>`;
const OYUN = [
  { id: 'meslek', bol: 1, ad: 'Meslekler', beceri: 'Kelime bilgisi, meslekleri tanıma', zemin: '#ffd0a6', ikon: kucuk(C.doktor.s, -2, 0, .56) + kucuk(C.astronot.s, 44, 40, .58),
    kur(r, st) {
      const k = Object.keys(MESB);
      if (r.sv === 4) { const q = taze(MES, x => x[0]); return dokunSec(r, st, q[0], al(k.filter(x => x !== q[0]), 2), ciz, `Bu ${C[q[1]].ad} kimin?`, q[3], el(ciz(q[1]), 'it', boy(3, 2.3))); }
      const q = taze(k), [ad, bil] = MESB[q]; return dokunSec(r, st, q, al(k.filter(x => x !== q), [1, 2, 2, 2, 3, 4][r.sv - 1]), ciz, r.sv <= 2 ? `${ad} hangisi?` : bil, `Bu ${C[q].ad}.`);
    } },
  { id: 'sekil', bol: 1, ad: 'Şekiller', beceri: 'Geometrik şekilleri tanıma', zemin: '#b5e3ff', ikon: kucuk(sekilIc('daire', 'kirmizi'), 0, 0, .48) + kucuk(sekilIc('ucgen', 'sari'), 52, 0, .48) + kucuk(sekilIc('kare', 'mavi'), 0, 52, .48) + kucuk(sekilIc('yildiz', 'mor'), 52, 52, .48),
    kur(r, st) {
      const k = Object.keys(SEKIL);
      if (r.sv <= 2) { const q = taze(k), c = al(Object.keys(RENK), 3), l = [q, ...al(k.filter(x => x !== q), r.sv)]; return dokunSec(r, st, q, l.slice(1), x => sekil(x, c[l.indexOf(x)]), `${SEKE[q]} dokun.`, `Bu ${SEKIL[q][0]}.`); }
      const n = Math.min(5, r.sv), c = al(Object.keys(RENK), n); yerlestir(r, st, al(k, n).map((x, i) => [x, `<div class="golge">${sekil(x, c[i])}</div>`, sekil(x, c[i]), bas(SEKIL[x][0]) + '!'])); return 'Şekilleri kendi deliğine yerleştir.';
    } },
  { id: 'sayi', bol: 1, ad: 'Sayılar', beceri: 'Rakamları tanıma, sıralama', zemin: '#ffe08a', ikon: kucuk(rakam(1).replace(/<\/?svg[^>]*>/g, ''), -6, -2, .6) + kucuk(rakam(2).replace(/<\/?svg[^>]*>/g, ''), 42, 6, .6) + kucuk(rakam(3).replace(/<\/?svg[^>]*>/g, ''), 14, 42, .62),
    kur(r, st) {
      if (r.sv <= 2) { const mx = r.sv === 1 ? 3 : 5, h = Array.from({ length: mx }, (_, i) => i + 1), q = taze(h); return dokunSec(r, st, q, al(h.filter(x => x !== q), r.sv), x => rakam(x, r.sv === 1), `${bas(SAYI[q])} hangisi?`, `Bu ${SAYI[q]}.`); }
      if (r.sv === 3) { const id = sec(['elma', 'cilek', 'top', 'yildizs']), g = id === 'yildizs' ? sekilIc('yildiz', 'sari') : C[id].s; yerlestir(r, st, al([1, 2, 3, 4], 3).map(n => [n, `<div class="kume">${svg(Array.from({ length: n }, (_, i) => kucuk(g, n === 1 ? 26 : 6 + i % 2 * 46, n <= 2 ? 26 : 4 + (i / 2 | 0) * 48, .44)).join(''))}</div>`, rakam(n), `${bas(SAYI[n])} tane!`])); return 'Her sayıyı o kadar resmin üstüne götür.'; }
      if (r.sv === 4) { const b = 1 + rs(3), d = b + 1 + rs(3), s = boy(4.6, 2.6), kutu = el('', 'it bos', s), l = [0, 1, 2, 3].map(i => b + i); if (!l.includes(d)) l.push(d); const u = sira(...l.slice(0, 4).map(x => x === d ? kutu : el(rakam(x), 'it kart', s))), y = al([1, 2, 3, 4, 5, 6, 7].filter(x => x !== d && !l.includes(x)), 2); st.append(u, secenek(r, kar([d, ...y]).map(x => ({ h: rakam(x), ok: x === d, m: 'Baştan birlikte sayalım.' })), 4, 2.5, () => { kutu.innerHTML = rakam(d); r.kazan(l.slice(0, 4).map(x => SAYI[x]).join(', ') + '.'); }, 'kart')); return 'Bir sayı kaybolmuş! Hangisi?'; }
      if (r.sv === 6) { // resimli toplama
        const a = 1 + rs(4), b = 1 + rs(3), t = a + b, g = C[sec(['elma', 'cilek', 'top', 'balon'])].s, s = boy(3.6, 2.4), ku = n => el(`<div class="kume">${svg(Array.from({ length: n }, (_, i) => kucuk(g, n === 1 ? 26 : 6 + i % 2 * 46, n <= 2 ? 26 : 4 + (i / 2 | 0) * 48, .44)).join(''))}</div>`, 'it', s), u = sira(ku(a), el(svg(cg('M50 14v72M14 50h72', 14)), 'it', '--s:min(9vw,8vh)'), ku(b)), y = new Set(); for (const x of kar([-2, -1, 1, 2])) if (y.size < 2 && t + x > 0) y.add(t + x);
        st.append(u, secenek(r, kar([t, ...y]).map(x => ({ h: rakam(x), ok: x === t, m: 'Hepsini birlikte sayalım.' })), 4, 2.6, () => r.kazan(`${bas(SAYI[a])}, ${SAYI[b]} daha, ${SAYI[t]} eder!`), 'kart')); return `${bas(SAYI[a])} tane, ${SAYI[b]} tane daha. Hepsi kaç eder?`;
      }
      yerlestir(r, st, [1, 2, 3, 4, 5].map(n => [n, `<div class="kume">${svg(Array.from({ length: n }, (_, i) => `<circle cx="${[0, 28, 72, 28, 72, 50][n === 1 ? 5 : i === 4 ? 5 : i + 1]}" cy="${n === 1 ? 50 : i === 4 ? 50 : i < 2 ? (n < 3 ? 50 : 28) : 72}" r="10" fill="#c9bdf0"/>`).join(''))}</div>`, rakam(n), bas(SAYI[n]) + '!']), 1, 'Bir, iki, üç, dört, beş!'); return 'Sayıları birden beşe kadar sıraya koy.';
    } },
  { id: 'renk', bol: 1, ad: 'Renkler', beceri: 'Renkleri tanıma, renk karıştırma', zemin: '#d9f2c7', ikon: kucuk(boya('kirmizi').replace(/<\/?svg[^>]*>/g, ''), 0, 0, .5) + kucuk(boya('sari').replace(/<\/?svg[^>]*>/g, ''), 50, 4, .48) + kucuk(boya('mavi').replace(/<\/?svg[^>]*>/g, ''), 24, 48, .5),
    kur(r, st) {
      const k = Object.keys(RENK);
      if (r.sv <= 2) { const q = taze(k); return dokunSec(r, st, q, al(k.filter(x => x !== q), r.sv), boya, `${RENKE[q]} hangisi?`, `Bu ${RENK[q][0]}.`); }
      if (r.sv === 3) { const [id, q, ad] = taze(NESR, x => x[0]), u = el(ciz(id), 'it gri', boy(2.6, 1.9)), s = dokunSec(r, st, q, al(['kirmizi', 'mavi', 'sari', 'yesil', 'turuncu', 'mor'].filter(x => x !== q), 2), boya, `${ad} ne renk? Rengini geri verelim.`, `${ad} ${RENK[q][0]}.`, u), kz = r.kazan; r.kazan = m => { u.classList.remove('gri'); kz(m); }; return s; }
      const [a, b, q] = taze(KARI, x => x[2]), s = boy(5, 2.7), kutu = el('', 'it bos', s), art = t => el(svg(cg(t, 14)), 'it', '--s:min(9vw,8vh)'), u = sira(el(boya(a), 'it', s), art('M50 14v72M14 50h72'), el(boya(b), 'it', s), art('M14 34h72M14 66h72'), kutu), kz = r.kazan; r.kazan = m => { kutu.innerHTML = boya(q); kz(m); };
      return dokunSec(r, st, q, al(k.filter(x => ![a, b, q].includes(x)), r.sv === 4 ? 1 : 2).concat(r.sv >= 5 ? [a] : []).concat(r.sv === 6 ? [b] : []), boya, `${RENKE[a]} ile ${RENK[b][0]} karışırsa hangi renk olur?`, `${RENKE[a]} ile ${RENK[b][0]} karıştı, ${RENK[q][0]} oldu!`, u);
    } },
  { id: 'hayvan', bol: 1, ad: 'Hayvanlar', beceri: 'Hayvanları ve seslerini tanıma', zemin: '#c9ecb4', ikon: kucuk(C.inek.s, 0, 2, .56) + kucuk(C.kurbaga.s, 46, 44, .54),
    kur(r, st) {
      const k = Object.keys(HAYE), sl = k.filter(x => HAYE[x][1]), y = [1, 1, 2, 2, 3, 4][r.sv - 1];
      if (r.sv === 1) { const q = taze(k); return dokunSec(r, st, q, al(k.filter(x => x !== q), y), ciz, `${HAYE[q][0]} dokun.`, `Bu ${C[q].ad}.`); }
      if (r.sv <= 3) { const q = taze(sl); return dokunSec(r, st, q, al(k.filter(x => x !== q), y), ciz, `${HAYE[q][1]}! Bu ses hangi hayvanın?`, `${bas(C[q].ad)} ${HAYE[q][1].toLocaleLowerCase('tr')} der.`); }
      const [b, q] = taze(HAYB, x => x[1]); return dokunSec(r, st, q, al(k.filter(x => x !== q), y), ciz, b, `Bu ${C[q].ad}.`);
    } },
  { id: 'duygu', bol: 1, ad: 'Duygular', beceri: 'Duyguları tanıma, empati', zemin: '#ffc9d8', ikon: kucuk(DUYGU.mutlu[1], 0, 0, .56) + kucuk(DUYGU.uzgun[1], 45, 44, .55),
    kur(r, st) {
      const k = Object.keys(DUYGU), y = [1, 2, 1, 2, 3, 4][r.sv - 1], f = x => svg(DUYGU[x][1]);
      if (r.sv <= 2) { const q = taze(k); return dokunSec(r, st, q, al(k.filter(x => x !== q), y), f, `${bas(DUYGU[q][0])} olan hangisi?`, `Bu çocuk ${DUYGU[q][0]}.`); }
      const [b, q] = taze(DUYB, x => x[1]); return dokunSec(r, st, q, al(k.filter(x => x !== q), y), f, b, `Evet, ${DUYGU[q][0]} hisseder.`);
    } },
  { id: 'iliski', ad: 'Kime ne lazım?', beceri: 'İlişki kurma, benzeşim (analoji)', zemin: '#ffc994', ikon: kucuk(C.itfaiyeci.s, 0, 22, .58) + `<circle cx="74" cy="30" r="26" fill="#fff"/>` + kucuk(C.sondurucu.s, 55, 11, .38) + `<circle cx="54" cy="56" r="5" fill="#fff"/>`,
    kur(r, st) {
      if (r.sv === 4) { // iki kişi, iki eşya
        const q = al(Math.random() < .5 ? HAYV.filter(x => x[0] !== 'kedi') : MES, 2); let kalan = 2;
        const h = q.map(x => ({ k: x[1], el: el(ciz(x[0]), 'it', boy(2.6, 1.9)), kabul: p => p.k === x[1] })), p = kar(q).map(x => { const e = el(ciz(x[1]), 'it kart', boy(3, 2.6)); e.k = x[1]; surukle(r, e, h, (e, d) => { d.dolu = 1; e.style.cssText = '--s:45%;position:absolute;right:-12%;bottom:-6%'; d.el.append(e); canlandir(d.el, 'hop'); --kalan ? soyle(x[3]) : r.kazan(x[3]); }); return e; });
        hedefDokun(h); const u = sira(...h.map(x => x.el)); u.style.gap = '12vmin'; st.append(u, sira(...p)); r.ipucu = () => { const e = p.find(x => !x.kilit); return e ? [e, h.find(x => x.k === e.k).el] : []; };
        return 'Kime ne lazım? Eşyaları sahibine götür.';
      }
      const G = [HAYV, MES, MES, MES, Math.random() < .5 ? TAS : MES, MES][r.sv - 1], [q, or, ...d] = kar(G), cn = r.sv <= 2 ? 2 : r.sv === 6 ? 4 : 3, s5 = r.sv >= 5;
      const yan = r.sv === 1 ? al(['araba', 'gemi', 'balon', 'ucak', 'tren'], 1) : G === TAS ? kar(['ray', 'dumen', 'direksiyon', 'top', 'palet'].filter(x => x !== q[1] && x !== or[1])).slice(0, 2) : (s5 ? d : [or, ...d]).slice(0, cn - 1).map(x => x[1]);
      const bs = s5 ? boy(3.2, 3.2) : boy(2.4, 1.9), kim = el(ciz(q[0]), 'it', bs), bal = el(svg(`<path d="M34 78V69q0-7 7-10 12-5 12-15 0-10-10-10-9 0-11 8" fill="none" stroke="#b9b2dc" stroke-width="9" stroke-linecap="round" transform="translate(8 -8)"/><circle cx="42" cy="88" r="6" fill="#b9b2dc"/>`), 'it balonc', bs), h = [{ el: bal, kabul: p => p.k === q[1] }];
      const ok = () => el(svg(`<path d="M4 38h50V18l42 32-42 32V62H4z" fill="#ef3e4e"/>`), 'it', `--s:min(13vw,11vh)`);
      const p = kar([q[1], ...yan]).map(x => { const e = el(ciz(x), 'it kart', boy(Math.max(cn + .6, 3), 2.7, s5 ? .85 : 1)); e.k = x; surukle(r, e, h, e => { bal.innerHTML = ''; e.className = 'it'; e.style.cssText = '--s:100%'; bal.append(e); canlandir(kim, 'hop'); r.kazan(q[3]); }); return e; });
      if (s5) st.append(sira(el(ciz(or[0]), 'it', bs), ok(), el(ciz(or[1]), 'it', bs)), sira(kim, ok(), bal)); else st.append(sira(kim, bal));
      st.append(sira(...p)); r.ipucu = () => [p.find(e => e.k === q[1]), bal];
      return s5 ? `${or[3]} Peki ${G === TAS ? C[q[0]].ad + ' için ne lazım' : C[q[0]].ad + ' ne kullanır'}?` : q[2];
    } },
  { id: 'desen', ad: 'Battaniye yamala', beceri: 'Desen tamamlama, görsel algı', zemin: '#5a4bb0', ikon: `<defs><pattern id="ikd" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#fff"/><rect x="5" width="10" height="20" fill="#ff8a1f"/></pattern></defs><rect x="2" y="8" width="96" height="84" rx="12" fill="url(#ikd)"/><circle cx="62" cy="54" r="23" fill="#8b6cf0" stroke="#fff" stroke-width="5" stroke-dasharray="9 7"/>`,
    kur(r, st) {
      const rk = al(['#ef3e4e', '#2f7df0', '#36b34a', '#ff8a1f', '#8b5cf0', '#e85d9e'], 2), ac = '#fff6df', S = [['dikey', 'benek', 'kare', 'duz'], ['dikey', 'benek', 'kare', 'capraz'], ['dikey', 'yatay', 'capraz'], ['dikey', 'ince', 'benek', 'minik'], ['orgu', 'orguT', 'capraz', 'kare'], ['orgu']][r.sv - 1];
      let t = sec(S), y; const cn = r.sv <= 2 ? 2 : 3;
      if (r.sv === 1) y = [[sec(S.filter(x => x !== t)), rk[1]]];
      else if (r.sv === 4) { const e = { dikey: 'ince', ince: 'dikey', benek: 'minik', minik: 'benek' }[t]; y = [[e, rk[0]], [sec(S.filter(x => x !== t && x !== e)), rk[0]]]; }
      else if (r.sv >= 5) { t = 'orgu'; y = [['orguT', rk[0]], ...al(['capraz', 'kare', 'dikey'], r.sv - 4).map(x => [x, rk[0]])]; }
      else y = al(S.filter(x => x !== t), cn - 1).map(x => [x, rk[0]]);
      const sk = sec([['<circle cx="20" cy="20" r="19"/>'], ['<rect x="1" y="1" width="38" height="38" rx="5"/>'], ['<path d="M1 1h25l13 19-13 19H1z"/>']])[0], ox = sec([20, 60, 100]), oy = 40;
      const f = (d, c) => { const [p, u] = desen(d, d === 'duz' ? c : ac, c); return { p, u }; }, A = f(t, rk[0]);
      // desen kaymasın: yama, örtüyle aynı koordinatlarda çizilir
      const parca = q => svg(`<defs>${q.p}<clipPath id="c${++desNo}">${sk.replace(/^<(\w+)/, `<$1 transform="translate(${ox} ${oy})"`)}</clipPath></defs><rect width="160" height="100" fill="${q.u}" clip-path="url(#c${desNo})"/><g fill="none" stroke="#fff" stroke-width="2.200">${sk.replace(/^<(\w+)/, `<$1 transform="translate(${ox} ${oy})"`)}</g>`, '', `${ox - 1} ${oy - 1} 42 42`);
      const w = 'min(76vw,64vh)', yat = el('', 'yatak', `--w:${w}`);
      yat.innerHTML = `<div class="uy">${svg(`<rect x="-34" y="26" width="168" height="80" rx="26" fill="#fff"/><rect x="-34" y="70" width="168" height="40" fill="#e4defa"/>` + KAHRAMAN)}</div><div class="ortu">${svg(`<defs>${A.p}</defs><rect width="160" height="100" rx="9" fill="${A.u}"/><rect x="1.500" y="1.500" width="157" height="97" rx="8" fill="none" stroke="#fff" stroke-width="3"/><g fill="#5a4bb0" stroke="${D}" stroke-width="1.600" stroke-dasharray="4 3">${sk.replace(/^<(\w+)/, `<$1 transform="translate(${ox} ${oy})"`)}</g>`, '', '0 0 160 100')}</div>`;
      const yuva = el('', 'yuva', `position:absolute;left:${(ox - 1) / 1.6}%;top:${oy - 1}%;width:${42 / 1.6}%;height:42%`); yat.querySelector('.ortu').append(yuva);
      const h = [{ el: yuva, kabul: p => p.k === 1 }], p = kar([[A, 1], ...y.map(([d, c]) => [f(d, c), 0])]).map(([q, k]) => { const e = el(parca(q), 'it', `--s:calc(${w}*${42 / 160})`); e.k = k; surukle(r, e, h, e => { yuva.append(e); yat.querySelector('.uy').innerHTML = svg(`<rect x="-34" y="26" width="168" height="80" rx="26" fill="#fff"/><rect x="-34" y="70" width="168" height="40" fill="#e4defa"/>` + KAHRAMAN_UYKU); r.kazan('Battaniye sapasağlam oldu. İyi uykular Kıvılcım!'); }); return e; });
      const a = sira(...p); a.style.gap = p.length > 3 ? '2.4vmin' : '6vmin'; st.append(yat, a); r.ipucu = () => [p.find(e => e.k), yuva];
      return 'Kıvılcım’ın battaniyesi delinmiş! Hangi yama uyar?';
    } },
  { id: 'balon', ad: 'Balon patlat', beceri: 'Dinleme, dikkat, kendini tutma', zemin: '#a9dcff', ikon: kucuk(C.balon.s, 34, 4, .66) + `<g transform="translate(-4 24) scale(.62)">${C.balon.s.replace(/#8b6cf0/g, '#ef3e4e').replace(/#6d4ee0|#5f41c4/g, '#c22433').replace('#d9ccff', '#ffc2c8')}</g>`,
    kur(r, st) {
      const n = [2, 3, 3, 3, 3, 4][r.sv - 1], m = [1, 2, 3, 3, 4, 4][r.sv - 1], rk = al(Object.keys(RENK), 4), sk = al(Object.keys(SEKIL), 3), H = [rk[0], sk[0]]; let L, soz, kalan = n;
      if (r.sv <= 3) { L = [...Array(n).fill([rk[0]]), ...Array.from({ length: m }, (_, i) => [rk[1 + i % (r.sv === 3 ? 2 : 1)]])]; soz = `${bas(RENK[rk[0]][0])} balonları patlat!`; }
      else if (r.sv === 4) { L = [...Array.from({ length: n }, () => [sec(rk), sk[0]]), ...Array.from({ length: m }, () => [sec(rk), sk[1]])]; soz = `Üstünde ${SEKIL[sk[0]][0]} olan balonları patlat!`; }
      else { L = [...Array(n).fill(H), [rk[0], sk[1]], [rk[0], sk[1]], [rk[1], sk[0]], [rk[1], sk[0]]]; soz = `Üstünde ${SEKIL[sk[0]][0]} olan ${RENK[rk[0]][0]} balonları patlat!`; }
      const dg = (q, i) => i < n, T = L.length, g = el('', 'gok'), B = [];
      kar(L.map((q, i) => [q, dg(q, i)])).forEach(([[c, s], ok], i) => {
        const x = RENK[c][1], b = document.createElement('button'); b.className = 'blk'; b.setAttribute('aria-label', RENK[c][0] + ' balon'); b.ok = ok;
        b.style.cssText = `left:calc(${(i + .5) / T * 92 + 4}% - var(--b)/2);animation-duration:${[15, 13, 12, 11, 10, 8][r.sv - 1] + rs(4)}s;animation-delay:-${(i * 37 % T) / T * 10 + 1.5}s`;
        b.innerHTML = svg(`<path d="M50 78q-12 18 0 40" fill="none" stroke="${D}" stroke-width="2.500"/><path d="M42 82h16l-8-12z" fill="${x}"/><ellipse cx="50" cy="38" rx="34" ry="39" fill="${x}"/><path d="M62 10q14 7 15 24" fill="none" stroke="#fff" opacity=".65" stroke-width="6" stroke-linecap="round"/>${s ? `<g transform="translate(27 17) scale(.46)" fill="#fff" stroke="#fff">${SEKIL[s][1]}</g>` : ''}`, '', '0 0 100 120');
        b.addEventListener('pointerdown', () => { if (!r.canli() || b.pat) return; if (!ok) { r.yanlis(b.firstChild, r.sv < 4 ? `Bu ${RENK[c][0]}. ${soz}` : soz); return; } b.pat = 1; b.classList.add('pat'); nota(700, 0, .09, .25); nota(300, .04, .12, .2); r.bekle(); setTimeout(() => b.style.visibility = 'hidden', 280); --kalan ? 0 : r.kazan('Hepsini patlattın.'); });
        B.push(b); g.append(b);
      });
      st.append(g); r.ipucu = () => B.filter(b => b.ok && !b.pat).map(b => b.firstChild); return soz;
    } },
  { id: 'yol', ad: 'Yolu bul', beceri: 'El-göz uyumu, planlama', zemin: '#b7e08f', ikon: `<path d="M16 76Q22 20 50 50T86 24" fill="none" stroke="#fff3cf" stroke-width="20" stroke-linecap="round"/>` + kucuk(KAHRAMAN, -4, 50, .5) + kucuk(Y.homur.s, 58, 0, .42),
    kur(r, st) {
      const kh = true, [a, b, soz] = kh ? ['', '', `Yolu çiz, Kıvılcım ${Y[O.y].i} yakalasın!`] : sec(YOLLAR), dik = innerHeight > innerWidth, W = dik ? 100 : 160, H = dik ? 128 : 96, cv = Math.random() < .5, us = q => q.map(([x, y]) => { if (cv) y = 1 - y; return dik ? [y * W * .92 + W * .04, x * H] : [x * W, y * H * .9 + H * .05]; }), iz = us(sec(IZ[r.sv - 1])), d = izD(iz), dal = r.sv >= 5 ? (r.sv === 5 ? DAL : DAL2).map(q => izD(us(q))) : [];
      const g = el('', 'yol', `--g:min(${dik ? 88 : 90}vw,${dik ? 60 : 126}vh);width:var(--g);height:calc(var(--g)*${H / W})`);
      g.innerHTML = svg(`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${[...dal, d].map(q => `<path d="${q}" stroke="#c9a869" stroke-width="19"/>`).join('')}${[...dal, d].map(q => `<path d="${q}" stroke="#fff0c9" stroke-width="16"/>`).join('')}<path d="${d}" stroke="#e3c88c" stroke-width="1.600" stroke-dasharray="4 6"/><path class="gec" d="${d}" stroke="#ffb319" stroke-width="7"/></g>`, '', `0 0 ${W} ${H}`);
      const o = `--s:calc(var(--g)*${(dik ? 21 : 22) / W})`, he = el(kh ? svg(Y[O.y].s) : ciz(b), 'ydur' + (kh ? ' yy' : ''), o), ki = el(kh ? svg(KAHRAMAN) : ciz(a), 'ydur', o); g.append(he, ki); st.append(g);
      const yol = g.querySelector('.gec'), L = yol.getTotalLength(); let c = 0, tut = 0, son = 0; yol.style.strokeDasharray = `0 ${L + 9}`;
      const koy = (e, p) => { e.style.left = p.x / W * 100 + '%'; e.style.top = p.y / H * 100 + '%'; }, nk = s => yol.getPointAtLength(s); koy(ki, nk(0)); koy(he, nk(L));
      const pt = e => { const q = g.getBoundingClientRect(); return { x: (e.clientX - q.left) / q.width * W, y: (e.clientY - q.top) / q.height * H }; }, uz = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
      const git = e => { const p = pt(e); let iy = 16, s = c; for (let i = c; i <= Math.min(L, c + 26); i += 1) { const u = uz(p, nk(i)); if (u < iy) { iy = u; s = i; } } if (s > c) { c = s; koy(ki, nk(c)); yol.style.strokeDasharray = `${c} ${L + 9}`; if (c - son > 14) { son = c; nota(420 + c / L * 380, 0, .08, .07); } } if (c > L - 7) { tut = 0; koy(ki, nk(L - 6)); he.classList.add('iyi', 'yaka'); canlandir(he, 'hop'); r.kazan(kh ? `${bas(Y[O.y].i)} yakaladın.` : `${bas(C[a].ad)} çok mutlu oldu.`); } };
      g.addEventListener('pointerdown', e => { if (!r.canli() || uz(pt(e), nk(c)) > 24) return; tut = 1; try { g.setPointerCapture(e.pointerId); } catch (_) { } r.bekle(); }); g.addEventListener('pointermove', e => tut && r.canli() && git(e)); ['pointerup', 'pointercancel'].forEach(t => g.addEventListener(t, () => tut = 0));
      r.ipucu = () => [ki.firstChild]; r.noktalar = () => { const q = g.getBoundingClientRect(); return Array.from({ length: Math.ceil(L / 6) + 1 }, (_, i) => { const p = nk(Math.min(L, i * 6)); return [q.left + p.x / W * q.width, q.top + p.y / H * q.height]; }); };
      return kh ? soz : soz + ' Parmağınla yolu izle.';
    } },
  { id: 'golge', ad: 'Gölgeler', beceri: 'Görsel algı, şekil-zemin', zemin: '#8fd3f4', ikon: `<g class="golge">${kucuk(C.ordek.s, 38, 0, .6)}</g>${kucuk(C.ordek.s, 0, 38, .62)}`,
    kur(r, st) {
      const n = [2, 3, 3, 4, 5, 6][r.sv - 1], a = al(HEP, n), s = boy(n, 2, .8); let kalan = n;
      const h = kar(a).map(id => ({ id, el: el(`<div class="golge">${ciz(id)}</div>`, 'it yuva', s), kabul: p => p.k === id }));
      const p = kar(a).map(id => { const e = el(ciz(id), 'it', s); e.k = id; surukle(r, e, h, (e, d) => { d.dolu = 1; d.el.append(e); canlandir(d.el, 'hop'); --kalan ? soyle(bas(C[id].ad) + '!') : r.kazan(bas(C[id].ad) + '!'); }); return e; });
      hedefDokun(h); st.append(sira(...h.map(x => x.el)), sira(...p));
      r.ipucu = () => { const e = p.find(x => !x.kilit); return e ? [e, h.find(x => x.id === e.k).el] : []; };
      return 'Resimleri gölgelerine götür.';
    } },
  { id: 'hafiza', ad: 'Eşini bul', beceri: 'Görsel bellek, dikkat', zemin: '#ffb3a7', adim: 3, ikon: `<rect x="0" y="12" width="50" height="66" rx="10" fill="#5f4bd0" stroke="#fff" stroke-width="5"/><g transform="rotate(8 72 58)"><rect x="44" y="24" width="54" height="70" rx="10" fill="#fff"/>${kucuk(C.elma.s, 49, 36, .44)}</g>`,
    kur(r, st) {
      const n = [2, 2, 3, 4, 6, 8][r.sv - 1], yatay = innerWidth > innerHeight, kol = yatay ? [2, 2, 3, 4, 4, 4][r.sv - 1] : [2, 2, 2, 2, 3, 4][r.sv - 1], sat = n * 2 / kol; r.tolerans = n;
      const g = el('', '', `display:grid;gap:2vmin;grid-template-columns:repeat(${kol},auto)`), s = `--s:min(${80 / kol}vw,${68 / sat}vh)`; let ac = [], kalan = n, kilit = 0;
      kar(al(HEP, n).flatMap(x => [x, x])).forEach(id => {
        const b = dug(`<div class="ark">${svg(SEKIL.yildiz[1].replace('<path', '<path fill="#ffcb1f" stroke="#ffcb1f"'))}</div><div class="on">${ciz(id)}</div>`, 'it cev', s, () => {
          if (kilit || !r.canli() || b.classList.contains('ac')) return; b.classList.add('ac'); ses.tik(); ac.push(b); r.bekle();
          if (ac.length < 2) { soyle(bas(C[id].ad)); return; }
          const [x, y] = ac; ac = [];
          if (x.k === y.k) { setTimeout(() => [x, y].forEach(q => { canlandir(q, 'hop'); q.classList.add('bit'); }), 300); --kalan ? (ses.dogru(), soyle(`İki ${C[id].ad}! Eşini buldun.`)) : r.kazan('Bütün eşleri buldun.'); }
          else { kilit = 1; r.hata++; soyle(bas(C[id].ad)); setTimeout(() => { x.classList.remove('ac'); y.classList.remove('ac'); kilit = 0; }, 1500); }
        }, 'kart'); b.k = id; g.append(b);
      });
      st.append(g);
      if (r.sv !== 2) { kilit = 1; const h = [...g.children]; h.forEach(b => b.classList.add('ac')); setTimeout(() => { h.forEach(b => b.classList.remove('ac')); kilit = 0; }, r.sv === 1 ? 3500 : 2500); } // önce kısa süre açık göster
      r.ipucu = () => { const k = [...g.children].filter(x => !x.classList.contains('ac')); const a = ac[0] ? k.find(x => x.k === ac[0].k) : null; return a && r.hata > n ? [a] : k.slice(0, 1); };
      return 'Kartları aç, aynı olan iki resmi bul.';
    } },
  { id: 'oruntu', ad: 'Sırada ne var?', beceri: 'Örüntü, mantık yürütme', zemin: '#c6b5f7', ikon: kucuk(sekilIc('daire', 'kirmizi'), 0, 4, .44) + kucuk(sekilIc('kare', 'mavi'), 54, 4, .44) + kucuk(sekilIc('daire', 'kirmizi'), 0, 54, .44) + `<rect x="57" y="57" width="38" height="38" rx="9" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="9 7"/>`,
    kur(r, st) {
      const kal = sec([['AB'], ['AB'], ['AAB', 'ABB'], ['ABC'], ['ABC', 'AABB', 'ABAC'], ['ABCD', 'AABC', 'ABBC', 'ABAC']][r.sv - 1]), n = kal.length < 3 ? 6 : kal.length > 3 ? 8 : 7, hr = [...new Set(kal)];
      const yeni = Math.random() < .5 ? al(HEP, 4).map(ciz) : (() => { const c = al(Object.keys(RENK), 4), s = al(Object.keys(SEKIL), 4); return c.map((x, i) => sekil(s[i], x)); })();
      const dz = Array.from({ length: n }, (_, i) => hr.indexOf(kal[i % kal.length])), yer = r.sv >= 5 ? 4 + rs(3) : n - 1, d = dz[yer];
      const s = boy(n + .6, 2.6), kutu = el('', 'it bos', s), ust = sira(...dz.map((x, i) => i === yer ? kutu : el(yeni[x], 'it', s))); ust.style.gap = '1.2vmin'; ust.style.flexWrap = 'nowrap';
      const cn = [2, 2, 3, 3, 4, 4][r.sv - 1], dg = [0, 1, 2, 3].filter(x => x !== d).sort((a, b) => dz.includes(b) - dz.includes(a)).slice(0, cn - 1);
      st.append(ust, secenek(r, kar([d, ...dg]).map(x => ({ h: yeni[x], ok: x === d, m: 'Sıraya bir daha bakalım.' })), 4, 2.4, () => { kutu.innerHTML = yeni[d]; canlandir(kutu, 'hop'); r.kazan('Sıra tamamlandı.'); }, 'kart'));
      return r.sv >= 5 ? 'Sıraya bak. Boş yere hangisi gelmeli?' : 'Sıraya bak. Şimdi hangisi gelecek?';
    } },
  { id: 'farkli', ad: 'Farklı olan', beceri: 'Dikkat, sınıflandırma', zemin: '#ffd98a', ikon: kucuk(C.elma.s, 0, 2, .46) + kucuk(C.elma.s, 54, 2, .46) + kucuk(C.elma.s, 0, 53, .46) + kucuk(C.muz.s, 54, 53, .46),
    kur(r, st) {
      let L, m = '', soz = 'Hangisi farklı? Ona dokun.', dok = r.sv === 6 && Math.random() < .6, n = r.sv === 1 ? 3 : dok ? 9 : r.sv === 4 ? 6 : 4;
      if (r.sv === 1) { const [a, b] = al(HEP, 2); L = [[ciz(b), 1], ...Array(2).fill([ciz(a), 0])]; m = `Bu ${C[b].ad}!`; }
      else if (r.sv === 2) { const [c, d] = al(Object.keys(RENK), 2), s = sec(Object.keys(SEKIL)); L = [[sekil(s, d), 1], ...Array(3).fill([sekil(s, c), 0])]; m = `Bu ${RENK[d][0]}, diğerleri ${RENK[c][0]}.`; }
      else if (r.sv === 4 || dok) { const a = sec(YONLU), sg = Math.random() < .5; const c = f => svg(f ? `<g transform="matrix(-1 0 0 1 100 0)">${C[a].s}</g>` : C[a].s); L = [[c(sg), 1], ...Array(n - 1).fill([c(!sg), 0])]; soz = 'Biri başka yöne bakıyor. Hangisi?'; m = 'Bu başka yöne bakıyor.'; }
      else { const [t, u] = al(['hayvan', 'taşıt', 'yiyecek'], 2), k = Math.max(3, r.sv - 1); n = k + 1; const o = sec(tur(u)); L = [[ciz(o), 1], ...al(tur(t), k).map(x => [ciz(x), 0])]; m = `${bas(C[o].ad)} bir ${u}. Diğerleri ${t}.`; soz = 'Hangisi bu gruba ait değil?'; }
      const kol = n > 4 ? 3 : n === 3 ? 3 : 2, s = secenek(r, kar(L).map(([h, ok]) => ({ h, ok, m: 'Hepsine bir daha bakalım.' })), n === 3 ? 3 : 3.4, n === 3 ? 1.6 : n > 6 ? 3 : 2.1, () => r.kazan(m), 'kart');
      s.style.cssText = `display:grid;gap:3vmin;grid-template-columns:repeat(${kol},auto)`; st.append(s); return soz;
    } },
  { id: 'sepet', ad: 'Sepetler', beceri: 'Gruplama, renk ve şekil', zemin: '#a8e6b0', ikon: kucuk(sekilIc('daire', 'sari'), 12, 0, .4) + kucuk(sekilIc('daire', 'kirmizi'), 50, 6, .4) + `<path d="M4 46h92l-12 48H16z" fill="#c7823f"/><path d="M4 46h92l-3 12H7z" fill="#a5642a"/>`,
    kur(r, st) {
      const k = [2, 3, 3, 2, 4, 3][r.sv - 1], n = [4, 5, 5, 5, 6, 8][r.sv - 1], rk = al(Object.keys(RENK), 4), sk = al(Object.keys(SEKIL), 4); let S, soz, uret;
      if (r.sv <= 2) { S = rk.slice(0, k).map(x => ({ k: x, r: RENK[x][1], e: svg(`<circle cx="50" cy="50" r="42" fill="${RENK[x][1]}"/>`), ad: RENK[x][0] })); uret = q => sekil(sec(sk), q.k); soz = 'Herkesi kendi renginin sepetine koy.'; }
      else if (r.sv === 4 || r.sv === 6) { S = al(['hayvan', 'taşıt', 'yiyecek'], k).map((x, i) => ({ k: x, r: ['#c7823f', '#7a8fd8', '#5fb98a'][i], e: ciz(tur(x)[0]), ad: x })); uret = null; soz = k === 3 ? 'Hayvanları, taşıtları ve yiyecekleri ayır.' : `Bir sepete ${S[0].ad}, bir sepete ${S[1].ad} koy.`; }
      else { S = sk.slice(0, k).map(x => ({ k: x, r: '#c7823f', e: svg(`<g fill="${D}" stroke="${D}">${SEKIL[x][1]}</g>`), ad: SEKIL[x][0] })); uret = q => sekil(q.k, sec(rk)); soz = 'Aynı şekilleri aynı sepete koy.'; }
      const h = S.map(q => ({ q, el: el(`<div class="et">${q.e}</div>`, 'sepet', `--w:min(${78 / k}vw,38vh);background:${q.r}`), kabul: p => p.k === q.k })); let kalan = n;
      const havuz = {}; S.forEach(q => havuz[q.k] = uret ? null : kar(tur(q.k).slice(1)));
      const p = kar(Array.from({ length: n }, (_, i) => S[i % k])).map(q => { const e = el(uret ? uret(q) : ciz(havuz[q.k].pop()), 'it', boy(n, 2.9)); e.k = q.k; surukle(r, e, h, (e, d) => { d.el.append(e); --kalan ? soyle(bas(q.ad) + '!') : r.kazan('Hepsini ayırdın.'); }); return e; });
      hedefDokun(h); st.append(sira(...p), sira(...h.map(x => x.el)));
      p.forEach(e => e.parentNode.style.minHeight = '24vh');
      r.ipucu = () => { const e = p.find(x => !x.kilit); return e ? [e, h.find(x => x.q.k === e.k).el] : []; };
      return soz;
    } },
  { id: 'say', ad: 'Kaç tane?', beceri: 'Sayma, sayı-miktar ilişkisi', zemin: '#ffc2dc', ikon: kucuk(C.cilek.s, 0, 0, .46) + kucuk(C.cilek.s, 54, 0, .46) + kucuk(C.cilek.s, 27, 50, .48),
    kur(r, st) {
      if (r.sv <= 2) return besle(r, st);
      const [mn, mx] = [[1, 3], [1, 3], [1, 3], [3, 5], [4, 7], [6, 10]][r.sv - 1], n = mn + rs(mx - mn + 1), id = sec(HEP), kol = n > 8 ? 5 : n > 6 ? 4 : n > 4 ? 3 : n; let s = 0;
      const g = el('', '', `display:grid;gap:2vmin;grid-template-columns:repeat(${kol},auto);justify-items:center`), bo = `--s:min(${76 / Math.max(kol, 3)}vw,${46 / Math.max(Math.ceil(n / kol), 1.3)}vh)`;
      for (let i = 0; i < n; i++) { const b = dug(ciz(id), 'it say', bo, () => { if (!r.canli() || b.say) return; b.say = ++s; b.insertAdjacentHTML('beforeend', `<b>${s}</b>`); canlandir(b, 'hop'); nota(400 + s * 50); r.bekle(); s === n ? soyle(`${bas(SAYI[s])}! Şimdi ${SAYI[n]} sayısını bul.`) : soyle(bas(SAYI[s])); }, C[id].ad); g.append(b); }
      const cn = [2, 3, 2, 3, 3, 4][r.sv - 1], ch = new Set([n]); for (const x of kar([-3, -2, -1, 1, 2, 3])) if (ch.size < cn && n + x > 0 && n + x <= 10) ch.add(n + x);
      st.append(g, secenek(r, [...ch].sort((a, b) => a - b).map(x => ({ h: `${x}<p>${'<i></i>'.repeat(x)}</p>`, ok: x === n, m: `Bu ${SAYI[x]}. Dokunarak birlikte sayalım.` })), 4.4, 3.1, () => r.kazan(`${bas(SAYI[n])} tane ${C[id].ad}.`), 'kart rak'));
      const d = r.ipucu; r.ipucu = () => { const y = [...g.children].filter(b => !b.say); return y.length ? y.slice(0, 1) : d(); };
      return `Kaç tane ${C[id].ad} var? Dokunarak say.`;
    } },
  { id: 'parca', ad: 'Eksik parça', beceri: 'Parça-bütün, matris (analoji)', zemin: '#9fe0d6', ikon: `<rect x="2" y="2" width="96" height="96" rx="12" fill="#fff"/><svg x="7" y="7" width="86" height="86" viewBox="0 0 100 100">${C.kedi.s}</svg><path d="M51 51h46v35a12 12 0 0 1-12 12H51z" fill="#9fe0d6" stroke="#2b2350" stroke-width="4" stroke-dasharray="8 6"/>`,
    kur(r, st) {
      const cn = [2, 3, 3, 3, 4, 4][r.sv - 1], rw = r.sv === 6 ? 3 : 2; let hucre, d, kol, dg, soz;
      if (r.sv <= 3) {
        const k = kol = r.sv === 3 ? 3 : 2, [id, i2, i3] = al(HEP.filter(x => x !== 'balon' && x !== 'havuc'), 3), z = ['#fff3cf', '#e3f1ff', '#ffe5ee'];
        const t = (a, i, c) => svg(`<rect x="-5" y="-5" width="110" height="110" fill="${c}"/>` + C[a].s, '', `${(i % k) * 100 / k} ${(i / k | 0) * 100 / k} ${100 / k} ${100 / k}`);
        d = k === 3 ? sec([1, 3, 4, 5]) : rs(4); hucre = Array.from({ length: k * k }, (_, i) => t(id, i, z[0]));
        dg = r.sv === 1 ? [t(i2, d, z[1])] : r.sv === 2 ? [t(id, (d + 1 + rs(3)) % 4, z[0]), t(i2, d, z[0])] : [t(i2, d, z[0]), t(i3, d, z[0])]; soz = 'Resmin bir parçası kayıp. Hangisi uyar?';
      } else {
        kol = r.sv >= 5 ? 3 : 2; const s = al(Object.keys(SEKIL), 3), c = al(Object.keys(RENK), 4), f = (y, x) => sekil(s[y], c[x]); d = rs(rw * kol); const y = d / kol | 0, x = d % kol;
        hucre = Array.from({ length: rw * kol }, (_, i) => f(i / kol | 0, i % kol)); dg = [f((y + 1) % rw, x), f(y, (x + 1) % kol), f((y + 1) % rw, (x + 1) % kol)].slice(0, cn - 1); soz = 'Kutulara bak. Boş kutuya hangisi gelmeli?';
      }
      const sat = hucre.length / kol, resim = r.sv <= 3, bo = `--s:min(${(resim ? 60 : 66) / kol}vw,${(resim ? 46 : 42) / sat}vh)`, kutu = el('', 'it bos', bo);
      const tb = el('', 'tab', `grid-template-columns:repeat(${kol},auto);${resim ? 'gap:3px' : ''}`); hucre.forEach((x, i) => tb.append(i === d ? kutu : el(x, 'it', bo + (resim ? '' : ';padding:6px')))); if (resim) tb.querySelectorAll('.it').forEach(e => e.style.borderRadius = '6px');
      st.append(tb, secenek(r, kar([{ h: hucre[d], ok: 1 }, ...dg.map(h => ({ h, m: 'Bu uymadı. Bir daha bakalım.' }))]), 4.4, 3.2, () => { kutu.innerHTML = hucre[d]; kutu.classList.remove('bos'); r.kazan('Tam uydu.'); }, resim ? 'parca' : 'kart'));
      return soz;
    } },
  { id: 'boyut', ad: 'Büyük küçük', beceri: 'Karşılaştırma, sıralama', zemin: '#b9d4ff', ikon: kucuk(C.agac.s, 0, 60, .36) + kucuk(C.agac.s, 20, 36, .5 ) + kucuk(C.agac.s, 46, 0, .72) ,
    kur(r, st) {
      const id = sec(HEP);
      if (r.sv <= 2) {
        const n = r.sv + 1, o = r.sv === 1 ? [.42, 1] : [.4, .68, 1], b = Math.random() < .5, h = b ? Math.max(...o) : o[0];
        const s = secenek(r, kar(o).map(k => ({ h: ciz(id), ok: k === h, k })), n, 1.3, () => r.kazan(b ? 'En büyüğünü buldun.' : 'En küçüğünü buldun.'), ''); s.classList.add('alt');
        const ks = [...s.children]; const svgs = r.ipucu()[0]; // boyları uygula
        let i = 0; const sirali = ks.filter(x => x !== svgs), kalan = kar(o.filter(k => k !== h)); ks.forEach(x => x.style.cssText = boy(3, 1.5, x === svgs ? h : kalan[i++])); st.append(s);
        return b ? `En büyük ${C[id].ad} hangisi?` : `En küçük ${C[id].ad} hangisi?`;
      }
      const n = r.sv, o = Array.from({ length: n }, (_, i) => .38 + .62 * i / (n - 1)), B = k => boy(n * .8, 2.3, k); let kalan = n;
      const h = o.map(k => ({ k, el: el(`<div class="golge">${ciz(id)}</div>`, 'it yuva', B(k)), kabul: p => p.k === k }));
      let kr; do kr = kar(o); while (kr.every((x, i) => x === o[i]));
      const p = kr.map(k => { const e = el(ciz(id), 'it', B(k)); e.k = k; surukle(r, e, h, (e, d) => { d.dolu = 1; d.el.append(e); canlandir(d.el, 'hop'); if (!--kalan) r.kazan('Küçükten büyüğe dizdin.'); }); return e; });
      hedefDokun(h); const u = sira(...h.map(x => x.el)), a = sira(...p); u.classList.add('alt'); a.classList.add('alt'); st.append(u, a);
      r.ipucu = () => { const e = p.find(x => !x.kilit); return e ? [e, h.find(x => x.k === e.k).el] : []; };
      return 'Küçükten büyüğe doğru yerleştir.';
    } }
];
const SIRA = ['iliski', 'desen', 'balon', 'yol', 'golge', 'sepet', 'say', 'farkli', 'parca', 'boyut', 'oruntu', 'hafiza'];
OYUN.sort((a, b) => (a.bol || 0) - (b.bol || 0) || SIRA.indexOf(a.id) - SIRA.indexOf(b.id));
const TILE = ['#ff9f1c', '#6d58d6', '#4db8ee', '#4aa84f', '#2f86d6', '#1fa99a', '#e85d9e', '#f2b51d', '#ef6351', '#3b6fe0', '#8b5cf0', '#d6457a'];
const OR = { meslek: '#ff8a1f', sekil: '#1fa99a', sayi: '#f2b51d', renk: '#7a5be0', hayvan: '#4aa84f', duygu: '#e85d9e', dis: '#29a7b8', en_renk: '#7a5be0', en_sayi: '#f2b51d', en_hayvan: '#4aa84f', en_yemek: '#ef6351', en_meslek: '#ff8a1f', en_esya: '#2f86d6', en_eylem: '#e85d9e', en_cumle: '#1fa99a', nokta: '#5a4bd0', cizgi: '#2f86d6', sekilciz: '#1fa99a', rakamciz: '#f2b51d', harfciz: '#ef6351', serbest: '#e85d9e' };
// Konuşma balonu ve kalem sekme resimleri
const BAYRAKSIZ = `<path d="M14 12h72q10 0 10 10v40q0 10-10 10H48L26 92V72H14Q4 72 4 62V22q0-10 10-10z" fill="#2f7df0"/><path d="M22 58 34 26h6l12 32M27 46h20" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round"/><path d="M62 26v32h8q12 0 12-9 0-7-9-8 7-1 7-8 0-7-10-7z" fill="none" stroke="#ffcb1f" stroke-width="7"/>`, KALEM = `<g transform="rotate(40 50 50)"><path d="M38 8h24v12H38z" fill="#ff7ab0"/><path d="M38 20h24v8H38z" fill="#c9d3ea"/><path d="M38 28h24v44H38z" fill="#ffcb1f"/><path d="M46 28h8v44h-8z" fill="#ffe27a"/><path d="M38 72h24L50 98z" fill="#ffe0b8"/><path d="M45 88h10l-5 10z" fill="#2b2350"/></g>`;
let bolum = 'm'; // m: macera, 0: zekâ, 1: öğren
function menu(b) {
  bolum = b; const d = $('#oyunlar'); d.className = b === 'm' ? 'mac' : b === 3 || b === 1 ? 'ogren dort' : b ? 'ogren' : ''; d.innerHTML = ''; $('#cayir').hidden = $('#selam').hidden = b === 'm';
  $$('#sekme button').forEach((x, i) => { const on = ['m', 0, 1, 3, 4][i] === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
  if (b === 'm') return maceraEkrani(d);
  d.append(...OYUN.filter(g => (g.bol || 0) === b).map((g, i) => dug(`<i style="background:${OR[g.id] || TILE[i]}">${svg(g.ikon)}</i><span>${g.ad}</span>`, 'oy', '', () => { ses.tik(); baslat(g.id); }, g.ad)));
}
$('#sekme').append(...[['m', 'Macera', svg(KAHRAMAN)], [0, 'Zekâ', svg(kucuk(sekilIc('kare', 'mavi'), 0, 0, .5) + kucuk(sekilIc('daire', 'kirmizi'), 50, 0, .5) + kucuk(sekilIc('ucgen', 'yesil'), 25, 48, .5))], [1, 'Öğren', svg(C.doktor.s)], [3, 'İngilizce', svg(BAYRAKSIZ)], [4, 'Çiz', svg(KALEM)]].map(([k, ad, ic]) => dug(ic + `<b>${ad}</b>`, '', '', () => { ses.tik(); menu(k); }, ad)));

/* ---- ebeveyn bölümü ---- */
function kapi() {
  const a = 6 + rs(4), b = 6 + rs(4), d = a * b, s = new Set([d]); while (s.size < 4) s.add(d + rs(19) - 9);
  const e = $('#ebv>div'); e.innerHTML = `<div class="ust"><h2>Ebeveyn bölümü</h2><button class="dg bej" id="kapat">Kapat</button></div><p style="font-size:22px">${a} × ${b} kaç eder?</p><div class="kapi"></div>`;
  e.querySelector('.kapi').append(...kar([...s]).map(x => dug(x, '', '', () => x === d ? panel() : ebvKapat(), String(x)))); $('#kapat').onclick = ebvKapat; $('#ebv').hidden = false; $('#ebv').scrollTop = 0;
}
function ebvKapat() { $('#ebv').hidden = true; if (guncelle()) return; if (!$('#uyku').hidden || !$('#ana').hidden) ana(); }
function panel() {
  if (K.gun !== bugun()) { K.gun = bugun(); K.sn = 0; }
  const e = $('#ebv>div');
  e.innerHTML = `<div class="ust"><h2>Ebeveyn bölümü</h2><button class="dg" id="kapat">Bitti</button></div>
  <div><div class="sat"><label for="ad">Çocuğun adı<small>Kıvılcım överken kullanır. Yalnızca bu tablette saklanır.</small></label><input id="ad" maxlength="20" autocomplete="off"></div>
  <div class="sat"><label for="sure">Günlük oyun süresi<small>Bugün ${Math.round(K.sn / 60)} dakika oynandı.</small></label><select id="sure">${[10, 15, 20, 30, 45, 0].map(x => `<option value="${x}" ${x === K.dk ? 'selected' : ''}>${x ? x + ' dakika' : 'Sınırsız'}</option>`).join('')}</select></div>
  <div class="sat"><label for="tavan">Zorluk sınırı<small>Oyunlar kendiliğinden en çok bu seviyeye kadar zorlaşır.</small></label><select id="tavan">${[[2, 'Kolay (1-2)'], [3, 'Orta (1-3)'], [5, 'Hepsi (1-5)']].map(([x, y]) => `<option value="${x}" ${x === K.tavan ? 'selected' : ''}>${y}</option>`).join('')}</select></div>
  <div class="sat"><span>Ses ve konuşma</span><button class="dg bej" id="sesd"></button></div>
  <div class="sat"><span>Bugünün süresi</span><button class="dg bej" id="sif">Sıfırla</button></div>
  <div class="sat"><span>Uygulama sürümü<small id="srm">Yeni sürümler kendiliğinden yüklenir.</small></span><button class="dg bej" id="dnt">Şimdi denetle</button></div></div>
  <div><h3>Oyunlar ve seviyeler</h3><p>Her görev kolay bir turla başlar, son turda bir üst seviyeyi dener. Üç tur hatasız geçerse seviye artar, iki tur zorlanırsa düşer. İsterseniz elle değiştirin.</p><div id="sevl"></div></div>
  <div><h3>Uygulamadan çıkmasın isterseniz</h3><p>1. iPad’de Ayarlar › Erişilebilirlik › Denetimli Erişim’i açın ve bir parola belirleyin.<br>2. Oyunu açın, Ana Ekran düğmesine (yoksa üst düğmeye) hızlıca üç kez basın, Başlat’a dokunun.<br>3. Çıkmak için yine üç kez basıp parolayı girin.</p></div>
  <div><h3>Kıvılcım konuşmuyorsa</h3><p>Tabletin sesini açın. Daha doğal bir ses için Ayarlar › Erişilebilirlik altındaki konuşma ayarlarından gelişmiş Türkçe sesi indirebilirsiniz.</p></div>`;
  $('#ad').value = K.ad; $('#ad').oninput = x => { K.ad = x.target.value.trim(); kaydet(); }; $('#sure').onchange = x => { K.dk = +x.target.value; kaydet(); };
  $('#tavan').onchange = x => { K.tavan = +x.target.value; Object.values(K.g).forEach(s => s.sv = Math.min(s.sv, K.tavan)); kaydet(); l(); };
  const sy = () => $('#sesd').textContent = K.ses ? 'Açık' : 'Kapalı'; sy(); $('#sesd').onclick = () => { K.ses = !K.ses; if (!K.ses && 'speechSynthesis' in window) speechSynthesis.cancel(); kaydet(); sy(); };
  $('#sif').onclick = x => { K.sn = 0; kaydet(); x.target.textContent = 'Sıfırlandı'; }; $('#kapat').onclick = ebvKapat;
  if (window.caches) caches.keys().then(k => { const v = k.filter(x => /^bilge-/.test(x)).map(x => +x.slice(6)); if (v.length && $('#srm')) $('#srm').textContent = `Sürüm ${Math.max(...v)}. Yeni sürümler kendiliğinden yüklenir.`; }).catch(() => { });
  $('#dnt').onclick = async x => { const b = x.target; b.textContent = 'Bakılıyor…'; await denetle(); setTimeout(() => { if (yeniVar) { b.textContent = 'Yükleniyor…'; $('#ebv').hidden = true; guncelle() || ($('#ebv').hidden = false, b.textContent = 'Oyundan çıkınca yüklenecek'); } else b.textContent = navigator.onLine ? 'Uygulama güncel' : 'İnternet yok'; }, 3000); };
  const l = () => { $('#sevl').innerHTML = OYUN.filter(g => g.bol !== 2 && !g.serbest).map(g => { const s = ist(g.id); return `<div class="sat"><span>${g.ad}<small>${g.beceri}. ${s.tur ? `${s.tur} tur, ${s.ilk} tanesi hatasız` : 'Henüz oynanmadı'}</small></span><div class="sev"><button data-g="${g.id}" data-d="-1" aria-label="Seviyeyi düşür">−</button><b>${s.sv} / 5</b><button data-g="${g.id}" data-d="1" aria-label="Seviyeyi artır">+</button></div></div>`; }).join(''); };
  l(); $('#sevl').onclick = x => { const b = x.target.closest('button'); if (!b) return; const s = ist(b.dataset.g); s.sv = Math.min(5, Math.max(1, s.sv + +b.dataset.d)); s.ok = s.kotu = 0; kaydet(); l(); };
}

/* ---- olaylar ---- */
$('#git').onclick = () => { sesAc(); ses.vin(); yeniGun(); $('#ana').hidden = false; ana(); if (!$('#ana').hidden) soyle(`Merhaba${K.ad ? ' ' + K.ad : ''}! Ben Süper Kıvılcım!`); };
$('#selam').onclick = () => tepki($('#selam'));
$('#eve').onclick = $('#evet2').onclick = () => { ses.tik(); ana(); }; $('#evet').onclick = () => { ses.tik(); O.liste ? macera() : baslat(O.g.id); }; $('#tekrar').onclick = () => { soyle(sonSoz); R && R.goster(); };
$$('.ebvac').forEach(b => b.onclick = kapi);
document.addEventListener('pointerdown', sesAc, true);
['gesturestart', 'contextmenu', 'dblclick'].forEach(t => document.addEventListener(t, e => e.preventDefault()));
document.addEventListener('visibilitychange', () => { if (document.hidden) { kaydet(); clearTimeout(sayac); 'speechSynthesis' in window && speechSynthesis.cancel(); } else if (R && !R.bitti) R.bekle(); });
if (!(navigator.standalone || matchMedia('(display-mode: standalone)').matches)) $('#kur').hidden = false;

/* ---- otomatik güncelleme ----
   Açılışta, uygulamaya dönünce ve saatte bir yeni sürüme bakılır. Yeni sürüm arka planda iner;
   oyun bölünmesin diye yalnızca oyun dışındaki bir ekranda devreye girer. */
let swKayit = null, yeniVar = false;
const guncelle = () => { if (!yeniVar || !$('#oyun').hidden || !$('#kutla').hidden || !$('#ebv').hidden) return false; yeniVar = false; kaydet(); location.reload(); return true; };
const denetle = () => swKayit ? swKayit.update().catch(() => { }) : Promise.resolve();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  const eski = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (eski) { yeniVar = true; guncelle(); } });
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(k => { swKayit = k; denetle(); }).catch(() => { });
  setInterval(denetle, 3600000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !guncelle()) denetle(); });
}
