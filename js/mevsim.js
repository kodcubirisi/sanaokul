/* Kış ve yağmur: mont, bot, bere, atkı ve şemsiyeler; kartopu, buzda kayma, kardan adam; şimşek ve kendiliğinden değişen hava.
   Hepsi yalnız S.hava, S.havaBas, S.tenBas ve sayi.ct'den hesaplanır; klipler aynısını yeniden çizer. */
const HAVA_AD = Object.fromEntries(Object.entries(HAVA).map(([k, v]) => [k, v.ad])), SOGUK = h => KARLI(h) || YAGMURLU(h);
const rast = n => { const v = Math.sin(n * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
/* giy: 0 yok, 1 kışlık, 2 yağmurluk; sem: elinde şemsiye; k: o an yaptığı iş */
const KIS = { giy:0, sem:false, k:null, yer:[] }, SEMK = 1.05;

/* ---------- Kışlık giysiler ---------- */
/* parçaları tek geometride birleştirir; ikinci değer, kişinin rengiyle çarpılan ton */
function birles(l) {
  const p = [], n = [], c = []; for (const [g0, ton] of l) { const g = g0.index ? g0.toNonIndexed() : g0, P = g.attributes.position, N = g.attributes.normal; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), t = typeof ton === 'function' ? ton(x, y, z) : ton; p.push(x, y, z); n.push(N.getX(i), N.getY(i), N.getZ(i)); c.push(...(t.length ? t : [t, t, t])); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); return g;
}
const KG = { vertexColors:true, roughness:.7 }, MONT_L = [[.2, .6], [.236, .625], [.244, .69], [.228, .745], [.243, .8], [.226, .86], [.241, .92], [.224, .98], [.24, 1.04], [.222, 1.1], [.236, 1.16], [.218, 1.22], [.222, 1.27], [.196, 1.32], [.152, 1.36], [.142, 1.4], [.12, 1.42]];
const iMont = P_(birles([[new THREE.LatheGeometry(MONT_L.map(q => new THREE.Vector2(...q)), 28).scale(1.12, 1, .9), (x, y, z) => z > 0 && Math.abs(x) < .024 ? .42 : y > 1.345 ? .72 : 1]]), INSAN, KG),
  iMKol = P_(birles([[new THREE.CapsuleGeometry(.079, .29, 4, 12).translate(0, -.2, 0), (x, y) => .92 + .08 * Math.cos(y * 48)], [new THREE.SphereGeometry(.068, 10, 8).scale(1, 1.15, 1).translate(0, -.46, 0), .28]]), INSAN * 2, KG),
  iBot = P_(birles([[new THREE.CylinderGeometry(.1, .094, .25, 14).translate(0, -.5, 0), 1], [new THREE.CapsuleGeometry(.086, .12, 4, 10).rotateX(Math.PI / 2).scale(1.05, .85, 1).translate(0, -.602, .055), 1], [new THREE.BoxGeometry(.19, .03, .32).translate(0, -.665, .055), .3], [new THREE.TorusGeometry(.094, .024, 6, 14).rotateX(Math.PI / 2).translate(0, -.375, 0), 1.7]]), INSAN * 2, KG),
  iBere = P_(birles([[new THREE.SphereGeometry(.203, 18, 10, 0, 6.2832, 0, 1.5).scale(.985, 1.2, 1.02).rotateX(-.16).translate(0, 1.545, -.012), 1], [new THREE.TorusGeometry(.19, .031, 7, 24).rotateX(Math.PI / 2).scale(1.03, 1.5, 1.06).rotateX(-.16).translate(0, 1.565, -.012), .72], [new THREE.IcosahedronGeometry(.062, 1).translate(0, 1.8, -.05), 1.9]]), INSAN, KG),
  iKap = P_(new THREE.SphereGeometry(.222, 20, 12, Math.PI * .5 + 1.12, 6.2832 - 2.24, 0, 2.3).rotateX(.42).scale(1.0, 1.12, 1.03).translate(0, 1.53, -.02), INSAN, { roughness:.6, side:THREE.DoubleSide }),
  iAtki = P_(birles([[new THREE.TorusGeometry(.128, .052, 8, 22).rotateX(Math.PI / 2).scale(1.12, .95, 1).translate(0, 1.345, .012), (x, y) => .86 + .14 * Math.sign(Math.sin(Math.atan2(y - 1.345, x) * 9))], [new THREE.BoxGeometry(.095, .3, .035, 1, 6, 1).rotateX(-.04).translate(.075, 1.2, .205), (x, y) => Math.sin(y * 60) > 0 ? 1 : .68]]), INSAN, KG);
/* şemsiye: sap (0,0,0)'dan başlar, yukarı uzar. ters: rüzgârın çevirdiği şemsiye */
function semGeo(r, boy, ters) {
  const p = [], c = [], N = 16, K = 5, y = (u, i) => boy + (ters ? .26 * u * u : -.3 * u * u) - (i % 2 ? .05 * u * u * u : 0), v = (u, i) => { const a = i / N * 6.28319, q = r * u * (i % 2 ? .965 : 1); return [Math.cos(a) * q, y(u, i), Math.sin(a) * q]; };
  for (let i = 0; i < N; i++) for (let k = 0; k < K; k++) { const a = v(k / K, i), b = v((k + 1) / K, i), d = v((k + 1) / K, i + 1), e = v(k / K, i + 1), t = (i >> 1) % 2 ? .82 : 1; for (const q of [a, d, b, a, e, d]) { p.push(...q); c.push(t, t, t); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
  return birles([[g, (x, yy, z) => (Math.floor((Math.atan2(z, x) / 6.28319 + 1.0001) * 8) % 2 ? .8 : 1)], [new THREE.CylinderGeometry(.011, .011, boy + .12, 6).translate(0, boy / 2 + .02, 0), .12], [new THREE.CylinderGeometry(.021, .021, .13, 8).translate(0, -.04, 0), .1]]);
}
const semM = { vertexColors:true, roughness:.55, side:THREE.DoubleSide }, iSem = P_(semGeo(.66, 1.12), INSAN, semM), iSemT = P_(semGeo(.6, 1.12, true), INSAN, semM), KISLIK = [iMont, iMKol, iBot, iBere, iKap, iAtki, iSem, iSemT];
const MONT_R = ['#2b5fae', '#c93f33', '#2c7f5b', '#e2a221', '#6d4199', '#22324f', '#dd5c8f', '#3b8fa3', '#d96a2b', '#474e57', '#8c1f38', '#5b8f3a'], SEM_R = ['#d23b3b', '#2769b8', '#e7b228', '#2f8f5d', '#7a45a8', '#e06a9b', '#1f2730', '#38a3b5'], BERE_R = ['#d8433a', '#2f66b0', '#e9b93a', '#2e8a5c', '#8a4fb0', '#e27aa6', '#3a424c', '#eeeeea'];
for (let i = 0; i < INSAN; i++) {
  const b = i < YAYA || i < OYUN0, s = (a, n) => a[Math.floor(rast(i * 3.7 + n) * a.length)], m = b ? s(['#2b303a', '#4a3d33', '#33465c', '#5b2f38', '#3c4a40', '#6b6458'], 1) : s(MONT_R, 1), r = (q, j, c) => q.setColorAt(j, cR.set(c)); kisiVeri[i].mont = m;
  r(iMont, i, m); r(iKap, i, m); r(iBere, i, b ? s(['#30363f', '#5a4636', '#6b2f3a'], 2) : s(BERE_R, 2)); r(iAtki, i, s(BERE_R, 5)); r(iSem, i, b ? s(['#1f2730', '#2a3f5f', '#6b1f2f', '#2f5a48', '#d23b3b'], 4) : s(SEM_R, 4)); r(iSemT, i, s(SEM_R, 4)); for (const j of [0, 1]) { r(iMKol, i * 2 + j, m); r(iBot, i * 2 + j, s(['#5a3a24', '#2a2d33', '#7a4a2b', '#3a4a66', '#8a3f5a'], 6)); }
}
const semYon = new THREE.Quaternion(), _sD = new THREE.Vector3(), _sV = new THREE.Vector3(.275, .985, .43), _sS = new THREE.Vector3(1, 1, 1), _sM = new THREE.Matrix4();
function kislikCiz(i, k, M) {
  const g = KIS.giy; if (!g && !KIS.sem) return kislikYok(i); const kar = g === 1 && KARLI(S.hava); iMont.setMatrixAt(i, g ? M : YOK); iBere.setMatrixAt(i, kar && !k.esarp ? M : YOK); iKap.setMatrixAt(i, g && !kar && !KIS.sem && i % 3 ? M : YOK); iAtki.setMatrixAt(i, kar && !k.esarp ? M : YOK);
  for (const j of [0, 1]) { if (g) { iBacak.getMatrixAt(i * 2 + j, _sM); iBot.setMatrixAt(i * 2 + j, _sM); } else { iBot.setMatrixAt(i * 2 + j, YOK); iMKol.setMatrixAt(i * 2 + j, YOK); } }
  if (KIS.sem) { const w = S.hava === 'firtina' ? ruzgar.g : ruzgar.g * .3, sal = Math.sin(sayi.ct * (2 + w * 5) + i) * .05 * (1 + w * 3); _sD.set(-.21 + sal, 1.05, -.27 + sal * .6).normalize(); semYon.setFromUnitVectors(UST, _sD); _sM.compose(_sV, semYon, _sS).premultiply(M); const t = S.hava === 'firtina' && ruzgar.g > .8 && i % 6 === 1; iSem.setMatrixAt(i, t ? YOK : _sM); iSemT.setMatrixAt(i, t ? _sM : YOK); } else { iSem.setMatrixAt(i, YOK); iSemT.setMatrixAt(i, YOK); }
  KIS.temiz = false;
}
function kislikYok(i) { if (KIS.temiz && !SOGUK(S.hava)) return; for (const m of KISLIK) if (m === iMKol || m === iBot) { m.setMatrixAt(i * 2, YOK); m.setMatrixAt(i * 2 + 1, YOK); } else m.setMatrixAt(i, YOK); }
/* havaya göre giyinme: herkes aynı anda değil, birer birer giyer; içeride kalanlar giymez */
function giyin(no, k, ct) {
  const ice = k.tur === 'koridor' || k.tur === 'kantin'; KIS.giy = SOGUK(S.hava) && !ice && ct - S.havaBas > .6 + mod_(no * 1.7, 5) ? 1 : 0; KIS.sem = !!KIS.giy && YAGMURLU(S.hava) && cik.y < .6 && (k.nob || no % 5 < 3);
  if (KIS.sem) cik.el = [cik.el.length ? cik.el[0] : cik.el * .6, SEMK]; const e = ELDE[S.gun]; KIS.elde = e && no >= OGR0 && no % 3 && !KIS.sem && cik.y < .6 && !EL_YOK.has(k.tur) && !cik.dev ? e : 0; if (KIS.elde) cik.el = [cik.el.length ? cik.el[0] : cik.el * .6, e === 2 ? 1.25 : 1.7 + .3 * Math.sin(ct * 3 + no)]; KIS.yer[no] = [cik.x, cik.y, cik.z];
  const a = S.gezgin?.atis; if (a && a.v === no) { const t = ct - a.t - a.s; if (t > 0 && t < .9) { const q = Math.sin(t / .9 * Math.PI); cik.el = 1.5 * q; cik.dev = -.22 * q; cik.y += Math.max(0, Math.sin(t * 7)) * .12; cik.gen = 0; } }
}

/* ---------- Havaya göre teneffüs işleri ---------- */
/* buz pisti, kardan adam ve kartopu alanları */
const BUZ = { x:39, z:-6.8, rx:7.6, rz:5 }, ADAM = [46.2, 12.6], TOPA = [{ x:-11, z:16, dz:.98 }, { x:37, z:6.5, dz:1.75 }];
const buzda = (x, z) => KARLI(S.hava) && havaU.uKar.value > .5 && ((x - BUZ.x) / BUZ.rx) ** 2 + ((z - BUZ.z) / BUZ.rz) ** 2 < .97;
const kayanlar = [], yuvarlar = [], topcular = [[], []];
{
  const V = (x, z) => new THREE.Vector3(x, 0, z), degis_ = (k, x, z, o) => { const q = { ...k, ...o, p:[...k.p.slice(0, -1), V(x, z)] }; q.u = uzunluk(q.p); return q; }; let q = 0, y = 0, adam = 0;
  const topcu = (k, g, n) => { const A = TOPA[g], s = n % 2 ? 1 : -1, r = n >> 1; const t = degis_(k, A.x + s * (3 + r % 2 * 1.1), A.z + (r - 2) * A.dz, { tur:'kartop', g, n }); topcular[g][n] = t; return t; }, yuru = k => { const s = y++ % 3; return s ? degis_(k, 30 + rast(y) * 12, 14 + rast(y + 50) * 1.4, { tur:'gez', rx:2 + rast(y + 9) * 2, rz:.8 + rast(y + 3), w:.13 + rast(y + 7) * .07 }) : degis_(k, 28.9 + rast(y), -11 + rast(y + 20) * 18, { tur:'gez', rx:.7, rz:1.6 + rast(y) * 1.2, w:.17 }); };
  const GR = { '37.5,-12.5':[37.5, -14.4], '47,-8':[48.3, -8], '31,-11.5':[29.2, -12.6], '31,5':[29, 5.5], '42,9':[44.6, 9.2], '43,-3':[43.4, -.2], '48,16.5':[48.4, 16], '44,12.5':[40.6, 17.6] };
  ogrenci.forEach((k, i) => {
    const s = k.p.at(-1), yan = s.x > 26;
    if (k.tur === 'mac') k.kar = topcu(k, 0, k.n);
    else if (yan && ['kos', 'halka', 'pota', 'ip'].includes(k.tur)) {
      const m = q++ % 5; if (m === 1 && topcular[1].length < 10) k.kar = topcu(k, 1, topcular[1].length);
      else if (m === 4 && adam < 4) { const a = adam++ * 1.5708 + .6; k.kar = degis_(k, ADAM[0] + Math.cos(a) * 1.12, ADAM[1] + Math.sin(a) * 1.12, { tur:'kardan', n:adam }); }
      else if (m === 4 && yuvarlar.length < 5) { const n = yuvarlar.length, [x, z] = [[31, 11.5], [42.5, 2.2], [31.5, .6], [41.4, 12.4], [35.2, 13]][n]; k.kar = degis_(k, x, z, { tur:'yuvar', n, r0:1.7 }); yuvarlar.push(k.kar); }
      else if (kayanlar.length < 20) { const n = kayanlar.length, z = ((n * 7) % 20 - 9.5) * .47, L = BUZ.rx * Math.sqrt(1 - (z / BUZ.rz) ** 2) + .9, y_ = n % 2 ? -1 : 1; k.kar = degis_(k, BUZ.x - y_ * L, BUZ.z + z, { tur:'kay', n, L, y_ }); kayanlar.push(k.kar); }
      else k.kar = yuru(k);
    }
    else if (yan && k.tur === 'gez') k.kar = yuru(k);
    else if (k.tur === 'grup') { const g = GR[k.bak.join()]; if (g) k.kar = degis_(k, g[0] + (s.x - k.bak[0]) * .9, g[1] + (s.z - k.bak[1]) * .9, { bak:g }); }
    /* yağmurda oyun oynanmaz, ağır ağır dolaşılır; fırtınada çoğu içeride kalır */
    if (['mac', 'kos', 'halka', 'pota', 'ip'].includes(k.tur)) { k.yag = { ...k, tur:'gez', rx:.8 + rast(i) * 1.2, rz:.4 + rast(i + 5) * .5, w:.16 + rast(i + 8) * .1 }; }
    if (s.y < 1 && i % 4) { const ust = i % 3 > 0, h = ust ? G1 : G0, sn = ust ? SINIF1[i % SINIF1.length] : SINIF0[i % 3], x = ust ? -13 + rast(i + 2) * 30 : i % 2 ? -5 + rast(i + 2) * 11 : 13.5 + rast(i + 2) * 4, z = (rast(i + 4) - .5) * 1.7; k.firt = { ...k, tur:'koridor', ice:true, p:[new THREE.Vector3(sn[0], h, sn[1] * 1.72), new THREE.Vector3(sn[0], h, 0), new THREE.Vector3(x, h, z)], bak:[x + (rast(i) - .5) * 2, z < 0 ? 1.2 : -1.2] }; k.firt.u = uzunluk(k.firt.p); }
  });
  nobetci.forEach(k => { if (k.tur === 'durdur') { k.kar = k.yag = { ...k, tur:'gez', rx:1.1, rz:.45, w:.2 }; k.firt = { ...k, tur:'dur' }; } });
}
const havaSinif = h => KARLI(h) ? 'kar' : h === 'yagmur' ? 'yag' : h === 'firtina' ? 'firt' : '', isAl = (k, h) => h === 'firt' ? k.firt || k.yag || k : k[h] || k;
/* kişinin o havadaki işini seçer; hava teneffüs sırasında değişirse yeni yerine yürür, fırtınada içeri girer */
function kisiHava(no, k, v, ct) {
  const y = isAl(k, havaSinif(S.hava)), e = isAl(k, havaSinif(S.havaOnce || 'acik')), B = S.havaBas, T0 = S.tenBas, T1 = S.tenBit; KIS.k = y;
  if (y === e || T0 == null || B <= T0 || (T1 != null && B >= T1) || ct < B) return kisiKoy(no, y, v, ct);
  if (y.ice && !e.ice) { KIS.k = e; kisiKoy(no, e, v, ct, T0, B); return false; } if (e.ice && !y.ice) return kisiKoy(no, y, v, ct, B, T1);
  return kisiKoy(no, y, v, ct, T0, T1, ct - B < 30 && !y.ice ? e : null);
}
const _kg = {};
/* eski işinin yerinden yenisine yürüyüş; vardıysa true */
function karGecis(e, k, v, ct, T0) {
  const B = S.havaBas, s = v * (B - T0 - e.gec), L = e.u.at(-1); if (s < e.u.at(-2)) return true; if (s < L) { yolda(e.p, e.u, s, _v); _kg.x = _v.x; _kg.z = _v.z; } else isteKonum(e, (s - L) / v, B, _kg); const dx = cik.x - _kg.x, dz = cik.z - _kg.z, D = Math.hypot(dx, dz) / 2.3 + .4, w = (ct - B) / D; if (w >= 1) return true; const u = ara01(w, 0, 1);
  cik.x = _kg.x + dx * u; cik.z = _kg.z + dz * u; cik.yon = Math.atan2(dx, dz); cik.faz = (ct - B) * 7.5; cik.gen = Math.min(1, D) * Math.sin(Math.min(1, w) * Math.PI) ** .4; cik.el = cik.yan = cik.dev = 0; return false;
}

/* ---- Kartopu: her çocuk sırayla yerden kar alır, nişan alır, atar; vurulan sıçrar ---- */
const KTOP = [{}, {}], ktYer = (g, n, t) => { const s = topcular[g][n].p.at(-1), f = n * 2.1 + g; return [s.x + .55 * Math.sin(t * .8 + f), s.z + .4 * Math.sin(t * 1.15 + f * 2)]; };
function ktAn(g, ct) {
  const Q = KTOP[g]; if (Q.ct === ct) return Q; Q.ct = ct; Q.l = topcular[g].map((_, n) => {
    const T = 3.7 + n % 3 * .4, v = (ct + n * 1.37) / T, m = Math.floor(v), u = (v - m) * T, h = (Math.floor(rast(m * 17 + n * 31 + g * 7) * 5) * 2 + (n % 2 ? 0 : 1)) % topcular[g].length, iska = rast(m * 5.3 + n * 2.9 + g) < .32, a = ktYer(g, n, ct - u + .95), b0 = ktYer(g, h, ct - u + 1.6), d = Math.hypot(b0[0] - a[0], b0[1] - a[1]), F = .5 + d * .045, k = iska ? 1.25 : 1, b = [a[0] + (b0[0] - a[0]) * k + (iska ? .5 : 0), iska ? .08 : 1.2, a[1] + (b0[1] - a[1]) * k + (iska ? -.6 : 0)];
    return { u, h, iska, F, a, b, yon:Math.atan2(b0[0] - a[0], b0[1] - a[1]), vur:u - .95 - F };
  }); return Q;
}
const KAR_IS = {
  kartop(k, u, ct, c, s, kat) {
    const Q = ktAn(k.g, ct).l, q = Q[k.n], [x, z] = ktYer(k.g, k.n, ct), v = q.u; c.x += (x - s.x) * kat; c.z += (z - s.z) * kat; c.yon = q.yon; c.faz = ct * 6 + k.n; c.gen = .3 * kat; const eg = ara01(v, .05, .3) * (1 - ara01(v, .4, .62)); c.dev = eg * .75;
    c.el = [.2 + eg * .5, v < .62 ? .2 + eg * .5 : v < .95 ? .2 + 2.6 * ara01(v, .6, .85) : 2.8 - 2.4 * ara01(v, .93, 1.12)];
    for (const [i, o] of Q.entries()) if (o.h === k.n && !o.iska && topcular[k.g][i].var_ && o.vur > 0 && o.vur < .75) { const w = Math.sin(o.vur / .75 * Math.PI); c.el = 1.5 * w; c.dev = -.2 * w; c.y += w * .14; }
  },
  /* koş, kay, dön; kimi döner, kimi düşüp kalkar */
  kay(k, u, ct, c) {
    const D = k.L * 2, H = 2.2, V0 = 2 * H / .9, Ts = 2 * (D - H) / V0, T = .9 + Ts + 1.3, i = Math.floor(u / T), v = u - i * T, ters = i % 2 ? -1 : 1, yo = k.y_ * ters, st = (k.n + i) % 5, w = Math.min(1, Math.max(0, (v - .9) / Ts)), yol = v < .9 ? H * (v / .9) ** 2 : H + (D - H) * (1 - (1 - w) ** 2), yB = yo * Math.PI / 2; c.x = BUZ.x - yo * k.L + yo * yol; c.y = .02; c.yon = yB;
    if (v < .9) { c.faz = v * 13; c.gen = 1.2; } else if (w < 1) {
      const g = ara01(w, 0, .1) * (1 - ara01(w, .9, 1)); if (st === 3) { const d = ara01(w, .22, .34) * (1 - ara01(w, .84, .99)); c.dev = -1.5 * d; c.y = .02 + .17 * d; c.el = 1 * g; c.yan = .9 * g; } else { c.yan = 1.15 * g + Math.sin(ct * 7 + k.n) * .1 * g; c.faz = .9; c.gen = .55 * g; if (st === 1) c.yon = yB + ara01(w, .25, .95) * 12.566; else if (st === 2) c.dev = .24 * g; else c.yon = yB + .75 * g; }
    } else { const d = ara01(v, .9 + Ts + .25, T - .1); c.yon = yB + Math.PI * d; c.faz = v * 8; c.gen = .3 * Math.sin(d * Math.PI); }
  },
  kardan(k, u, ct, c, s) { c.yon = Math.atan2(ADAM[0] - s.x, ADAM[1] - s.z); const h = karAdamBoy(ct); if (h < 1) { c.dev = .16 + .12 * Math.sin(ct * 2.2 + k.n * 2); c.el = [.8 + .4 * Math.sin(ct * 4 + k.n), .8 - .4 * Math.sin(ct * 4 + k.n)]; } else { c.el = Math.max(0, Math.sin(ct * 1.4 + k.n * 1.9)) ** 3 * 2.4; c.y += Math.max(0, Math.sin(ct * 5.5 + k.n)) * .07; } },
  yuvar(k, u, ct, c) { const a = u * .3, r = k.r0; c.x += r * Math.sin(a); c.z += .8 * (1 - Math.cos(a)); const dx = r * Math.cos(a), dz = .8 * Math.sin(a); c.yon = Math.atan2(dx, dz); c.faz = u * 3.6; c.gen = .55; c.dev = .3; c.el = 1; const R_ = .16 + .32 * Math.min(1, u / 45), d = R_ + .5; k.top = [c.x + Math.sin(c.yon) * d, R_ * .92, c.z + Math.cos(c.yon) * d, R_, u]; }
};

/* ---------- Kar sahnesindeki eşyalar ---------- */
const karG = new THREE.Group(); karG.visible = false; sahne.add(karG); const karM = new THREE.MeshStandardMaterial({ color:'#f4f8fd', roughness:.9, emissive:'#c9d8ea', emissiveIntensity:.16 });
const buzP = (() => {
  const s = new THREE.Shape(), N = 40; for (let i = 0; i <= N; i++) { const a = i / N * 6.28319, k = 1 + .035 * Math.sin(a * 3 + 1) + .03 * Math.sin(a * 5), x = Math.cos(a) * BUZ.rx * k, y = Math.sin(a) * BUZ.rz * k; i ? s.lineTo(x, y) : s.moveTo(x, y); } const g = new THREE.ShapeGeometry(s), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 17 + .5, p.getY(i) / 12 + .5);
  const m = new THREE.Mesh(g.rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ roughness:.12, metalness:.1, transparent:true, opacity:0, map:cizim(1024, 720, (c, w, h) => { const g = c.createRadialGradient(w / 2, h / 2, 40, w / 2, h / 2, w * .52); g.addColorStop(0, '#9cc6df'); g.addColorStop(.75, '#b4d5e8'); g.addColorStop(1, '#e3f0f8'); c.fillStyle = g; c.fillRect(0, 0, w, h); let t = 77; const r = () => (t = (t * 16807) % 2147483647) / 2147483647; c.lineCap = 'round'; for (let i = 0; i < 190; i++) { c.strokeStyle = `rgba(255,255,255,${.18 + r() * .4})`; c.lineWidth = 1 + r() * 2.4; const x = r() * w, y = r() * h, L = 60 + r() * 300; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + L / 2, y + (r() - .5) * 26, x + L, y + (r() - .5) * 20); c.stroke(); } for (let i = 0; i < 16; i++) { let x = r() * w, y = r() * h; c.strokeStyle = '#6fa3c25c'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y); for (let j = 0; j < 6; j++) { x += (r() - .5) * 90; y += (r() - .5) * 70; c.lineTo(x, y); } c.stroke(); } }) })); m.position.set(BUZ.x, .018, BUZ.z); m.receiveShadow = true; m.renderOrder = 1; karG.add(m); return m;
})();
/* duvar diplerine ve pistin çevresine yığılan kar */
const yigin = (() => { const l = []; let t = 31; const r = () => (t = (t * 16807) % 2147483647) / 2147483647, ek = (x, z, a, b, h) => l.push([x, z, a, b, h, r() * 3]);
  for (let x = -28; x < 49; x += 1.5) { if (x < 24 || x > 32) ek(x + r(), DIS.z1 - .15, 1.3 + r() * .7, .5 + r() * .3, .3 + r() * .28); ek(x + r(), DIS.z0 + .15, 1.4 + r() * .7, .5 + r() * .35, .32 + r() * .3); } for (let z = -16; z < 20; z += 1.5) ek(DIS.x1 - .15, z + r(), .5 + r() * .3, 1.3 + r() * .7, .3 + r() * .3); for (let i = 0; i < 42; i++) { const a = i / 42 * 6.28319; ek(BUZ.x + Math.cos(a) * (BUZ.rx + .55), BUZ.z + Math.sin(a) * (BUZ.rz + .5), .55 + r() * .3, .5 + r() * .3, .12 + r() * .12); } for (let x = -19; x < 5; x += 1.4) if (x < -9 || x > -4.5) ek(x + r(), 8.75, 1.2 + r() * .5, .45 + r() * .3, .26 + r() * .2);
  const m = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), karM, l.length); m.receiveShadow = true; m.frustumCulled = false; karG.add(m); return { m, l, son:-1 }; })();
const topI = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), karM, 26 + 27 * 7); topI.frustumCulled = false; karG.add(topI);
/* kardan adam: teneffüs boyunca parça parça büyür */
const karAdam = new THREE.Group(), KA = []; karAdam.visible = false; karG.add(karAdam); karAdam.position.set(ADAM[0], 0, ADAM[1]); karAdam.rotation.y = -.5;
{
  const e = (g, r, x, y, z, a, m) => { const q = new THREE.Mesh(g, m || new THREE.MeshStandardMaterial({ color:r, roughness:.8 })); q.position.set(x, y, z); q.castShadow = true; karAdam.add(q); KA.push([q, a]); return q; }, T = (r) => new THREE.IcosahedronGeometry(r, 3);
  e(T(.52), 0, 0, .44, 0, 0, karM); e(T(.38), 0, 0, 1.14, 0, .3, karM); e(T(.27), 0, 0, 1.68, 0, .55, karM); for (const s of [-1, 1]) { e(new THREE.SphereGeometry(.032, 8, 6), '#15171a', s * .095, 1.75, .245, .8); const k = e(new THREE.CylinderGeometry(.014, .024, .62, 6), '#5b3d26', s * .56, 1.32, 0, .72); k.rotation.z = -s * 1.05; for (const d of [-.4, .4]) { const p = e(new THREE.CylinderGeometry(.008, .012, .17, 5), '#5b3d26', s * .8, 1.48, d * .16, .72); p.rotation.set(d, 0, -s * .7); } }
  e(new THREE.ConeGeometry(.042, .27, 10).rotateX(Math.PI / 2), '#ef7d22', 0, 1.68, .37, .85); for (let i = 0; i < 5; i++) { const a = (i - 2) * .3; e(new THREE.SphereGeometry(.018, 6, 5), '#15171a', Math.sin(a) * .13, 1.585 + Math.abs(i - 2) * .02, .24, .88); } for (const y of [1.0, 1.16, 1.32]) e(new THREE.SphereGeometry(.032, 8, 6), '#15171a', 0, y, .365 - Math.abs(y - 1.14) * .16, .78);
  e(new THREE.TorusGeometry(.235, .062, 8, 24).rotateX(Math.PI / 2), '#c8313a', 0, 1.46, 0, .92); e(new THREE.BoxGeometry(.11, .4, .05), '#c8313a', .13, 1.26, .36, .92); e(new THREE.CylinderGeometry(.21, .23, .3, 18), '#2b6b46', 0, 2.0, -.01, .97); e(new THREE.CylinderGeometry(.34, .34, .035, 20), '#2b6b46', 0, 1.865, -.01, .97);
}
const karAdamBoy = ct => S.tenBas == null || !KARLI(S.hava) ? 0 : ara01(ct - Math.max(S.tenBas + 24, S.havaBas + 12), 0, 34);
const _tM = new THREE.Matrix4(), _tK = (x, y, z, s) => _tM.makeScale(s, s, s).setPosition(x, y, z);
function karOyunKoy(ct, n) {
  const kar = KARLI(S.hava) && !S.rop; let t = 0; if (kar && n) for (const g of [0, 1]) if (topcular[g].length) { const Q = ktAn(g, ct).l; Q.forEach((q, i) => { if (!topcular[g][i].var_ || !topcular[g][q.h].var_) return; const u = (q.u - .95) / q.F, el = q.u > .4 && q.u < .95; if (el) { const e = .2 + 2.6 * ara01(q.u, .6, .85), p = ktYer(g, i, ct), x = .28, y = 1.24 - .52 * Math.cos(e), z = .52 * Math.sin(e); topI.setMatrixAt(t++, _tK(p[0] + x * Math.cos(q.yon) + z * Math.sin(q.yon), y * .92, p[1] - x * Math.sin(q.yon) + z * Math.cos(q.yon), .068)); }
    else if (u > 0 && u < 1) topI.setMatrixAt(t++, _tK(q.a[0] + (q.b[0] - q.a[0]) * u, 1.55 + (q.b[1] - 1.55) * u + 3.4 * u * (1 - u), q.a[1] + (q.b[2] - q.a[1]) * u, .075)); else if (q.vur >= 0 && q.vur < .55) t = dagil(t, q.b, q.vur, i); }); }
  if (kar && n) yuvarlar.forEach(k => { if (k.var_ && k.top) { const [x, y, z, r, u] = k.top; topI.setMatrixAt(t++, _tM.compose(cVec.set(x, y, z), cQ.setFromEuler(cE.set(u * 1.3, 0, 0)), cS.setScalar(r))); } });
  const a = S.gezgin?.atis; if (kar && a) { const u = ct - a.t; if (u > 0 && u < a.s) topI.setMatrixAt(t++, _tK(...atisYer(a, u), .08)); else if (u >= a.s && u < a.s + .55) t = dagil(t, atisYer(a, a.s), u - a.s, 3); } topI.count = t; topI.instanceMatrix.needsUpdate = true;
}
/* çarpınca dağılan kar parçaları */
function dagil(t, b, w, n) { for (let j = 0; j < 7; j++) { const a = j * .9 + n, h = 1.1 + rast(j + n) * 1.2; topI.setMatrixAt(t++, _tK(b[0] + Math.cos(a) * w * h, Math.max(.02, b[1] + w * (1.5 + rast(j) * 1.4) - 5 * w * w), b[2] + Math.sin(a) * w * h, .04 * (1 - w / .6))); } return t; }

/* ---- "Öğrenci ol" bölümünde kartopu atma ---- */
const atisYer = (a, u) => [a.p[0] + a.d[0] * u, Math.max(.03, a.p[1] + a.d[1] * u - 4.9 * u * u), a.p[2] + a.d[2] * u];
function kartopuAt(g) {
  const ct = sayi.ct; if (S.gezgin?.atis && ct - S.gezgin.atis.t < .55) return; const A = g.a * R, E = (g.bak === 'goz' ? g.e + 7 : sik(g.e, -20, 40) + 9) * R, V = 15, a = { t:+ct.toFixed(3), p:[g.x - Math.sin(A) * .4 + Math.cos(A) * .2, g.y + 1.45, g.z - Math.cos(A) * .4 - Math.sin(A) * .2], d:[-Math.sin(A) * Math.cos(E) * V, Math.sin(E) * V, -Math.cos(A) * Math.cos(E) * V], v:-1, s:3 };
  for (let u = .03; u < 3; u += .02) { const [x, y, z] = atisYer(a, u); a.s = +u.toFixed(2); if (y <= .035 || disEngel(x, y, z, .02) || (y < 1.7 && (x < DIS.x0 || x > DIS.x1 || z < DIS.z0 || z > DIS.z1))) break; const v = u < .07 ? -1 : KIS.yer.findIndex((q, i) => q && i >= YAYA && i < OGR0 + Math.min(OGR_EN, S.ogr) && Math.abs(y - q[1] - .85) < .85 && Math.hypot(x - q[0], z - q[2]) < .42); if (v > -1) { a.v = v; break; } }
  if (g.bak === 'arka') sayi.ga = g.a; g.gez({ atis:a }); if (!g.karAnlat) { g.karAnlat = true; mesaj('Kartopunu baktığın yöne atarsın. Buzun üstünde koşup durunca kayarsın.'); }
}
/* arkadan bakışta öğrencinin kolu: kartopu atarken öne savrulur, buzda iki yana açılır */
function karEl(g, t) { const a = g.atis, u = a ? t - a.t : 9; if (KARLI(S.hava) && u >= 0 && u < .5) { const w = ara01(u, 0, .16), k = 1 - ara01(u, .25, .5); return { el:{ sag:[-.24, .85 + (1.75 - .85 - .5 * w) * k, .05 + (.45 * w) * k] } }; } if (S.mod === 'normal' && sayi.gy < .3 && buzda(sayi.gx, sayi.gz)) return { el:{ sag:[-.52, 1.24 + Math.sin(t * 6) * .06, .06], sol:[.52, 1.24 - Math.sin(t * 6) * .06, .06] }, gul:1 }; return {}; }

/* ---------- Yakın plan kişilerin (kisi.js) kışlıkları ve şemsiyesi ---------- */
function kisiKis(p, h) {
  const tur = KARLI(h) ? 'kar' : YAGMURLU(h) ? 'yag' : ''; if ((p.kisTur || '') === tur) return; p.kisTur = tur; const og = ogrenciMi(p.k), no = parseInt(p.id.replace(/\D/g, '')) + p.id.charCodeAt(0) + p.id.charCodeAt(1);
  if (!p.kis) {
    const mr = og ? MONT_R[no % MONT_R.length] : ['#2b303a', '#5a4334', '#33465c', '#5b2f38'][no % 4], mal = (r, o) => new THREE.MeshStandardMaterial({ color:r, roughness:.75, emissive:r, emissiveIntensity:.13, ...o }), M = mal(mr), Kv = mal(acik(mr, -.35)), Bm = mal(og ? ['#5a3a24', '#2a2d33', '#7a4a2b'][no % 3] : '#231d1b'), Br = mal(BERE_R[(no * 3 + 1) % 7]), Be = mal('#f2f2ee'), l = [], ek = (u, g, m, x = 0, y = 0, z = 0, t = '') => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); q.visible = false; u.add(q); l.push([q, t]); return q; };
    const pr = []; for (let i = 0; i <= 60; i++) { const y = .69 + .715 * i / 60, bg = Math.abs(Math.sin((y - .69) * 26)) ** .6; pr.push(new THREE.Vector2(govdeR(p.P, Math.max(.82, y)) + .012 + .017 * bg * (1 - yumu(1.33, 1.4, y)) - (p.bez ? .05 * yumu(1.225, 1.3, y) : 0), y)); } pr.unshift(new THREE.Vector2(govdeR(p.P, .82) - .02, .688)); ek(p.govde, new THREE.LatheGeometry(pr, 44).scale(GX * 1.03, 1, GZ * 1.2), M); ek(p.govde, new THREE.BoxGeometry(.013, .56, .008), Kv, 0, 1.0, govdeR(p.P, 1.05) * GZ * 1.2 + .032);
    if (!p.bez) { ek(p.govde, new THREE.CylinderGeometry(.07, .088, .075, 26, 1, true).scale(1.12, 1, 1), mal(acik(mr, -.14), { side:THREE.DoubleSide }), 0, 1.442, -.002); const g = new THREE.TorusGeometry(.079, .029, 12, 36).rotateX(Math.PI / 2 - .12).scale(1.12, 1.1, 1.06), at = mal(BERE_R[(no * 5 + 3) % 7]); ek(p.govde, g, at, 0, 1.448, .004, 'kar'); const u = ek(p.govde, new THREE.BoxGeometry(.066, .24, .022), at, .06, 1.31, .152, 'kar'); u.rotation.x = -.13; for (let i = 0; i < 4; i++) ek(p.govde, new THREE.BoxGeometry(.068, .014, .024), Be, .06, 1.22 + i * .055, .1655 - i * .0072, 'kar').rotation.x = -.13; }
    for (const [, d] of p.bacak) { ek(d, new THREE.CylinderGeometry(.071, .064, .24, 20), Bm, 0, -.31); ek(d, new THREE.TorusGeometry(.066, .017, 8, 24).rotateX(Math.PI / 2), Be, 0, -.19); ek(d, new THREE.CapsuleGeometry(.056, .13, 6, 16).rotateX(Math.PI / 2).scale(1, .9, 1), Bm, 0, -.424, .045); ek(d, new THREE.BoxGeometry(.115, .024, .25), mal('#17181b'), 0, -.468, .045); }
    if (!p.bez) { ek(p.B, new THREE.SphereGeometry(1, 36, 18, 0, 6.2832, 0, 1.5).scale(.137, .165, .155).rotateX(-.2), Br, 0, .05, -.012, 'kar'); const k = new THREE.TorusGeometry(1, .15, 10, 48).rotateX(Math.PI / 2).scale(.131, .24, .148).rotateX(-.2); ek(p.B, k, mal(acik('#' + Br.color.getHexString(), -.2)), 0, .066, -.012, 'kar'); ek(p.B, new THREE.IcosahedronGeometry(.044, 2), Be, 0, .235, -.045, 'kar'); }
    ek(p.B, new THREE.SphereGeometry(1, 40, 24, Math.PI * .5 + 1.2, 6.2832 - 2.4, 0, 2.3).rotateX(.42).scale(.156, .184, .172), mal(mr, { side:THREE.DoubleSide }), 0, -.002, -.014, 'yag');
    p.kis = { l, M, el:mal(acik(mr, -.45)), ust:p.govde.children.filter(m => m.material === p.kumas && m.position.y > 1.2), asil:p.kol.map(q => [q.u, q.f, q.d].map(m => [m, m.material, m.scale.clone()])) };
  }
  p.kis.ust.forEach(m => { m.material = tur ? p.kis.M : p.kumas; });
  p.kis.l.forEach(([m, t]) => { m.visible = !!tur && (!t || t === tur); }); p.kol.forEach((q, i) => { p.kis.asil[i].forEach(([m, mt, s], j) => { m.material = tur ? p.kis.M : mt; m.scale.copy(s); if (tur) { const k = [1.42, 1.5, 1.42][j]; m.scale.set(k, j === 2 ? k : 1, k); } }); if (q.kisa) q.kisa.visible = !tur; q.el.children.forEach(m => { m.userData.ten ??= m.material; m.material = tur === 'kar' ? p.kis.el : m.userData.ten; }); });
}
/* şemsiye tutan elin yeri (gövde ekseni); s: +1 sol, -1 sağ */
const SEM_EL = s => [s * .23, 1.13, .22];
/* s: +1 sol el, -1 sağ el, 0 şemsiye yok; ort: yandakini de kaplasın diye ortaya yatma payı */
function kisiSem(p, s, ort = 0) {
  if (!s) { if (p.sem) p.sem.visible = false; return; } if (!p.sem) { const no = p.id.charCodeAt(1) * 3 + p.id.charCodeAt(0); p.sem = new THREE.Mesh(semGeo(.8, 1.3), new THREE.MeshStandardMaterial({ ...semM, color:SEM_R[no % 8], emissive:SEM_R[no % 8], emissiveIntensity:.05 })); p.sem.castShadow = true; p.g.add(p.sem); }
  p.sem.visible = true; const w = ruzgar.g * (S.hava === 'firtina' ? 1 : .3); p.sem.position.set(s * .235, 1.1, .235); p.sem.rotation.set(-.13 + Math.sin(sayi.ct * 3) * .03 * w, 0, s * (.07 + ort) + Math.sin(sayi.ct * 4.3) * .05 * w);
}

/* ---------- Yere düşen damlalar ---------- */
const damla = (() => {
  const n = 1500, p = new Float32Array(n * 3), f = new Float32Array(n), g = new THREE.BufferGeometry(); let t = 5; const r = () => (t = (t * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { p.set([r() * 60, 0, r() * 60], i * 3); f[i] = r(); } g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('f', new THREE.BufferAttribute(f, 1));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent:true, depthWrite:false, uniforms:yagU, vertexShader:`attribute float f;uniform float t,olcek,guc;uniform vec3 merkez;varying float v;varying float a;
    void main(){float w=t*1.7+f*17.;v=fract(w);float k=floor(w);vec3 p=position;p.x+=fract(sin(k*12.9+f*78.)*4375.)*7.;p.z+=fract(sin(k*39.3+f*11.)*7431.)*7.;p.xz=mod(p.xz-merkez.xz,60.)-30.+merkez.xz;p.y=.05;if(abs(p.x)<20.4&&abs(p.z)<8.6)p.y=-9.;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;a=guc*smoothstep(48.,14.,-q.z);gl_PointSize=min(90.,(.08+.26*v)*olcek/max(.1,-q.z));}`,
    fragmentShader:`varying float v;varying float a;void main(){if(a<.02)discard;vec2 c=(gl_PointCoord-.5)*vec2(1.,1.9);float r=length(c)*2.;if(r>1.)discard;float h=smoothstep(.62,.84,r)*smoothstep(1.,.86,r);gl_FragColor=vec4(.85,.92,1.,h*(1.-v)*.6*a);gl_FragColor=linearToOutputTexel(gl_FragColor);}` })); m.frustumCulled = false; m.visible = false; m.renderOrder = 4; sahne.add(m); return m;
})();

/* ---------- Şimşek ---------- */
/* fırtınada SIMSEK saniyede bir çakar: t çakma anı, gec gök gürültüsünün gecikmesi */
const SIMSEK = 11, simsekSira = ct => { const n = Math.floor(ct / SIMSEK); return { n, t:n * SIMSEK + 1.5 + rast(n) * 7, gec:.5 + rast(n + 40) * 1.6 }; };
const yildirim = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color:'#f2f4ff', side:THREE.DoubleSide, fog:false, transparent:true, toneMapped:false })); yildirim.visible = false; yildirim.frustumCulled = false; sahne.add(yildirim);
function yildirimKur(n) {
  if (yildirim.userData.n === n) return; yildirim.userData.n = n; let t = n * 7919 + 13; const r = () => (t = (t * 16807) % 2147483647) / 2147483647, p = []; r(); r(); const kol = (x, y, y1, g, dal) => { while (y > y1) { const nx = x + (r() - .5) * 26, ny = y - 7 - r() * 11; p.push(x - g, y, 0, x + g, y, 0, nx + g * .92, ny, 0, x - g, y, 0, nx + g * .92, ny, 0, nx - g * .92, ny, 0); x = nx; y = ny; g *= .94; if (dal && r() < .26) kol(x, y, y - 30 - r() * 45, g * .45, false); } }; kol(0, 235, 8, 1.7, true); yildirim.geometry.dispose(); yildirim.geometry = new THREE.BufferGeometry(); yildirim.geometry.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
}
/* her karede canliKoy() çağırır */
function mevsimKoy(ct) {
  const dis = S.mod !== 'xray', kar = havaU.uKar.value, u = kubbe.material.uniforms.cak; karG.visible = dis && kar > .02; damla.visible = dis && YAGMURLU(S.hava); buzP.material.opacity = .94 * ara01(kar, .45, .95);
  if (karG.visible && Math.abs(yigin.son - kar) > .004) { yigin.son = kar; yigin.l.forEach(([x, z, a, b, h, d], i) => yigin.m.setMatrixAt(i, _tM.compose(cVec.set(x, -.04, z), cQ.setFromAxisAngle(UST, (d - 1.5) * .12), cS.set(a, Math.max(.001, h * kar), b)))); yigin.m.instanceMatrix.needsUpdate = true; }
  const h = karAdamBoy(ct); karAdam.visible = h > .01 && !S.rota && !S.robot && kar > .3; if (karAdam.visible) KA.forEach(([m, a], i) => { const s = i < 3 ? ara01(h, a - .02, a + .26) : h > a ? 1 : 0; m.visible = s > .02; m.scale.setScalar(Math.max(.01, s)); if (i < 3) m.position.y = [.44, 1.14, 1.68][i] * (i ? .9 + .1 * s : s); });
  let f = 0; if (S.hava === 'firtina' && dis && !(sakin && !oynatim && !mesgul)) { const q = simsekSira(ct), t = ct - q.t; if (t > 0 && t < .75) { f = t < .1 ? 1 : t < .2 ? .25 : .85 * (1 - (t - .2) / .55); yildirimKur(q.n); yildirim.material.opacity = Math.min(1, f * 1.3); const y = kamera.getWorldDirection(cVec), a = Math.atan2(y.x, y.z) + (rast(q.n + 9) - .5) * .7; yildirim.position.set(kamera.position.x + Math.sin(a) * 420, 0, kamera.position.z + Math.cos(a) * 420); yildirim.rotation.y = a; } }
  yildirim.visible = f > .02 && S.mod === 'normal'; u.value = f; gok.intensity = (gok.userData.g || 1) * (1 + f * 1.9);
}

/* ---------- Kendiliğinden değişen hava ---------- */
const otoHava = { SIRA:[['acik', 150], ['yagmur', 80], ['firtina', 60], ['acik', 120], ['kar', 130], ['karli', 120], ['acik', 150], ['sonbahar', 90]], acik:depo.al('otoHava', false), i:0, t:null,
  yaz() { document.querySelector('[data-h=oto]').setAttribute('aria-pressed', this.acik); }, ayar(v) { if (v !== this.acik) { this.acik = v; depo.koy('otoHava', v); } this.yaz(); if (v) { this.i = Math.max(0, this.SIRA.findIndex(q => q[0] === S.hava)); this.t = sayi.ct - this.SIRA[this.i][1] + 4; } },
  tik() { if (!this.acik || oynatim || mesgul || !['gez', 'ic', 'drone', 'gezgin'].includes(bolum)) { this.t = null; return; } this.t ??= sayi.ct; if (sayi.ct - this.t < this.SIRA[this.i][1]) return; this.i = (this.i + 1) % this.SIRA.length; this.t = sayi.ct; const h = this.SIRA[this.i][0]; havaSec(h); mesaj({ acik:'Hava açtı.', yagmur:'Yağmur başladı.', firtina:'Fırtına çıktı.', kar:'Kar yağmaya başladı.', karli:'Kar durdu, güneş çıktı.', sonbahar:'Sonbahar yaprakları dökülüyor.' }[h]); } }; otoHava.yaz();
