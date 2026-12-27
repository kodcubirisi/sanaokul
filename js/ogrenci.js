/* Öğrenciler, nöbetçi öğretmenler ve yayalar.
   Ders saatinde koridorlar boştur; zil çalınca öğrenciler sınıflardan çıkar, merdivenlerden iner, bahçeye ve kantine dağılır.
   Herkesin yeri yalnız S.tenBas, S.tenBit, S.ogr ve sayi.ct'den hesaplanır; klipler bu yüzden aynısını yeniden çizer. */
const YAYA = 26, NOBET = 8, OYUN = 8, OYUN0 = YAYA + NOBET, OGR0 = OYUN0 + OYUN, OGR_EN = 260, INSAN = OGR0 + OGR_EN;
const inMal = o => new THREE.MeshStandardMaterial({ roughness:.85, ...o }), P_ = (g, n = INSAN, o) => { const m = new THREE.InstancedMesh(g, inMal(o), n); m.frustumCulled = false; insanG.add(m); return m; };
const iGovde = P_(new THREE.CapsuleGeometry(.2, .34, 4, 10).scale(1.08, 1, .78).translate(0, 1.0, 0)), iBas = P_(new THREE.SphereGeometry(.17, 14, 10).scale(1, 1.12, 1).translate(0, 1.5, 0)), iSac = P_(new THREE.SphereGeometry(.185, 14, 8, 0, 6.3, 0, 1.6).scale(1.03, 1.12, 1.06).rotateX(-.42).translate(0, 1.525, -.02)),
  iUzun = P_(new THREE.CapsuleGeometry(.12, .24, 4, 8).scale(1.15, 1, .6).translate(0, 1.32, -.13)), iEsarp = P_(new THREE.LatheGeometry([[.27, 0], [.27, .05], [.25, .11], [.215, .17], [.19, .24], [.2, .33], [.207, .41], [.2, .48], [.175, .54], [.12, .595], [.06, .618], [0, .625]].map(a => new THREE.Vector2(...a)), 32).scale(1, 1, .97).translate(0, 1.105, -.045)) , iYuz = P_(new THREE.SphereGeometry(1, 20, 16).scale(.132, .158, .085).translate(0, 1.487, .083)), iEtek = P_(new THREE.CylinderGeometry(.19, .3, .62, 12, 1).translate(0, .5, 0)),
  iBacak = P_(new THREE.CapsuleGeometry(.078, .52, 3, 8).translate(0, -.34, 0), INSAN * 2), iKol = P_(new THREE.CapsuleGeometry(.052, .42, 3, 8).translate(0, -.25, 0), INSAN * 2), iKisa = P_(new THREE.CapsuleGeometry(.07, .13, 3, 8).translate(0, -.09, 0), INSAN * 2), iGoz = P_(new THREE.SphereGeometry(.021, 8, 6), INSAN * 2);
/* nöbetçi öğretmenin boynundaki tanıtıcı kart ve askısı; başörtülülerde askı örtünün üstünden geçer */
const KART_Z = [.172, .222], askiCiz = ort => { const z = (x, y) => { if (ort) { const E = [[0, .27], [.05, .27], [.11, .25], [.17, .215], [.24, .19]], v = Math.min(.2399, Math.max(0, y - 1.105)), q = E.findIndex(e => e[0] > v), [y0, r0] = E[q - 1], [y1, r1] = E[q], r = r0 + (r1 - r0) * (v - y0) / (y1 - y0); return Math.sqrt(Math.max(0, r * r - x * x)) * .97 - .03; } const d = Math.max(0, y - 1.17), r = Math.sqrt(Math.max(0, .04 - d * d)); return Math.sqrt(Math.max(0, r * r - x * x / 1.17)) * .78 + .012; }, p = [], n = [], ix = [];
  for (const s of [-1, 1]) { const b = p.length / 3; for (let i = 0; i <= 12; i++) { const u = i / 12, y = 1.085 + u * .245, x = s * (.012 + u * .088); for (const e of [-.009, .009]) { p.push(x + e, y, i ? Math.max(z(x + e, y), .02) : KART_Z[ort]); n.push(0, 0, 1); } if (i < 12) { const q = b + i * 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); return P_(g, NOBET, { color:'#1f62b5', side:THREE.DoubleSide }); };
const iAski = [0, 1].map(askiCiz), kartYazi = cizim(320, 384, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = '#1f62b5'; c.fillRect(0, 0, w, 84); c.fillRect(0, h - 26, w, 26); c.fillStyle = '#e9edf0'; c.beginPath(); c.roundRect(w / 2 - 40, 26, 80, 20, 10); c.fill(); c.strokeStyle = '#8d979f'; c.lineWidth = 8; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = '#14202c'; c.textAlign = 'center'; c.font = '800 66px Figtree,Arial,sans-serif'; c.fillText('NÖBETÇİ', w / 2, 200, w - 30); c.fillText('ÖĞRETMEN', w / 2, 288, w - 30); });
const iKart = P_(new THREE.PlaneGeometry(.17, .204), NOBET, { map:kartYazi, side:THREE.DoubleSide, roughness:.5 });
const iGolge = new THREE.InstancedMesh(new THREE.CircleGeometry(.36, 16).rotateX(-Math.PI / 2), golgeMal, INSAN); iGolge.frustumCulled = false; insanG.add(iGolge);
const potaTop = new THREE.Mesh(new THREE.SphereGeometry(.15, 16, 12), new THREE.MeshStandardMaterial({ color:'#d9691e', roughness:.7 })); insanG.add(potaTop);
const macTop = new THREE.Mesh(new THREE.SphereGeometry(.16, 18, 14), new THREE.MeshStandardMaterial({ roughness:.6, map:cizim(256, 128, (c, w, h) => { c.fillStyle = '#f4f4f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#1b1d20'; for (const [x, y] of [[20, 30], [84, 30], [148, 30], [212, 30], [52, 92], [116, 92], [180, 92], [244, 92]]) { c.beginPath(); for (let i = 0; i < 5; i++) { const a = i * 1.2566; c.lineTo(x + 15 * Math.cos(a), y + 15 * Math.sin(a)); } c.fill(); } }) })); insanG.add(macTop);
const ipler = [0, 1].map(() => { const e = new THREE.CatmullRomCurve3(Array.from({ length:17 }, (_, i) => { const u = i / 16 * 2 - 1; return new THREE.Vector3(u * 1.35, -.92 * (1 - u * u), 0); })), m = new THREE.Mesh(new THREE.TubeGeometry(e, 24, .014, 5), new THREE.MeshStandardMaterial({ color:'#f2f2ee' })); m.visible = false; insanG.add(m); return m; });

/* ---------- Görünüş ---------- */
const kisiVeri = Array.from({ length:INSAN }, (_, i) => {
  let t = 1 + i * 7919; const r = () => (t = (t * 16807 + 11) % 2147483647) / 2147483647; r(); r(); const s = a => a[Math.floor(r() * a.length)];
  const k = { ten:s(['#e8b996', '#d9a27c', '#f0c8a8', '#c98f68']), sac:s(['#2a1c14', '#3b281a', '#1c1512', '#5a3c22', '#6d4a2c']), kiz:i % 2 === 0, esarp:false, etek:false };
  if (i < YAYA) Object.assign(k, { ust:s(['#7b4a3a', '#3d5a80', '#5c6b52', '#8a8f96', '#7a3f58', '#c0a27a']), alt:s(['#2c3038', '#4a4038', '#38424f']), kiz:false });
  else if (i >= OYUN0 + 4 && i < OGR0) Object.assign(k, [{ kiz:false, ust:'#26354a', alt:'#23272e' }, { kiz:true, esarp:true, etek:true, ust:'#3f5f66', alt:'#2c4248' }, { kiz:true, ust:'#7a1a2e', alt:'#2b2f36' }, { kiz:false, ust:'#7a1a2e', alt:'#26303f' }][i - OYUN0 - 4]);      // konferans salonunun konuşmacıları
  else if (i >= OYUN0 && i < OGR0) { const n = i - OYUN0; Object.assign(k, { ten:'#e8b996', sac:n ? '#2a1c14' : '#4a2c18', kiz:n < 2, ust:'#7a1a2e', alt:n < 2 ? '#2b2f36' : '#26303f', esarp:n === 1 }); }      // "Öğrenci ol" bölümünün öğrencileri: kız, başörtülü kız, erkek
  else if (i < OYUN0) { const n = i - YAYA; k.kiz = n % 2 === 0; Object.assign(k, { ust:k.kiz ? ['#5a4a6b', '#7a5a48', '#3f5f66', '#6b3f4c'][n >> 1] : ['#2f3a4a', '#4a4f55', '#3d3a36', '#37475a'][n >> 1], alt:k.kiz ? ['#3a3346', '#4a3a30', '#2c4248', '#46303a'][n >> 1] : '#2a2e35', esarp:k.kiz && n % 4 !== 2, etek:k.kiz }); }
  else { k.ust = ['#7a1a2e', '#7a1a2e', '#6b1527', '#832036'][i % 4]; k.alt = s(['#26303f', '#2b2f36', '#303b4d']); k.esarp = k.kiz && r() < .55; k.etek = k.kiz && r() < .3; }
  k.kol = i < OYUN0 ? k.ust : k.esarp ? s(['#e9e4da', '#23262d', '#d8d2c6']) : k.ten; k.bez = s(['#6b3f94', '#8558ad', '#e07fa8', '#f0a6c2', '#7a1a2e', '#8f2540']); if (i === OYUN0 + 1) k.bez = '#8558ad';      // başörtüsü: mor, pembe, bordo
   k.uzun = k.kiz && !k.esarp; return k;
});
kisiVeri.forEach((k, i) => { const r = (m, j, c) => m.setColorAt(j, cR.set(c)); r(iGovde, i, k.ust); r(iBas, i, k.ten); r(iSac, i, k.sac); r(iUzun, i, k.sac); r(iEsarp, i, k.bez); r(iYuz, i, k.ten); r(iEtek, i, k.alt); for (const j of [0, 1]) { r(iGoz, i * 2 + j, '#1b1512'); r(iBacak, i * 2 + j, k.alt); r(iKol, i * 2 + j, k.kol); r(iKisa, i * 2 + j, k.ust); } });

const YOK = new THREE.Matrix4().makeScale(0, 0, 0), insanKok = new THREE.Matrix4();
/* boy, yer, yön, adım fazı ve genliği verilen kişiyi çizer; el kolları öne, yan kolları yana kaldırır */
function insanCiz(i, x, y, z, yon, faz, gen, b, el = 0, yan = 0, dev = 0) {
  if ((kamKac || kontKac) && y < .3 && S.mod === 'normal') [x, z] = kac_(x, z);      // geri dönüşüm aracına yol verir
  if (S.rop && ropBos(x, y, z)) return insanYok(i); const k = kisiVeri[i], zip = Math.abs(Math.sin(faz)) * .05 * gen; cQ.setFromEuler(cE.set(dev, yon, 0, 'YXZ')); cE.order = 'XYZ'; cM.compose(cVec.set(x, y + zip, z), cQ, cS.setScalar(b)); insanKok.copy(cM);
  iGovde.setMatrixAt(i, cM); iBas.setMatrixAt(i, cM); iSac.setMatrixAt(i, k.esarp ? YOK : cM); iUzun.setMatrixAt(i, k.uzun ? cM : YOK); iEsarp.setMatrixAt(i, k.esarp ? cM : YOK); iYuz.setMatrixAt(i, k.esarp ? cM : YOK); iEtek.setMatrixAt(i, k.etek ? cM : YOK);
  for (const j of [0, 1]) { iGoz.setMatrixAt(i * 2 + j, cM2.makeTranslation(j ? .062 : -.062, 1.505, .158).premultiply(cM)); const y_ = j ? 1 : -1, a = Math.sin(faz) * (k.etek ? .36 : .62) * gen * y_; cM2.makeRotationX(a).setPosition(y_ * .1, .68, 0).premultiply(cM); iBacak.setMatrixAt(i * 2 + j, cM2); cM2.makeRotationFromEuler(cE.set(-a * .9 * (KIS.sem && j ? .1 : 1) - (el.length ? el[j] : el), 0, y_ * (.13 + yan))).setPosition(y_ * .245, 1.24, 0).premultiply(cM); iKol.setMatrixAt(i * 2 + j, cM2); iKisa.setMatrixAt(i * 2 + j, KIS.giy ? YOK : cM2); if (KIS.giy) iMKol.setMatrixAt(i * 2 + j, cM2); }
  kislikCiz(i, k, cM); eldeCiz(i, cM);
  const n = i - YAYA; if (n >= 0 && n < NOBET) { const o = k.esarp ? 1 : 0; iAski[o].setMatrixAt(n, KIS.giy ? YOK : cM); iAski[1 - o].setMatrixAt(n, YOK); iKart.setMatrixAt(n, cM2.makeTranslation(KIS.giy ? .085 : 0, KIS.giy ? 1.06 : .99, KIS.giy ? .232 : KART_Z[o]).premultiply(cM)); }
  iGolge.setMatrixAt(i, cM2.makeScale(b, 1, b).setPosition(x, y + .03, z));
}
function insanYok(i) { kislikYok(i); eldeYok(i); for (const m of [iGovde, iBas, iSac, iUzun, iEsarp, iYuz, iEtek, iGolge]) m.setMatrixAt(i, YOK); for (const j of [0, 1]) for (const m of [iGoz, iBacak, iKol, iKisa]) m.setMatrixAt(i * 2 + j, YOK); const n = i - YAYA; if (n >= 0 && n < NOBET) for (const m of [...iAski, iKart]) m.setMatrixAt(n, YOK); }

/* ---------- Yollar ---------- */
const POTA = [27.28, 3.05, -5], G0 = ICY, G1 = ICY + KOT, GS = ICY + SAHAN;
/* 1. kat ve zemin kattaki sınıf kapıları: [x, duvar yönü] */
const SINIF1 = [[-.1, 1], [-2.05, 1], [-.1, 1], [-2.05, 1], [5.65, -1], [15.2, 1]], SINIF0 = [[5.65, -1], [-3.4, 1], [18.3, 1]];
/* kapıdan bahçedeki yerine kadar yol; o: koridordaki sağa sola kayma payı */
function katYolu(i, o, kapi) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z), p = [], m = i % 5;
  if (m < 4) {
    if (m === 3) p.push(V(9.9 + o, G1 + KOT, -1.7), V(11.35 + o * .6, G1 + KOT, -2.2), V(11.35 + o * .7, G1 + KOT, SZ), V(11.35 + o * .7, G1 + SAHAN, SAHZ), V(11.2 + o * .5, G1 + SAHAN, -7.3), V(8.25 + o * .7, G1 + SAHAN, -7.3), V(8.25 + o * .7, G1 + SAHAN, SAHZ), V(8.25 + o * .7, G1, SZ), V(8.7 + o * .4, G1, -1.6));      // 2. kattan inenler
    else { const [x, s] = SINIF1[(i * 7 + (i >> 3)) % SINIF1.length], z = -.35 + o * .8; p.push(V(x, G1, s * 1.72), V(x + o * .3, G1, z)); if (x < 9) p.push(V(8.2, G1, -.6 + o * .5)); else p.push(V(12.4, G1, -.5 + o * .5)); }
    p.push(V(11.35 + o * .6, G1, -2), V(11.35 + o * .8, G1, SZ), V(11.35 + o * .8, GS, SAHZ), V(11.1 + o * .5, GS, -7.3 + o * .3), V(8.3 + o * .8, GS, -7.3 + o * .3), V(8.25 + o * .8, GS, SAHZ), V(8.25 + o * .8, G0, SZ), V(8.5 + o * .6, G0, -1.4));
  } else { const [x, s] = SINIF0[(i >> 2) % 3], z = -.2 + o; p.push(V(x, G0, s * 1.72), V(x + o * .3, G0, z)); if (x > 12) p.push(V(12.6, G0, z)); else p.push(V(8.4, G0, z)); }
  if (kapi === 'kantin') p.push(V(12.8, G0, o * .6), V(15.6 + o * .5, G0, .4 + o * .3), V(15.8 + o * .7, G0, 2.2));
  else if (kapi) p.push(V(9.97 + o * 1.1, G0, 2), V(9.97 + o * .9, G0, 8), V(9.97 + o, G0, 11.3), V(9.97 + o * 1.6, 0, 14.6));
  return p;
}
/* Ön bahçedeki top oyunu: çocuklar oynar, öğretmenler gelip durdurur, öğretmen gidince yine başlarlar */
const MAC = { x:-11, z:15.6, TUR:30 };
/* oyunun o anki hali: dur 0 oyun sürüyor, 1 durdu; gel öğretmenin yaklaşma payı; top kimde */
function macAni(ct) {
  const u = mod_(ct, MAC.TUR), y = (a, b) => ara01(u, a, b), gel = y(12, 15.2) * (1 - y(22, 25.6)), dur = y(14.6, 15.4) * (1 - y(23.4, 24.2)), v = .95, n = Math.floor(ct / v), sec1 = m => { const h = Math.sin(m * 91.7) * 4375.85; return Math.floor((h - Math.floor(h)) * 10); }; let a = sec1(n), b = sec1(n + 1); if (a === b) b = (b + 3) % 10; return { u, gel, dur, a, b, t:ct / v - n };
}
const macYer = (i, ct, dur, cik_) => { const s = ogrenci[i].p.at(-1), w = 1 - dur, f = ogrenci[i].ruh; cik_.x = s.x + w * (1.5 * Math.sin(ct * .9 + f) + .7 * Math.sin(ct * 1.7 + f * 2)); cik_.z = s.z + w * (.55 * Math.sin(ct * 1.25 + f * 3) + .2 * Math.sin(ct * 2.1 + f)); return cik_; };
const macNo = n => n * 9 + 7;
const ogrenci = Array.from({ length:OGR_EN }, (_, i) => {
  let t = 3 + i * 6151; const r = () => (t = (t * 16807 + 7) % 2147483647) / 2147483647; r(); r();
  const V = (x, y, z) => new THREE.Vector3(x, y, z), o = r() * .9 - .45, k = { b:.84 + r() * .2, gec:1 + r() * 9 + i % 5 * .8, hiz:1.5 + r() * .5, ruh:r() * 6.28 }, j = Math.floor(i / 9);
  let hx, hz, tur = ['grup', 'gez', 'koridor', 'kos', 'halka', 'kos', 'kantin', 'mac', 'gez'][i % 9]; if (tur === 'mac') { if (j < 10) k.n = j; else tur = 'grup'; } if (i < 45 && i % 9 === 5) { tur = 'pota'; k.n = j; } else if (i % 9 === 1 && j < 6) { tur = 'ip'; k.n = j; }
  if (tur === 'kantin' && j > 15) tur = 'gez'; if (tur === 'koridor' && j > 17) tur = 'kos';
  k.tur = tur;
  if (tur === 'kantin') { const s = [[14.4, 5.4], [15.4, 5.4], [14.4, 4.7], [15.45, 4.7], [14.35, 4], [15.5, 4], [16.3, 4.4], [16.3, 3.6], [14.3, 3.2], [15.5, 3.2], [16.3, 5.2], [14.2, 2.5], [17.9, .7], [17.2, -.6], [13.3, -.7], [18.5, -.3]][j]; k.p = [...katYolu(i, o, 'kantin'), ...(j > 11 ? [] : [V(15.4, G0, 2.6)]), V(s[0], G0, s[1])]; if (j > 11) k.p.splice(-2, 1); k.bak = [s[0], 7]; k.u = uzunluk(k.p); return k; }
  if (tur === 'koridor') { const ust = j % 3 < 2, S_ = ust ? [[-4.4, .7], [-8.6, -.7], [-12.4, -.5], [1.4, .8], [3.9, -.8], [14.2, -.7]] : [[2.4, -.8], [-1.6, .8], [14.4, 1]], c = S_[Math.floor(j / 3) % S_.length], a = j * 2.4, x = c[0] + Math.cos(a) * .85, z = c[1] + Math.sin(a) * .35, sn = ust ? SINIF1[j % SINIF1.length] : SINIF0[j % 2]; k.p = [V(sn[0], ust ? G1 : G0, sn[1] * 1.72), V(sn[0], ust ? G1 : G0, 0), V(x, ust ? G1 : G0, z)]; k.bak = c; k.u = uzunluk(k.p); return k; }
  if (tur === 'mac') { hx = MAC.x + [-7.5, 7.5, -4.5, 4.4, -1.6, 1.7, -3, 3.2, -6, 6][k.n]; hz = MAC.z + [0, .1, -1.1, 1, 1.2, -1.2, .3, -.2, 1.1, -1][k.n]; k.gec = 1 + k.n * .4; k.hiz = 2.1; }
  else if (tur === 'pota') { hx = [32.6, 31.2, 33.4, 34.6, 31][k.n]; hz = [-5, -2, -8, -4, -8.6][k.n]; k.gec = 1 + k.n; }
  else if (tur === 'ip') { const c = [[33.5, 10.5], [41, -7]][Math.floor(k.n / 3)], q = k.n % 3; k.m = c; hx = c[0] + [-1.45, 1.45, 0][q]; hz = c[1]; k.q = q; }
  else if (tur === 'halka') { const c = [[38, 4], [46, 9], [4.6, 15.7], [40, 14.5], [44, -12]][Math.floor(j / 6)]; k.m = c; k.n = j % 6; k.r = c[1] === 15.7 ? 1.15 : 1.35; hx = c[0] + Math.cos(k.n * 1.0472) * k.r; hz = c[1] + Math.sin(k.n * 1.0472) * k.r; }
  else if (tur === 'kos') { hx = 34 + r() * 8; hz = -5 + r() * 10; k.rx = 4 + r() * 3.5; k.rz = 2.4 + r() * 2.2; k.w = .42 + r() * .16; }
  else if (tur === 'grup') { const g = Math.floor(i / 3) % 13, m = [[30, 15.5], [44, 12.5], [47, 3], [37.5, -12.5], [47, -8], [31, -11.5], [48, -2.5], [-25.5, 11.5], [31, 5], [42, 9], [43, -3], [36, 17.5], [48, 16.5]][g], a = Math.floor(i / 39) * 1.05 + (i % 3) * 2.1 + g; hx = m[0] + Math.cos(a) * .85; hz = m[1] + Math.sin(a) * .85; k.bak = m; }
  else { const s = i % 18 === 1; hx = s ? 1 + r() * 6 : 30 + r() * 15; hz = s ? 14.4 + r() * 1.5 : -10 + r() * 22; k.rx = s ? 2.5 + r() * 2.5 : 2 + r() * 2.6; k.rz = s ? .8 + r() * .5 : 1.5 + r() * 1.6; k.w = .13 + r() * .09; }
  k.p = katYolu(i, o, true); k.p.push(V(9.97 + (hx > 10 ? 1.6 : -1.6) + o, 0, 16.4 + r() * 1.2)); if (hx > 26) k.p.push(V(27.8 + r() * 1.4, 0, 15.2 + r() * 1.6)); k.p.push(V(hx, 0, hz)); k.u = uzunluk(k.p); return k;
});
/* nöbetçi öğretmenler: [boy, sınıf kapısı, varış, dolaşma yarıçapları, bakış] */
const nobetci = [[29.5, 0, 9.5, 2.2, 1.6, 1], [MAC.x + 11.4, 0, 16.5, 0, 0, 1], [17, G0, 3.7, 0, 0, 'k'], [16.9, G0, -.5, 1.2, .3, 'k'], [-1.5, G1, .1, 3.5, .35, 'u'], [40.5, 0, 0, 2.4, 2, 1], [11.6, G0, 2.6, .3, .8, 'h'], [MAC.x - 10.6, 0, 16.6, 0, 0, 1]].map(([x, y, z, rx, rz, nere], i) => {
  const V = (a, b, c) => new THREE.Vector3(a, b, c), o = (i % 3 - 1) * .2, k = { b:i % 2 ? 1.1 : 1.03, gec:.2 + i * .35, hiz:1.35, ruh:i * 1.7, tur:i === 1 || i === 7 ? 'durdur' : rx ? 'gez' : 'dur', yan1:i === 1 ? 1 : -1, rx, rz, w:.17, yon:-Math.PI / 2, nob:true };
  if (nere === 1) { k.p = [V(8.4, G0, -.4), V(9.97 + o, G0, 2), V(9.97 + o, G0, 8), V(9.97 + o, G0, 11.3), V(9.97 + o, 0, 14.6), V(9.97 + (x > 10 ? 1.6 : -1), 0, 16.4)]; if (x > 26) k.p.push(V(27.5, 0, 15.2)); k.p.push(V(x, y, z)); k.p.unshift(V(5.65, G0, -1.72), V(5.65, G0, -.3)); }
  else if (nere === 'k') { k.p = [V(18.3, G0, 1.72), V(18.2, G0, .4 + o)]; if (z > 2) k.p.push(V(15.9, G0, .5), V(15.9, G0, 2.4)); k.p.push(V(x > 16.6 && z > 2 ? 16.4 : x, G0, z)); } else if (nere === 'u') k.p = [V(5.65, G1, -1.72), V(5.65, G1, 0), V(x, y, z)]; else k.p = [V(5.65, G0, -1.72), V(5.65, G0, 0), V(9, G0, 1.4), V(x, y, z)];
  k.u = uzunluk(k.p); return k;
});
/* u saniyedir işinin başında olan kişinin yeri; hepsi durduğu noktadan başlar */
function isteKonum(k, u, ct, c) {
  const s = k.p.at(-1); c.x = s.x; c.y = s.y; c.z = s.z; c.el = c.yan = c.faz = c.gen = c.dev = 0; const kat = Math.min(1, u / 1.4), konus = () => { c.yon = Math.atan2(k.bak[0] - s.x, k.bak[1] - s.z) + Math.sin(ct * .7 + k.ruh) * .25; c.el = Math.max(0, Math.sin(ct * 1.3 + k.ruh * 3)) * .45; };
  if (KAR_IS[k.tur]) KAR_IS[k.tur](k, u, ct, c, s, kat);
  else if (k.tur === 'kos' || k.tur === 'gez') { const a = u * k.w, d = s.z > 13 && !k.nob ? -.35 : 1, dx = k.rx * k.w * Math.cos(a), dz = k.rz * k.w * Math.sin(a) * d; c.x += k.rx * Math.sin(a); c.z += k.rz * (1 - Math.cos(a)) * d; c.yon = Math.atan2(dx, dz); const v = Math.hypot(dx, dz); c.faz = u * Math.max(2.2, v * 3.6); c.gen = Math.min(1.25, .25 + v * .42); }
  else if (k.tur === 'halka') { const a = k.n * 1.0472 + ct * .55, x = k.m[0] + Math.cos(a) * k.r, z = k.m[1] + Math.sin(a) * k.r; c.x += (x - s.x) * kat; c.z += (z - s.z) * kat; c.yon = Math.atan2(k.m[0] - c.x, k.m[1] - c.z); c.yan = 1.15 * kat; c.faz = ct * 5 + k.n; c.gen = .55; }
  else if (k.tur === 'ip') { c.yon = k.q === 0 ? Math.PI / 2 : k.q === 1 ? -Math.PI / 2 : 0; if (k.q < 2) c.el = 1.05 + Math.sin(ct * 5.2) * .22; else { c.y += Math.max(0, Math.cos(ct * 5.2)) ** 1.5 * .3 * kat; c.yan = .35; } }
  else if (k.tur === 'pota') { c.yon = Math.atan2(POTA[0] - s.x, POTA[2] - s.z); const a = Math.floor(ct / 3.2) % 5 === k.n ? mod_(ct, 3.2) : 9; c.el = a < .9 ? 2.4 : .15; }
  else if (k.tur === 'mac') {
    const m = macAni(ct), a = {}, b = {}; macYer(macNo(k.n), ct, m.dur, a); macYer(macNo(k.n), ct + .08, m.dur, b); c.x += (a.x - s.x) * kat; c.z += (a.z - s.z) * kat; const h = Math.hypot(b.x - a.x, b.z - a.z) / .08; c.faz = ct * 7.5 + k.ruh; c.gen = Math.min(1.2, h * .55) * kat;
    if (m.dur > .5) { c.yon = Math.atan2(MAC.x + (m.u < 23 ? 1.2 : 9) - c.x, MAC.z - .3 - c.z); if (k.n % 3 === 1) c.el = .8 + Math.sin(ct * 6 + k.n) * .35; c.gen = 0; } else c.yon = Math.atan2(b.x - a.x, b.z - a.z);
  }
  else if (k.tur === 'durdur') {
    /* biri topu alır, öteki elini kaldırıp çocukları uyarır */
    const m = macAni(ct), hx = MAC.x + k.yan1 * 1.3, hz = MAC.z + (k.yan1 > 0 ? -.3 : .5), g = m.gel * kat; c.x += (hx - s.x) * g; c.z += (hz - s.z) * g; const yuru = m.u > 12 && m.u < 15.2, don = m.u > 22 && m.u < 25.6; c.faz = ct * 6.2; c.gen = yuru || don ? .75 * kat : 0;
    c.yon = (yuru ? -k.yan1 : don ? k.yan1 : m.u > 15 && m.u < 22 ? -k.yan1 * (.4 + .5 * Math.sin(ct * .8)) : -k.yan1) * Math.PI / 2; if (yuru) c.el = .5 + Math.sin(ct * 7) * .3; if (m.dur > .5 && !don) { c.el = k.yan1 > 0 ? .95 : 1.5 + Math.sin(ct * 5) * .5; }
  }
  else if (k.tur === 'dur') c.yon = k.yon + Math.sin(ct * .4) * .5; else konus();
}
const cik = {};
/* kişiyi o anki yerine koyar; hiz: metre/saniye. İşinin başındaysa true döner */
function kisiKoy(no, k, v, ct, T0 = S.tenBas, T1 = S.tenBit, once = null) {
  const L = k.u.at(-1); if (T0 == null || ct < T0) { insanYok(no); return false; }
  const yolda_ = (s, geri) => { yolda(k.p, k.u, s, _v); yolda(k.p, k.u, s + (geri ? -.3 : .3), _w); cik.x = _v.x; cik.y = _v.y; cik.z = _v.z; if (Math.hypot(_w.x - _v.x, _w.z - _v.z) > .01) cik.yon = Math.atan2(_w.x - _v.x, _w.z - _v.z); cik.faz = s * 3.1 + k.ruh; cik.gen = k.nob ? .7 : 1; cik.el = cik.yan = cik.dev = 0; };
  const yer_ = t => { const s = v * (t - T0 - k.gec); if (s <= 0) return -1; if (s < L) { yolda_(s); return s; } isteKonum(k, (s - L) / v, t, cik); return L; };
  let is_ = false;
  if (T1 == null || ct < T1 + k.gec * .35) { const s = yer_(ct); if (s < 0) { insanYok(no); return false; } is_ = s >= L; }
  else {
    const t1 = T1 + k.gec * .35, s1 = yer_(t1); if (s1 < 0) { insanYok(no); return false; } let g = v * 1.15 * (ct - t1);
    if (s1 >= L) { const e = k.p.at(-1), d = Math.hypot(e.x - cik.x, e.z - cik.z); if (g < d) { const y = Math.atan2(e.x - cik.x, e.z - cik.z); cik.x += (e.x - cik.x) * g / d; cik.z += (e.z - cik.z) * g / d; cik.y = e.y; cik.yon = y; cik.faz = g * 3.1; cik.gen = 1; cik.el = cik.yan = cik.dev = 0; g = -1; } else g -= d; }
    if (g >= 0) { const s = s1 - g; if (s <= 0) { insanYok(no); return false; } yolda_(s, true); }
  }
  if (once && (T1 == null || ct < T1) && !karGecis(once, k, v, ct, T0)) is_ = false; giyin(no, k, ct);
  /* içeride kameranın burnunun dibine gelen kişi görüntüyü kapatmasın */
  if ((S.mod === 'ic' || S.gezgin) && Math.abs(kamera.position.y - cik.y - 1.4) < 1.2 && Math.hypot(kamera.position.x - cik.x, kamera.position.z - cik.z) < 1.3) insanYok(no); else insanCiz(no, cik.x, cik.y, cik.z, cik.yon, cik.faz, cik.gen, k.b, cik.el, cik.yan, cik.dev); KIS.giy = 0; KIS.elde = 0; KIS.sem = false;
  return is_;
}
function insanlariKoy(ct) {
  const bos = S.robot, n0 = bos ? 0 : Math.min(OGR_EN, S.ogr ?? 110), T1 = S.tenBit, acik = T1 == null || ct < T1; let potada = 0, macta = 0; const ipte = [0, 0];
  for (let i = 0; i < YAYA; i++) { if (!S.arac) { insanYok(i); continue; } if (ziyaret(i, ct, SOGUK(S.hava))) continue; const yon = i % 2 ? 1 : -1, v = 1.15 + (i % 5) * .1, W = 100, x = -40.5 + mod_(yon * v * ct + i * 27.7, W) * .94, z = i % 3 ? 22 + (i % 4) * .42 : 35 + (i % 2) * .5; KIS.giy = SOGUK(S.hava) ? 1 : 0; KIS.sem = YAGMURLU(S.hava) && i % 5 < 3; insanCiz(i, x, .06, z, yon * Math.PI / 2, v * ct * 3.1 + i, .85, 1.12 + (i % 4) * .04, KIS.sem ? [0, SEMK] : 0); } KIS.giy = 0; KIS.sem = false;
  let n = n0; if (S.toren) { oyuncuKoy(); n = torenInsan(ct); } else {
  for (let i = 0; i < NOBET; i++) { if (bos) insanYok(YAYA + i); else kisiHava(YAYA + i, nobetci[i], nobetci[i].hiz * 1.6, ct); }
  for (let i = 0; i < n; i++) { const is_ = kisiHava(OGR0 + i, ogrenci[i], ogrenci[i].hiz * 1.5, ct), k = KIS.k; k.var_ = is_; if (is_ && k.tur === 'pota') potada++; if (is_ && k.tur === 'mac') macta++; if (is_ && k.tur === 'ip') ipte[Math.floor(k.n / 3)]++; }
  }
  karOyunKoy(ct, acik && !S.toren ? n : 0); if (!S.toren) oyuncuKoy(); const say = OGR0 + n; insanG.children.forEach(m => { if (!m.isInstancedMesh) return; if (m !== iKart && !iAski.includes(m)) m.count = say * (m.instanceMatrix.count > INSAN ? 2 : 1); m.instanceMatrix.needsUpdate = true; });
  ipler.forEach((m, i) => { m.visible = ipte[i] === 3 && acik; if (m.visible) { const c = [[33.5, 10.5], [41, -7]][i]; m.position.set(c[0], 1.0, c[1]); m.rotation.x = ct * 5.2 + Math.PI; } });
  macTop.visible = macta === 10 && acik;
  if (macTop.visible) { const m = macAni(ct), P = macYer(macNo(m.a), ct, m.dur, {}), R_ = macYer(macNo(m.b), ct, m.dur, {}), x = P.x + (R_.x - P.x) * m.t, z = P.z + (R_.z - P.z) * m.t + .3, el = ara01(m.u, 14.9, 15.7) * (1 - ara01(m.u, 22.3, 23.6)), hx = MAC.x + 1.3 - .42, hz = MAC.z - .3;      // topu öğretmen alır, sonra çocuklara geri kaçar
    macTop.position.set(x + (hx - x) * el, .15 + Math.abs(Math.sin(m.t * Math.PI)) * .55 * (1 - el) + 1.0 * el, z + (hz - z) * el); macTop.rotation.set(ct * 6 * (1 - el), ct * 3 * (1 - el), 0); }
  potaTop.visible = potada === 5 && acik;
  if (potaTop.visible) { const P = ogrenci.filter(k => k.tur === 'pota').map(k => k.p.at(-1)), m = Math.floor(ct / 3.2) % 5, u = mod_(ct, 3.2), a = P[m], b = P[(m + 1) % 5];
    if (u < .7) potaTop.position.set(a.x, 1.75, a.z); else if (u < 1.7) { const q = (u - .7); potaTop.position.set(a.x + (POTA[0] - a.x) * q, 1.75 + (POTA[1] - 1.75) * q + 7.4 * q * (1 - q), a.z + (POTA[2] - a.z) * q); } else { const q = (u - 1.7) / 1.5, z = Math.abs(Math.cos(q * Math.PI * 1.5)) * (1 - q) * 2.9 + q * 1.6; potaTop.position.set(POTA[0] + (b.x - POTA[0]) * q, Math.max(.16, z), POTA[2] + (b.z - POTA[2]) * q); } }
}

/* ---------- Kendiliğinden çalan zil: ders ve teneffüs sırayla ---------- */
const otoZil = { SIK:{ kapali:'Kapalı', seyrek:'Seyrek, 10 dakikada bir', normal:'Normal, 5 dakikada bir', sik:'Sık, 2 dakikada bir' }, sec:depo.al('zilSik', depo.al('otoZil', true) ? 'normal' : 'kapali'), get acik() { return this.sec !== 'kapali'; }, get DERS() { return { seyrek:600, sik:120 }[this.sec] || 300; }, TENEFFUS:150, son:null,
  tik() {
    if (!this.acik || oynatim || mesgul || !['gez', 'ic', 'drone', 'gezgin'].includes(bolum) || document.body.classList.contains('oyunda')) { this.son = null; return; }
    const ct = sayi.ct; this.son ??= ct; if (teneffuste()) { if (ct - S.tenBas > this.TENEFFUS) this.cal(); } else if (ct - Math.max(S.tenBit ?? -1e9, this.son) > (S.tenBit == null ? 45 : this.DERS)) this.cal();
  },
  cal() { zilCal(); mesaj(teneffuste() ? 'Zil çaldı: teneffüs.' : 'Zil çaldı: ders başlıyor.'); } };
{
  const c = document.querySelector('#ogrSayi'), o = document.querySelector('#ogrO'), y = () => { o.textContent = S.ogr + ' öğrenci'; }; c.value = S.ogr; y(); c.addEventListener('input', () => { degis({ ogr:+c.value }); depo.koy('ogr', S.ogr); y(); });
  const z = document.querySelector('#otoZil'); z.innerHTML = Object.entries(otoZil.SIK).map(([k, a]) => `<option value="${k}">${a}</option>`).join(''); z.value = otoZil.sec; z.addEventListener('change', () => { otoZil.sec = z.value; otoZil.son = null; depo.koy('zilSik', z.value); });
}
