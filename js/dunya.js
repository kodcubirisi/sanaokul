/* Sahnenin durumu tek yerde tutulur: S (ayarlar) + sayılar (kamera, süre, robot, bayrak).
   Film bölümü bu durumu kaydeder; video çıkarken sahne aynı durumdan yeniden çizilir. */
const depo = {                                                  // tarayıcıda saklama
  al(k, y) { try { const v = localStorage.getItem('okul3b-' + k); return v ? JSON.parse(v) : y; } catch { return y; } },
  koy(k, v) { try { localStorage.setItem('okul3b-' + k, JSON.stringify(v)); return true; } catch { return false; } } };
let plan = depo.al('plan', null); if (plan?.surum !== PLAN_ORNEK.surum) plan = structuredClone(PLAN_ORNEK);      // eski örnek plan yerine okulun kendi planı
plan.yollar ??= {};

const sahne = new THREE.Scene(), bina = new THREE.Group(); sahne.add(bina);
const parca = binaKur(bina), boyaIz = kovalariBosalt(bina, MAL);
const { lambalar, bayrak, mahalle, yapraklar, zeminYama } = cevreKur(sahne);
const cekirdek = bina.getObjectByName('cekirdek'), binaMal = new Set();
bina.traverse(o => o.isMesh && [].concat(o.material).forEach(m => binaMal.add(m)));

/* ---------- Bina içi ---------- */
const SINIF = /^\s*\d+\s*[-\/. ]?\s*\p{L}\s*$/u;
const DERSLIK = ad => SINIF.test(ad) || /derslik|sınıf[ıi]/i.test(ad) && !/mutfa|giriş/i.test(ad);
const ODA_RENK = ad => DERSLIK(ad) ? '#f2c14e' : /giri[sş]|çıkış|toplanma/i.test(ad) ? '#6fc38a' : /m[uü]d[uü]r|memur|[oö][gğ]retmen|dan[iı][sş]ma|rehber|z[uü]mre/i.test(ad) ? '#7fa8d8' : /tuvalet|depo|ar[sş]iv|malzeme|elektrik|soyunma|yürüyüş|merdiven|arkası/i.test(ad) ? '#b9bdbb' : '#e58f6b';
const altKat = k => k ? k - 1 : 5;                             // zeminin altı eksi 1. kat
function odalar() {
  return plan.katlar.flatMap((k, kat) => k.odalar.map((o, i) => { const [x0, x1] = o.x, [z0, z1] = o.z, on = z0 > 0, kanat = x1 <= -20; return { id:`${kat}-${i}`, kat, ad:o.ad, x0, x1, z0, z1, kanat, acik:!!o.acik, ara:o.ara, yol:o.yol, kx:kanat ? (x0 + x1) / 2 : Math.max(x0 < -20 ? -19 + (x1 + 19) / 2 : x0 + .9, Math.min(x1 - .9, (Math.max(x0, -19.6) + x1) / 2)) }; }));
}
let ODALAR = [], katGrup = [];
const ic = new THREE.Group(); sahne.add(ic);
const icMal = r => new THREE.MeshStandardMaterial({ color:r, roughness:.9 });
function icKur() {
  ic.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); ic.clear(); ODALAR = odalar();
  const kut = (g, x0, x1, y0, y1, z0, z1, m) => { const q = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); q.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.add(q); return q; };
  katGrup = KATY.map((y, kat) => {
    const g = new THREE.Group(), doseme = new THREE.Group(), duvar = new THREE.Group(), bm = icMal('#dcdcd2'), dm = icMal('#f4f2ea'), mm = icMal('#8d9694');
    kut(doseme, -19.65, 19.65, y - .12, y, -8.15, 8.15, bm); kut(doseme, -27.65, -19.65, y - .12, y, -8.15, 7.9, bm);
    if (kat < 5) kut(doseme, 20, 25.6, y - .12, y, -.9, 2, bm);
    const H = 2.1, ds = .06;
    ODALAR.filter(o => o.kat === kat).forEach(o => {
      const t = kut(doseme, o.x0 + .1, o.x1 - .1, y, y + .05, o.z0 + .08, o.z1 - .08, icMal(ODA_RENK(o.ad))); t.userData.oda = o.id;
      if (o.acik) return; const on = o.z0 > 0, kz = on ? o.z0 : o.z1, ox = o.kx;
      if (o.z1 - o.z0 < 3) kut(duvar, o.x0, o.x1, y, y + H, o.z0 - ds, o.z0 + ds, dm), kut(duvar, o.x0, o.x1, y, y + H, o.z1 - ds, o.z1 + ds, dm);
      else { kut(duvar, o.x0, ox - .6, y, y + H, kz - ds, kz + ds, dm); kut(duvar, ox + .6, o.x1, y, y + H, kz - ds, kz + ds, dm); }   // koridor duvarı, kapı boşluğu
      for (const x of [o.x0, o.x1]) if (Math.abs(x) < 19) kut(duvar, x - ds, x + ds, y, y + H, o.z0, o.z1, dm);
      if (DERSLIK(o.ad)) { const n = Math.min(4, Math.floor((o.x1 - Math.max(o.x0, -27)) / 1.9)), mx = (Math.max(o.x0, -27) + o.x1) / 2; for (let i = 0; i < n * 2; i++) { const a = mx + (i % n - (n - 1) / 2) * 1.75, b = (o.z0 + o.z1) / 2 - .9 + (i >= n ? 1.8 : 0); kut(duvar, a - .55, a + .55, y, y + .7, b - .3, b + .3, mm); } }
    });
    /* merdivenler: bu kattan bir alt kata */
    for (const taraf of ['sag', 'orta', 'sol']) { const p = merdivenNokta(taraf, kat === 5 ? 0 : kat || 1); if (!p || kat === 4 && taraf === 'orta') continue; { const a = Math.min(p[0].x, p[2].x) - 1.1, b = Math.max(p[0].x, p[2].x) + 1.1; kut(doseme, a, b, y, y + .04, -7.9, -1.5, icMal('#c3c9c7')); for (let i = 0; i < 9; i++) kut(doseme, a + .1, b - .1, y + .04, y + .06, -7.3 + i * .66, -7.12 + i * .66, mm); } if (!kat) continue;
      for (const [a, b] of [[0, 1], [2, 3]]) { const A = p[a], B = p[b], m = new THREE.Mesh(new THREE.BoxGeometry(2, .16, A.distanceTo(B)), mm); m.position.copy(A).add(B).multiplyScalar(.5); m.position.y -= .1; m.lookAt(B.x, B.y - .1, B.z); doseme.add(m); } }
    g.add(doseme, duvar); g.userData = { doseme, duvar }; ic.add(g); return g;
  });
}
function merdivenNokta(taraf, k) {                              // k. kattan bir alt kata inen dört köşe
  const y = KATY[k], a = KATY[altKat(k)], o = (y + a) / 2, V = (x, h, z) => new THREE.Vector3(x, h, z);
  if (taraf === 'sag') return k ? [V(21.5, y, -.9), V(21.5, o, -7.8), V(24.2, o, -7.8), V(24.2, a, -.9)] : null;      // plandaki sol yangın merdiveni: kule
  if (taraf === 'orta') return k > 3 ? null : [V(11.4, y, -2), V(11.4, o, -7.2), V(8.2, o, -7.2), V(8.2, a, -2)];      // ana girişin karşısındaki merdiven
  return [V(-15.9, y, -1.9), V(-15.9, o, -7.4), V(-18.6, o, -7.4), V(-18.6, a, -1.9)];                                // plandaki sağ yangın merdiveni
}

/* ---------- Yol bulma ---------- */
const ALAN = { saha:{ ad:'Yan bahçe', p:[37.5, 1], ara:[[28, 16.8], [33, 8]] }, bahce:{ ad:'Ön bahçe', p:[-17, 16], ara:[] } };
const yakinMerdiven = o => o.yol || ((o.x0 + o.x1) / 2 > (o.kat === 5 ? -4 : 1.5) ? (o.kat === 5 ? 'orta' : 'sag') : 'sol');      // önce plandaki ok, yoksa yakın yangın merdiveni
function yolBul(oda, { merdiven = 'oto', alan = 'saha', kapali = null, kapi } = {}) {
  const V = (x, y, z) => new THREE.Vector3(x, y, z), x = (oda.x0 + oda.x1) / 2, z = (oda.z0 + oda.z1) / 2, on = oda.z0 > 0, Y = KATY[oda.kat];
  let m = merdiven === 'oto' ? yakinMerdiven(oda) : merdiven, k = oda.kat;
  if (kapali === m) m = m === 'orta' ? (x > 0 && k !== 5 ? 'sag' : 'sol') : m === 'sag' ? (x > -4 ? 'orta' : 'sol') : x > -4 ? 'orta' : 'sag';
  if (k === 4 && m === 'orta') m = kapali === 'sag' || x < 5 && kapali !== 'sol' ? 'sol' : 'sag';      // orta merdiven planda 4. kata çıkmıyor
  if (k === 5 && m === 'sag') m = 'orta';
  const p = [V(x, Y, z)];
  if (oda.ara) oda.ara.forEach(q => p.push(V(q[0], Y, q[1]))); else if (oda.z1 - oda.z0 < 3) p.push(V(oda.x1 + .3, Y, z)); else if (!oda.acik) p.push(V(oda.kx, Y, z), V(oda.kx, Y, on ? oda.z0 : oda.z1), V(oda.kx, Y, 0));
  if (oda.kanat) p.push(V(-20.6, Y, 0));
  const in_ = () => { const q = merdivenNokta(m, k); p.push(V(q[0].x, KATY[k], 0), ...q, V(q[3].x, KATY[altKat(k)], 0)); };
  if (k === 5) { const q = merdivenNokta(m, 0).reverse(); p.push(V(q[0].x, Y, 0), ...q, V(q[3].x, 1.8, 0)); } else while (k > 0) { in_(); k--; }
  const son = p.at(-1).x; let c = kapi || (oda.kat ? (m === 'sol' ? 'park' : 'ana') : ['ana', 'iki', 'park'].sort((a, b) => Math.abs(son - PKAPI[a]) - Math.abs(son - PKAPI[b]))[0]); if (c === 'park' && alan === 'bahce') c = 'iki';
  if (c === 'park') { p.push(V(-14.1, 1.8, 0), V(-14.1, 1.8, -6.6), V(-14.1, 0, -8), V(-14.1, 0, -9.2), V(-12.6, 0, -9.3), V(-7.5, 0, -12.6)); if (alan) p.push(V(28.5, 0, -12.6)); }
  else { const q = KAPILAR[c]; p.push(V(q.x, 1.8, 0), V(q.x, 1.8, q.z), V(q.x, 0, q.z + 3.1), V(q.x, 0, 16.8)); if (alan) ALAN[alan].ara.forEach(a => p.push(V(a[0], 0, a[1]))); }
  if (alan) p.push(V(ALAN[alan].p[0], 0, ALAN[alan].p[1]));
  return p.filter((q, i) => !i || q.distanceTo(p[i - 1]) > .05);
}
const PKAPI = { ana:KAPILAR.ana.x, iki:KAPILAR.iki.x, park:-14.1 };
/* Kat görünümünde plandaki kaçış okları: kırmızı sol, yeşil sağ yangın merdivenine */
const okG = new THREE.Group(); sahne.add(okG);
function okKur() {
  okG.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); okG.clear(); if (S.mod !== 'kat' || !S.ok) return; const n = { sag:0, sol:0 }, Y = KATY[S.kat] + .35;
  ODALAR.filter(o => o.kat === S.kat && o.yol).forEach(o => {
    const i = n[o.yol]++, s = o.yol === 'sag' ? 1 : -1, z = (o.yol === 'sag' ? .25 : -.95) + i * .23, on = o.z0 > 0, V = (x, q) => new THREE.Vector3(x, Y + i * .012, q), hx = o.yol === 'sag' ? 21.1 + i * .22 : -15.4 - i * .3, p = [V(o.kx, (o.z0 + o.z1) / 2 + (on ? -.6 : .6)), V(o.kx, z), V(hx, z), V(hx, -2.1)], e = new THREE.CurvePath(), mal = new THREE.MeshBasicMaterial({ color:YOL_RENK[o.yol], depthTest:false, transparent:true });
    for (let j = 1; j < 4; j++) { const a = p[j - 1].clone(), b = p[j].clone(), d = b.clone().sub(a), L = d.length(), r = Math.min(.5, L / 2.2); d.normalize(); if (j > 1) a.addScaledVector(d, r); if (j < 3) b.addScaledVector(d, -r); e.add(new THREE.LineCurve3(a, b)); if (j < 3) { const f = p[j + 1].clone().sub(p[j]), g = Math.min(.5, f.length() / 2.2); e.add(new THREE.QuadraticBezierCurve3(b, p[j].clone(), p[j].clone().addScaledVector(f.normalize(), g))); } }
    okG.add(new THREE.Mesh(new THREE.TubeGeometry(e, 90, .075, 6), mal)); const k = new THREE.Mesh(new THREE.ConeGeometry(.24, .6, 12).rotateX(-Math.PI / 2), mal); k.position.set(hx, Y + i * .012, -2.3); okG.add(k); okG.children.forEach(m => { m.renderOrder = 9; });
  });
}
const uzunluk = p => { let t = 0; return p.map((q, i) => t += i ? q.distanceTo(p[i - 1]) : 0); };
function yolda(p, u, s, cik) {
  if (s <= 0) return cik.copy(p[0]); const n = p.length - 1; if (s >= u[n]) return cik.copy(p[n]);
  let i = 1; while (u[i] < s) i++; return cik.copy(p[i - 1]).lerp(p[i], (s - u[i - 1]) / (u[i] - u[i - 1]));
}

/* ---------- Yürüyenler ---------- */
const COK = 420, kisiG = new THREE.Group(); sahne.add(kisiG);
const govdeI = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.27, .62, 3, 8).translate(0, .6, 0), new THREE.MeshStandardMaterial({ roughness:.8 }), COK);
const basI = new THREE.InstancedMesh(new THREE.SphereGeometry(.24, 10, 8).translate(0, 1.4, 0), new THREE.MeshStandardMaterial({ roughness:.8 }), COK);
govdeI.frustumCulled = basI.frustumCulled = false; { const c = new THREE.Color('#fff'); for (let i = 0; i < COK; i++) { govdeI.setColorAt(i, c); basI.setColorAt(i, c); } } kisiG.add(govdeI, basI);
const izG = new THREE.Group(); sahne.add(izG);
const FORMA = ['#2f6fb3','#c8403a','#2c8a57','#e0a21c','#7a4fa3','#d9713c','#1f8f9c'];
let hesap = null;                                                // S.rota'dan üretilen yollar
const HIZ = 6;
function rotaKur(r) {
  izG.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); izG.clear(); hesap = null; kisiG.visible = !!r; if (!r) return;
  const t0 = { deprem:9.5, yangin:3.5, tur:.6 }[r.tur], g = [];
  r.gruplar.forEach((q, i) => {
    let p = q.yol.map(v => new THREE.Vector3(...v)); const u = uzunluk(p), n = r.tur === 'tur' ? 1 : 9;
    g.push({ p, u, n, gec:q.gec || 0, renk:FORMA[i % FORMA.length], sira:i });
    if (i < 1 || r.gruplar.length < 8 || q.renk) {
      const e = new THREE.CurvePath(); for (let j = 1; j < p.length; j++) e.add(new THREE.LineCurve3(p[j - 1].clone().setY(p[j - 1].y + .2), p[j].clone().setY(p[j].y + .2)));
      izG.add(new THREE.Mesh(new THREE.TubeGeometry(e, p.length * 6, q.renk ? .09 : .13, 6), new THREE.MeshBasicMaterial({ color:q.renk || (r.tur === 'tur' ? '#1f7fe0' : '#17a65a') })));
    }
  });
  const son = g[0].p.at(-1), h = new THREE.Mesh(new THREE.RingGeometry(r.tur === 'tur' ? .7 : 4.6, r.tur === 'tur' ? 1 : 5, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color:r.tur === 'tur' ? '#1f7fe0' : '#17a65a', side:THREE.DoubleSide })); h.position.copy(son).setY(son.y + .1); izG.add(h);
  if (r.kapali) { const x = { sag:22.8, orta:9.8, sol:-17.2 }[r.kapali], z = { sag:-4, orta:-4.6, sol:-4.6 }[r.kapali]; for (let i = 0; i < 9; i++) { const a = i < 4, m = new THREE.Mesh(a ? new THREE.ConeGeometry(.9, 2.6, 7) : new THREE.IcosahedronGeometry(1.3, 1), new THREE.MeshBasicMaterial({ color:a ? ['#ff7a1a','#ffb52e'][i % 2] : '#5d6265', transparent:true, opacity:a ? .95 : .5 })); m.position.set(x + (i % 2 ? 1 : -1) * .8, 3 + (a ? 0 : (i - 3) * 1.7), z + (i % 3 - 1) * 1.2); m.userData.alev = i; izG.add(m); } }
  hesap = { g, t0, tur:r.tur, sure:t0 + Math.max(...g.map(q => q.gec + (q.u.at(-1) + q.n + 3) / HIZ)) + 2 };
}
const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _c = new THREE.Color(), UST = new THREE.Vector3(0, 1, 0);
let kisiRenk = '';
function kisileriKoy(tt) {
  if (!hesap) return; let k = 0; const sig = hesap.g.map(q => q.renk + q.n).join(), boyaMi = sig !== kisiRenk; kisiRenk = sig;
  for (const q of hesap.g) for (let i = 0; i < q.n && k < COK; i++, k++) {
    const s = HIZ * (tt - hesap.t0 - q.gec) - i * .95, L = q.u.at(-1), sx = (i % 3 - 1) * 1.35, sz = (Math.floor(i / 3) - 1) * 1.35;
    yolda(q.p, q.u, s, _v); let bak = 0;
    if (s < L && s > 0) { yolda(q.p, q.u, s + .4, _w); bak = Math.atan2(_w.x - _v.x, _w.z - _v.z); }
    const tk = hesap.tur === 'tur' ? 0 : s <= 0 ? 1 - THREE.MathUtils.clamp((s + 2) / 2, 0, 1) : THREE.MathUtils.clamp((s - L) / 2.5, 0, 1);   // sınıfta ve toplanma alanında dağınık dur
    _v.x += sx * tk; _v.z += sz * tk; if (s >= L && hesap.tur !== 'tur') { const kol = q.sira % 5 - 2, sat = Math.floor(q.sira / 5) - (hesap.g.length > 5 ? 2 : 0); if (hesap.g.length > 1) { _v.x += kol * 2.9 * tk * (S.rota.alan === 'bahce' ? .1 : 1); _v.z += sat * 3.6 * tk * (S.rota.alan === 'bahce' ? .1 : 1); if (S.rota.alan === 'bahce') _v.x += (q.sira - 3) * 1.1 * tk; } }
    const cok = hesap.tur === 'deprem' && tt < 7.5, yuru = s > 0 && s < L ? Math.abs(Math.sin(tt * 9 + i)) * .09 : 0, b = (i ? 1 : 1.16) * 1.3;
    _q.setFromAxisAngle(UST, bak); _m.compose(_v.setY(_v.y + yuru), _q, _s.set(b, cok ? b * .52 : b, b));
    govdeI.setMatrixAt(k, _m); basI.setMatrixAt(k, _m);
    if (boyaMi) { govdeI.setColorAt(k, _c.set(i || hesap.tur === 'tur' ? q.renk : '#f4e04d')); basI.setColorAt(k, _c.set(['#e8b996','#d9a27c','#f0c8a8','#c98f68'][(i + q.sira) % 4])); }
  }
  govdeI.count = basI.count = k; govdeI.instanceMatrix.needsUpdate = basI.instanceMatrix.needsUpdate = true; if (boyaMi) govdeI.instanceColor.needsUpdate = basI.instanceColor.needsUpdate = true;
  izG.children.forEach(m => { const a = m.userData.alev; if (a != null) { m.scale.setScalar(a < 4 ? .8 + .3 * Math.sin(tt * 11 + a * 2) : .9 + .15 * Math.sin(tt * 2 + a)); } });
}
function evre(r, tt) { if (!r && S.toren) return torenYazi(sayi.ct);                                           // ekranda ve videoda görünen yönerge
  if (!r || !hesap) return ''; const q = hesap.g, son = Math.max(...q.map(g => g.gec + (g.u.at(-1) + 9) / HIZ)) + hesap.t0;
  if (r.tur === 'tur') return r.ad;
  if (r.tur === 'deprem') return tt < 7.5 ? 'Deprem! Çök, kapan, tutun' : tt < 9.5 ? 'Sarsıntı bitti, anonsu bekle' : tt < son ? 'Tek sıra ol, öğretmenini izle' : 'Toplanma alanı: yoklama alınıyor';
  return tt < 3.5 ? 'Yangın alarmı! Sakin ol, sıraya gir' : tt < son ? (r.kapali ? 'Dumanlı merdivene girme, diğerinden in' : 'Merdivenden in, asansöre binme') : 'Toplanma alanı: yoklama alınıyor';
}

/* ---------- Robot, engeller, hedef ---------- */
const robotG = new THREE.Group(), engelG = new THREE.Group(); sahne.add(robotG, engelG);
{ const k = (g, x, y, z, r, o = {}) => { const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color:r, roughness:.5, ...o })); m.position.set(x, y, z); robotG.add(m); return m; };
  k(new THREE.BoxGeometry(1.1, .8, 1.2), 0, .85, 0, '#f4f5f2'); k(new THREE.BoxGeometry(1.14, .16, 1.24), 0, .62, 0, '#2f6b45'); k(new THREE.BoxGeometry(.86, .62, .7), 0, 1.6, .06, '#f4f5f2'); k(new THREE.BoxGeometry(.7, .36, .06), 0, 1.62, .42, '#17231c');
  for (const x of [-.17, .17]) { k(new THREE.SphereGeometry(.075, 10, 8), x, 1.64, .45, '#7dffb0', { emissive:'#45ff94', emissiveIntensity:1 }); }
  for (const x of [-.6, .6]) for (const z of [-.36, .36]) k(new THREE.CylinderGeometry(.3, .3, .2, 16).rotateZ(Math.PI / 2), x, .3, z, '#2a2f31');
  k(new THREE.CylinderGeometry(.03, .03, .4), 0, 2.1, 0, '#777'); k(new THREE.SphereGeometry(.09, 10, 8), 0, 2.33, 0, '#ff5a36', { emissive:'#ff3a10', emissiveIntensity:.7 }); }
function engelKur() {
  engelG.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); engelG.clear();
  const ek = (g, r, x, y, z) => { const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color:r, roughness:.7 })); m.position.set(x, y, z); m.castShadow = true; engelG.add(m); };
  S.engel.forEach(([x, z]) => { ek(new THREE.BoxGeometry(1.1, .1, 1.1), '#d9531e', x, .05, z); ek(new THREE.ConeGeometry(.42, 1.3, 16), '#f0692a', x, .72, z); ek(new THREE.CylinderGeometry(.2, .29, .26, 16), '#fff', x, .75, z); });
  (S.hedefK || []).forEach(([x, z]) => ek(new THREE.RingGeometry(.62, .92, 30).rotateX(-Math.PI / 2), '#2fbf6b', x, .04, z));
}

/* ---------- Tasarım nesneleri ---------- */
const nm = {}, NM = r => { if (!nm[r]) { nm[r] = new THREE.MeshStandardMaterial({ color:r, roughness:.8 }); if (typeof havaMal === 'function') havaMal(nm[r]); } return nm[r]; };
const B = (x, y, z, a, b, c, r) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), NM(r)); m.position.set(x, y, z); return m; };
const T = (g, x, y, z, r) => { const m = new THREE.Mesh(g, NM(r)); m.position.set(x, y, z); return m; };
const NESNE = {
  agac:{ ad:'Ağaç', y:() => [T(new THREE.CylinderGeometry(.14, .2, 2.2, 8), 0, 1.1, 0, '#6b5138'), T(new THREE.IcosahedronGeometry(1.25, 1), 0, 2.9, 0, '#5c8a3f'), T(new THREE.IcosahedronGeometry(.85, 1), .8, 2.5, .3, '#4f7a37'), T(new THREE.IcosahedronGeometry(.8, 1), -.7, 2.6, -.4, '#6a9648')] },
  cam:{ ad:'Çam', y:() => [T(new THREE.CylinderGeometry(.14, .2, 1.2, 8), 0, .6, 0, '#5f4630'), ...[0, 1, 2].map(i => T(new THREE.ConeGeometry(1.25 - i * .3, 1.6, 9), 0, 1.7 + i * .95, 0, ['#2f5f3a','#366b42','#3e774a'][i]))] },
  cicek:{ ad:'Çiçeklik', y:() => [B(0, .22, 0, 2.6, .44, 1, '#a0633f'), B(0, .46, 0, 2.4, .06, .8, '#4a3626'), ...Array.from({ length:12 }, (_, i) => T(new THREE.IcosahedronGeometry(.17, 1), -1 + (i % 6) * .4, .7, i > 5 ? .2 : -.2, ['#e23b4e','#f4c430','#ffffff','#c65bd0'][i % 4])), ...Array.from({ length:6 }, (_, i) => T(new THREE.IcosahedronGeometry(.2, 0), -1 + i * .4, .53, 0, '#4f8a3f'))] },
  bank:{ ad:'Bank', y:() => [...[-.22, 0, .22].map(z => B(0, .46, z, 2, .07, .18, '#a5713f')), ...[.72, .95].map(h => B(0, h, -.36, 2, .17, .06, '#a5713f')), ...[-.8, .8].map(x => B(x, .5, -.12, .08, 1, .6, '#3b4245'))] },
  cardak:{ ad:'Çardak', y:() => [...[-1.7, 1.7].flatMap(x => [-1.7, 1.7].map(z => B(x, 1.3, z, .18, 2.6, .18, '#8a5a34'))), T(new THREE.ConeGeometry(3.1, 1.4, 4).rotateY(Math.PI / 4), 0, 3.25, 0, '#9c4a38'), B(0, .72, 0, 1.8, .1, 1, '#b98550'), B(0, .36, 0, .3, .7, .3, '#8a5a34'), B(0, .42, 1, 1.8, .08, .4, '#b98550'), B(0, .42, -1, 1.8, .08, .4, '#b98550')] },
  panel:{ ad:'Güneş paneli', cati:true, y:() => { const g = new THREE.Group(); g.add(B(0, 0, 0, 2.6, .08, 1.6, '#17305e'), ...[-1.3, -.65, 0, .65, 1.3].map(x => B(x, .045, 0, .03, .02, 1.6, '#c9d3dc')), ...[-.8, 0, .8].map(z => B(0, .045, z, 2.6, .02, .03, '#c9d3dc'))); g.rotation.x = .42; g.position.y = .62; return [g, ...[-1, 1].flatMap(x => [B(x, .42, -.6, .07, .84, .07, '#8b9396'), B(x, .16, .6, .07, .32, .07, '#8b9396')])]; } },
  donusum:{ ad:'Geri dönüşüm', y:() => ['#1f6fc0','#2c9a55','#e0b21c'].flatMap((r, i) => [B(-.85 + i * .85, .55, 0, .7, 1.1, .7, r), B(-.85 + i * .85, 1.13, 0, .76, .08, .76, '#33393b')]) },
  kitap:{ ad:'Bahçe kitaplığı', y:() => [B(0, .5, 0, .16, 1, .16, '#6b4a2e'), B(0, 1.5, -.22, 1.5, 1, .06, '#c78b4a'), ...[-.75, .75].map(x => B(x, 1.5, 0, .07, 1, .5, '#c78b4a')), ...[1, 1.5, 2].map(y => B(0, y, 0, 1.5, .06, .5, '#c78b4a')), B(0, 2.16, 0, 1.8, .1, .8, '#2f6b45'), ...Array.from({ length:14 }, (_, i) => B(-.6 + (i % 7) * .2, i > 6 ? 1.72 : 1.23, .02, .14, .38, .3, ['#c8403a','#2f6fb3','#e0a21c','#2c8a57','#7a4fa3'][i % 5]))] },
  satranc:{ ad:'Yer satrancı', y:() => [B(0, .03, 0, 4.4, .06, 4.4, '#5b3f2a'), ...Array.from({ length:64 }, (_, i) => (i + (i >> 3)) % 2 ? B(-1.75 + (i % 8) * .5, .07, -1.75 + (i >> 3) * .5, .5, .03, .5, '#f3ead6') : null).filter(Boolean)] },
  seksek:{ ad:'Seksek', y:() => [[0, 0],[0, 1],[-.45, 2],[.45, 2],[0, 3],[-.45, 4],[.45, 4],[0, 5]].map(([x, z], i) => B(x * 1.05, .03, z * .95 - 2.4, .88, .05, .88, ['#e2574c','#f2c14e','#3f9ad6','#45a86b'][i % 4])) },
  kedi:{ ad:'Kedi evi', y:() => [B(0, .45, 0, 1.2, .8, 1, '#d9a35c'), T(new THREE.CylinderGeometry(.24, .24, .06, 18).rotateX(Math.PI / 2), 0, .42, .5, '#3a2a1c'), T(new THREE.ConeGeometry(1.05, .5, 4).rotateY(Math.PI / 4), 0, 1.1, 0, '#b9452f'), T(new THREE.SphereGeometry(.2, 10, 8).scale(1, .8, 1.4), 1, .22, .4, '#e8893a'), T(new THREE.SphereGeometry(.14, 10, 8), 1, .42, .68, '#e8893a')] },
};
const nesneG = new THREE.Group(); sahne.add(nesneG);
function nesneKur() {
  nesneG.traverse(o => o.isMesh && o.geometry.dispose()); nesneG.clear();
  S.nesne.forEach((n, i) => { const g = new THREE.Group(); g.add(...NESNE[n.t].y()); g.position.set(n.x, n.y, n.z); g.rotation.set(n.ex || 0, n.r || 0, 0, 'XYZ'); g.scale.setScalar(n.s || 1); g.userData.i = i; g.traverse(o => { o.castShadow = o.receiveShadow = true; }); nesneG.add(g); });
}

/* ---------- Durumu uygula ---------- */
const RZF = Math.random() * 150;
const S0 = () => ({ ruzgar:depo.al('ruzgar', 'oto'), rzf:RZF, zaman:'gunduz', renk:{}, nesne:[], mod:'normal', kat:1, vurgu:null, rota:null, isik:null, engel:[], hedefK:null, robot:false, etk:true, ok:true, hava:'acik', havaBas:0, arac:true, tenBas:null, tenBit:null, ogr:depo.al('ogr', 110), drone:null, kam:null, kamSon:null, gezgin:null, rop:null, salon:depo.al('salon', null), gun:gunSec(), toren:null, goster:null, atik:null });
let S = S0(); const sayi = { tt:0, rx:30, rz:16, ra:-90, by:1, ct:0 };
const RENK0 = { duvar:RENK.duvar, bant:RENK.bant, taban:RENK.taban, cerceve:RENK.cerceve, cati:'#fbfcfc' };
let eski = {}, sonZaman = () => {}, golge = () => {};
const kesik = new THREE.Plane(new THREE.Vector3(0, -1, 0), 100);
function uygula() {
  if (S.nesne.some(n => !NESNE[n.t])) S.nesne = S.nesne.filter(n => NESNE[n.t]);      // kaldırılan nesneler eski tasarımlardan da silinir
  const f = (...k) => { const j = JSON.stringify(k.map(q => S[q])), a = k.join(); if (eski[a] === j) return false; eski[a] = j; return true; };
  let g = false;
  if (f('renk')) { const r = { ...RENK0, ...S.renk }, c = new THREE.Color();
    for (const k of ['duvar', 'bant', 'cerceve']) { c.set(r[k]); const u = new Set(); boyaIz[RENK0[k]].forEach(([m, i]) => { m.setColorAt(i, c); u.add(m); }); u.forEach(m => m.instanceColor.needsUpdate = true); }
    parca.duvarM.color.set(r.duvar); parca.cati.material.color.set(r.cati); MAL.taban.color.set(r.taban); }
  if (f('nesne')) { nesneKur(); g = true; }
  if (f('engel', 'hedefK')) { engelKur(); g = true; }
  if (f('robot')) { robotG.visible = S.robot; nesneG.visible = !S.robot; g = true; }      // robot görevdeyken yolu tasarım nesneleri kapatmasın
  if (f('rota')) rotaKur(S.rota);
  if (f('mod', 'kat', 'vurgu')) {
    const x = S.mod === 'xray', k = S.mod === 'kat', n = S.mod === 'normal'; mahalle.visible = !x; const im = S.mod === 'ic'; if (im) icMekanKur(); icG.visible = im; zeminYama.forEach(m => { m.visible = !im && !(k && S.kat === 5); }); icLamba.forEach(l => { l.visible = im || !!S.drone || !!S.gezgin; }); cekirdek.visible = n || im; ic.visible = x || k; kesik.constant = k ? KATY[S.kat] + 2.15 : 100;
    binaMal.forEach(m => { m.transparent = x; m.opacity = x ? .16 : 1; m.depthWrite = !x && !im; m.colorWrite = !im; m.clippingPlanes = k ? [kesik] : null; m.side = k ? THREE.DoubleSide : THREE.FrontSide; m.needsUpdate = true; });
    bina.traverse(o => { if (o.isMesh) o.castShadow = n || im; });
    katGrup.forEach((q, i) => { q.visible = x || (k && i === S.kat); q.userData.duvar.visible = k;
      q.userData.doseme.children.forEach(m => { const v = m.userData.oda && m.userData.oda === S.vurgu; m.material.transparent = x; m.material.opacity = x ? (v ? .95 : .3) : 1; m.material.depthWrite = !x || v; m.material.emissive.set(v ? '#ff5a1f' : '#000'); m.material.emissiveIntensity = v ? .75 : 0; m.material.needsUpdate = true; }); }); g = true; }
  if (f('mod', 'kat', 'ok')) okKur();
  icLamba.forEach(l => { l.visible = S.mod === 'ic' || !!S.drone || !!S.gezgin; });
  if (f('hava')) havaKur();
  if (f('zaman', 'isik', 'hava')) { sonZaman(S.zaman, S.isik); g = true; }
  nesneG.children.forEach((q, i) => { q.visible = S.mod === 'normal' || S.nesne[i].y < 1; });          // çatı kesilince üstündekiler de gizlensin
  if (g) golge();
}
function degis(p) { S = { ...S, ...p }; uygula(); }
function icYenile() { icKur(); okKur(); eski['mod,kat,vurgu'] = null; uygula(); }
function hareketliler() { bayrak.position.y = 1.35 + (DIREK - 2.5) * bayrakOran(); robotG.position.set(sayi.rx, 0, sayi.rz); robotG.rotation.y = sayi.ra * Math.PI / 180; if (typeof ruzgarKoy === 'function') ruzgarKoy(); kisileriKoy(sayi.tt); canliKoy(); droneKoy(); if (typeof ropKoy === 'function') ropKoy(); susKoy(sayi.ct); torenKoy(sayi.ct); ozelKoy(sayi.ct); atikKoy(sayi.ct); pano.koy(sayi.ct); ziyaretTik(); kapiKoy(sayi.ct); kamyon.tik(sayi.ct); }
