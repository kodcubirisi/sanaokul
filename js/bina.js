/* Okul binası. Ölçüler metre; fotoğraflardan göz kararı çıkarılmıştır.
   x: binanın uzunluğu, y: yükseklik, z: ön cephe artı yönde. */
const OKUL_ADI = ['ÇAVUŞOĞLU İSMAİL YEŞİLYURT', 'İMAM HATİP ORTAOKULU'];   // tabela yazısı

const RENK = { duvar:'#f4f5f5', bant:'#86a083', cerceve:'#1d2224', taban:'#96594a', yagmurluk:'#7a1a2e', metal:'#aab0b2' };

/* Her seferinde aynı sonucu veren rastgele sayı */
let tohum = 7;
const rnd = () => (tohum = (tohum * 16807) % 2147483647) / 2147483647;
const sec = a => a[Math.floor(rnd() * a.length)];

/* Bütün kutular malzemeye göre biriktirilir, sonunda tek parça çizilir (hızlı olsun diye) */
const MAL = {
  mat:   new THREE.MeshStandardMaterial({ roughness:.85 }),
  taban: new THREE.MeshStandardMaterial({ roughness:.9, color:RENK.taban }),
  cam:   new THREE.MeshStandardMaterial({ roughness:.3, metalness:.1 }),
  isik:  new THREE.MeshStandardMaterial({ roughness:.3, metalness:.1, emissive:'#ffc46b', emissiveIntensity:0 }),
};
const CMAL = Object.fromEntries(Object.entries(MAL).map(([k, m]) => [k, m.clone()]));      // çevre için ayrı malzeme: bina şeffaflaşınca mahalle etkilenmesin
MAL.cekirdek = CMAL.cekirdek = new THREE.MeshStandardMaterial({ roughness:.9 });
const kova = { mat:[], taban:[], cam:[], isik:[], cekirdek:[] };

/* Ön cephenin açıklıkları ve katlar (iç plan da bunları kullanır) */
const EN = [4.4, 7, 7.4, 7.2, 4.6, 7.2], ARA = (40 - EN.reduce((a, b) => a + b)) / 7, GOZ = [];
{ let x = -20; EN.forEach(e => { x += ARA; GOZ.push([x, x + e]); x += e; }); }
const KAPILAR = { ana:{ x:(GOZ[4][0] + GOZ[4][1]) / 2, z:11.4 }, iki:{ x:GOZ[2][0] + 1, z:10.4 } };
const KATY = [1.8, 5.2, 8.6, 12, 16.2, -1.6];                 // kat döşemelerinin yüksekliği; sonuncusu eksi 1. kat
let yer = new THREE.Matrix4();
const konum = (x = 0, z = 0, aci = 0, y = 0) => { yer = new THREE.Matrix4().makeRotationY(aci).setPosition(x, y, z); };

function kutu(m, x, y, z, gx, gy, gz, renk = '#ffffff', egim) {
  const d = new THREE.Matrix4();
  if (egim) d.makeRotationZ(egim);
  d.setPosition(x, y, z).scale(new THREE.Vector3(gx, gy, gz));
  kova[m].push([yer.clone().multiply(d), renk]);
}
/* Köşeden köşeye kutu: daha rahat ölçü vermek için */
const blok = (m, x0, x1, y0, y1, z0, z1, renk) =>
  kutu(m, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, renk);

function kovalariBosalt(sahne, mal) {
  const izler = {};
  const g = new THREE.BoxGeometry(1, 1, 1), c = new THREE.Color();
  for (const ad in kova) {
    if (!kova[ad].length) continue;
    const m = new THREE.InstancedMesh(g, mal[ad], kova[ad].length); m.name = ad;
    kova[ad].forEach(([mt, r], i) => { m.setMatrixAt(i, mt); m.setColorAt(i, c.set(r)); (izler[r] ??= []).push([m, i]); });
    m.castShadow = m.receiveShadow = true;
    m.frustumCulled = false;
    sahne.add(m); kova[ad] = [];
  }
  return izler;                                               // renk → o renkteki kutular (boyama için)
}

/* Siyah doğramalı, bazı kanatları renkli pencere */
const CAMLAR = ['#2b373b','#33434a','#25302f','#3b4a4d','#2f3d44','#45545a','#2b373b','#33434a','#2f3d44','#33434a','#3b4a4d','#45545a','#c9cecb','#b4bbbb','#8e423c','#a98a4c','#9d9a88'];
function pencere(x0, x1, y0, y1, { sutun, satir = [.36, 1], sade } = {}) {
  const n = sutun || Math.max(1, Math.round((x1 - x0) / 1.45)), c = .09, m = rnd() < .55 ? 'isik' : 'cam';
  const g = (x1 - x0) / n, h = y1 - y0;
  for (let i = 0; i <= n; i++) kutu('mat', x0 + i * g, (y0 + y1) / 2, -.2, c, h, .16, RENK.cerceve);
  let alt = 0;
  kutu('mat', (x0 + x1) / 2, y0, -.17, x1 - x0 + c, c, .2, RENK.cerceve);
  satir.forEach(s => {
    kutu('mat', (x0 + x1) / 2, y0 + h * s, -.18, x1 - x0 + c, c, .18, RENK.cerceve);
    for (let i = 0; i < n; i++) {
      const renk = sade ? CAMLAR[Math.floor(rnd() * 8)] : sec(CAMLAR), koyu = CAMLAR.indexOf(renk) < 12;
      kutu(koyu ? m : 'mat', x0 + (i + .5) * g, y0 + h * (alt + s) / 2, -.27, g - .02, h * (s - alt), .04, renk);
    }
    alt = s;
  });
}

/* Duvar: satırlar arasında bantlar, satır içinde kolonlar; pencere boşlukları gerçekten içeride kalır */
const KALIN = .35;
function cephe(x0, x1, y0, y1, satirlar, bantRengi) {
  let y = y0;
  const bant = (a, b, i) => { if (b - a > .01) { const r = bantRengi(i); blok(r === 'taban' ? 'taban' : 'mat', x0, x1, a, b, -KALIN, 0, r === 'taban' ? undefined : r); } };
  satirlar.forEach((s, i) => {
    bant(y, s.y0, i);
    let x = x0;
    [...s.acik, [x1, x1]].forEach(([a, b]) => {
      if (a - x > .01) blok(s.taban ? 'taban' : 'mat', x, a, s.y0, s.y1, -KALIN, 0, s.taban ? undefined : RENK.duvar);
      x = b;
    });
    y = s.y1;
  });
  bant(y, y1, satirlar.length);
}

function kemer(yaricapZ, yuk) {            // daire parçası profili
  const R = (yaricapZ ** 2 + yuk ** 2) / (2 * yuk), a = Math.asin(yaricapZ / R), p = [];
  for (let i = 0; i <= 40; i++) { const t = -a + 2 * a * i / 40; p.push([R * Math.sin(t), R * Math.cos(t) - (R - yuk)]); }
  return p;
}

function cizim(w, h, f) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function binaKur(sahne) {
  const D = 8.5, SACAK = 19;                                  // yarı derinlik, saçak yüksekliği
  const KAT = [[2.2,4.4],[5.6,7.8],[9,11.2],[12.4,14.6]];      // dört sıra pencere

  /* Ön cephedeki altı açıklık, soldan sağa */
  const ara = ARA, goz = GOZ;
  const kapi2 = [goz[2][0], goz[2][0] + 2], girisler = [kapi2, goz[4]];
  const zemin = [goz[0], goz[1], kapi2, [kapi2[1] + ara, goz[2][1]], goz[3], goz[4], goz[5]];

  /* Ana gövde */
  konum(); blok('cekirdek', -20 + KALIN, 20 - KALIN, 0, SACAK, -D + KALIN, D - KALIN, '#59605f');
  const renk = i => i === 0 ? 'taban' : i === 3 ? RENK.bant : RENK.duvar;

  konum(0, D);
  cephe(-20, 20, 0, SACAK, [
    { y0:1.8, y1:2.2, acik:girisler, taban:true },
    { y0:2.2, y1:4.4, acik:zemin }, { y0:5.6, y1:7.8, acik:goz },
    { y0:9, y1:11.2, acik:goz }, { y0:12.4, y1:14.6, acik:goz },
    { y0:17, y1:18, acik:[[-19, 19]] }], renk);
  zemin.forEach(g => { if (!girisler.includes(g)) pencere(...g, 2.2, 4.4); });
  pencere(...kapi2, 1.8, 4.4, { sutun:2, satir:[.78, 1], sade:true });
  pencere(...goz[4], 1.8, 4.4, { sutun:4, satir:[.78, 1], sade:true });
  KAT.slice(1).forEach(k => goz.forEach(g => pencere(...g, ...k)));
  pencere(-19, 19, 17, 18, { sutun:32, satir:[1] });
  for (const px of [-17.5, -10.5, 2.5, 8]) { kutu('mat', px, .9, .01, 1.1, .55, .06, RENK.cerceve); }
  kutu('mat', -19.93, 9.5, .1, .14, 19, .14, '#d6dada'); kutu('mat', 19.93, 9.5, .1, .14, 19, .14, '#d6dada');   // yağmur olukları
  kutu('mat', 6.2, 8.3, .3, .9, .6, .5, '#e3e6e6');                                                          // klima

  /* Arka cephe: fotoğraflarda görünmüyor, öne benzetildi */
  konum(0, -D, Math.PI);
  const ag = [[-19,-13],[-12.4,-6.4],[-5.8,.2],[.8,6.8],[7.4,13.4],[14,19]];
  cephe(-20, 20, 0, SACAK, [...KAT.map(([a, b]) => ({ y0:a, y1:b, acik:ag })), { y0:17, y1:18, acik:[[-19,19]] }],
    i => i === 0 ? 'taban' : i === 2 ? RENK.bant : RENK.duvar);
  KAT.forEach(k => ag.forEach(g => pencere(...g, ...k)));
  pencere(-19, 19, 17, 18, { sutun:32, satir:[1] });

  /* Sağ yan duvar (düz) ve sol üst duvar */
  konum(20, 0, Math.PI / 2);
  blok('taban', -D + KALIN, D - KALIN, 0, 1.8, -KALIN, 0);
  for (const [a, b] of [[-D + KALIN, -1.4], [1.4, D - KALIN]]) { blok('taban', a, b, 1.8, 2.2, -KALIN, 0); blok('mat', a, b, 2.2, SACAK, -KALIN, 0, RENK.duvar); }
  kutu('mat', 0, 16, .01, 2 * D, .06, .04, '#c4c9ca');
  konum(-20, 0, -Math.PI / 2);
  blok('mat', -D + KALIN, -1.4, 0, SACAK, -KALIN, 0, RENK.duvar); blok('mat', 1.4, D - KALIN, 0, SACAK, -KALIN, 0, RENK.duvar); blok('mat', -1.4, 1.4, 15.9, SACAK, -KALIN, 0, RENK.duvar);

  /* Kemerli çatı */
  const Y = 4.7, p = kemer(D, Y), alin = new THREE.Shape(p.map(([a, b]) => new THREE.Vector2(a, b)));
  const alinG = new THREE.ExtrudeGeometry(alin, { depth:KALIN, bevelEnabled:false }).rotateY(Math.PI / 2);
  const duvarM = new THREE.MeshStandardMaterial({ color:RENK.duvar, roughness:.85 });
  for (const px of [-20, 20 - KALIN]) { const m = new THREE.Mesh(alinG, duvarM); m.position.set(px, SACAK, 0); m.castShadow = m.receiveShadow = true; sahne.add(m); }

  const dis = kemer(D + .45, Y + .1), ic = kemer(D + .45, Y - .12).reverse();
  const cg = new THREE.ExtrudeGeometry(new THREE.Shape([...dis, ...ic].map(([a, b]) => new THREE.Vector2(a, b))), { depth:40.7, bevelEnabled:false }).rotateY(Math.PI / 2);
  const cati = new THREE.Mesh(cg, new THREE.MeshStandardMaterial({ color:'#fbfcfc', roughness:.5 }));
  cati.position.set(-20.35, SACAK, 0); cati.castShadow = cati.receiveShadow = true; sahne.add(cati);
  const kenet = new THREE.ExtrudeGeometry(new THREE.Shape([...kemer(D + .45, Y + .17), ...kemer(D + .45, Y).reverse()].map(([a, b]) => new THREE.Vector2(a, b))), { depth:.07, bevelEnabled:false }).rotateY(Math.PI / 2);
  const ks = new THREE.InstancedMesh(kenet, new THREE.MeshStandardMaterial({ color:'#cfd5d6', roughness:.5 }), 58);
  for (let i = 0; i < 58; i++) ks.setMatrixAt(i, new THREE.Matrix4().setPosition(-20.3 + i * .705, SACAK, 0));
  sahne.add(ks);
  konum();
  for (const s of [1, -1]) kutu('mat', 0, SACAK - .02, s * (D + .42), 40.7, .24, .24, '#d9dddd');
  for (let i = 0; i < 9; i++) kutu('mat', -17 + i * 4.3, SACAK + 3.62, 4.6, .3, .35, .3, '#4a4f50');
  /* Kemerin altındaki büyük pencere */
  konum(-20.36, 0, -Math.PI / 2); pencereDis(-4.6, 4.6, 17.1, 20.7, 7);

  /* Sol alçak kanat */
  const W = [-28, -20], H = 16.4, wz = D - .25;
  konum(); blok('cekirdek', W[0] + KALIN, W[1], 0, H - .5, -D + KALIN, wz - KALIN, '#59605f');
  blok('mat', W[0] + .3, W[1], H - .5, H - .4, -D + .3, wz - .3, '#a9aaa4');
  konum(-24, wz);
  const kg = [[-3.3, 3.6]];
  cephe(-4, 4, 0, H, KAT.map(([a, b]) => ({ y0:a, y1:b, acik:kg })), i => i === 0 ? 'taban' : i === 2 ? RENK.bant : RENK.duvar);
  KAT.forEach(k => pencere(-3.3, 3.6, ...k));
  konum(-24, -D, Math.PI);
  cephe(-4, 4, 0, H, KAT.map(([a, b]) => ({ y0:a, y1:b, acik:[[-3, 3]] })), i => i === 0 ? 'taban' : i === 2 ? RENK.bant : RENK.duvar);
  KAT.forEach(k => pencere(-3, 3, ...k));
  konum(-28, 0, -Math.PI / 2);
  cephe(-D + KALIN, wz - KALIN, 0, H, [{ y0:1.6, y1:14.8, acik:[[-2.6, -.7]] }], () => RENK.duvar);
  pencere(-2.6, -.7, 1.6, 14.8, { sutun:1, satir:[.12,.24,.36,.5,.62,.75,.88,1], sade:true });

  /* Sağdaki merdiven kulesi */
  const K0 = 20, K1 = 26, Z0 = -9.6, Z1 = 2.4, KH = 21.8;
  konum(); blok('cekirdek', K0, K1 - KALIN, 0, KH - 1, Z0 + KALIN, Z1 - KALIN, '#59605f');
  blok('mat', K0 + .3, K1 - .3, KH - 1, KH - .9, Z0 + .3, Z1 - .3, '#b3b2aa');
  konum(23, Z1);
  const kr = [2.9, 6.3, 9.7, 13.1, 16.5, 19.6].map(y => ({ y0:y, y1:y + .95, acik:[[-2.2, -1.4]] }));
  cephe(-3, 3, 2.2, KH, kr, () => RENK.duvar); kr.forEach(r => pencere(-2.2, -1.4, r.y0, r.y1, { sutun:1, satir:[1], sade:true }));
  blok('taban', -3, 3, 0, 2.2, -KALIN, 0);
  konum(23, Z0, Math.PI); blok('taban', -3, 3, 0, 2.2, -KALIN, 0); blok('mat', -3, 3, 2.2, KH, -KALIN, 0, RENK.duvar);
  konum(26, (Z0 + Z1) / 2, Math.PI / 2);
  cephe(-6 + KALIN, 6 - KALIN, 2.2, KH, [{ y0:2.2, y1:15.8, acik:[[-2.6, -.4]] }], () => RENK.duvar);
  pencere(-2.6, -.4, 1.3, 15.8, { sutun:1, satir:[.13,.27,.3,.42,.55,.58,.7,.8,.84,1], sade:true });
  blok('taban', -6 + KALIN, -2.6, 0, 2.2, -KALIN, 0); blok('taban', -.4, 6 - KALIN, 0, 2.2, -KALIN, 0); blok('taban', -2.6, -.4, 0, 1.3, -KALIN, 0);
  konum(20, (Z0 + Z1) / 2, -Math.PI / 2); blok('mat', -6, 6, SACAK - .5, KH, -KALIN, 0, RENK.duvar);
  konum();                                                       // su depoları
  kutu('mat', 21.3, 21.75, .9, 1.4, 1.7, 1.4, '#e9ecec'); kutu('mat', 22.9, 21.75, .9, 1.4, 1.7, 1.4, '#e2e6e6'); kutu('mat', 21.3, 21.6, -1.2, 1.3, 1.4, 1.3, '#556061');

  girisKur(sahne, goz[4], kapi2, D);

  /* Tabela */
  const tab = cizim(1024, 232, (c, w, h) => {
    c.fillStyle = '#1f7fc0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 7; c.strokeRect(12, 12, w - 24, h - 24);
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = '800 58px Figtree,Arial,sans-serif'; c.fillText(OKUL_ADI[0], w / 2, 84, w - 70); c.fillText(OKUL_ADI[1], w / 2, 156, w - 70);
  });
  const tb = new THREE.Mesh(new THREE.BoxGeometry(5.4, 1.22, .12), [0,0,0,0,1,0].map(i => i ? new THREE.MeshStandardMaterial({ map:tab, roughness:.6, emissive:'#fff', emissiveMap:tab, emissiveIntensity:.12 }) : new THREE.MeshStandardMaterial({ color:'#1f7fc0' })));
  tb.position.set((goz[4][0] + goz[4][1]) / 2, 5, D + .08); tb.castShadow = true; sahne.add(tb);
  return { tabela:tb, cati, duvarM };
}
/* Duvarın dışına takılan pencere (içeride boşluk yok) */
function pencereDis(a, b, c, d, n) { const s = yer; yer = s.clone().multiply(new THREE.Matrix4().setPosition(0, 0, .34)); pencere(a, b, c, d, { sutun:n, satir:[.16, .86, 1], sade:true }); yer = s; }

/* Merdivenler, rampa, korkuluklar */
function girisKur(sahne, ana, kapi2, D) {
  const PY = 1.8, GRI = '#8d9294';
  konum();
  const korkuluk = (x0, y0, z0, x1, y1, z1) => {
    const a = new THREE.Vector3(x0, y0, z0), b = new THREE.Vector3(x1, y1, z1), n = Math.max(1, Math.round(a.distanceTo(b) / 1.3));
    for (let i = 0; i <= n; i++) { const q = a.clone().lerp(b, i / n); kutu('mat', q.x, q.y + .48, q.z, .06, .96, .06, RENK.metal); }
    for (const h of [.95, .5]) {
      const o = a.clone().add(b).multiplyScalar(.5), d = new THREE.Matrix4().lookAt(a, b, new THREE.Vector3(0, 1, 0));
      d.setPosition(o.x, o.y + h, o.z).scale(new THREE.Vector3(.06, .06, a.distanceTo(b)));
      kova.mat.push([d, RENK.metal]);
    }
  };
  const merdiven = (x0, x1, z0) => {
    for (let i = 0; i < 9; i++) blok('mat', x0, x1, 0, PY - (i + 1) * .18, z0 + i * .34, z0 + (i + 1) * .34, i % 2 ? '#8f9191' : '#9a9c9b');
    for (const kx of [x0 - .12, x1 + .12]) { kama([[z0, PY + .1], [z0 + 3.1, .2], [z0 + 3.1, 0], [z0, 0]], kx - .12, .24, true); korkuluk(kx, PY + .1, z0, kx, .2, z0 + 3.1); }
  };
  /* Yan profili verilen eğik gövde */
  const kama = (nokta, bas, kalin, zYonu) => {
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(nokta.map(n => new THREE.Vector2(zYonu ? -n[0] : n[0], n[1]))), { depth:kalin, bevelEnabled:false });
    if (zYonu) g.rotateY(Math.PI / 2);
    const m = new THREE.Mesh(g, MAL.taban); zYonu ? m.position.x = bas : m.position.z = bas; m.castShadow = m.receiveShadow = true; sahne.add(m);
  };
  const a0 = ana[0] - .7, a1 = ana[1] + .4, P = D + 2.9;
  blok('taban', a0, a1, 0, PY - .08, D, P); blok('mat', a0, a1, PY - .08, PY, D, P, '#a5a7a5');
  merdiven(a0 + .3, a1 - .3, P); korkuluk(a0 + .06, PY, D + .1, a0 + .06, PY, P);
  /* Rampa: sağa iner, köşede döner, geri gelir */
  const s = 20.4, O = .95, B = D + 1.45;
  kama([[a1, PY], [s, O], [s, 0], [a1, 0]], D + .02, B - D - .02);
  blok('taban', s, s + 1.5, 0, O, D + .02, P);
  kama([[s, O], [a1 + .5, .06], [a1 + .5, 0], [s, 0]], B, P - B);
  korkuluk(a1, PY, B, s, O, B); korkuluk(a1 + .5, .06, P - .06, s, O, P - .06); korkuluk(s, O, P - .06, s + 1.44, O, P - .06); korkuluk(s + 1.44, O, P - .06, s + 1.44, O, D + .1);
  /* İkinci giriş */
  const b0 = kapi2[0] - .5, b1 = kapi2[1] + .5, Q = D + 1.9;
  blok('taban', b0, b1, 0, PY - .08, D, Q); blok('mat', b0, b1, PY - .08, PY, D, Q, '#a5a7a5'); merdiven(b0 + .25, b1 - .25, Q);
  korkuluk(b0 + .06, PY, D + .1, b0 + .06, PY, Q); korkuluk(b1 - .06, PY, D + .1, b1 - .06, PY, Q);
  /* İki girişte de sahanlığı örten bordo yağmurluk: arkası yüksek, önü alçak */
  const yagmurluk = (x0, x1, z1, yA, yO) => {
    const B_ = RENK.yagmurluk, w = x1 - x0, L = Math.hypot(z1 - D, yA - yO), aci = Math.atan2(yA - yO, z1 - D), egik = (x, y, en, kal, renk) => kova.mat.push([new THREE.Matrix4().makeRotationX(aci).setPosition(x, (yA + yO) / 2 + y, (D + z1) / 2).scale(new THREE.Vector3(en, kal, L)), renk]);
    egik((x0 + x1) / 2, 0, w, .07, B_); const n = Math.round(w / .42); for (let i = 0; i <= n; i++) egik(x0 + .03 + i * (w - .06) / n, .055, .05, .05, B_);
    blok('mat', x0 - .03, x1 + .03, yO - .2, yO + .08, z1 - .05, z1 + .03, B_); for (const x of [x0 + .05, x1 - .05]) egik(x, -.08, .08, .12, B_);
    for (const x of [x0 + .16, x1 - .16]) blok('mat', x - .045, x + .045, PY, yO - .02, z1 - .3, z1 - .21, RENK.metal);
  };
  yagmurluk(b0 - .1, b1 + .1, Q + .2, 4.95, 4.5); yagmurluk(a0 - .1, a1 + .1, P + .2, 4.34, 4.02);
}
