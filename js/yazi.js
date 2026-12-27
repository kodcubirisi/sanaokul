/* Film yazıları: yazı tipleri, görünümler, hareketler, süsler ve hazır başlıklar.
   yaziKatman() aynı girdiyle hep aynı kareyi çizer; önizleme ile video bu yüzden birebir aynıdır. */
const YAZITIPI = {
  montserrat:['Montserrat', 'Modern'], poppins:['Poppins', 'Modern'], spartan:['League Spartan', 'Modern'], archivo:['Archivo Black', 'Modern'],
  anton:['Anton', 'Afiş'], bebas:['Bebas Neue', 'Afiş', 1.12], teko:['Teko', 'Afiş', 1.2], righteous:['Righteous', 'Afiş'], exo:['Exo 2', 'Afiş'],
  playfair:['Playfair Display', 'Zarif'], abril:['Abril Fatface', 'Zarif'], merriweather:['Merriweather', 'Zarif', .92], cinzel:['Cinzel', 'Zarif'],
  vibes:['Great Vibes', 'El yazısı', 1.3], dancing:['Dancing Script', 'El yazısı', 1.12], pacifico:['Pacifico', 'El yazısı'], lobster:['Lobster', 'El yazısı', 1.06], caveat:['Caveat', 'El yazısı', 1.3], kalam:['Kalam', 'El yazısı'],
  baloo:['Baloo 2', 'Eğlenceli', 1.08], luckiest:['Luckiest Guy', 'Eğlenceli'], bangers:['Bangers', 'Eğlenceli', 1.14], monoton:['Monoton', 'Eğlenceli', .9], piksel:['Press Start 2P', 'Eğlenceli', .62], daktilo:['Special Elite', 'Eğlenceli'] };
const yaziAile = k => `'F ${(YAZITIPI[k] || YAZITIPI.montserrat)[0]}',Figtree,Arial,sans-serif`;
let tipHazir = null; const tipleriYukle = () => tipHazir ??= Promise.all(Object.keys(YAZITIPI).map(k => document.fonts.load(`40px ${yaziAile(k).split(',')[0]}`, 'ĞŞİığş').catch(() => 0))).then(() => { yaziOlcu.clear(); });
const STIL = { golge:'Yumuşak gölge', kontur:'Kalın kontur', blok:'3B blok', sert:'Sert gölge', neon:'Neon', altin:'Altın', degrade:'Renk geçişi', kutu:'Renkli kutu', serit:'Fırça şerit', cam:'Buzlu cam', bos:'İçi boş', sade:'Sade' };
const GIRIS_H = { yok:'Birden', belir:'Yavaşça belir', yukari:'Kelimeler yükselsin', maske:'Satır perdesi', daktilo:'Daktilo', zipla:'Zıplayarak gel', pat:'Büyükten yerleş', netles:'Bulanıktan netleş', harf:'Harf harf süzül', dondur:'Harfler dönsün', kay:'Yandan kay', titre:'Neon gibi yan', ac:'Harf arası açılsın', dus:'Harfler düşsün' };
const CIKIS_H = { yok:'Birden', belir:'Yavaşça sil', yukari:'Yukarı git', maske:'Satır perdesi', kucul:'Küçül', netles:'Bulanıklaş', kay:'Yana kay', daktilo:'Harf harf sil' };
const SUREKLI = { yok:'Dursun', suzul:'Süzülsün', nabiz:'Nabız gibi atsın', salla:'Sallansın', parla:'Işık geçsin', dalga:'Dalgalansın' };
const SUS = { yok:'Süs yok', cizgi:'İnce çizgiler', alt:'Kalın alt çizgi', kalem:'Kalem çizgisi', kose:'Köşe çizgileri', cerceve:'Ekran çerçevesi', bant:'Haber bandı', konum:'Yer etiketi', yildiz:'Yıldızlar' };
/* eksik alanlar bunlarla dolar; x ve y ekranın payı, boy 1080 genişliğe göre */
const YAZI0 = { metin:'', font:'montserrat', boy:92, renk:'#ffffff', renk2:'#c4262d', stil:'golge', gir:'yukari', cik:'belir', don:'yok', sus:'yok', x:.5, y:.42, hiza:'orta', aralik:0, buyuk:false, bas:0, bit:null };
const BASLIK = {
  buyuk:['Büyük afiş', { font:'anton', boy:150, stil:'golge', gir:'maske', cik:'maske', buyuk:true, aralik:.01, sus:'alt', renk2:'#ffc21f' }],
  sinema:['Sinema', { font:'bebas', boy:112, stil:'golge', gir:'ac', cik:'belir', aralik:.16, buyuk:true, sus:'cizgi', renk2:'#ffffff' }],
  zarif:['Zarif', { font:'playfair', boy:104, stil:'golge', gir:'netles', cik:'belir', sus:'cizgi', renk2:'#f1d48a' }],
  imza:['İmza', { font:'vibes', boy:132, stil:'golge', gir:'maske', cik:'belir', sus:'kalem', renk2:'#ffd76a' }],
  altin:['Altın tören', { font:'cinzel', boy:96, stil:'altin', gir:'netles', cik:'belir', don:'parla', sus:'yildiz', renk2:'#e8c15a' }],
  neon:['Neon', { font:'righteous', boy:108, stil:'neon', gir:'titre', cik:'belir', renk:'#ff5ea8', renk2:'#37e6ff' }],
  cocuk:['Neşeli', { font:'baloo', boy:122, stil:'kontur', gir:'zipla', cik:'kucul', don:'salla', renk:'#ffd23f', renk2:'#6b2fb3' }],
  cizgi:['Çizgi roman', { font:'bangers', boy:138, stil:'blok', gir:'pat', cik:'kucul', renk:'#fff04a', renk2:'#d7263d', aralik:.03 }],
  blok:['Oyun', { font:'luckiest', boy:120, stil:'blok', gir:'dus', cik:'kucul', renk:'#ffffff', renk2:'#1c62c4' }],
  dijital:['Dijital', { font:'exo', boy:96, stil:'neon', gir:'daktilo', cik:'daktilo', renk:'#7df9c8', renk2:'#12b886', sus:'kose' }],
  piksel:['Piksel', { font:'piksel', boy:100, stil:'kontur', gir:'daktilo', cik:'belir', renk:'#ffffff', renk2:'#6d28d9' }],
  defter:['Defter', { font:'caveat', boy:112, stil:'golge', gir:'daktilo', cik:'belir', sus:'kalem', renk2:'#ff8a5c' }],
  firca:['Fırça şerit', { font:'lobster', boy:104, stil:'serit', gir:'kay', cik:'kay', renk2:'#c4262d' }],
  cam:['Buzlu cam', { font:'poppins', boy:74, stil:'cam', gir:'netles', cik:'netles', renk2:'#ffffff' }],
  haber:['Haber bandı', { font:'montserrat', boy:58, stil:'sade', gir:'kay', cik:'kay', sus:'bant', hiza:'sol', x:.11, y:.67, renk2:'#c4262d' }],
  yer:['Yer etiketi', { font:'poppins', boy:54, stil:'sade', gir:'kay', cik:'belir', sus:'konum', hiza:'sol', x:.15, y:.68, renk2:'#e4572e' }],
  etiket:['Kutulu yazı', { font:'spartan', boy:70, stil:'kutu', gir:'yukari', cik:'yukari', renk:'#ffffff', renk2:'#1f6b45', y:.66 }],
  retro:['Retro', { font:'monoton', boy:112, stil:'degrade', gir:'titre', cik:'belir', renk:'#ffb454', renk2:'#ff3d7f' }],
  daktilo:['Eski daktilo', { font:'daktilo', boy:70, stil:'golge', gir:'daktilo', cik:'belir', renk:'#fff6df' }] };

const kis = v => v < 0 ? 0 : v > 1 ? 1 : v, yKub = p => 1 - (1 - p) ** 3, yBes = p => 1 - (1 - p) ** 5, yGeri = p => 1 + 2.2 * (p - 1) ** 3 + 1.2 * (p - 1) ** 2, ySek = p => { const n = 7.5625, d = 2.75; return p < 1 / d ? n * p * p : p < 2 / d ? n * (p -= 1.5 / d) * p + .75 : p < 2.5 / d ? n * (p -= 2.25 / d) * p + .9375 : n * (p -= 2.625 / d) * p + .984375; };
const renkKar = (h, u, son = 0) => { const n = parseInt(h.slice(1), 16), k = [n >> 16, n >> 8 & 255, n & 255].map(v => Math.round(v + (son - v) * u)); return '#' + k.map(v => v.toString(16).padStart(2, '0')).join(''); };
const parlak = h => { const n = parseInt(h.slice(1), 16); return ((n >> 16) * .299 + (n >> 8 & 255) * .587 + (n & 255) * .114) / 255; };

/* Yazıyı satırlara, kelimelere, harflere böler ve yerlerini hesaplar */
const yaziOlcu = new Map();
function yaziDuzen(c, y, W, H) {
  const m = Math.min(W, H) / 1080, tip = YAZITIPI[y.font] || YAZITIPI.montserrat, ek = tip[2] || 1, ham = y.buyuk ? y.metin.toLocaleUpperCase('tr') : y.metin, k = [ham, y.font, y.boy, W, H, y.aralik, y.hiza, y.x, y.stil, y.sus].join('|'); let d = yaziOlcu.get(k); if (d) return d;
  let px = y.boy * ek * m; const pay = ['kutu', 'serit', 'cam', 'blok'].includes(y.stil) ? .8 : .88, en = Math.min(W * pay, y.hiza === 'orta' ? W * Math.min(1, 2 * Math.min(y.x, 1 - y.x) + .1) * .95 : W * (y.hiza === 'sol' ? .95 - y.x : y.x - .05)), kur = () => {
    c.font = `${px}px ${yaziAile(y.font)}`; const ls = y.aralik * px, gen = s => c.measureText(s).width + Math.max(0, [...s].length - 1) * ls, l = [];
    for (const p of ham.split('\n')) { let s = ''; for (const w of p.split(/\s+/).filter(Boolean)) { const t = s ? s + ' ' + w : w; if (s && gen(t) > en) { l.push(s); s = w; } else s = t; } if (s) l.push(s); }
    return { l, ls, gen, genis:Math.max(1, ...l.map(gen)) }; };
  let q = kur(); for (let i = 0; i < 14 && (q.genis > en || q.l.length > 6); i++) { px *= .92; q = kur(); }
  /* tek satırda kalan kısa son kelimeyi dengele */
  const boyS = px * ({ vibes:1.18, playfair:1.18, piksel:1.7 }[y.font] || 1.1), ust = -(q.l.length - 1) * boyS / 2, satir = []; let no = 0, kno = 0;
  q.l.forEach((s, i) => { const g = q.gen(s), x0 = y.hiza === 'orta' ? -g / 2 : y.hiza === 'sol' ? 0 : -g, kel = []; let on = ''; for (const w of s.split(' ')) { const x = x0 + (on ? c.measureText(on).width + [...on].length * q.ls : 0), h = []; let o2 = on; for (const ch of w) { h.push({ ch, x:x0 + (o2 ? c.measureText(o2 + ch).width - c.measureText(ch).width + [...o2].length * q.ls : 0), g:c.measureText(ch).width, no:no++ }); o2 += ch; } kel.push({ w, x, g:q.gen(w), h, no:kno++ }); on = o2 + ' '; } satir.push({ s, x:x0, g, y:ust + i * boyS, kel, no:i }); });
  c.textBaseline = 'alphabetic'; const o = c.measureText('H'), tepe = o.actualBoundingBoxAscent || px * .7; d = { px, ls:q.ls, satir, boyS, tepe, harf:no, kelime:kno, x0:Math.min(...satir.map(s => s.x)), x1:Math.max(...satir.map(s => s.x + s.g)), y0:ust - boyS / 2, y1:ust + (q.l.length - .5) * boyS, m }; if (yaziOlcu.size > 90) yaziOlcu.delete(yaziOlcu.keys().next().value); yaziOlcu.set(k, d); return d;
}
/* Görünümün boyama adımları: her adım bütün harflere sırayla uygulanır ki gölge ve kontur komşu harfi örtmesin */
function yaziAdim(c, y, d) {
  const p = d.px, r = y.renk, r2 = y.renk2, dol = (renk, o = {}) => ({ renk, ...o }), ciz = (renk, kal, o = {}) => ({ renk, kal, ...o }), gr = (...k) => { const g = c.createLinearGradient(0, -d.tepe, 0, p * .12); k.forEach(([a, b]) => g.addColorStop(a, b)); return g; };
  switch (y.stil) {
    case 'kontur': return [ciz('#00000055', p * .26, { dy:p * .05, gol:[p * .1, '#00000080'] }), ciz(r2, p * .22), ciz('#ffffff', p * .085), dol(r)];
    case 'blok': { const k = renkKar(r2, .45), n = Math.max(4, Math.round(p / 9)); return [dol('#0000', { gol:[p * .22, '#000a', p * .1, p * .16] }), ...Array.from({ length:n }, (_, i) => ciz(i > n - 2 ? r2 : k, p * .07, { dx:(n - i) * p * .012, dy:(n - i) * p * .012, dolgu:1 })), ciz(renkKar(r2, .15), p * .1), dol(gr([0, renkKar(r, .5, 255)], [.55, r], [1, renkKar(r, .12)]))]; }
    case 'sert': return [dol(r2, { dx:p * .07, dy:p * .07 }), dol(r2, { dx:p * .035, dy:p * .035 }), dol(r)];
    case 'neon': return [ciz('#0a0f1c70', p * .16, { gol:[p * .3, '#050912'] }), ciz('#0a0f1c80', p * .1, { gol:[p * .16, '#050912'] }), ciz(r2, p * .03, { gol:[p * .5, r2] }), ciz(r, p * .05, { gol:[p * .28, r] }), dol(renkKar(r, .72, 255), { gol:[p * .1, r] })];
    case 'altin': return [dol('#0000', { gol:[p * .25, '#000c', 0, p * .06] }), ciz('#2e1a03c0', p * .12, { gol:[p * .3, '#000000c0'] }), ciz('#5c3a0a', p * .05), dol(gr([0, '#fff7cf'], [.3, '#f3cf6b'], [.5, '#c98a1e'], [.56, '#fbe9a6'], [.8, '#e0ad3f'], [1, '#8f5a12']))];
    case 'degrade': return [dol('#0000', { gol:[p * .22, '#0009', 0, p * .05] }), dol(gr([0, r], [.35, r], [1, r2]))];
    case 'bos': return [ciz('#0007', p * .07, { gol:[p * .18, '#0009'] }), ciz(r, p * .032)];
    case 'golge': return [ciz('#0b120e50', p * .1, { gol:[p * .42, '#000000d8', 0, p * .04] }), dol(r, { gol:[p * .2, '#000000b8', 0, p * .04] }), dol(r, { gol:[p * .05, '#000000a0', 0, p * .025] })];
    default: return [dol(r)];
  }
}
/* bir birimin (harf, kelime, satır) o andaki hareketi; p: 0 gelmedi, 1 yerinde */
function hareket(tur, p, px, no, cikis) {
  if (p >= 1) return null; const u = p <= 0 ? 0 : p, a = kis(u * 1.8);
  switch (tur) {
    case 'yok': return { a:p > 0 ? 1 : 0 }; case 'belir': return { a:u }; case 'yukari': return { a, dy:(cikis ? -1 : 1) * px * .75 * (1 - yKub(u)) };
    case 'zipla': return { a:kis(u * 4), s:Math.max(.01, yGeri(u)) }; case 'pat': return { a:kis(u * 3), s:1 + 1.3 * (1 - yBes(u)) }; case 'kucul': return { a, s:.4 + .6 * yKub(u) };
    case 'netles': return { a, bul:px * .22 * (1 - yKub(u)), s:1 + .06 * (1 - u) }; case 'harf': return { a, dy:px * .5 * (1 - yKub(u)), dx:px * .12 * (1 - u) }; case 'dondur': return { a, r:-1.4 * (1 - yGeri(u)), s:.3 + .7 * yKub(u) };
    case 'dus': return { a:kis(u * 5), dy:-px * 1.5 * (1 - ySek(u)) }; case 'daktilo': return { a:u > 0 ? 1 : 0 }; case 'kay': return { a, dx:(no % 2 ? 1 : -1) * px * 3.2 * (1 - yBes(u)) * (cikis ? -1 : 1) };
    case 'titre': { const q = Math.floor(u * 11); return { a:u > .92 ? 1 : [.1, .9, .15, .05, .8, .3, 1, .2, .9, .6, 1][q] }; } case 'maske': return { mas:yBes(u) }; case 'ac': return { a:kis(u * 1.4) }; }
  return { a:u };
}
const BIRIM = { yukari:'kelime', zipla:'kelime', harf:'harf', dondur:'harf', dus:'harf', daktilo:'harf', maske:'satir', kay:'satir' };
/* t: sahnenin başından beri geçen süre, sure: sahnenin süresi */
function yaziKatman(c, W, H, y_, t, sure) {
  const y = { ...YAZI0, ...y_ }; if (!y.metin.trim()) return; const bas = Math.min(y.bas || 0, Math.max(0, sure - .6)), bit = Math.min(y.bit ?? sure, sure), L = bit - bas, u = t - bas; if (u < 0 || t > bit + .001) return;
  const d = yaziDuzen(c, y, W, H), px = d.px; c.save(); c.font = `${px}px ${yaziAile(y.font)}`; const gb = BIRIM[y.gir] || 'hepsi', cb = BIRIM[y.cik] || 'hepsi', say = b => b === 'harf' ? d.harf : b === 'kelime' ? d.kelime : b === 'satir' ? d.satir.length : 1, gN = say(gb), cN = say(cb);
  const gTop = y.gir === 'yok' ? 0 : Math.min(L * .45, { daktilo:gN * .045 + .1, titre:.9, ac:1.1, netles:.8, dus:1.1 + gN * .02 }[y.gir] ?? .7 + gN * .05), gBir = y.gir === 'daktilo' ? .02 : gN > 1 ? Math.min(gTop, Math.max(.35, gTop * .55)) : gTop, cTop = y.cik === 'yok' ? 0 : Math.min(L * .3, .55), cBir = y.cik === 'daktilo' ? .02 : cN > 1 ? cTop * .65 : cTop;
  const pay = no => { const g = b => b === 'hepsi' ? 0 : no[b]; let gp = 1, cp = 1; if (gTop) gp = (u - (gN > 1 ? g(gb) / (gN - 1) * (gTop - gBir) : 0)) / Math.max(.01, gBir); if (cTop) cp = 1 - (u - (L - cTop) - (cN > 1 ? (y.cik === 'daktilo' ? cN - 1 - g(cb) : g(cb)) / (cN - 1) * (cTop - cBir) : 0)) / Math.max(.01, cBir); return [gp, cp]; };
  let X = y.x * W, Y = y.y * H; const w = u * 2; let R_ = 0, Sg = 1; if (y.don === 'suzul') Y += Math.sin(w) * px * .09; if (y.don === 'nabiz') Sg = 1 + .035 * Math.sin(u * 5); if (y.don === 'salla') R_ = .025 * Math.sin(u * 3.2); c.translate(X, Y); c.rotate(R_); c.scale(Sg, Sg);
  c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.lineJoin = 'round'; c.miterLimit = 2;
  const hepP = Math.min(kis(gTop ? u / Math.max(.3, Math.min(gTop, .8)) : 1), kis(cTop ? (L - u) / cTop : 1)); susCiz(c, W, H, y, d, u, L, hepP, 0);
  /* yazının arkasındaki kutu, şerit, cam */
  if (y.stil === 'cam') { const p = yKub(hepP), kx = px * .55, ky = px * .42, a = d.x0 - kx, b = d.y0 - ky + px * .04, g = d.x1 - d.x0 + 2 * kx, h = d.y1 - d.y0 + 2 * ky; c.save(); c.globalAlpha = p; c.beginPath(); c.roundRect(a, b, g, h, px * .32); c.save(); c.shadowColor = '#0006'; c.shadowBlur = px * .5; c.shadowOffsetY = px * .1; c.fillStyle = '#ffffff1f'; c.fill(); c.restore(); c.clip(); if ('filter' in c) { c.setTransform(1, 0, 0, 1, 0, 0); c.filter = `blur(${px * .22}px)`; c.drawImage(c.canvas, 0, 0); c.filter = 'none'; } c.restore(); c.save(); c.globalAlpha = p; c.beginPath(); c.roundRect(a, b, g, h, px * .32); const gr = c.createLinearGradient(a, b, a + g, b + h); gr.addColorStop(0, '#22332ba8'); gr.addColorStop(.5, '#0e1a1496'); gr.addColorStop(1, '#22332bb0'); c.fillStyle = gr; c.fill(); c.strokeStyle = '#ffffff70'; c.lineWidth = px * .025; c.stroke(); c.restore(); }
  if (y.stil === 'kutu' || y.stil === 'serit') for (const s of d.satir) { const [a, b] = pay({ harf:s.kel[0].h[0].no, kelime:s.kel[0].no, satir:s.no }), p = yBes(Math.min(kis(gTop ? a * 1.6 : 1), kis(cTop ? b : 1))); if (p <= 0) continue; const kx = px * .34, g = s.g + 2 * kx, h = d.boyS * (y.stil === 'kutu' ? 1.02 : .92), a0 = s.x - kx, b0 = s.y - h / 2; c.save(); if (y.stil === 'serit') { c.beginPath(); c.rect(a0 - px, b0 - px, (g + 2 * px) * p, h + 2 * px); c.clip(); c.fillStyle = y.renk2; c.beginPath(); const n = 14; c.moveTo(a0, b0 + h * .12); for (let i = 0; i <= n; i++) c.lineTo(a0 + g * i / n, b0 + h * (.05 + .07 * Math.sin(i * 2.3 + s.no * 3))); for (let i = 0; i < 5; i++) c.lineTo(a0 + g + px * (.1 + .16 * ((i * 7 + s.no * 3) % 5) / 5), b0 + h * (.1 + .8 * i / 4)); for (let i = n; i >= 0; i--) c.lineTo(a0 + g * i / n, b0 + h * (.95 + .06 * Math.sin(i * 1.7 + s.no))); for (let i = 4; i >= 0; i--) c.lineTo(a0 - px * (.05 + .15 * ((i * 3 + s.no) % 5) / 5), b0 + h * (.1 + .8 * i / 4)); c.fill(); } else { c.globalAlpha = kis(p * 2); c.shadowColor = '#0006'; c.shadowBlur = px * .25; c.shadowOffsetY = px * .06; c.fillStyle = y.renk2; c.beginPath(); c.roundRect(a0 + g * (1 - p) / 2, b0, g * p, h, px * .16); c.fill(); } c.restore(); }
  /* birimleri hazırla */
  const harfli = gb === 'harf' || cb === 'harf' || y.don === 'dalga' || d.ls || y.gir === 'ac', B = []; const orta = d.tepe / 2;
  for (const s of d.satir) for (const k of s.kel) for (const q of harfli ? k.h.map(h => ({ yz:h.ch, x:h.x, g:h.g, no:{ harf:h.no, kelime:k.no, satir:s.no } })) : [{ yz:k.w, x:k.x, g:k.g, no:{ harf:0, kelime:k.no, satir:s.no } }]) {
    const [gp, cp] = pay(q.no), h1 = gTop ? hareket(y.gir, gp, px, gb === 'satir' ? q.no.satir : q.no[gb] || 0) : null, h2 = cTop ? hareket(y.cik, cp, px, q.no.satir, true) : null, o = { yz:q.yz, x:q.x, y:s.y + orta, g:q.g, dx:0, dy:0, s:1, r:0, a:1, bul:0, mas:1, sat:s };
    for (const h of [h1, h2]) if (h) { o.dx += h.dx || 0; o.dy += h.dy || 0; o.s *= h.s ?? 1; o.r += h.r || 0; o.a *= h.a ?? 1; o.bul = Math.max(o.bul, h.bul || 0); if (h.mas !== undefined) { o.mas = Math.min(o.mas, h.mas); o.dy += (h === h2 ? -1 : 1) * d.boyS * (1 - h.mas); } }
    if (y.gir === 'ac' && gp < 1) o.dx += (q.x + q.g / 2 - (d.x0 + d.x1) / 2) * .35 * (1 - yKub(kis(gp))); if (y.don === 'dalga') o.dy += Math.sin(u * 4 - q.x / px * .8) * px * .07; if (o.a > .004 && o.mas > .004) B.push(o); }
  const satirda = y.gir === 'maske' || y.cik === 'maske', kes = o => { c.beginPath(); c.rect(d.x0 - px * 2, o.sat.y - d.boyS * .62, d.x1 - d.x0 + px * 4, d.boyS * 1.24); c.clip(); };
  for (const q of yaziAdim(c, y, d)) for (const o of B) {
    c.save(); if (satirda && o.mas < 1) kes(o); c.globalAlpha = o.a; c.translate(o.x + o.g / 2 + o.dx + (q.dx || 0), o.y + o.dy + (q.dy || 0) - orta); if (o.r) c.rotate(o.r); if (o.s !== 1) c.scale(o.s, o.s); c.translate(-o.g / 2, orta); if (o.bul > .5 && 'filter' in c) c.filter = `blur(${o.bul}px)`;
    if (q.gol) { c.shadowBlur = q.gol[0]; c.shadowColor = q.gol[1]; c.shadowOffsetX = q.gol[2] || 0; c.shadowOffsetY = q.gol[3] || 0; } const bosGol = q.renk === '#0000'; if (bosGol && o.bul > .5) { c.restore(); continue; } if (bosGol) { c.shadowOffsetX += 9000; c.translate(-9000, 0); }
    if (q.kal) { c.lineWidth = q.kal; c.strokeStyle = q.renk; c.strokeText(o.yz, 0, 0); } if (!q.kal || q.dolgu) { c.fillStyle = bosGol ? '#000' : q.renk; c.fillText(o.yz, 0, 0); } c.restore(); }
  /* daktilo imleci */
  if (y.gir === 'daktilo' && u < gTop + .8 && B.length && Math.floor(u * 4) % 2 === 0) { const o = B.at(-1); c.fillStyle = y.renk; c.fillRect(o.x + o.g + px * .08, o.sat.y - d.tepe * .62, px * .07, d.tepe * 1.24); }
  /* yazının üstünden geçen ışık */
  if (y.don === 'parla') { const q = ((u - gTop) % 3.4) / 1.1; if (q > 0 && q < 1 && u > gTop) { const g = d.x1 - d.x0, x = d.x0 - g * .2 + g * 1.4 * q, gr = c.createLinearGradient(x - px * .5, 0, x + px * .5, px * .3); gr.addColorStop(0, '#fff0'); gr.addColorStop(.5, '#ffffffd8'); gr.addColorStop(1, '#fff0'); for (const o of B) { c.save(); c.globalAlpha = o.a; c.fillStyle = gr; c.fillText(o.yz, o.x + o.dx, o.y + o.dy); c.restore(); } } }
  susCiz(c, W, H, y, d, u, L, hepP, 1); c.restore();
}
/* süsler; kat 0: yazının arkası, kat 1: önü */
function susCiz(c, W, H, y, d, u, L, p, kat) {
  const px = d.px, r = y.renk2, e = yBes(p), g = d.x1 - d.x0, ox = (d.x0 + d.x1) / 2, cz = (a, b, x, z) => { c.beginPath(); c.moveTo(a, b); c.lineTo(x, z); c.stroke(); }; if (y.sus === 'yok' || p <= 0) return; c.save(); c.lineCap = 'round';
  if (kat && y.sus === 'cizgi') { c.strokeStyle = r; c.lineWidth = Math.max(2, 4 * d.m); c.globalAlpha = .95 * kis(p * 2); c.shadowColor = '#0008'; c.shadowBlur = 8 * d.m; const q = Math.max(g * .5, px * 1.6) * .8 * e, a = d.y0 - px * .22, b = d.y1 + px * .2; for (const yy of [a, b]) cz(ox - q, yy, ox + q, yy); c.fillStyle = r; for (const yy of [a, b]) { c.save(); c.translate(ox, yy); c.rotate(Math.PI / 4 + (1 - e) * 2); const k = 8 * d.m * e; c.fillRect(-k, -k, 2 * k, 2 * k); c.restore(); } }
  if (kat && y.sus === 'alt') { c.fillStyle = r; c.shadowColor = '#0007'; c.shadowBlur = px * .1; const q = Math.min(g, px * 3.4) * e, x = y.hiza === 'orta' ? ox - q / 2 : y.hiza === 'sol' ? d.x0 : d.x1 - q; c.fillRect(x, d.y1 + px * .06, q, px * .1); }
  if (kat && y.sus === 'kalem') { c.strokeStyle = r; c.lineWidth = px * .06; c.shadowColor = '#0006'; c.shadowBlur = px * .1; const n = 40, m = Math.ceil(n * e), q = g * 1.04, y0 = d.y1 + px * .08; c.beginPath(); for (let i = 0; i <= m; i++) { const t = i / n, geri = t > .55, k = geri ? 1 - (t - .55) / .45 * .8 : t / .55, x = ox - q / 2 + q * k, yy = y0 + (geri ? px * .13 : 0) + Math.sin(k * 5 + (geri ? 1 : 0)) * px * .045 - Math.sin(k * 3.14) * px * .05; i ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.stroke(); }
  if (kat && y.sus === 'kose') { c.strokeStyle = r; c.lineWidth = 7 * d.m; c.globalAlpha = kis(p * 2); const k = px * .55, bo = px * .45 + (1 - e) * px, a = d.x0 - bo, b = d.x1 + bo, a2 = d.y0 - bo * .8, b2 = d.y1 + bo * .8; c.lineCap = 'butt'; for (const [x, z, s, t] of [[a, a2, 1, 1], [b, a2, -1, 1], [a, b2, 1, -1], [b, b2, -1, -1]]) { c.beginPath(); c.moveTo(x + s * k, z); c.lineTo(x, z); c.lineTo(x, z + t * k); c.stroke(); } }
  if (kat && y.sus === 'yildiz') { c.fillStyle = r; c.shadowColor = '#0009'; c.shadowBlur = px * .12; [-1, 0, 1].forEach((i, n) => { const q = yGeri(kis(p * 2.2 - n * .35)), s = px * (i ? .17 : .25) * q; if (q <= 0) return; c.save(); c.translate(ox + i * px * .62, d.y0 - px * .34 + (i ? px * .05 : 0)); c.rotate((1 - q) * 2); c.beginPath(); for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, v = s * (k % 2 ? .42 : 1); c.lineTo(Math.cos(a) * v, Math.sin(a) * v); } c.fill(); c.restore(); }); }
  if (!kat && y.sus === 'cerceve') { c.setTransform(1, 0, 0, 1, 0, 0); const m = d.m, k = 46 * m, a = W - 2 * k, b = H - 2 * k, T = 2 * (a + b); c.strokeStyle = r; c.lineWidth = 6 * m; c.lineCap = 'butt'; c.setLineDash([T / 2 * e, T]); c.strokeRect(k, k, a, b); c.lineDashOffset = -T / 2; c.strokeRect(k, k, a, b); c.setLineDash([]); c.globalAlpha = e * .6; c.lineWidth = 2 * m; c.strokeRect(k + 16 * m, k + 16 * m, a - 32 * m, b - 32 * m); }
  if (!kat && (y.sus === 'bant' || y.sus === 'konum')) {
    const ky = px * .34, ik = y.sus === 'konum' ? px * 1.25 : px * .42, a = d.x0 - ik - (y.sus === 'konum' ? 0 : px * .1), b = d.y0 - ky * .7, h = d.y1 - d.y0 + ky * 1.4, q = (g + ik + px * .7) * e; c.shadowColor = '#0008'; c.shadowBlur = px * .4; c.shadowOffsetY = px * .08; c.fillStyle = '#0e1713e6'; c.beginPath(); c.roundRect(a, b, q, h, y.sus === 'konum' ? h * .28 : px * .06); c.fill(); c.shadowColor = '#0000';
    if (y.sus === 'bant') { c.fillStyle = r; c.fillRect(a, b, px * .2 * kis(p * 3), h); c.globalAlpha = .9; c.fillRect(a, b + h - px * .06, q, px * .06); } else { const s = px * .5 * yGeri(kis(p * 1.6)), cx = a + ik * .5, cy = b + h / 2 + Math.abs(Math.sin(u * 3)) * -px * .05 * (u < 3 ? 1 : 0); c.fillStyle = r; c.beginPath(); c.arc(cx, cy - s * .22, s * .52, Math.PI * .85, Math.PI * .15); c.quadraticCurveTo(cx + s * .3, cy + s * .35, cx, cy + s * .8); c.quadraticCurveTo(cx - s * .3, cy + s * .35, cx - s * .47, cy); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(cx, cy - s * .22, s * .2, 0, 7); c.fill(); } }
  c.restore();
}
