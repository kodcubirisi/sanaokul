/* 2. katın merdiven başı, 3. kat koridoru, 4. kattaki toplanma yeri ile yürüyüş yolları ve en alt kattaki mescit.
   K: icMekanKur'un çizim yardımcıları. Yükseklikler giriş katına göredir. */
/* merdivenin önündeki küçük oda; batı duvarında (x = 6.4) asıl salonun kapısı durur */
function onOdaKur(K, Y, T, ad) {
  const { Bk, resim, yazi, F_, kapla, lamba, karo, panel } = K, x1 = 6.4;
  Bk(x1, SX1, Y, T, 1.6, 1.72, IR.ust); Bk(x1 + .1, SX1 - .08, Y + .1, Y + 1.42, 1.585, 1.6, IR.alt); Bk(x1 + .1, SX1 - .08, Y, Y + .1, 1.58, 1.604, IR.supur); Bk(SX1 - .105, SX1 - .09, Y + .1, Y + 1.42, SZ, 1.6, IR.alt); Bk(SX1 - .11, SX1 - .09, Y, Y + .1, SZ, 1.6, IR.supur);
  kapla(karo, 1.8, x1, SX1, SZ, 1.6, Y, false, .42); kapla(panel, 1.2, x1, SX1, SZ, 1.6, T, true, .7, .16); lamba(9.6, -.8, T); tabelaKur(K, ad, 1.7, .3, x1 + .115, Y + 2.38, .1, 'x+');
}
function tabelaKur({ resim, yazi, F_ }, t, w, h, x, y, z, yon) { return resim(yazi(640, Math.round(640 * h / w), (c, a, b) => { c.fillStyle = '#7c1628'; c.fillRect(0, 0, a, b); c.strokeStyle = '#fff'; c.lineWidth = 6; c.strokeRect(9, 9, a - 18, b - 18); c.fillStyle = '#fff'; F_(c, 58); c.fillText(t, a / 2, b / 2 + 4, a - 60); }), w, h, x, y, z, yon, { isik:.3 }); }
/* salonun ya da mescidin çift kanatlı, açık duran kapısı */
function ciftKapi(Bk, x, Y) { for (const z of [-.76, .9]) Bk(x - .13, x + .13, Y, Y + 2.18, z - (z < 0 ? .01 : 0), z + .07, '#5a3a26'); Bk(x - .13, x + .13, Y + 2.1, Y + 2.18, -.7, .9, '#5a3a26'); for (const z of [-1.5, .98]) { Bk(x + .13, x + .175, Y + .02, Y + 2.1, z, z + .74, '#7a4a2c'); Bk(x + .175, x + .2, Y + .95, Y + 1.15, z < 0 ? z + .08 : z + .62, z < 0 ? z + .12 : z + .66, '#c8ccce', 'taban'); } }

/* ================= 1. kattan 3. kata orta merdiven ================= */
function katlarKur(K) {
  const { Bk, kapla, karo, panel, kol, doseme, dograma, korkuluk, yanKorkuluk, lamba, resim, yazi, F_ } = K, X0 = SX0 + .09, X1 = 9.5, X2 = 10.05, X3 = SX1 - .09, A0 = KOT + 4.5, son = 3 * KOT + 3.11;
  tabelaKur(K, 'MESCİT ↓', .9, .2, 11.5, TAV - .24, SZ + .515, 'z+'); tabelaKur(K, 'KONFERANS SALONU ↑', 1.25, .2, 8.25, KOT + TAV - .24, SZ + .515, 'z+');
  for (const x of [SX0, SX1]) Bk(x - .08, x + .08, A0, son, -8.2, x === SX0 ? SZ : -1.5, IR.ust);
  /* arka duvar: her katta bir sıra pencere */
  let y = A0; for (const k of [2]) { const a = k * KOT + 3.25; Bk(SX0, SX1, y, a + .35, -8.24, -8.1, IR.ust); Bk(SX0, 8.6, a + .35, a + .9, -8.24, -8.1, IR.ust); Bk(11.2, SX1, a + .35, a + .9, -8.24, -8.1, IR.ust); dograma('x', -8.16, 8.6, 11.2, a + .35, a + .9, 3, [1]); y = a + .9; } Bk(SX0, SX1, y, son + .1, -8.24, -8.1, IR.ust); kapla(panel, 1.2, SX0, SX1, -8.1, SZ, son, true, .7, .16); lamba(9.9, -5.4, son);
  for (const k of [2]) {
    const Y = k * KOT; K.kot(Y); kol(X0, X1, 0, -1, []); doseme(X0, X1, 0, -1); Bk(X0, X3, SAHAN - .16, SAHAN, -8.1, SAHZ, IR.mermer); kol(X2, X3, SAHAN, 1, []); doseme(X2, X3, SAHAN, 1); korkuluk(); yanKorkuluk();
    /* merdiven başı: kapalı koridor kapısı */
    Bk(SX0, SX1, -.26, -.012, SZ + .001, -1.5, IR.beyaz); kapla(karo, 1.8, SX0, SX1, SZ, -1.5, 0, false, .42); kapla(panel, 1.2, SX0, SX1, SZ, -1.5, KOT - .27, true, .7, .16); lamba(9.9, -2.4, KOT - .27);
    Bk(SX0, SX1, 0, KOT - .26, -1.5, -1.38, IR.ust); Bk(SX0 + .08, SX1 - .08, .1, 1.42, -1.515, -1.5, IR.alt); Bk(SX0 + .08, SX1 - .08, 0, .1, -1.52, -1.5, IR.supur); for (const x of [SX0 + .08, SX1 - .095]) Bk(x, x + .015, .1, 1.42, SZ, -1.5, IR.alt);
    Bk(8.95, 10.85, 0, 2.18, -1.535, -1.5, '#5a3a26'); for (const x of [9.03, 9.92]) { Bk(x, x + .86, .02, 2.1, -1.56, -1.53, IR.kapi); Bk(x + .3, x + .56, 1.35, 1.75, -1.567, -1.56, '#27405a'); } for (const x of [9.78, 9.98]) Bk(x, x + .04, .95, 1.2, -1.59, -1.56, '#c8ccce', 'taban');
    tabelaKur(K, k + '. KAT', .9, .26, 9.9, 2.42, -1.52, 'z-');
  }
  /* 3. katın merdiven başı: inen kolun üstünde korkuluk */
  K.kot(3 * KOT); Bk(SX0, SX1, -.26, -.012, SZ + .001, -DZ, IR.beyaz); for (let x = X0; x < 9.5; x += .14) Bk(x, x + .025, 0, 1, SZ - .02, SZ + .01, '#2b2f33'); Bk(X0, 9.75, 1, 1.06, SZ - .04, SZ + .03, '#b9a58d'); Bk(9.5, 10.02, 0, .95, SZ - .1, SZ + .3, IR.alt); Bk(9.46, 10.06, .95, 1, SZ - .12, SZ + .34, '#b9a58d'); K.kot(0);
}

/* ================= 3. kat koridoru ve sağ yangın merdiveni (4. kata çıkar) ================= */
/* eğik tutamak */
function tutamak(p, q, renk = '#d5d9db', r = .03) { icG.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(p[0], ICY + p[1], p[2]), new THREE.Vector3(q[0], ICY + q[1], q[2])), 1, r, 8), new THREE.MeshStandardMaterial({ color:renk, roughness:.35 }))); }
/* beyaz demir kanat: menteşesi yerel x = 0'da, eni 1,06 m */
function demirKanat() {
  const g = new THREE.Group(), p = (w, h, d, x, y, z, r) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color:r, roughness:.35, metalness:.25 })); m.position.set(x, y, z); g.add(m); };
  p(1.06, 2.05, .05, .53, 1.045, 0, '#f3f5f5'); for (const [y, h] of [[.55, .7], [1.5, .8]]) { p(.82, h, .062, .53, y, 0, '#e2e6e7'); p(.74, h - .08, .068, .53, y, 0, '#f6f8f8'); } for (const s of [1, -1]) { p(.05, .22, .02, .95, 1.03, s * .045, '#aab0b4'); p(.15, .028, .025, .89, 1.06, s * .085, '#8f969b'); } for (const y of [.3, 1.05, 1.8]) p(.05, .12, .08, .01, y, 0, '#b9bfc2'); return g;
}
/* 3. katta merdivenin önündeki beyaz demir kapı: yarı aralık durur, arkasından merdiven görünür; yaklaşınca tam açılır */
function demirKapi({ Bk }, x, z, kat = 3, ara = .85, acik = 1.62) {
  const g = demirKanat(); g.position.set(x + .53, ICY + kat * KOT, z - .06); g.rotation.y = Math.PI - ara; icG.add(g); icKapilar.push({ g, x, z, y:kat * KOT, kapali:Math.PI - ara, acik:Math.PI - acik });
  for (const s of [-1, 1]) Bk(Math.min(x + s * .53, x + s * .62), Math.max(x + s * .53, x + s * .62), 0, 2.18, z - .11, z + .11, '#dfe4e6'); Bk(x - .62, x + .62, 2.08, 2.18, z - .11, z + .11, '#dfe4e6'); Bk(x - .53, x + .53, 0, .012, z - .11, z + .11, '#b9bfc2');
}
/* iki kapı genişliğinde beyaz demir kapı: sağ kanat kapalıdır, sol kanat yarı açık durur ve yaklaşınca tam açılır (-z yönüne bakana göre). kapali: iki kanat da kapalı */
function demirCift({ Bk }, x, z, kat, kapali = false) {
  for (const s of [-1, 1]) { const g = demirKanat(); g.scale.x = .9; g.position.set(x + s * .96, ICY + kat * KOT, z - .06); g.rotation.y = s < 0 ? (kapali ? 0 : .8) : Math.PI; icG.add(g); if (s < 0 && !kapali) icKapilar.push({ g, x:x - .48, z, y:kat * KOT, kapali:.8, acik:2.95 }); Bk(Math.min(x + s * .96, x + s * 1.06), Math.max(x + s * .96, x + s * 1.06), 0, 2.18, z - .11, z + .11, '#dfe4e6'); }
  Bk(x - 1.06, x + 1.06, 2.08, 2.18, z - .11, z + .11, '#dfe4e6'); Bk(x - .96, x + .96, 0, .012, z - .11, z + .11, '#b9bfc2'); Bk(x - .015, x + .015, .02, 2.07, z - .03, z - .02, '#c3c9cc');
}
/* beyaz güvenlik filesi: p, düzlemdeki köşeler; yan: x sabit (merdiven boyunca), değilse z sabit */
let fileMal = null;
function fileKur(p, x, z, yan) {
  if (!fileMal) { const t = cizim(256, 256, (c, w) => { for (const [k, r, o] of [[7, '#59646c90', 3], [5, '#ffffff', 0]]) { c.strokeStyle = r; c.lineWidth = k; for (let i = 0; i <= 4; i++) { const q = i * 64 + o; c.beginPath(); c.moveTo(q, 0); c.lineTo(q, w); c.moveTo(0, q); c.lineTo(w, q); c.stroke(); } } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.4, 2.4); t.anisotropy = 8; fileMal = new THREE.MeshStandardMaterial({ map:t, transparent:true, alphaTest:.12, side:THREE.DoubleSide, roughness:.7, emissive:'#fff', emissiveMap:t, emissiveIntensity:.25 }); }
  const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(p.map(q => new THREE.Vector2(...q)))), fileMal); if (yan) m.rotation.y = Math.PI / 2; m.position.set(x, ICY, z); m.renderOrder = 2; icG.add(m);
}
/* Sağ yangın merdiveni: eksi 1. kattan 4. kata. İki kolun arasında bel hizasına kadar duvar, üstünde en alttan en üste beyaz file vardır. x > YM.or çıkan, x < YM.or bir üst kata tamamlayan koldur */
function sagKuleKur(K) {
  const { Bk, kapla, karo, panel, lamba, kol, doseme, dograma } = K, A = YM.x0, B = YM.x1, M = YM.or, on = -1.7, a0 = A + .08, a1 = M - .1, b0 = M + .1, b1 = B - .08, alt = -KOT, son = 4 * KOT + 2.95, u0 = -SZ, u1 = -SAHZ, BEL = .95, renk = new THREE.MeshStandardMaterial({ color:'#8b939a', roughness:.6 });
  K.kot(0); for (const x of [A, B]) { Bk(x - .08, x + .08, alt - .2, son, -8.2, SZ, IR.ust); Bk(x - .08, x + .08, alt - .2, 3 * KOT - .02, SZ, on, IR.ust); } Bk(A, B, alt - .2, KOT - .012, on - .1, on, IR.ust); Bk(A, YMK - .98, KOT - .012, KOT + 2.12, on - .1, on, IR.ust); Bk(YMK + .98, B, KOT - .012, KOT + 2.12, on - .1, on, IR.ust); Bk(A, B, KOT + 2.12, 3 * KOT - .26, on - .1, on, IR.ust);      /* 1. katta kapı açıklığı */ Bk(A, B, alt - .2, alt - .012, -8.1, on, IR.beyaz);
  let y = alt - .2; for (const k of [0, 1, 2, 3]) { const a = k * KOT + SAHAN + 1.5, h = .55; Bk(A, B, y, a, -8.24, -8.1, IR.ust); Bk(A, M - 1.1, a, a + h, -8.24, -8.1, IR.ust); Bk(M + 1.1, B, a, a + h, -8.24, -8.1, IR.ust); dograma('x', -8.16, M - 1.1, M + 1.1, a, a + h, 2, [1]); y = a + h; } Bk(A, B, y, son, -8.24, -8.1, IR.ust); kapla(panel, 1.2, A, B, -8.1, SZ, son, true, .7, .16); lamba(-17.25, -5.6, son);
  Bk(A, B, 4 * KOT - .3, 4 * KOT - .012, SZ + .001, SZ + .25, IR.beyaz); Bk(A, B, 3 * KOT + TAV - .12, 4 * KOT - .012, SZ, SZ + .06, IR.beyaz);
  const bel = (p, q) => { const s = new THREE.Shape([[u0, p - .3], [u0, p + BEL], [u1, q + BEL], [u1, q - .3]].map(v => new THREE.Vector2(...v))), m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth:.16, bevelEnabled:false }).rotateY(Math.PI / 2), renk); m.position.set(M - .08, ICY, 0); icG.add(m); };
  for (let k = -1; k <= 3; k++) {
    const Y = k * KOT, S = Y + SAHAN, U = Y + KOT; K.kot(Y);
    if (k < 3) { Bk(A, B, -.24, -.012, SZ, on, IR.beyaz); kapla(karo, 1.8, A, B, SZ, on, 0, false, .42); lamba(-17.25, -2.55, KOT - .25, .42); for (const [x, t] of [[A + .08, .012], [B - .092, .012]]) Bk(x, x + t, .1, 1.42, SZ, on - .1, IR.alt); for (const [p, q] of k === 1 ? [[A + .08, YMK - 1.06], [YMK + 1.06, B - .08]] : [[A + .08, B - .08]]) if (q > p) Bk(p, q, .1, 1.42, on - .112, on - .1, IR.alt); if (k === 1) { demirCift(K, YMK, -DZ, 1); tabelaKur(K, 'SAĞ YANGIN MERDİVENİ', 1.5, .2, YMK, 2.4, -DZ + .1, 'z+'); } else demirCift(K, YMK, on - .04, k, true); tabelaKur(K, k < 0 ? 'EKSİ 1. KAT' : k ? k + '. KAT' : 'ZEMİN KAT', 1, .24, YMK, 2.42, on - .115, 'z-'); }
    kol(b0, b1, 0, -1, []); doseme(b0, b1, 0, -1); Bk(a0, b1, SAHAN - .16, SAHAN, -8.1, SAHZ, IR.mermer); kol(a0, a1, SAHAN, 1, []); doseme(a0, a1, SAHAN, 1);
    bel(Y, S); bel(U, S); tutamak([b1 - .07, Y + BEL, SZ], [b1 - .07, S + BEL, SAHZ]); tutamak([a0 + .07, S + BEL, SAHZ], [a0 + .07, U + BEL, SZ]);
    /* file: çıkan kolun duvarından üstteki kola, oradan da bir üst kata */
    const t = (KOT - BEL - .3) / (2 * SAHAN), ut = u0 + (u1 - u0) * t; fileKur([[u0, Y + BEL], [ut, Y + BEL + SAHAN * t], [u0, U - .3]], M, 0, true);
    if (k < 3) { const v = 1 - (KOT - BEL - .3) / (2 * SAHAN), uv = u0 + (u1 - u0) * v; fileKur([[uv, U + BEL - SAHAN * v], [u1, S + BEL], [u1, S + KOT - .3]], M, 0, true); } else fileKur([[u0, U + BEL], [u1, S + BEL], [u1, son], [u0, son]], M, 0, true);
  }
  /* eksi 1. katta merdiven altı kapalı; 4. katta merdiven boşluğunun başı da bel hizasına kadar duvar, üstü file */
  K.kot(-KOT); Bk(a0, a1, 0, KOT - .3, SZ - .06, SZ, IR.ust); Bk(a0, a1, .1, 1.42, SZ, SZ + .012, IR.alt);
  K.kot(4 * KOT); Bk(M - .08, b1, -.012, BEL, SZ - .08, SZ + .08, '#8b939a'); fileKur([[M, 4 * KOT + BEL], [b1, 4 * KOT + BEL], [b1, son], [M, son]], 0, SZ, false); K.kot(0);
}
/* öğrenci lavabosu: duvardan içeride duran açık kahverengi kapı */
function lavaboKapisi(K, a, b) {
  const { Bk, kapla, karo } = K, on = -DZ + .08, ar = -DZ - .42, m = (a + b) / 2, w = .46;
  kapla(karo, 1.8, a, b, ar, -DZ, .001, false, .42); for (const [p, q] of [[a - .06, a], [b, b + .06]]) Bk(p, q, 0, 2.26, ar, on - .16, IR.ust); Bk(a, b, 2.2, 2.26, ar, on - .16, IR.beyaz); Bk(a - .06, b + .06, 0, 2.26, ar - .06, ar, IR.ust);
  Bk(m - w - .07, m + w + .07, 0, 2.15, ar, ar + .04, '#94683f'); Bk(m - w, m + w, .02, 2.08, ar, ar + .055, '#a97a4e'); for (const [p, q] of [[.18, .92], [1.14, 1.92]]) { Bk(m - w + .12, m + w - .12, p, q, ar, ar + .062, '#976a41'); Bk(m - w + .15, m + w - .15, p + .03, q - .03, ar, ar + .066, '#b08256'); } Bk(m + w - .11, m + w - .07, .94, 1.14, ar + .05, ar + .075, '#c8ccce', 'taban'); Bk(m + w - .21, m + w - .07, 1.05, 1.075, ar + .07, ar + .11, '#c8ccce', 'taban');
  tabelaKur(K, 'ÖĞRENCİ LAVABOSU', 1.05, .18, m, 2.36, on + .012, 'z+');
}
/* Sol yangın merdiveni (kule): 2, 3 ve 4. katlar. Merdiven -z'ye doğru çizilir, tasi() koridorun ucundaki yerine döndürür; yerel x < 0 yukarı çıkan, x > 0 aşağı inen koldur */
function solKuleKur(K) {
  const { Bk, kapla, karo, panel, lamba, kol, doseme, dograma } = K, W = 1.7, on = -1.7, ar = -7.85, bas = 2 * KOT, son = 4 * KOT + 2.95;
  tasi(new THREE.Matrix4().makeRotationY(-Math.PI / 2).setPosition(KULE.x, 0, 0), () => {
    K.kot(0); for (const s of [-1, 1]) { Bk(Math.min(s * W, s * (W + .12)), Math.max(s * W, s * (W + .12)), bas - .2, son, ar, on + .02, IR.ust); Bk(Math.min(s * .56, s * W), Math.max(s * .56, s * W), bas - .2, son, on - .1, on, IR.ust); }
    Bk(-.56, .56, bas - .2, 3 * KOT - .012, on - .1, on, IR.ust); for (const k of [3, 4]) Bk(-.56, .56, k * KOT + 2.12, k === 3 ? 4 * KOT - .012 : son, on - .1, on, IR.ust);
    let y = bas - .2; for (const k of [2, 3]) { const a = k * KOT + SAHAN + 1.5, h = .55; Bk(-W, W, y, a, ar - .12, ar, IR.ust); Bk(-W, -1, a, a + h, ar - .12, ar, IR.ust); Bk(1, W, a, a + h, ar - .12, ar, IR.ust); dograma('x', ar - .06, -1, 1, a, a + h, 2, [1]); y = a + h; } Bk(-W, W, y, son, ar - .12, ar, IR.ust); kapla(panel, 1.2, -W, W, ar, on, son, true, .7, .16); lamba(0, -5.2, son);
    for (const k of [2, 3, 4]) {
      K.kot(k * KOT); Bk(-W, W, -.24, -.012, SZ, on + .1, IR.beyaz); kapla(karo, 1.8, -W, W, SZ, -DZ, 0, false, .42); if (k < 4) lamba(0, -2.55, KOT - .25, .42); else lamba(0, -2.55, son - 4 * KOT, .42);
      for (const s of [-1, 1]) { Bk(Math.min(s * W, s * (W - .012)), Math.max(s * W, s * (W - .012)), .1, 1.42, SZ, on - .1, IR.alt); Bk(Math.min(s * .64, s * W), Math.max(s * .64, s * W), .1, 1.42, on - .112, on - .1, IR.alt); }
      tabelaKur(K, k + '. KAT', .8, .22, 0, 2.42, on - .115, 'z-');
      if (k === 4) break; kol(-1.6, -.1, 0, -1, []); doseme(-1.6, -.1, 0, -1); kol(.1, 1.6, SAHAN, 1, []); doseme(.1, 1.6, SAHAN, 1); Bk(-W, W, SAHAN - .16, SAHAN, ar, SAHZ, IR.mermer); for (const s of [-1, 1]) Bk(s < 0 ? -W : 1.6, s < 0 ? -1.6 : W, SAHAN - .16, SAHAN + .02, SAHZ, SAHZ + .02, IR.mermer);
      const Y = k * KOT; for (const [a, b, p, q] of [[-.1, -1.62, 0, SAHAN], [.1, 1.62, KOT, SAHAN]]) { for (const x of [a, b]) tutamak([x, Y + p + .95, SZ], [x, Y + q + .95, SAHZ]); for (let i = 0; i < 11; i++) { const z = SZ - (i + .5) * BAS_D, h = p ? KOT - i * BAS_H : (i + 1) * BAS_H; Bk(a - .012, a + .012, h, h + .92, z - .012, z + .012, '#8f969b'); } }
    }
    /* en altta inen kolun yeri kapalı, en üstte çıkan kolun yeri korkuluklu */
    K.kot(2 * KOT); Bk(.06, W, 0, KOT - .3, SZ - .06, SZ, IR.ust); Bk(.06, W, .1, 1.42, SZ, SZ + .012, IR.alt); { const g = demirKanat(); g.position.set(-.53, ICY + 2 * KOT, on - .13); icG.add(g); for (const s of [-1, 1]) Bk(s < 0 ? -.62 : .53, s < 0 ? -.53 : .62, 0, 2.18, on - .15, on - .1, '#dfe4e6'); Bk(-.62, .62, 2.08, 2.18, on - .15, on - .1, '#dfe4e6'); }
    K.kot(4 * KOT); for (let x = -W + .06; x < -.1; x += .14) Bk(x, x + .025, 0, 1, SZ - .02, SZ + .01, '#2b2f33'); Bk(-W, -.06, 1, 1.06, SZ - .04, SZ + .03, '#b9a58d');
    K.kot(3 * KOT); tabelaKur(K, '4. KATA ÇIKIŞ ↑', 1, .19, -W + .02, 1.85, -2.7, 'x+'); tabelaKur(K, '2. KATA İNİŞ ↓', 1, .19, W - .02, 1.85, -2.75, 'x-');
    demirKapi(K, 0, -DZ, 3, 1, 2.95); K.kot(4 * KOT); demirKapi(K, 0, -DZ, 4, 1, 2.95); tabelaKur(K, 'SOL YANGIN MERDİVENİ', 1.5, .2, 0, 2.4, -DZ + .1, 'z+'); K.kot(0);
  });
}
/* müzik sınıfının beyaz kapısındaki siyah gölge: şapkalı saksafoncu */
const saksafonCiz = () => cizim(440, 960, c => {
  const S_ = '#0d0e10', yol = (p, w, r = S_) => { c.strokeStyle = r; c.lineWidth = w; c.beginPath(); c.moveTo(...p[0]); for (let i = 1; i < p.length; i++) p[i].length === 2 ? c.lineTo(...p[i]) : p[i].length === 4 ? c.quadraticCurveTo(...p[i]) : c.bezierCurveTo(...p[i]); c.stroke(); }; c.lineCap = c.lineJoin = 'round'; c.fillStyle = S_;
  /* bacaklar ve ayakkabılar */
  yol([[262, 500], [236, 690], [246, 884]], 62); yol([[312, 500], [344, 690], [362, 880]], 62); for (const x of [214, 334]) { c.beginPath(); c.moveTo(x + 62, 930); c.lineTo(x - 26, 930); c.quadraticCurveTo(x - 34, 902, x, 896); c.lineTo(x + 58, 872); c.closePath(); c.fill(); }
  /* ceket */
  c.beginPath(); c.moveTo(238, 232); c.quadraticCurveTo(290, 208, 338, 244); c.quadraticCurveTo(372, 330, 362, 440); c.lineTo(376, 580); c.lineTo(300, 566); c.lineTo(222, 574); c.quadraticCurveTo(238, 420, 214, 300); c.quadraticCurveTo(212, 250, 238, 232); c.fill();
  /* baş ve şapka */
  yol([[272, 236], [260, 190]], 40); c.beginPath(); c.moveTo(208, 118); c.quadraticCurveTo(204, 146, 192, 160); c.quadraticCurveTo(196, 168, 204, 169); c.lineTo(207, 190); c.quadraticCurveTo(214, 208, 244, 204); c.quadraticCurveTo(300, 190, 300, 112); c.closePath(); c.fill(); c.save(); c.translate(250, 104); c.rotate(.1); c.beginPath(); c.ellipse(0, 8, 92, 13, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(-54, 6); c.quadraticCurveTo(-50, -56, -22, -60); c.quadraticCurveTo(2, -46, 26, -62); c.quadraticCurveTo(56, -54, 58, 6); c.fill(); c.restore();
  /* saksafon: ince beyaz çizgi gövdeden ayırır */
  const boru = (w, r) => { yol([[196, 182], [150, 160, 132, 208], [150, 330], [166, 470]], w, r); yol([[166, 470], [168, 566, 84, 556, 82, 470]], w * 1.75, r); }; const kalak = (p, r) => { c.fillStyle = r; c.beginPath(); c.moveTo(60 - p, 476 + p); c.quadraticCurveTo(66, 400, 14 - p, 352 - p); c.lineTo(128 + p, 338 - p); c.quadraticCurveTo(104, 400, 106 + p, 476 + p); c.closePath(); c.fill(); };
  boru(34, '#fbfbf9'); kalak(7, '#fbfbf9'); boru(21, S_); kalak(0, S_); for (const [x, y] of [[128, 270], [134, 330], [142, 392]]) { c.beginPath(); c.arc(x - 14, y, 9, 0, 7); c.fill(); }
  /* kollar */
  for (const [r, w] of [['#fbfbf9', 58], [S_, 44]]) { yol([[318, 276], [306, 420], [190, 432]], w, r); } for (const [r, w] of [['#fbfbf9', 54], [S_, 42]]) yol([[250, 268], [226, 366], [160, 300]], w, r); c.beginPath(); c.moveTo(250, 238); c.lineTo(340, 250); c.lineTo(338, 330); c.lineTo(232, 330); c.fill();
});
/* 1. katın sol ucu: karşıda çay ocağı (bel hizasında ahşap panel, yanında ardına kadar açık tahta kapı); arka duvardaki girintide kadın mescidi ve kadın tuvaleti kapıları */
function birinciUcKur(K) {
  const { Bk, kapla, karo, lamba, duvar, dograma, kapi, levha } = K, x = UC, D0 = -1.3, D1 = -.35, TX = -27.5, ah = '#9a6a3c', ahK = '#7d5229', ahA = '#b98550';
  /* uç duvar: kapının iki yanı, üstte alın; panelin üstü açık */
  Bk(x - .08, x + .08, 0, TAV, -DZ, D0 - .07, IR.ust); Bk(x + .08, x + .095, .1, 1.42, -DZ, D0 - .07, IR.alt); Bk(x - .08, x + .08, 2.2, TAV, D0 - .07, DZ, IR.ust); for (const z of [D0 - .07, D1]) Bk(x - .12, x + .12, 0, 2.2, z, z + .07, ahK); Bk(x - .12, x + .12, 2.12, 2.2, D0 - .07, D1 + .07, ahK);
  /* ahşap panel: dikey lambriler, çerçeve ve servis tezgâhı */
  Bk(x - .05, x + .05, 0, 1, D1 + .07, DZ, ah); for (let z = D1 + .1; z < DZ - .1; z += .14) Bk(x + .05, x + .062, .12, .92, z, z + .115, ahA); Bk(x + .05, x + .075, 0, .1, D1 + .07, DZ, ahK); Bk(x + .05, x + .075, .92, 1, D1 + .07, DZ, ahK); Bk(x - .2, x + .2, 1, 1.05, D1 + .07, DZ, ahK); Bk(x - .06, x + .06, 1.05, 2.2, DZ - .16, DZ - .08, ahK);
  /* ardına kadar açık kapı: çay ocağının içine, duvara dayalı */
  Bk(x - 1.03, x - .1, .02, 2.1, D0 - .05, D0 - .005, '#a8632f'); Bk(x - .96, x - .9, .92, 1.12, D0 - .005, D0 + .02, '#c8ccce', 'taban'); Bk(x - .98, x - .84, 1.03, 1.055, D0 + .01, D0 + .05, '#c8ccce', 'taban'); Bk(x - .66, x - .44, 1.45, 1.66, D0 - .005, D0 + .002, '#27405a'); tabelaKur(K, 'ÇAY OCAĞI', 1.05, .22, x + .09, 2.5, .6, 'x+');
  /* çay ocağının içi */
  kapla(karo, 1.8, TX, x, -DZ, DZ, 0, false, .42); Bk(TX, x - .08, TAV - .1, TAV - .06, -DZ, DZ, '#f1f1ed'); lamba(-24.8, 0, TAV - .1); for (const s of [-1, 1]) Bk(TX, x - .08, 0, TAV, s < 0 ? -DZ - .08 : DZ - .02, s < 0 ? -DZ + .02 : DZ + .08, '#efe9da'); duvar('z', TX, -DZ, DZ, [[-1.1, 1.1, 1.15, 2.4]], { renk:['#efe9da', '#efe9da'] }); dograma('z', TX, -1.1, 1.1, 1.15, 2.4, 3, [1]);
  Bk(-25.9, -23, 0, .86, .95, 1.55, '#e9e4d8'); Bk(-25.95, -22.95, .86, .9, .92, 1.56, '#6d6a66'); for (let q = -25.85; q < -23.1; q += .72) { Bk(q, q + .68, .08, .8, .935, .95, ahA); Bk(q + .56, q + .6, .5, .66, .915, .935, '#c8ccce', 'taban'); } Bk(-25.9, -23, 1.62, 2.25, 1.22, 1.56, '#e9e4d8'); for (let q = -25.88; q < -23.1; q += .72) Bk(q, q + .68, 1.64, 2.23, 1.205, 1.22, ahA);
  /* çay kazanı, demlikler, bardaklar, evye */
  { const m = new THREE.MeshStandardMaterial({ color:'#d3d9dc', roughness:.22, metalness:.55 }), s = (a, b, h, X, y, z, r = m) => { const q = new THREE.Mesh(new THREE.CylinderGeometry(a, b, h, 24), r); q.position.set(X, ICY + KOT + y, z); icG.add(q); }, kirmizi = new THREE.MeshStandardMaterial({ color:'#8e1f1c', roughness:.25, transparent:true, opacity:.85 }), byz = new THREE.MeshStandardMaterial({ color:'#f6f6f2', roughness:.4 });
    s(.2, .22, .5, -24.1, 1.16, 1.26); s(.205, .205, .05, -24.1, 1.43, 1.26); s(.1, .13, .17, -24.1, 1.54, 1.26, byz); s(.05, .05, .03, -24.1, 1.64, 1.26); s(.11, .14, .18, -24.55, 1, 1.2, byz); s(.11, .14, .18, -24.88, 1, 1.24, byz); Bk(-24.12, -24.08, 1.02, 1.06, .98, 1.08, '#22262a');
    for (let i = 0; i < 6; i++) { const X = x + (i % 2 ? .07 : -.07), z = .32 + i * .16; s(.05, .05, .008, X, 1.056, z, byz); s(.03, .022, .075, X, 1.098, z, kirmizi); } s(.17, .17, .012, x, 1.056, 1.32); Bk(-25.75, -25.2, .9, .905, 1.03, 1.45, '#8d9498'); Bk(-25.5, -25.46, .9, 1.16, 1.44, 1.48, '#c8ccce', 'taban'); Bk(-25.5, -25.46, 1.13, 1.16, 1.25, 1.48, '#c8ccce', 'taban'); }
  Bk(TX + .1, TX + .75, 0, 1.75, -1.5, -.85, '#eef1f2'); Bk(TX + .75, TX + .765, .02, .62, -1.48, -.87, '#dfe4e6'); Bk(TX + .75, TX + .765, .66, 1.73, -1.48, -.87, '#dfe4e6'); Bk(TX + .765, TX + .8, .85, 1.25, -.93, -.9, '#9aa2a7');
  /* girinti: karşısında (öğretmenler odasına bakan duvarda) kadın tuvaleti, ona dik duvarda kadın mescidi */
  kapla(karo, 1.8, KT0, KT1, KTZ, -DZ, .001, false, .42); Bk(KT0 - .1, KT1 + .1, 2.6, 2.66, KTZ, -DZ, '#f1f1ed'); lamba((KT0 + KT1) / 2, -2.25, 2.6, .3); duvar('z', KT0 - .08, KTZ - .08, -DZ - .08, [], { h:2.62 }); duvar('z', KT1 + .08, KTZ - .08, -DZ - .08, [], { h:2.62 }); duvar('x', KTZ, KT0, KT1, [], { h:2.62 });
  kapi('x', KTZ, -20.95, 1); kapi('z', KT0 - .08, -2.76, 1);
  K.resim(K.yazi(560, 130, (c, w, h) => { c.fillStyle = '#1f63b5'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 5; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#fff'; K.F_(c, 62); c.fillText('KADIN MESCİDİ', w / 2, h / 2 + 4, w - 50); }), .78, .18, KT0 + .012, 2.29, -2.285, 'x+', { isik:.3 });
}
function ucKatKur(K) {
  const { Bk, resim, kapla, karo, panel, lamba, duvar, kapi, levha, dograma, kol, doseme, cikis } = K, x0 = -27.6, x1 = 19.6, Y = 3 * KOT, A = YM.x0, B = YM.x1, on = DZ - .09, LV0 = -20.95, LV1 = -19.85, LS0 = 17.3, LS1 = 18.4;
  K.kot(Y); for (const [a, b, c, d] of [[x0, x1, -DZ, DZ], [SX0, SX1, SZ, -DZ], [A, B, SZ, -DZ]]) kapla(karo, 1.8, a, b, c, d, 0, false, .42);
  for (const [a, b, c, d] of [[x0, x1, -DZ, DZ], [SX0, SX1, SZ, -DZ], [A, B, SZ, -DZ]]) kapla(panel, 1.2, a, b, c, d, TAV - .12, true, .7, .16);
  for (const x of [-25, -21, -17.2, -13, -9, -5, -1, 3, 7, 11.4, 15, 18]) lamba(x, 0); lamba(9.9, -2.5); lamba(-17.25, -2.5);
  for (const x of [-20, -14.6, -9.6, -3, 4.6, 12.98]) Bk(x - .12, x + .12, TAV - .36, TAV, -DZ, DZ, IR.beyaz); for (const [a, b] of [[SX0, SX1], [A, B]]) Bk(a, b, TAV - .4, TAV, -DZ - .12, -DZ + .12, IR.beyaz);
  duvar('x', DZ, x0, x1, [[YMK - .475, YMK + .475, 0, 2.08]]); duvar('x', -DZ, x0, A, [[-26.6, -25.65, 0, 2.08], [LV0, LV1, 0, 2.2]]); duvar('x', -DZ, A, B, [[YMK - 1, YMK + 1, 0, 2.12]]); demirCift(K, YMK, -DZ, 3); lavaboKapisi(K, LV0, LV1); duvar('x', -DZ, B, SX0); duvar('x', -DZ, SX1, x1, [[LS0, LS1, 0, 2.2]]); lavaboKapisi(K, LS0, LS1); for (const x of [SX0, SX1, A, B]) duvar('z', x, SZ, -DZ);
  duvar('z', x0, -DZ, DZ, [[-1.05, 1.05, .95, 2.55]]); dograma('z', x0, -1.05, 1.05, .95, 2.55, 2, [.42, 1]); duvar('z', x1, -DZ, DZ, [[-.56, .56, 0, 2.12]]); resim(cikis, .46, .19, x1 - .1, 2.34, 0, 'x-', { isik:1 }); tabelaKur(K, 'SOL YANGIN MERDİVENİ', 1.5, .2, x1 - .1, 2.62, 0, 'x-');
  /* sınıf kapıları: yerleri tahliye planından */
  for (const [x, t] of [[13.45, 'SINIF'], [10.8, 'MÜZİK|SINIFI'], [4.6, 'SINIF'], [-2.4, 'SINIF'], [-8.25, 'SINIF']]) { const mz = t.startsWith('MÜZİK'); kapi('x', DZ, x, -1, mz ? { renk:'#fbfbf9', cam:false } : {}); if (mz) resim(saksafonCiz(), .82, 1.79, x + .475, 1.02, DZ - .131, 'z-', { seffaf:true, isik:0 }); levha(t, x + 1.28, 1.95, on, 'z-', t.length > 6 ? .42 : .3, .2); }
  for (const [x, t] of [[13.8, 'MÜDÜR|YARDIMCISI'], [5.3, 'SINIF'], [-5.8, 'SINIF']]) { kapi('x', -DZ, x, 1); levha(t, x + 1.32, 1.95, -on, 'z+', t.length > 6 ? .46 : .3, .2); }
  tabelaKur(K, '3. KAT', .9, .24, 9.9, TAV - .22, -DZ + .13, 'z+'); tabelaKur(K, 'KONFERANS SALONU ↑', 1.9, .26, YMK, 2.62, -DZ + .1, 'z+'); for (const x of [-12.5, 1]) for (const [d, y] of [[.012, 'x+'], [-.012, 'x-']]) resim(cikis, .46, .19, x + d, 2.5, 0, y, { isik:1 });
  tabelaKur(K, 'SAĞ YANGIN MERDİVENİ', 1.5, .2, YMK, 2.33, -DZ + .1, 'z+');

  K.kot(KOT); birinciUcKur(K); K.kot(0); sagKuleKur(K); solKuleKur(K);
}

/* ================= 4. kat: merdiven başı, beyaz demir kapı, toplanma yeri, iki merdiven, iki yürüyüş yolu ================= */
function ustKatKur(K) {
  const { Bk, resim, yazi, F_, kapla, karo, panel, lamba, duvar, dograma, cikis } = K, A = YM.x0, B = YM.x1, G = SALON.CX - SALON.x1, W = 2.95, HT = EGIM + 2.7, SU = 19.6, X = -14.95, KX4 = -18.4, D = 8.15, P0 = 6.5, P1 = -5, R1 = 17.5;
  K.kot(ENUST);
  for (const [a, b, c, d] of [[A, X, SZ, 1.1], [X, G, -D, D], [G, SU, P0, D], [G, SU, -D, P1], [R1, SU, P1, P0]]) kapla(karo, 1.8, a, b, c, d, 0, false, .42);
  for (const [a, b, c, d] of [[A, X, SZ, 1.1], [G, SU, P0, D], [G, SU, -D, P1], [R1, SU, P1, P0]]) kapla(panel, 1.2, a, b, c, d, W, true, .7, .16); kapla(panel, 1.2, X, G, -D, D, HT, true, .7, .16);
  Bk(A, X, -.26, -.012, SZ, 1.1, IR.beyaz); lamba(-17.2, -2.6, W, .45); lamba(-17.2, -.2, W); for (const x of [-12.8, -8.4]) for (const z of [-5.6, .5, 6]) lamba(x, z, HT); for (const x of [-3, 1.5, 6, 10.5, 15]) { lamba(x, 7.3, W); lamba(x, -6.5, W); } lamba(18.5, .7, W);
  /* merdiven başı */
  duvar('z', A, SZ, 1.1, [], { h:W }); duvar('x', 1.18, A, X, [], { h:W }); /* birkaç adımlık düzlük, sonra tam karşıda iki kapı genişliğinde beyaz demir kapı */ duvar('x', -DZ, A, X, [[KX4 - 1, KX4 + 1, 0, 2.12]], { h:W }); tasi(new THREE.Matrix4().makeRotationY(Math.PI), () => demirCift(K, -KX4, DZ, 4)); tabelaKur(K, 'TOPLANMA YERİ VE KONFERANS SALONU', 1.9, .2, KX4, 2.4, -DZ - .1, 'z-'); tabelaKur(K, 'SAĞ YANGIN MERDİVENİ', 1.5, .2, KX4, 2.4, -DZ + .1, 'z+');
  /* dış duvarlar ve pencereler */
  duvar('z', X, -D, D, [[-DZ + .08, 1.1, 0, 2.75]], { h:HT });
  const PN = [[-13.6, -11.6], [-9.2, -7.2], [-3.7, -1.5], [1.5, 3.7], [6.7, 8.9], [14.3, 16.5]]; for (const s of [1, -1]) { const P = PN.map((p, i) => i < 2 ? [...p, 4.28, 4.82] : [...p, 2.12, 2.66]);      /* bütün pencereler tavana yakın, dar ve alçaktır; toplanma yerinin tavanı daha yüksektir */ duvar('x', s * D, X, SU, P, { h:HT }); P.forEach(p => dograma('x', s * D, ...p, 2, [1])); }
  duvar('z', SU, -D, D, [[-.56, .56, 0, 2.12]], { h:W });      /* sahne arkasından sol yangın merdivenine açılan kapı (solKuleKur) */
  /* yürüyüş yollarını salondan ayıran duvarlar; perdeli geçitlerin boşluğu */
  for (const z of [P0, P1]) duvar('x', z, G - .1, R1, [[13.92, 14.88, 0, 2.2]], { h:W }); duvar('z', R1, P1, P0, [], { h:W }); for (const [a, b] of [[P0 - .12, D], [-D, P1 + .12]]) Bk(G - .1, G + .1, W, HT, a, b, IR.ust);
  for (const [z, s] of [[P0, 1], [P1, -1]]) { for (const x of [13.85, 14.88]) Bk(x, x + .07, 0, 2.27, z - .11, z + .11, '#5a3a26'); Bk(13.85, 14.95, 2.2, 2.27, z - .11, z + .11, '#5a3a26'); tabelaKur(K, 'SAHNE ÖNÜ GİRİŞ', 1.1, .17, 14.4, 2.45, z + s * .1, s > 0 ? 'z+' : 'z-'); tabelaKur(K, s > 0 ? 'SAĞ YÜRÜYÜŞ YOLU' : 'SOL YÜRÜYÜŞ YOLU', 1.3, .2, G - .115, 2.68 + .22, s > 0 ? 7.3 : -6.5, 'x-'); }
  resim(cikis, .46, .19, X + .1, 2.88, -.25, 'x+', { isik:1 }); for (const z of [7.3, -6.5]) for (const [d, y] of [[.012, 'x+'], [-.012, 'x-']]) resim(cikis, .46, .19, 4 + d, 2.6, z, y, { isik:1 });

  /* Salona çıkan sağ ve sol merdiven: ortadan yanlara doğru yükselir, son basamakları duvarın içinde kalır; korkuluğu ve tutamağı yoktur. Üstte kapısız bir açıklıktan salonun arka köşesine geçilir */
  const n = 14, h = EGIM / n, d = (GM.b - GM.a) / n, q0 = G - 1.4, q1 = G - .1, on = G - 1.55, CZ = SALON.CZ, son = 5.75, yk = EGIM * (GM.duvar - GM.a) / (GM.b - GM.a);
  for (const s of [1, -1]) {
    const Z = (x0, x1, y0, y1, a, b, r, m) => Bk(x0, x1, y0, y1, Math.min(CZ + s * a, CZ + s * b), Math.max(CZ + s * a, CZ + s * b), r, m);
    for (let i = 0; i < n; i++) { const a = GM.a + i * d; Z(q0, q1, 0, (i + 1) * h - .03, a, a + d, '#d9d2c4'); Z(q0 - .02, q1, (i + 1) * h - .03, (i + 1) * h, a - .02, a + d, IR.mermer); Z(q0 + .05, q1 - .05, (i + 1) * h, (i + 1) * h + .004, a + .02, a + .055, '#3c3a38'); }
    Z(q0, q1, 0, EGIM, GM.b, son, IR.mermer); Z(on, G, 0, HT, son - .02, son + .1, IR.ust);
    /* ön duvar: boşluksuz; merdivenin son basamakları bunun arkasında kalır */
    Z(on, q0, 0, HT, GM.duvar, son, IR.ust); Z(on - .012, on, .1, 1.42, GM.duvar, son, IR.alt); Z(on - .02, on, 0, .1, GM.duvar, son, IR.supur); Z(q0, q1, yk + 2.25, HT, GM.duvar, GM.duvar + .12, IR.ust);
    lamba(G - .75, CZ + s * 5, HT, .4); tabelaKur(K, 'SALON GİRİŞİ', 1.1, .2, on - .02, 1.85, CZ + s * 4.35, 'x-');
  }
  resim(yazi(1400, 260, (c, w, q) => { c.fillStyle = '#7c1628'; c.fillRect(0, 0, w, q); c.strokeStyle = '#e7cf8e'; c.lineWidth = 8; c.strokeRect(12, 12, w - 24, q - 24); c.fillStyle = '#fff'; F_(c, 120); c.fillText('KONFERANS SALONU', w / 2, q / 2 + 6, w - 90); }), 3.6, .67, G - .125, 3.1, .75, 'x-', { isik:.35 });
  tabelaKur(K, 'TOPLANMA YERİ', 1.7, .3, X + .1, 2.62, 3.6, 'x+');
  K.kot(0);
}

/* ================= Mescit ================= */
/* Halı: her saf 1,2 m; kemerin ucu kıbleyi gösterir. Okuldaki halının fotoğrafı gelince bu desen değişir. */
function haliDokusu() {
  const t = cizim(512, 1024, (c, w, h) => {
    c.fillStyle = '#7a1525'; c.fillRect(0, 0, w, h); const kemer = (p, r) => { c.beginPath(); c.moveTo(p, h - 96); c.lineTo(p, 330 + p * .5); c.bezierCurveTo(p, 210, w * .36, 200, w / 2, 96 + p * .9); c.bezierCurveTo(w * .64, 200, w - p, 210, w - p, 330 + p * .5); c.lineTo(w - p, h - 96); c.closePath(); c.fillStyle = r; c.fill(); };
    kemer(34, '#d9b45c'); kemer(46, '#8f1d2f'); kemer(66, '#d9b45c'); kemer(71, '#6a101f');
    const cic = (x, y, r, a) => { c.save(); c.translate(x, y); for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.fillStyle = i % 2 ? a : '#e7cf8e'; c.beginPath(); c.ellipse(0, -r * .58, r * .2, r * .42, 0, 0, 7); c.fill(); } c.fillStyle = '#2f4a63'; c.beginPath(); c.arc(0, 0, r * .22, 0, 7); c.fill(); c.restore(); };
    cic(w / 2, 560, 92, '#b8863a'); cic(w / 2, 330, 44, '#b8863a'); cic(w / 2, 790, 50, '#b8863a'); for (const x of [30, w - 30]) cic(x, 190, 30, '#b8863a'); c.strokeStyle = '#d9b45c'; c.lineWidth = 5; for (const s of [-1, 1]) { c.beginPath(); c.moveTo(w / 2, 660); c.bezierCurveTo(w / 2 + s * 130, 690, w / 2 + s * 130, 460, w / 2 + s * 62, 430); c.stroke(); }
    /* safları ayıran bordür */
    c.fillStyle = '#2f4a63'; c.fillRect(0, h - 78, w, 78); c.fillStyle = '#d9b45c'; c.fillRect(0, h - 82, w, 7); c.fillRect(0, h - 9, w, 9); for (let i = 0; i < 8; i++) { const x = 32 + i * 64; c.fillStyle = i % 2 ? '#e7cf8e' : '#b8434f'; c.beginPath(); c.moveTo(x, h - 68); c.lineTo(x + 22, h - 43); c.lineTo(x, h - 18); c.lineTo(x - 22, h - 43); c.fill(); }
    for (let i = 0; i < 16000; i++) { c.fillStyle = i % 2 ? '#00000014' : '#ffffff0c'; c.fillRect(rnd() * w, rnd() * h, 2, 3); }
  }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
}
function mescitKur(K) {
  const { Bk, resim, yazi, F_, kapla, panel, kol, doseme, lamba } = K, Y = -KOT, T = -.3, X0 = SX0 + .09, X1 = 9.5, x0 = -3.7, x1 = 6.4, z0 = -7.6, z1 = 3.5, beyaz = '#f6f4ee', krem = '#ece5d6';
  const M = (r, o = {}) => new THREE.MeshStandardMaterial({ color:r, roughness:.6, ...o }), ekle = (g, m, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(g, m); q.position.set(x, ICY + y, z); icG.add(q); return q; };
  /* inen merdiven */
  kol(X0, X1, Y, -1, []); doseme(X0, X1, 0, -1); Bk(X0, 10.05, -SAHAN - .1, -SAHAN, -8.1, SAHZ, '#a99886'); Bk(SX0, SX1, Y, -1.8, -8.24, -8.1, IR.ust); Bk(SX0 - .1, SX0 + .08, Y, -.02, -8.1, SZ, IR.ust); Bk(SX1 - .09, SX1 + .09, Y, -1.8, -8.1, SZ, IR.ust); Bk(SX1 - .09, SX1 + .08, Y, -.02, SZ, 1.6, IR.ust); Bk(9.52, 10.03, Y, -.06, SAHZ, SZ, IR.ust); Bk(9.52, SX1 - .07, Y, -.3, SZ - .06, SZ, IR.ust); Bk(x1, X0, Y, -.02, SZ - .1, SZ, IR.ust); Bk(x1, SX1, T, -.02, SZ - .02, SZ + .1, IR.beyaz); Bk(9.52, SX1 - .1, Y + .1, Y + 1.42, SZ, SZ + .015, IR.alt);
  for (let i = 0; i < 11; i++) { const z = SZ - i * BAS_D; Bk(10.1, SX1 - .14, -(i + 1) * BAS_H, -(i + 1) * BAS_H + .004, z - BAS_D + .03, z - BAS_D + .06, '#3c3a38'); }
  onOdaKur(K, Y, T, 'MESCİT'); ciftKapi(Bk, x1, Y);
  /* ayakkabılık */
  Bk(12.35, 12.78, Y, Y + 1.5, -2.4, .8, '#b98a5a'); for (let i = 0; i < 4; i++) for (let j = 0; j < 6; j++) { const a = Y + .08 + i * .35, b = -2.34 + j * .52; Bk(12.33, 12.36, a, a + .3, b, b + .47, '#5e4128'); if ((i * 5 + j * 3) % 4) for (const s of [0, .15]) Bk(12.3, 12.345, a + .01, a + .11, b + .1 + s, b + .21 + s, ['#22262b', '#6b4a32', '#31506e', '#e6e4de'][(i + j) % 4]); }
  /* duvarlar: altı ahşap lambri, üstü krem */
  const dv = (a, b, c, d, e, f) => Bk(a, b, c, d, e, f, krem); dv(x0 - .15, x0, Y, T, z0, z1); dv(x0, x1, Y, T, z1, z1 + .15); for (const [a, b, c, d] of [[z0, -.7, Y, T], [.9, z1, Y, T], [-.7, .9, Y + 2.12, T]]) dv(x1 - .1, x1 + .1, c, d, a, b);
  const PA = 5.2, PB = 6.05, PC = Y + 1.95, PD = Y + 2.75; dv(x0, PA, Y, T, z0 - .3, z0); dv(PB, x1, Y, T, z0 - .3, z0); dv(PA, PB, Y, PC, z0 - .3, z0); dv(PA, PB, PD, T, z0 - .3, z0);
  const lam = (eks, s, a, b, y) => { for (let t = a; t < b - .02; t += .16) { const u = Math.min(b, t + .15); eks === 'x' ? Bk(t, u, Y, Y + 1.05, Math.min(s, s + y * .025), Math.max(s, s + y * .025), '#a87445') : Bk(Math.min(s, s + y * .025), Math.max(s, s + y * .025), Y, Y + 1.05, t, u, '#a87445'); } eks === 'x' ? Bk(a, b, Y + 1.05, Y + 1.11, Math.min(s, s + y * .045), Math.max(s, s + y * .045), '#7d5230') : Bk(Math.min(s, s + y * .045), Math.max(s, s + y * .045), Y + 1.05, Y + 1.11, a, b, '#7d5230'); };
  lam('x', z0, x0, .16, 1); lam('x', z0, 2.46, 5.04, 1); lam('x', z1, x0, x1 - .1, -1); lam('z', x0, z0, z1, 1); lam('z', x1 - .1, z0, -.8, -1); lam('z', x1 - .1, 1, z1, -1);
  ekle(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(Math.PI / 2), M('#fbfaf5', { roughness:.9, emissive:'#fbfaf5', emissiveIntensity:.12 }), (x0 + x1) / 2, T, (z0 + z1) / 2); for (const x of [-1.4, 3.8]) for (const z of [-5, -.2]) lamba(x, z, T);
  /* halı */
  { const t = haliDokusu(), g = new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2); t.repeat.set((x1 - x0) / .62, (z1 - z0) / 1.2); t.offset.set(-(1.3 - x0) / .62 + .5, 0); ekle(g, new THREE.MeshStandardMaterial({ map:t, roughness:1 }), (x0 + x1) / 2, Y + .012, (z0 + z1) / 2); Bk(x1 - .12, x1 + .12, Y, Y + .014, -.7, .9, '#5a3a26'); }

  /* ---- Mihrap: beyaz, kıble duvarının ortasında ---- */
  { const mx = 1.3, dr = .34, s = new THREE.Shape([[-1.15, 0], [1.15, 0], [1.15, 2.55], [.8, 2.7], [0, 2.95], [-.8, 2.7], [-1.15, 2.55]].map(p => new THREE.Vector2(...p))), d = new THREE.Path(); d.moveTo(-.55, 0); d.lineTo(-.55, 1.45); d.bezierCurveTo(-.55, 1.85, -.25, 2, 0, 2.2); d.bezierCurveTo(.25, 2, .55, 1.85, .55, 1.45); d.lineTo(.55, 0); s.holes.push(d);
    ekle(new THREE.ExtrudeGeometry(s, { depth:dr, bevelEnabled:true, bevelSize:.02, bevelThickness:.02, bevelSegments:2, curveSegments:16 }), M(beyaz, { roughness:.45 }), mx, Y, z0);
    const yk = new THREE.Mesh(new THREE.CylinderGeometry(.56, .56, 2.3, 32, 1, true, Math.PI / 2, Math.PI), M('#e9e6dc', { side:THREE.DoubleSide, roughness:.55 })); yk.position.set(mx, ICY + Y + 1.15, z0 + dr - .02); yk.scale.z = .55; icG.add(yk);
    const altin = '#c9a24a'; for (const a of [-1, 1]) { Bk(mx + a * .72 - .05, mx + a * .72 + .05, Y + .15, Y + 1.75, z0 + dr + .02, z0 + dr + .07, beyaz); Bk(mx + a * .72 - .075, mx + a * .72 + .075, Y + 1.75, Y + 1.83, z0 + dr + .02, z0 + dr + .09, altin); Bk(mx + a * .72 - .075, mx + a * .72 + .075, Y + .08, Y + .15, z0 + dr + .02, z0 + dr + .09, altin); }
    Bk(mx - 1.1, mx + 1.1, Y + 2.46, Y + 2.49, z0 + dr + .02, z0 + dr + .035, altin); resim(yazi(700, 130, (c, w, h) => { c.fillStyle = '#1f5a46'; c.fillRect(0, 0, w, h); c.strokeStyle = altin; c.lineWidth = 7; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#f0dc9c'; F_(c, 74); c.fillText('KIBLE', w / 2, h / 2 + 5); for (const x of [120, w - 120]) { c.beginPath(); for (let i = 0; i < 16; i++) { const r = i % 2 ? 17 : 34, a = i * Math.PI / 8; c.lineTo(x + r * Math.cos(a), h / 2 + r * Math.sin(a)); } c.fill(); } }), 1.05, .195, mx, Y + 2.335, z0 + dr + .026, 'z+', { isik:.2 });
    /* seccade ve iki yanda şamdan yerine sade rahle */
    Bk(mx - .4, mx + .4, Y + .014, Y + .03, z0 + .5, z0 + 1.65, '#1f5a46'); Bk(mx - .34, mx + .34, Y + .03, Y + .034, z0 + .56, z0 + 1.59, '#2c7a5f'); Bk(mx - .3, mx + .3, Y + .034, Y + .037, z0 + .6, z0 + 1.55, '#1f5a46'); }

  /* ---- Minber: sağ köşede, pencerenin altında küçük beyaz merdiven ---- */
  { const a = 5.05, b = 5.98, n = 5, h = .24, dz = .3, on = z0 + 1 + n * dz; for (let i = 0; i < n; i++) { Bk(a + .08, b - .08, Y, Y + (i + 1) * h, on - (i + 1) * dz, on - i * dz, i % 2 ? '#efece3' : beyaz); Bk(a + .16, b - .16, Y + (i + 1) * h, Y + (i + 1) * h + .012, on - (i + 1) * dz + .02, on - i * dz - .02, '#8f1d2f'); }
    const P = n * h; Bk(a + .08, b - .08, Y, Y + P, z0, z0 + 1, beyaz); Bk(a + .16, b - .16, Y + P, Y + P + .012, z0 + .05, z0 + 1, '#8f1d2f');
    /* yan yüzler ve korkuluk */
    const s = new THREE.Shape([[-on, 0], [-on, .72], [-(z0 + 1), P + .72], [-z0, P + .72], [-z0, 0]].map(p => new THREE.Vector2(...p))), k = new THREE.Path([[-on + .22, .14], [-(z0 + 1) - .02, .14], [-(z0 + 1) - .02, P - .2]].map(p => new THREE.Vector2(...p))); s.holes.push(k);
    for (const x of [a, b - .08]) { const m = ekle(new THREE.ExtrudeGeometry(s, { depth:.08, bevelEnabled:false }).rotateY(Math.PI / 2), M(beyaz, { roughness:.45 }), x, Y, 0); m.name = 'minber'; const e = new THREE.Mesh(new THREE.BoxGeometry(.05, .04, Math.hypot(n * dz, P)), M('#c9a24a')); e.position.set(x + .04, ICY + Y + .74 + P / 2, (on + z0 + 1) / 2); e.rotation.x = Math.atan2(P, n * dz); icG.add(e); Bk(x + .015, x + .065, Y + P + .72, Y + P + .76, z0, z0 + 1, '#c9a24a'); }
    /* girişte iki dikme ve kemer */
    for (const x of [a, b - .08]) { Bk(x - .01, x + .09, Y, Y + 1.95, on - .02, on + .08, beyaz); Bk(x - .025, x + .105, Y + 1.95, Y + 2.02, on - .035, on + .095, '#c9a24a'); } Bk(a - .02, b + .02, Y + 2.02, Y + 2.28, on - .01, on + .07, beyaz); Bk(a - .05, b + .05, Y + 2.28, Y + 2.33, on - .03, on + .09, '#c9a24a');
    /* mikrofon */
    Bk(b - .3, b - .28, Y + P, Y + P + 1.15, z0 + .82, z0 + .84, '#22262b'); Bk(b - .32, b - .26, Y + P + 1.15, Y + P + 1.25, z0 + .8, z0 + .86, '#22262b'); }
  /* pencere */
  Bk(PA, PB, PC - .04, PC, z0 - .3, z0 + .04, beyaz); for (const x of [PA, (PA + PB) / 2 - .02, PB - .04]) Bk(x, x + .04, PC, PD, z0 - .22, z0 - .17, beyaz); for (const y of [PC, (PC + PD) / 2 - .02, PD - .04]) Bk(PA, PB, y, y + .04, z0 - .22, z0 - .17, beyaz);
  /* güneş: pencereden giren huzme, halıya düşen ışık */
  { const g = mescitGunes = new THREE.Group(), ad = o => new THREE.MeshBasicMaterial({ color:'#ffe3a3', transparent:true, opacity:o, blending:THREE.AdditiveBlending, depthWrite:false, side:THREE.DoubleSide, fog:false }), W = [[PA, PC], [PB, PC], [PB, PD], [PA, PD]].map(p => new THREE.Vector3(p[0], ICY + p[1], z0 - .1)), d = new THREE.Vector3(-.72, -.95, 1.15), Fz = q => { const k = (ICY + Y + .02 - q.y) / d.y; return q.clone().addScaledVector(d, k); }, U = W.map(Fz), dort = (a, b, c, e, m) => { const h = new THREE.BufferGeometry(); h.setAttribute('position', new THREE.Float32BufferAttribute([a, b, c, a, c, e].flatMap(v => v.toArray()), 3)); const q = new THREE.Mesh(h, m); q.renderOrder = 6; g.add(q); };
    const H = ad(.075); for (let i = 0; i < 4; i++) dort(W[i], W[(i + 1) % 4], U[(i + 1) % 4], U[i], H); const orta = (a, b, t) => a.clone().lerp(b, t); for (const t of [.33, .66]) dort(orta(W[0], W[1], t), orta(W[3], W[2], t), orta(U[3], U[2], t), orta(U[0], U[1], t), ad(.05));
    const Z = ad(.34); for (const [a0, a1] of [[.04, .47], [.53, .96]]) for (const [b0, b1] of [[.04, .47], [.53, .96]]) { const nk = (a, b) => orta(orta(U[0], U[1], a), orta(U[3], U[2], a), b).add(new THREE.Vector3(0, .012, 0)); dort(nk(a0, b0), nk(a1, b0), nk(a1, b1), nk(a0, b1), Z); }
    const cam = new THREE.Mesh(new THREE.PlaneGeometry(PB - PA, PD - PC), new THREE.MeshBasicMaterial({ color:'#fff3cf', fog:false })); cam.position.set((PA + PB) / 2, ICY + (PC + PD) / 2, z0 - .26); g.add(cam); icG.add(g); }

  /* rahleler, kitaplık, tesbih askısı, avize */
  for (const [x, z] of [[-2.2, -5.9], [-1.4, -5.9]]) { for (const s of [-1, 1]) { const m = ekle(new THREE.BoxGeometry(.36, .025, .34), M('#8d5a34'), x, Y + .3, z + s * .11); m.rotation.x = s * .5; } for (const a of [-.15, .15]) Bk(x + a - .02, x + a + .02, Y + .01, Y + .27, z - .12, z + .12, '#7a4a2c'); Bk(x - .14, x + .14, Y + .325, Y + .35, z - .1, z + .1, '#1f5a46'); }
  Bk(x0 + .03, x0 + .33, Y, Y + 1.55, -3, .2, '#9b6a3f'); for (let i = 0; i < 4; i++) { Bk(x0 + .3, x0 + .335, Y + .08 + i * .37, Y + .4 + i * .37, -2.96, .16, '#4a2f1c'); for (let z = -2.9; z < .05; z += .075) { const r = rnd(); if (r > .12) Bk(x0 + .31, x0 + .35, Y + .08 + i * .37, Y + .29 + i * .37 + r * .06, z, z + .066, ['#1f5a46', '#7a1525', '#2f4a63', '#b8863a', '#efe9da'][Math.floor(r * 5)]); } }
  { const m = M('#c9a24a', { metalness:.6, roughness:.35 }), h = ekle(new THREE.TorusGeometry(.8, .025, 8, 40).rotateX(Math.PI / 2), m, 1.3, T - .62, -2.3); h.name = 'avize'; ekle(new THREE.CylinderGeometry(.012, .012, .6, 6), m, 1.3, T - .3, -2.3); for (let i = 0; i < 10; i++) { const a = i * .6283; ekle(new THREE.SphereGeometry(.06, 12, 10), new THREE.MeshBasicMaterial({ color:'#fff1cc' }), 1.3 + Math.cos(a) * .8, T - .55, -2.3 + Math.sin(a) * .8); } for (let i = 0; i < 4; i++) { const a = i * 1.5708, e = new THREE.LineCurve3(new THREE.Vector3(1.3, ICY + T - .05, -2.3), new THREE.Vector3(1.3 + Math.cos(a) * .8, ICY + T - .62, -2.3 + Math.sin(a) * .8)); icG.add(new THREE.Mesh(new THREE.TubeGeometry(e, 1, .008, 5), m)); } }
  resim(yazi(300, 300, (c) => { c.beginPath(); c.arc(150, 150, 144, 0, 7); c.fillStyle = '#7d5230'; c.fill(); c.beginPath(); c.arc(150, 150, 122, 0, 7); c.fillStyle = '#fff'; c.fill(); c.fillStyle = '#22262b'; F_(c, 28); for (let i = 1; i < 13; i++) { const a = i / 12 * 6.283 - 1.571; c.fillText(i, 150 + Math.cos(a) * 98, 152 + Math.sin(a) * 98); } c.lineWidth = 8; c.lineCap = 'round'; for (const [a, l] of [[-.6, 58], [.55, 84]]) { c.beginPath(); c.moveTo(150, 150); c.lineTo(150 + Math.cos(a) * l, 150 + Math.sin(a) * l); c.stroke(); } }), .42, .42, 3.55, Y + 2.3, z0 + .012, 'z+', { seffaf:true });
}
