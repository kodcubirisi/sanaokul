/* Kütüphane (3. kat, sağ uç) ve Fen laboratuvarı (1. kat, merdivenin karşısı). Fotoğraflara göre yapıldı.
   K: icMekanKur'un çizim yardımcıları; K.kot(y) sonraki çizimlerin kat yüksekliğini ayarlar. */
const icKapilar = [];      // yaklaşınca içeri açılan kapılar: { g, x, z, y, kapali, acik }
function ekOdalar(K) {
  const { Bk, resim, yazi, F_, duvar, dograma, kapla, lamba, petek, karo, panel, levha, foto } = K, M = (r, o = {}) => new THREE.MeshStandardMaterial({ color:r, roughness:.5, ...o });
  let kot = 0; const kat = y => { kot = y; K.kot(y); };
  /* aynı parçadan çok sayıda; yer: [x, z, açı, yükseklik] */
  const coklu = (geo, renk, yer, o = {}) => { const m = new THREE.InstancedMesh(geo, M(renk, o), yer.length), d = new THREE.Object3D(); yer.forEach(([x, z, a, y = 0], i) => { d.position.set(x, ICY + kot + y, z); d.rotation.set(0, a, 0); d.updateMatrix(); m.setMatrixAt(i, d.matrix); }); if (!yer.length) return; m.computeBoundingSphere(); icG.add(m); };
  const kutuG = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
  /* menteşesi sağda, odanın içine açılan kapı; zy: odanın yönü (+1 yola doğru, -1 arkaya doğru) */
  const acilirKapi = (x0, zy) => {
    const z = zy > 0 ? DZ + .04 : -DZ - .04, g = new THREE.Group(), p = (w, h, d, x, y, zz, r) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(r)); m.position.set(x, y, zz); g.add(m); };
    p(.9, 2.04, .045, .45, 1.035, 0, IR.kapi); p(.2, .2, .052, .45, 1.6, 0, '#27405a'); for (const s of [1, -1]) { p(.04, .2, .02, .84, 1.02, s * .03, '#c8ccce'); p(.13, .025, .02, .79, 1.05, s * .065, '#c8ccce'); }
    g.position.set(x0 + .925, ICY + kot, z); g.rotation.y = Math.PI; icG.add(g); icKapilar.push({ g, x:x0 + .475, z, y:kot, kapali:Math.PI, acik:Math.PI + zy * 1.6 });
    for (const y of [zy * (DZ - .075), zy * (DZ + .165)]) { const a = y - .015, b = y + .015; Bk(x0 - .07, x0, 0, 2.15, a, b, '#c9b48c'); Bk(x0 + .95, x0 + 1.02, 0, 2.15, a, b, '#c9b48c'); Bk(x0 - .07, x0 + 1.02, 2.08, 2.15, a, b, '#c9b48c'); }
    const a = Math.min(zy * (DZ - .08), zy * (DZ + .17)), b = Math.max(zy * (DZ - .08), zy * (DZ + .17)); for (const x of [x0, x0 + .93]) Bk(x, x + .02, 0, 2.08, a, b, '#c9b48c'); Bk(x0, x0 + .95, 2.06, 2.08, a, b, '#c9b48c'); return g;
  };

  Object.assign(K, { coklu, kutuG, acilirKapi, kat });

  /* ================= Kütüphane ================= */
  /* plandaki yeri: 3. katın sağ ucu. Oda x = -4.2..2.05 arasına çizilir, tasi() ile 23,2 m sola alınır */
  kat(0); levha('SINIF', -2.15, 1.95, -DZ + .09, 'z+', .3, .2);
  kat(3 * KOT); tasi(new THREE.Matrix4().makeTranslation(-23.2, 0, 0), () => {
    const A = -4.2, B = 2.05, C = -8.1, D = -DZ - .08, KR = ['#d8c8ab', '#f0ede6'], T = (x0, x1, y0, y1, z0, z1, r) => Bk(x0, x1, y0, y1, z0, z1, r), hus = '#dcc9a5', husK = '#cbb58d';
    kapla(karo, 1.8, A, B, C, -DZ + .08, .001, false, .45); kapla(panel, 1.2, A, B, C, D, TAV - .12, true, .7, .16); for (const p of [[-2.6, -3.2], [.4, -3.2], [-2.6, -6.2], [.4, -6.2]]) lamba(...p);
    duvar('x', D - .03, A, B, [[-3.4, -2.45, 0, 2.08]], { kal:.06, renk:KR }); duvar('z', A, C, D, [], { kal:.1, renk:KR }); duvar('z', B, C, D, [], { kal:.1, renk:KR }); duvar('x', C - .06, A, B, [[-3.5, 1.5, .95, 2.7]], { kal:.12, renk:KR }); dograma('x', C - .06, -3.5, 1.5, .95, 2.7, 5, [.62, 1], { '1,1':'#e2324a', '4,1':'#e2324a' }); T(-3.55, 1.55, .86, .92, C, C + .16, '#1a1c1f'); petek('x', C + .2, -1.6, -.5, .1);
    for (const x of [A + .12, B - .12]) T(x - .035, x + .035, .1, TAV - .12, C + .08, C + .15, '#cdbf9f');
    acilirKapi(-3.4, -1); levha('KÜTÜPHANE', -2.15, 1.95, -DZ + .09, 'z+', .46, .17);

    /* raflar ve kitaplar */
    const RK = ['#70302b', '#a68c52', '#34465f', '#435f4c', '#d3cbb8', '#e4dfd2', '#5f4736', '#1f2226', '#8f4634', '#77848f', '#b9b19c', '#47364d', '#a56a3a', '#9aa5a0', '#e9e4d7', '#33505f'];
    const dolap = (x, yon, z0, z1) => { const xa = Math.min(x, x + yon * .3), xb = Math.max(x, x + yon * .3), on = x + yon * .27; T(x - .008 + (yon > 0 ? 0 : 0), x + .008, 0, 2, z0, z1, husK); for (const z of [z0, z1]) T(xa, xb, 0, 2, z - .012, z + .012, hus); T(xa, xb, 1.98, 2.02, z0 - .012, z1 + .012, hus); T(xa, xb, 0, .09, z0, z1, husK);
      for (let s = 0; s < 5; s++) { const y = .09 + s * .38; T(xa, xb, y, y + .022, z0, z1, hus); if (s === 0 && rnd() < .45) continue; let z = z0 + .03; const son = z0 + (z1 - z0) * (.68 + rnd() * .29); const seri = rnd() < .16 ? sec(RK) : null;
        while (z < son) { if (rnd() < .025 && z < son - .26) { for (let k = 0; k < 3; k++) { const a = Math.min(on, on - yon * .2), b = Math.max(on, on - yon * .2); T(a, b, y + .022 + k * .035, y + .055 + k * .035, z, z + .24, sec(RK)); } z += .26; continue; } const w = seri ? .03 : .016 + rnd() * .03, h = seri ? .25 : .19 + rnd() * .09, g = .14 + rnd() * .05, r = seri || sec(RK), f = on - (seri ? .015 : rnd() * .03) * yon, a = Math.min(f, f - yon * g), b = Math.max(f, f - yon * g); T(a, b, y + .022, y + .022 + h, z, z + w - .002, r); if (w > .02 && rnd() < .6) { const e = f + yon * .001; T(Math.min(f, e), Math.max(f, e), y + .022 + h * .62, y + .022 + h * .8, z + .004, z + w - .006, r === '#e4dfd2' || r === '#e9e4d7' || r === '#d3cbb8' ? '#a33a2f' : '#f1e6c6'); } z += w; } } };
    for (let i = 0; i < 6; i++) dolap(A + .06, 1, -7.75 + i * .97, -7.75 + (i + 1) * .97); for (let i = 0; i < 5; i++) dolap(B - .06, -1, -7.75 + i * .94, -7.75 + (i + 1) * .94);

    /* büyük masa: sekiz parça */
    for (let i = 0; i < 2; i++) for (let j = 0; j < 4; j++) { const x = -2.2 + i, z = -7.35 + j * .82; T(x + .003, x + .997, .71, .745, z + .003, z + .817, '#e6d9bd'); T(x + .04, x + .96, .64, .71, z + .04, z + .06, '#1b1c1f'); for (const a of [x + .05, x + .9]) for (const b of [z + .05, z + .73]) T(a, a + .045, 0, .71, b, b + .045, '#1b1c1f'); }
    const SN = []; for (const z of [-6.95, -6.15, -5.3, -4.5]) SN.push([-2.42, z, Math.PI / 2 + (z % 1) * .12], [.02, z + .06, -Math.PI / 2 - (z % 1) * .1]); for (const x of [-1.72, -.7]) SN.push([x, -3.86, Math.PI + .06], [x, -7.55, 0]); SN.push([-1.2, -1.98, Math.PI]);
    /* sandalye önü -z'ye değil masaya bakar: arkalık yerel -z tarafında */
    coklu(kutuG(.44, .06, .42, 0, .46, 0), '#7a1230', SN, { roughness:.9 }); { const b = new THREE.BoxGeometry(.42, .34, .05, 6, 6, 1), p = b.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setX(i, x * (1 - Math.max(0, Math.abs(y) - .08) * .7)); p.setZ(i, p.getZ(i) + x * x * .5); } b.computeVertexNormals(); coklu(b.translate(0, .76, -.24), '#7a1230', SN, { roughness:.9 }); } coklu(kutuG(.05, .3, .02, 0, .56, -.25), '#17181b', SN); for (const x of [-.19, .19]) for (const z of [-.18, .18]) coklu(new THREE.CylinderGeometry(.012, .012, .46, 6).translate(x, .23, z), '#17181b', SN);

    /* görevli masası, telefon, yeşil tahta */
    T(.72, 1.98, .71, .745, -2.72, -1.98, '#e3d5b6'); T(.76, .79, 0, .71, -2.68, -2.02, '#d8c7a2'); T(1.9, 1.93, 0, .71, -2.68, -2.02, '#d8c7a2'); T(.79, 1.9, .2, .71, -2.66, -2.64, '#d8c7a2'); T(1.5, 1.72, .745, .79, -2.45, -2.25, '#15161a'); T(1.47, 1.53, .79, .83, -2.47, -2.23, '#1f2126'); T(1.2, 1.42, .745, .752, -2.5, -2.2, '#f4f3ee'); for (let i = 0; i < 4; i++) T(.9, 1.1, .745 + i * .03, .772 + i * .03, -2.5 + i * .008, -2.22, RK[i * 3]);
    T(-2.02, -.38, 1.02, 2.18, D - .085, D - .06, '#c9ced0'); resim(cizim(512, 360, (c, w, h) => { c.fillStyle = '#1d4a38'; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { c.fillStyle = '#ffffff07'; c.fillRect(rnd() * w, rnd() * h, 60 + rnd() * 120, 16 + rnd() * 30); } }), 1.58, 1.1, -1.2, 1.6, D - .088, 'z-');
  });

  /* ================= Fen laboratuvarı ================= */
  kat(KOT); {
    const A = 5.95, B = 12.65, C = 8.05, D = DZ + .08, KR = ['#d6c5a9', '#efece6'], mavi = '#1c2f9e', ust = '#f1f1f4', gri = '#c9d2ce';
    const fayans = cizim(256, 256, (c, w) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const v = rnd() * 8; c.fillStyle = `rgb(${176 + v},${170 + v},${158 + v})`; c.fillRect(i * 128, j * 128, 128, 128); } c.strokeStyle = '#75706a'; c.lineWidth = 3; for (let i = 0; i <= 2; i++) { c.beginPath(); c.moveTo(i * 128, 0); c.lineTo(i * 128, w); c.moveTo(0, i * 128); c.lineTo(w, i * 128); c.stroke(); } });
    kapla(fayans, .9, A, B, DZ - .08, C, .001, false, .4); kapla(panel, 1.2, A, B, D, C, TAV - .12, true, .7, .16); for (const p of [[7.8, 3.6], [10.8, 3.6], [7.8, 6.3], [10.8, 6.3]]) lamba(...p);
    duvar('x', D + .03, A, B, [[10.95, 11.9, 0, 2.08]], { kal:.06, renk:KR }); duvar('z', A, D, C, [], { kal:.1, renk:KR }); duvar('z', B, D, C, [], { kal:.1, renk:KR }); duvar('x', C + .06, A, B, [[6.4, 12.2, 1.02, 2.72]], { kal:.12, renk:KR }); dograma('x', C + .06, 6.4, 12.2, 1.02, 2.72, 6, [.62, 1], { '3,1':'#d62a3a', '1,1':'#d62a3a' }); Bk(6.3, 12.3, .92, 1, C - .14, C, '#1b1c1f');
    /* siyah stor perdeler: ortadaki yarıya kadar açık */
    const stor = cizim(256, 256, (c, w) => { c.fillStyle = '#17151a'; c.fillRect(0, 0, w, w); for (let i = 0; i < w; i += 3) { c.fillStyle = i % 2 ? '#ffffff08' : '#00000030'; c.fillRect(0, i, w, 1); c.fillRect(i, 0, 1, w); } }); for (const [a, b, y] of [[10.62, 12.28, 1.02], [9.42, 10.54, 2.2], [6.32, 9.34, 1.02]]) { resim(stor, b - a, 2.82 - y, (a + b) / 2, (2.82 + y) / 2, C - .06, 'z-', { isik:.05 }); Bk(a, b, y - .025, y, C - .075, C - .045, '#33323a'); Bk(a, b, 2.8, 2.86, C - .1, C - .02, '#dfe1e2'); }
    for (const x of [9.38, 10.58]) Bk(x - .012, x + .012, 1.1, 2.82, C - .08, C - .055, '#d9dcde');
    const kp = acilirKapi(10.95, 1); { const m = resim(foto('ondort'), .3, .38, 0, 0, 0, 'z-', { isik:.2 }); kp.add(m); m.position.set(.48, 1.2, .028); m.rotation.y = 0; }

    /* masalar: beyaz tabla, lacivert ön yüz, gri ayak */
    const masa = (x0, x1, z0, z1, yuz) => { Bk(x0, x1, .77, .8, z0, z1, ust); for (const [a, b, c, d] of x1 - x0 > z1 - z0 ? [[x0, x0 + .04, z0 + .03, z1 - .03], [x1 - .04, x1, z0 + .03, z1 - .03]] : [[x0 + .03, x1 - .03, z0, z0 + .04], [x0 + .03, x1 - .03, z1 - .04, z1]]) Bk(a, b, 0, .77, c, d, gri); const [a, b, c, d] = yuz; Bk(a, b, .28, .77, c, d, mavi); };
    masa(8.2, 9.0, 3.95, 6.1, [8.98, 9, 4, 6.05]); masa(9.0, 9.8, 3.95, 6.1, [9, 9.02, 4, 6.05]); Bk(8.24, 9.76, .02, .765, 6.1, 6.115, mavi);
    masa(A + .05, A + .65, 2.5, 4.2, [A + .06, A + .08, 2.5, 4.2]); masa(A + .05, A + .65, 4.2, 5.95, [A + .06, A + .08, 4.2, 5.95]); masa(B - .65, B - .05, 3.3, 4.95, [B - .08, B - .06, 3.3, 4.95]); masa(B - .65, B - .05, 4.95, 6.6, [B - .08, B - .06, 4.95, 6.6]); masa(7.35, 8.85, C - .72, C - .15, [7.35, 8.85, C - .2, C - .18]); masa(10.95, 12.3, C - .72, C - .15, [10.95, 12.3, C - .2, C - .18]); petek('x', C - .2, 9.2, 10.6, .12);

    /* sulu ve elektrikli deney istasyonu */
    const pn = yazi(420, 210, (c, w, h) => { c.fillStyle = '#1e35a8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#ffffff50'; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12); for (const y of [18, 112]) { c.fillStyle = '#f6f6f2'; c.fillRect(22, y, 92, 82); c.strokeStyle = '#1b1b1b'; c.lineWidth = 3; c.beginPath(); c.arc(68, y + 70, 48, Math.PI * 1.15, Math.PI * 1.85); c.stroke(); c.beginPath(); c.moveTo(68, y + 72); c.lineTo(40, y + 32); c.stroke(); } c.fillStyle = '#f1f1ee'; c.beginPath(); c.arc(238, 62, 44, 0, 7); c.fill(); c.fillStyle = '#26282c'; for (const x of [224, 252]) { c.beginPath(); c.arc(x, 62, 6, 0, 7); c.fill(); } for (let i = 0; i < 7; i++) { c.fillStyle = ['#e0302c', '#f4f4f0', '#e0302c', '#1d1f22'][i % 4]; c.beginPath(); c.arc(150 + i * 38, 140, 9, 0, 7); c.fill(); c.fillStyle = '#f4f4f0'; c.fillRect(145 + i * 38, 160, 10, 26); } c.fillStyle = '#e0302c'; c.fillRect(330, 40, 46, 40); });
    const G = { govde:kutuG(.72, .8, .62, 0, .4, 0), kapak:kutuG(.62, .6, .012, 0, .38, -.315), teknik:kutuG(.76, .1, .66, 0, .84, 0), ic:kutuG(.62, .012, .24, 0, .892, -.16), dik:new THREE.CylinderGeometry(.013, .013, .16, 10).translate(0, 1.27, .16), bas:new THREE.SphereGeometry(.026, 12, 8).translate(0, 1.36, .16), sari:new THREE.CylinderGeometry(.016, .016, .035, 8).translate(0, 1.395, .16), kol:new THREE.CylinderGeometry(.014, .014, .13, 10).rotateX(Math.PI / 2).translate(-.3, 1.06, -.06), bas2:new THREE.SphereGeometry(.032, 12, 8).translate(-.3, 1.06, -.13) };
    { const s = new THREE.Shape([[-.02, .89], [.05, 1.12], [.12, 1.21], [.3, 1.21], [.32, .89]].map(p => new THREE.Vector2(...p))); G.konsol = new THREE.ExtrudeGeometry(s, { depth:.6, bevelEnabled:true, bevelSize:.02, bevelThickness:.02, bevelSegments:3 }).rotateY(-Math.PI / 2).translate(.3, 0, 0); G.hortum = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 1.34, .14], [-.12, 1.4, .04], [-.3, 1.26, -.1], [-.36, 1.02, -.2], [-.24, .92, -.24], [-.05, .93, -.2]].map(p => new THREE.Vector3(...p))), 30, .013, 7); }
    const L = [[8.6, 6.46, 0], [9.4, 6.46, 0], [8.1, 3.42, 0], [8.86, 3.42, 0], [A + .42, 6.72, -Math.PI / 2]], kr = { metalness:.35, roughness:.25 }; coklu(G.govde, gri, L); coklu(G.kapak, mavi, L.slice(4)); coklu(G.teknik, '#f5f5f1', L, { roughness:.3 }); coklu(G.ic, '#aeb6b4', L); coklu(G.konsol, '#f3f3ee', L, { roughness:.35 }); for (const k of ['dik', 'bas', 'kol', 'bas2']) coklu(G[k], '#c9ced1', L, kr); coklu(G.sari, '#f0c419', L); coklu(G.hortum, '#f2f2ee', L, { roughness:.35 });
    for (const [x, z, a] of L) { const m = resim(pn, .5, .22, x, 1.035, z, 'z-', { isik:.25 }); m.position.set(x - Math.sin(a) * .0 + Math.sin(a) * -.012, m.position.y, z - .012 * Math.cos(a)); m.rotation.set(0, 0, 0); m.rotation.order = 'YXZ'; m.rotation.y = Math.PI + a; m.rotation.x = -.29; m.translateZ(.026); }

    /* tabureler */
    const TB = [[7.9, 4.6, .4], [7.9, 5.5, 1.3], [10.1, 4.35, 2], [10.1, 5.05, .9], [10.1, 5.75, 2.6], [A + .82, 3.1, .2], [A + .82, 4.6, 1.1], [B - .8, 3.8, .7], [B - .8, 5.6, 2.2], [7.8, C - .85, .5], [8.45, C - .85, 1.7], [11.6, C - .85, 1]], AY = TB.flatMap(([x, z, a]) => [0, 1, 2, 3, 4].map(i => [x, z, a + i * 1.2566]));
    coklu(new THREE.CylinderGeometry(.17, .155, .055, 22).translate(0, .52, 0), '#1c1d1f', TB); coklu(new THREE.CylinderGeometry(.018, .018, .3, 8).translate(0, .36, 0), '#b9bdc0', TB); coklu(new THREE.CylinderGeometry(.032, .04, .2, 10).translate(0, .18, 0), '#151617', TB); coklu(kutuG(.24, .03, .042, .13, .1, 0), '#17181a', AY); coklu(new THREE.CylinderGeometry(.027, .027, .035, 10).rotateX(Math.PI / 2).translate(.245, .03, 0), '#0e0f10', AY);

    /* masadaki araçlar: molekül modeli, su şişesi, kâğıtlar, sarı top, yeşil rulo */
    const ko = (g, r, x, y, z, o) => { const m = new THREE.Mesh(g, M(r, o)); m.position.set(x, ICY + kot + y, z); icG.add(m); return m; }, top = r => new THREE.SphereGeometry(r, 14, 10);
    Bk(A + .2, A + .5, .8, .83, 3.1, 3.4, '#b98a52'); Bk(A + .335, A + .365, .83, 1.12, 3.235, 3.265, '#b98a52'); Bk(A + .33, A + .37, 1.1, 1.13, 2.98, 3.52, '#b98a52'); [[2.98, 1.02, '#17181a'], [3.12, .95, '#f2f2ee'], [3.25, 1.17, '#17181a'], [3.38, .97, '#17181a'], [3.52, 1.02, '#f2f2ee']].forEach(([z, y, r]) => ko(top(.034), r, A + .35, y, z)); ko(top(.03), '#17181a', A + .44, 1.02, 3.25); ko(top(.03), '#f2f2ee', A + .26, 1.02, 3.25);
    ko(new THREE.CylinderGeometry(.032, .034, .2, 14), '#cfe6f2', A + .3, .9, 2.8, { transparent:true, opacity:.6 }); ko(new THREE.CylinderGeometry(.015, .015, .02, 10), '#2458b8', A + .3, 1.01, 2.8); [['#f2f2ec', 3.75], ['#e08a2c', 3.95], ['#5fb4d6', 4.4]].forEach(([r, z], i) => Bk(A + .15, A + .45, .8 + i * .002, .803 + i * .002, z - .13, z + .13, r));
    ko(top(.085), '#e7ea2c', 11.9, .885, C - .45); [['#d8453a', 11.2], ['#2f86c0', 11.36], ['#efe9da', 11.5]].forEach(([r, x]) => Bk(x, x + .13, .8, .83, C - .5, C - .34, r)); { const m = ko(new THREE.CylinderGeometry(.045, .045, .7, 16), '#1f7a58', 9.3, .845, 5.98); m.rotation.z = Math.PI / 2; }
    /* beyaz tahta (fotoğrafta görünmüyor, tahminî) */
    Bk(6.9, 10.1, 1, 2.24, D + .06, D + .08, '#a9b0b4'); resim(cizim(256, 100, (c, w, h) => { c.fillStyle = '#eff3f6'; c.fillRect(0, 0, w, h); }), 3.12, 1.16, 8.5, 1.62, D + .083, 'z+', { isik:.2 });
  }
  kat(0);
}
