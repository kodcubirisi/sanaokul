/* Bahçe kapısı: araçların girdiği siyah demir sürgülü kapı, yanında yarım açık duran küçük demir kapı.
   Belediyenin geri dönüşüm aracı arada bir gelir: sürgülü kapıdan girer, getirdiği boş mavi konteyneri bırakır, dolu olanı yükler, geri manevra yapıp çıkar. Görevli, boş konteyneri dolunun yerine iter.
   Aracın o anki yeri yalnız S.kam (geliş anı) ve sayi.ct'den hesaplanır; klipler aynısını yeniden çizer. */
const BKAPI = { x0:25, x1:31, z:20.74, k0:23.35, k1:24.75 }, demirMal = new THREE.MeshStandardMaterial({ color:'#121417', roughness:.42, metalness:.45 }); havaMal(demirMal);
/* aralıklı düz demirlerden kanat: yerel x 0'dan en'e uzanır */
function demirIzgara(en, boy, ara) {
  const g = new THREE.Group(), k = (w, h, d, x, y) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), demirMal); m.position.set(x, y, 0); m.castShadow = true; g.add(m); }, n = Math.round(en / ara), I = new THREE.InstancedMesh(new THREE.CylinderGeometry(.017, .017, boy, 8), demirMal, n - 1), U = new THREE.InstancedMesh(new THREE.ConeGeometry(.03, .1, 8), demirMal, n - 1), M = new THREE.Matrix4();
  for (const x of [.03, en - .03]) k(.06, boy, .06, x, .1 + boy / 2); for (const y of [.14, boy * .52, boy - .06]) k(en, .06, .05, en / 2, y); for (let i = 1; i < n; i++) { I.setMatrixAt(i - 1, M.makeTranslation(i * en / n, .12 + boy / 2, 0)); U.setMatrixAt(i - 1, M.makeTranslation(i * en / n, .17 + boy, 0)); } I.castShadow = true; I.frustumCulled = U.frustumCulled = false; g.add(I, U); return g;
}
const surgu = demirIzgara(6.35, 1.85, .15), kucukKapi = demirIzgara(1.36, 1.85, .136); sahne.add(surgu, kucukKapi); surgu.position.set(BKAPI.x0 - .15, .06, BKAPI.z); kucukKapi.position.set(BKAPI.k0 + .02, 0, 21.12);
{
  const k = (g, x, y, z, r) => { const m = new THREE.Mesh(g, r || demirMal); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; (r === 0 ? surgu : sahne).add(m); return m; };
  /* tekerlekler kapıyla gider; ray, kılavuz direkleri ve küçük kapının kolu */
  for (const x of [.6, 5.7]) { const t = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .05, 16).rotateX(Math.PI / 2), demirMal); t.position.set(x, .03, 0); surgu.add(t); } k(new THREE.BoxGeometry(12.7, .025, .06), 31.15, .012, BKAPI.z); for (const [x, z] of [[31.35, BKAPI.z - .12], [31.35, BKAPI.z + .1], [37.45, BKAPI.z]]) k(new THREE.BoxGeometry(.07, 2.1, .07), x, 1.05, z); k(new THREE.BoxGeometry(.07, .06, .3), 31.35, 2.1, BKAPI.z);
  const kol = new THREE.Mesh(new THREE.BoxGeometry(.13, .03, .12), new THREE.MeshStandardMaterial({ color:'#8f979d', roughness:.3, metalness:.6 })); kol.position.set(1.25, 1.02, 0); kucukKapi.add(kol);
}

/* ---------- Mavi geri dönüşüm konteyneri ---------- */
const KONT = [46, 19.2];
const geriSimge = (c, x, y, r, w) => { c.lineWidth = w; for (let i = 0; i < 3; i++) { c.save(); c.translate(x, y); c.rotate(i * 2 * Math.PI / 3); c.beginPath(); c.arc(0, 0, r, -2.25, -.85); c.stroke(); c.translate(r * Math.cos(-.78), r * Math.sin(-.78)); c.rotate(-.78 + Math.PI / 2); c.beginPath(); c.moveTo(-r * .1, -r * .45); c.lineTo(r * .5, 0); c.lineTo(-r * .1, r * .45); c.fill(); c.restore(); } };
/* konteyner: doluyken kapağı aralık durur, kâğıt ve karton görünür */
function kontYap() {
  const g = new THREE.Group(), kapak = new THREE.Group(), dolu = new THREE.Group(), k = (w, h, d, x, y, z, r, u = g) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w * 1.5, h * 1.5, d * 1.5), new THREE.MeshStandardMaterial({ color:r, roughness:.55 })); m.position.set(x * 1.5, y * 1.5, z * 1.5); m.castShadow = m.receiveShadow = true; havaMal(m.material); u.add(m); return m; }, mavi = '#1d63b8';
  k(1.9, .06, 1.1, 0, .29, 0, mavi); for (const a of [-1, 1]) { k(.05, 1.05, 1.1, a * .925, .78, 0, mavi); k(1.9, 1.05, .05, 0, .78, a * .525, mavi); } k(1.78, .02, .98, 0, .9, 0, '#0c2a50'); kapak.position.set(0, 1.3 * 1.5, .6 * 1.5); g.add(kapak, dolu); k(2.02, .1, 1.22, 0, .04, -.6, '#174f94', kapak); k(1.8, .12, .95, 0, .14, -.65, '#2a78d4', kapak); for (const a of [-1, 1]) { k(.12, .12, .5, a, 1.05, 0, '#174f94'); for (const b of [-1, 1]) k(.2, .28, .16, a * .75, .14, b * .38, '#1c2023'); }
  [[-.6, 1.18, -.1, .42, .3, .5, '#b98a54', .3], [-.1, 1.2, -.22, .5, .28, .36, '#c79b64', -.2], [.42, 1.17, -.1, .45, .34, .45, '#a87a46', .5], [.72, 1.2, -.25, .26, .2, .3, '#e9e6dc', .1], [.15, 1.24, -.3, .3, .1, .22, '#f5f3ea', -.5], [-.38, 1.27, -.32, .26, .08, .2, '#8fc4e8', .7], [-.8, 1.22, -.3, .16, .2, .2, '#dfe9ee', 0]].forEach(([x, y, z, w, h, d, r, a]) => { k(w, h, d, x, y, z, r, dolu).rotation.set(a * .3, a, a * .4); });
  const t = cizim(520, 270, (c, w, h) => { c.fillStyle = mavi; c.fillRect(0, 0, w, h); c.fillStyle = c.strokeStyle = '#fff'; geriSimge(c, w / 2, 100, 56, 17); c.textAlign = 'center'; c.font = '800 46px Figtree,Arial,sans-serif'; c.fillText('GERİ DÖNÜŞÜM', w / 2, 238); }), M = new THREE.MeshStandardMaterial({ map:t, roughness:.6 }); for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 1.32), M); m.position.set(0, 1.17, s * .834); if (s < 0) m.rotation.y = Math.PI; g.add(m); }
  sahne.add(g); return { g, doldur(f) { dolu.visible = f > .02; dolu.position.y = -.42 * (1 - f); kapak.rotation.x = .42 * f; } };
}
const kontA = kontYap(), kontB = kontYap(); kontA.g.position.set(KONT[0], 0, KONT[1]); kontB.g.visible = false; kontB.doldur(0);

/* ---------- Geri dönüşüm aracı ---------- */
/* yerel eksen: ileri +x, sıfır noktası arka dingil */
/* KY: konteynerin araçtaki yeri; YUK: yük tabanının yüksekliği */
const KY = .8, YUK = .95, kamG = new THREE.Group(), kamTeker = [], kamKol = new THREE.Group(); kamG.visible = false; sahne.add(kamG); let kamLamba, kamGeri;
{
  const M = {}, mal = (r, o) => M[r] ??= new THREE.MeshStandardMaterial({ color:r, roughness:.45, ...o }), k = (w, h, d, x, y, z, r, u = kamG) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), r.isMaterial ? r : mal(r)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; u.add(m); return m; };
  k(5.6, .22, 1, 1.3, .62, 0, '#22262a'); k(4.05, .16, 2.26, .45, .86, 0, '#3a4148'); k(4.1, .3, .06, .45, .8, 1.13, '#1d63b8'); k(4.1, .3, .06, .45, .8, -1.13, '#1d63b8'); k(.08, .3, 2.26, -1.6, .8, 0, '#1d63b8'); k(.1, 1.5, 2.1, 2.5, 1.62, 0, '#1d63b8');
  /* kabin */
  k(1.6, 1.15, 2.2, 3.35, 1.18, 0, '#f5f7f8'); k(1.35, .82, 2.1, 3.25, 2.1, 0, '#f5f7f8'); k(.05, .68, 1.86, 3.95, 2.08, 0, '#1c252d'); for (const s of [-1, 1]) { k(.85, .56, .03, 3.35, 2.12, s * 1.055, '#1c252d'); k(.05, .3, .14, 3.98, 2.1, s * 1.25, '#15181a'); k(.06, .2, .36, 4.16, .98, s * .78, '#fff6d8'); k(.06, .2, .26, -1.76, 1, s * .9, '#c3181c'); } k(.12, .26, 2.24, 4.18, .64, 0, '#2b3034'); k(.03, .1, 1.1, 4.17, 1.32, 0, '#1d63b8');
  kamLamba = k(.24, .14, .34, 3.2, 2.6, 0, new THREE.MeshStandardMaterial({ color:'#ff9a1f', emissive:'#ff8a00', emissiveIntensity:0, roughness:.3 })); kamGeri = [-1, 1].map(s => k(.05, .12, .2, -1.77, 1.26, s * .9, new THREE.MeshStandardMaterial({ color:'#dfe4e6', emissive:'#ffffff', emissiveIntensity:0 })));
  for (const x of [0, 3.35]) for (const s of [-1, 1]) { const t = new THREE.Group(); t.position.set(x, .48, s * .98); const l = new THREE.Mesh(new THREE.CylinderGeometry(.48, .48, .34, 20).rotateX(Math.PI / 2), mal('#15181a')), j = new THREE.Mesh(new THREE.CylinderGeometry(.24, .24, .36, 8).rotateX(Math.PI / 2), mal('#b9c0c4')); l.castShadow = true; t.add(l, j); kamG.add(t); kamTeker.push(t); }
  const y = cizim(1400, 100, (c, w, h) => { c.fillStyle = '#1d63b8'; c.fillRect(0, 0, w, h); c.fillStyle = c.strokeStyle = '#fff'; geriSimge(c, 60, 54, 27, 9); geriSimge(c, w - 60, 54, 27, 9); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 74px Figtree,Arial,sans-serif'; c.fillText('BELEDİYE GERİ DÖNÜŞÜM', w / 2, 55, w - 240); }), Y = new THREE.MeshStandardMaterial({ map:y, roughness:.5 }); for (const s of [1, -1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(4.05, .29), Y); m.position.set(.45, .8, s * 1.165); if (s < 0) m.rotation.y = Math.PI; kamG.add(m); }
  /* iki direk ve konteynerin yan kulplarını tutan, iki yana uzayabilen kollar */
  for (const x of [KY - 1.66, KY + 1.62]) { k(.12, 2.1, .16, x, 1.98, 0, '#e3a81c'); k(.12, .14, 1, x, 0, .5, '#f0b92e', kamKol); k(.14, .34, .14, x, -.1, 1, '#c98f12', kamKol); } kamG.add(kamKol);
}
/* yol: parçalar sırayla; v: hız m/sn, geri: geri vites, dur: bekleme. Her 0,05 saniye için [x, z, yön, gidilen yol] */
const KAM = (() => {
  const L = [], an = {}; let yol = 0; const P2 = Math.PI / 2, duz = (x0, z0, x1, z1) => { const n = Math.hypot(x1 - x0, z1 - z0); return { n, f:s => [x0 + (x1 - x0) * s / n, z0 + (z1 - z0) * s / n, (x1 - x0) / n, (z1 - z0) / n] }; }, yay = (cx, cz, r, a0, a1) => ({ n:r * Math.abs(a1 - a0), f:s => { const y = Math.sign(a1 - a0), a = a0 + y * s / r; return [cx + r * Math.cos(a), cz + r * Math.sin(a), -Math.sin(a) * y, Math.cos(a) * y]; } });
  const git_ = (p, v0, v1, geri, s0 = 0, s1 = p.n) => { const n = s1 - s0, T = 2 * n / (v0 + v1), k = Math.round(T / .05); for (let i = 0; i < k; i++) { const t = i / k * T, s = v0 * t + (v1 - v0) * t * t / (2 * T), [x, z, dx, dz] = p.f(s0 + s), g = geri ? -1 : 1; L.push([x, z, Math.atan2(-dz * g, dx * g), yol + s * g]); } yol += n * (geri ? -1 : 1); }, dur = s => { const q = L.at(-1); for (let i = 0; i < s / .05; i++) L.push([q[0], q[1], q[2], yol]); }, simdi = () => L.length * .05;
  let p = duz(120, 25.4, 33.6, 25.4); git_(p, 8, 8, 0, 0, 66); an.ac = simdi() - 1; git_(p, 8, 2.6, 0, 66); git_(yay(33.6, 20.4, 5, P2, 3 * P2), 2.6, 2.6); an.kapa = simdi(); p = duz(33.6, 15.4, 45.2, 15.4); git_(p, 2.6, 2.6, 0, 0, 8.2); git_(p, 2.6, .05, 0, 8.2); an.dur = simdi(); dur(15.5); an.geri = simdi();
  p = duz(45.2, 15.4, 34.1, 15.4); git_(p, .05, 1.7, 1, 0, 1.6); git_(p, 1.7, 1.7, 1, 1.6); p = yay(34.1, 9.9, 5.5, P2, 2 * P2); git_(p, 1.7, 1.7, 1, 0, p.n - 1.2); an.ac2 = simdi() - 3; git_(p, 1.7, .05, 1, p.n - 1.2); an.ileri = simdi(); dur(1.2);
  p = duz(28.6, 9.9, 28.6, 20.2); git_(p, .05, 2.6, 0, 0, 3); git_(p, 2.6, 2.6, 0, 3); git_(yay(23.4, 20.2, 5.2, 0, P2), 2.6, 2.8); an.kapa2 = simdi() + 1; p = duz(23.4, 25.4, -112, 25.4); git_(p, 2.8, 8, 0, 0, 26); git_(p, 8, 8, 0, 26); an.son = simdi(); return { L, an };
})();
const kamAn = ct => S.kam == null ? null : ct - S.kam, kamYer = t => { const i = sik(t / .05, 0, KAM.L.length - 1.001), k = Math.floor(i), u = i - k, a = KAM.L[k], b = KAM.L[k + 1]; let d = b[2] - a[2]; if (d > Math.PI) d -= 6.28318; if (d < -Math.PI) d += 6.28318; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + d * u, a[3] + (b[3] - a[3]) * u]; };
/* kapının açıklığı: 0 kapalı, 1 açık */
const surguAn = t => { if (t == null) return 0; const a = KAM.an, r = (x, y) => { const u = Math.min(ara01(t, x, x + 5), 1 - ara01(t, y, y + 5)); return u * u * (3 - 2 * u); }; return Math.max(r(a.ac, a.kapa), r(a.ac2, a.kapa2)); };
/* aracın yanındakiler kenara çekilir: [x, z] verir */
let kamKac = null, kontKac = null; const kac_ = (x, z) => { if (kontKac) { const [a, b] = kontKac, dx = x - a, dz = z - b, n = Math.hypot(dx, dz); if (n < 2.3) { x = a + dx / (n || 1) * 2.3; z = b + dz / (n || 1) * 2.3; } } if (!kamKac) return [x, z]; const [kx, kz, h] = kamKac, c = Math.cos(h), s = Math.sin(h), dx = x - kx, dz = z - kz, a = dx * c - dz * s, b = dx * s + dz * c; if (a < -2.6 || a > 5.6 || Math.abs(b) > 1.9) return [x, z]; const y = (b < 0 ? -1.9 : 1.9), kn = Math.min(1, (a + 2.6) / .8, (5.6 - a) / .8), q = b + (y - b) * kn; return [kx + a * c + q * s, kz - a * s + q * c]; };
let gorevli = null;
/* her karede: kapılar, araç, konteynerler, görevli */
function kapiKoy(ct) {
  const acik = S.mod === 'normal' || S.mod === 'kat', t = kamAn(ct), var_ = t != null && t >= 0 && t < KAM.an.son && S.mod === 'normal' && !S.rota, g = var_ ? surguAn(t) : 0, x = BKAPI.x0 - .15 + g * 6.2; if (Math.abs(surgu.position.x - x) > .001) { surgu.position.x = x; if (Math.abs((surgu.userData.g ?? 0) - g) > .12 || g === 0 || g === 1) { surgu.userData.g = g; cizer.shadowMap.needsUpdate = true; } }
  kucukKapi.rotation.y = .95 + .55 * ziyaretYakin; kamG.visible = var_; kamKac = kontKac = null;
  const u = var_ ? t - KAM.an.dur : -1, A = (a, b) => ara01(u, a, b), son = S.kamSon, dl = var_ ? 1 : son == null || ct < son ? 1 : ara01(ct, son + 4, son + 75); kontA.doldur(dl); kontB.g.visible = var_; if (gorevli) gorevli.g.visible = false; if (!var_) { kontA.g.position.set(KONT[0], 0, KONT[1]); kontA.g.rotation.y = 0; kontA.g.visible = true; return; }
  const [kx, kz, h, yol] = kamYer(t), geri = t > KAM.an.geri && t < KAM.an.ileri; if (kz < 27 && kz > 0) kamKac = [kx, kz, h]; kamG.position.set(kx, u > 0 && t < KAM.an.geri ? 0 : Math.sin(yol * 3) * .008, kz); kamG.rotation.y = h; kamTeker.forEach(q => { q.rotation.z = -yol / .48; }); kamLamba.material.emissiveIntensity = Math.sin(ct * 9) > 0 ? 2.2 : .1; for (const m of kamGeri) m.material.emissiveIntensity = geri ? 1.6 : 0;
  /* önce boş konteyner sol yana iner, sonra dolu olan sağ yandan yüklenir */
  const KZ = 15.4, SOL = 11.7, arac = (g, y, w) => { const c = Math.cos(h), n = Math.sin(h); g.position.set(kx + KY * c + w * n, y, kz - KY * n + w * c); g.rotation.y = h; }, bw = -(KZ - SOL) * A(1.2, 3.6), by = YUK + .45 * A(0, 1.2) - (YUK + .45) * A(3.6, 5.2), aw = (KONT[1] - KZ) * (1 - A(10.3, 12.8)), ay = (YUK + .45) * A(8.3, 10.3) - .45 * A(12.8, 13.8), it = Math.max(0, t - KAM.an.geri - 6), ik = ara01(it, 0, 7);
  if (u < 5.2) arac(kontB.g, u < 0 ? YUK : by, u < 0 ? 0 : bw); else { kontB.g.position.set(kamYer(KAM.an.dur)[0] + KY, 0, SOL + (KONT[1] - SOL) * ik); kontB.g.rotation.y = 0; }
  if (u < 8.3) { kontA.g.position.set(KONT[0], 0, KONT[1]); kontA.g.rotation.y = 0; } else arac(kontA.g, ay, aw); if (u > 1 && it < 7.5) kontKac = [KONT[0], u < 5.2 ? KZ + bw : kontB.g.position.z];
  const w = u < 0 ? 0 : u < 5.2 ? bw : u < 6.3 ? bw * (1 - A(5.2, 6.3)) : u < 8.3 ? (KONT[1] - KZ) * A(6.9, 8.1) : aw, ky = u < 5.2 ? (u < 0 ? YUK : by) : u < 8.3 ? 1.35 * (1 - Math.abs(2 * A(5.2, 8.1) - 1)) : ay; kamKol.scale.z = Math.sign(w || 1) * Math.max(.12, Math.abs(w)); kamKol.position.y = ky + 1.72;
  /* okulun görevlisi: kulübeden gelir, boş konteyneri dolunun yerine iter, geri döner */
  const gt = t - KAM.an.dur + 3; if (gt > 0) { gorevli ??= (() => { const q = kisiYap('e5'); sahne.add(q.g); return q; })(); const G = gorevli, bz = kontB.g.position.z - 1.28, bek = [KONT[0], SOL - 1.28], yl = (a, b, m) => { const n = Math.hypot(b[0] - a[0], b[1] - a[1]), q = Math.min(1, m / n); return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, Math.atan2(b[0] - a[0], b[1] - a[1]), q >= 1]; }, bas = [27, 10.6];
    let q = yl(bas, bek, gt * 1.75), yuru = !q[3], el = 0, dn = 0; if (q[3]) { if (it <= 0) q[2] = Math.PI * .35; else if (it < 7.2) { q = [KONT[0], bz, 0]; el = 1; } else { q = yl([KONT[0], KONT[1] - 1.28], bas, (it - 7.2) * 1.75); yuru = true; dn = q[3]; } }
    G.g.visible = !dn; G.g.position.set(q[0], 0, q[1]); G.g.rotation.y = q[2]; kisiKis(G, S.hava); const it_ = el && ik > .02 && ik < .98; kisiPoz(G, ct, { gul:.4, jest:false, egil:el ? .22 : 0, ...(yuru || it_ ? { yuru:[ct * 6.2, yuru ? .8 : .6] } : {}), ...(el ? { el:{ sag:[-.24, 1.2, .5], sol:[.24, 1.2, .5] } } : {}) }); }
  const gv = Math.round(t * 5); if (kz < 26 && kamG.userData.g !== gv) { kamG.userData.g = gv; cizer.shadowMap.needsUpdate = true; }
}

/* ---------- Ziyaretçiler: kaldırımdan gelip küçük kapıdan girer, okula uğrar, aynı yoldan çıkar ---------- */
let ziyaretYakin = 0; const ZIYARET = [2, 7, 12, 17, 22].map((i, n) => { const V = (x, y, z) => new THREE.Vector3(x, y, z), s = n % 2 ? 1 : -1, o = (n - 2) * .22, p = [V(s < 0 ? -40.5 : 53.5, .06, 22.35 + o * .4), V(24.2, .06, 22.3 + o * .3), V(24.25, 0, 20.9), V(24.2, 0, 19.4), V(19.5, 0, 17.3 + o), V(10.4 + o, 0, 15.6), V(9.97 + o, 0, 14.6), V(9.97 + o, ICY, 11.3), V(9.97 + o, ICY, 8)]; return { i, p, u:uzunluk(p), v:1.25 + n * .06, f:n * 43 }; });
/* i. yaya ziyaretçiyse onu çizer ve true döndürür */
function ziyaret(i, ct, soguk) {
  const q = ZIYARET.find(z => z.i === i); if (!q || S.toren || S.atik) return false; const L = q.u.at(-1), T = L / q.v, C = T * 2 + 34, t = mod_(ct + q.f, C), d = t < T ? t * q.v : t < T + 26 ? -1 : t < T * 2 + 26 ? L - (t - T - 26) * q.v : -1; if (d < 0) { insanYok(i); return true; }
  const git_ = t < T; yolda(q.p, q.u, d, _v); yolda(q.p, q.u, d + (git_ ? .3 : -.3), _w); const x = _v.x, y = _v.y, z = _v.z, h = Math.atan2(_w.x - x, _w.z - z); if (Math.hypot(x - 24.2, z - 20.9) < 2.2) ziyaretYakin_ = 1; KIS.giy = soguk ? 1 : 0; KIS.sem = false; insanCiz(i, x, y, z, h, d * 3.1 + i, .85, 1.12 + (i % 4) * .04); return true;
}
let ziyaretYakin_ = 0; const ziyaretTik = () => { ziyaretYakin += (ziyaretYakin_ - ziyaretYakin) * .12; ziyaretYakin_ = 0; };

/* ---------- Aracın gelişi ---------- */
const kamyon = { sonra:null,
  /* ön yolu kesen sokaklardaki arabalarla çakışmayan bir an mı */
  uygun(t0) { return [60.5, -46.5].every(X => { const i = KAM.L.findIndex(q => q[1] > 25.3 && Math.abs(q[0] - X) < .3 && (X > 0 || KAM.L.indexOf(q) * .05 > KAM.an.ileri)), t = t0 + i * .05; return araclar.every(({ s, f }) => s.yatay || Math.abs(s.x - X) > 6 || Math.abs(s.yon * (mod_((t + f) * AV, AL) - AL / 2) - 25.4) > 12); }); },
  olur() { return S.mod === 'normal' && !S.rota && !S.toren && !S.atik && ['gez', 'gezgin', 'drone'].includes(bolum); },
  tik(ct) {
    if (oynatim || mesgul) return; const G = BOLUMLER.gezgin; if ((kamKac || kontKac) && bolum === 'gezgin' && !G.ic && !G.hal) [G.x, G.z] = kac_(G.x, G.z); if (S.kam != null && (ct - S.kam > KAM.an.son || ct < S.kam - 1)) { this.sonra = ct + 80 + rast(Math.floor(ct)) * 60; queueMicrotask(() => degis({ kam:null, kamSon:ct })); return; }
    if (S.kam != null || !S.arac || !this.olur()) return; this.sonra ??= ct + 25; if (this.sonra - ct > 200) this.sonra = ct + 25; if (ct > this.sonra && this.uygun(ct)) queueMicrotask(() => { if (S.kam == null) degis({ kam:sayi.ct }); });
  },
  cagir() { if (!this.olur()) { bolumAc('gez'); } degis({ kam:sayi.ct - 6 }); if (bolum === 'gez') git({ a:22, e:24, r:36, h:[36, 1, 18] }); mesaj('Geri dönüşüm aracı geliyor.'); } };
$('#kamCagir').addEventListener('click', () => { if (!$('#ayarlar').hidden) $('#ayarBtn').click(); kamyon.cagir(); });
Object.assign(CEKIM, { kapi1:{ ad:'Sürgülü kapıdan araç giriyor', s:12, kam:KAM.an.ac + 4, f:u => ({ a:158 - 22 * u, e:9, r:17 - 2 * u, h:[29.5 + 2 * u, 1.5, 20 - 1.5 * u] }) }, kapi2:{ ad:'Mavi konteynerler değişiyor', s:15, kam:KAM.an.dur, f:u => ({ a:236 - 40 * u, e:20, r:13.5, h:[45.4, 1.3, 15.4] }) }, kapi3:{ ad:'Boş konteyner yerine itiliyor', s:10, kam:KAM.an.geri + 5, f:u => ({ a:250 - 14 * u, e:17, r:12, h:[45.6, 1, 15.6] }) } });
