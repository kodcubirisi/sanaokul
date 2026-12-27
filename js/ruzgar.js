/* Rüzgâr: bayrağın dalgalanması, seyrek uçuşan yaprak, kâğıt ve toz, ağaçların sallanması.
   Güç 0 ile 1 arasındadır ve yalnız S.ruzgar (oto, yok, az, orta, sert), S.rzf ve sayi.ct'den hesaplanır; klipler aynısını yeniden çizer.
   Kendiliğinden değişen rüzgârın sırası RZ_SIRA'dadır: her sayı RZ_ADIM saniye sürer. */
const RZ_AD = { oto:'Değişken', yok:'Yok', az:'Az', orta:'Orta', sert:'Sert' }, RZ_ADIM = 11, RZ_SIRA = [.32, .3, 0, 0, .28, .62, 1, .95, .4, 0, 0, .55, .3, .85], RZ_TUR = RZ_ADIM * RZ_SIRA.length;
const ruzgar = { tablo:{}, g:0,
  /* bir tur boyunca güç, dalga fazı ve sürüklenen yol, 0,1 saniye arayla */
  al(mod) {
    let q = this.tablo[mod]; if (q) return q; const n = Math.round(RZ_TUR * 10), g = new Float32Array(n + 1), faz = new Float32Array(n + 1), yol = new Float32Array(n + 1), sb = { yok:0, az:.3, orta:.6, sert:.95 }[mod], w = 6.28318 / RZ_TUR, yum = u => u * u * (3 - 2 * u);
    for (let i = 0; i <= n; i++) { const t = i / 10, k = Math.floor(t / RZ_ADIM) % RZ_SIRA.length, a = RZ_SIRA[(k + RZ_SIRA.length - 1) % RZ_SIRA.length], b = RZ_SIRA[k], u = Math.min(1, (t % RZ_ADIM) / 4.5), s = sb ?? a + (b - a) * yum(u), es = Math.sin(t * w * 23) * .5 + Math.sin(t * w * 41 + 1) * .3 + Math.sin(t * w * 67 + 2) * .2; g[i] = Math.max(0, Math.min(1, s * (1 + es * .2))); if (i) { faz[i] = faz[i - 1] + (.5 + g[i] * 8.2) * .1; yol[i] = yol[i - 1] + Math.max(0, g[i] - .3) * 11 * .1; } }
    return this.tablo[mod] = { g, faz, yol, n };
  },
  bak(s, ct) { const q = this.al(s.hava === 'firtina' ? 'sert' : RZ_AD[s.ruzgar] ? s.ruzgar : 'oto'), T = ct + (s.rzf || 0), tur = Math.floor(T / RZ_TUR), x = (T - tur * RZ_TUR) * 10, i = Math.min(q.n - 1, Math.floor(x)), u = x - i, v = a => a[i] + (a[i + 1] - a[i]) * u; return { g:Math.max(v(q.g), s.ruzgar !== 'yok' && (s.hava === 'kar' || s.hava === 'yagmur') ? .25 : 0), faz:v(q.faz) + tur * q.faz[q.n], yol:v(q.yol) + tur * q.yol[q.n] }; }
};

/* ---------- Bayrak ---------- */
{
  const g = bayrak.geometry, p = g.attributes.position; g.userData.ilk = Float32Array.from(p.array);
}
/* rüzgâr kesilince kumaş direğe toplanıp aşağı sarkar; arttıkça gerilir ve ucu sertçe çırpınır */
function bayrakKoy(g, f, ct) {
  const G = bayrak.geometry, p = G.attributes.position, o = G.userData.ilk, sark = 1.33 * (1 - g) ** 2.3, c = [0], s = [0], N = 32, dx = 3 / N, bos = Math.max(0, 1 - g * 2.6), taban = .15 - bayrak.position.y;
  for (let i = 1; i <= N; i++) { const u = i / N, a = sark * (.8 + .2 * Math.min(1, u * 3)) + Math.sin(ct * .8 + u * 3) * .02 * (1 - g); c.push(c[i - 1] + Math.cos(a) * dx); s.push(s[i - 1] + Math.sin(a) * dx); }
  for (let i = 0; i < p.count; i++) {
    const x = o[i * 3], y = o[i * 3 + 1], u = x / 3, k = Math.round(u * N), kok = Math.min(1, u * 3.5), dalga = (Math.sin(x * 2.3 - f + y * .35) * (.03 + .1 * Math.min(1, g * 1.5)) + Math.sin(x * 4.9 - f * 1.63 + y * 1.4) * .055 * g * g) * x * Math.min(1, g * 4), kat = bos * kok * (Math.sin(u * 15 + y * 1.3) * .13 + Math.sin(u * 7 - y * 2.1 + 1) * .07) + bos * Math.sin(ct * .7 + y) * .015;
    p.setXYZ(i, c[k] + bos * kok * Math.sin(y * 3.4 + u * 6) * .04, Math.max(taban, y - s[k] + Math.sin(x * 2.3 - f + 1.2) * .035 * g * x), dalga + kat);
  }
  p.needsUpdate = true; G.computeVertexNormals(); bayrak.rotation.y = (Math.sin(ct * .33) * .12 + Math.sin(ct * .87 + 1) * .05) * (.4 + g);
}

/* ---------- Uçuşanlar ---------- */
const ucusG = new THREE.Group(); ucusG.visible = false; sahne.add(ucusG);
const UCUS = (() => {
  let t = 4711; const r = () => (t = (t * 16807) % 2147483647) / 2147483647, sc = a => a[Math.floor(r() * a.length)], mal = (o = {}) => new THREE.MeshStandardMaterial({ roughness:.95, side:THREE.DoubleSide, ...o });
  /* yer: [x0, x1, z0, z1]: ön bahçe, yan bahçe, arka bahçe, yol */
  const YER = [[-29, 49.6, 12, 20.4], [27, 49.6, -16, 11], [-13, 49.6, -16.6, -10.4], [-48, 62, 21.6, 35]], tur = (n, geo, renk, yuk, boy, hiz, m) => { const q = new THREE.InstancedMesh(geo, mal(m), n); q.frustumCulled = false; ucusG.add(q); const l = []; for (let i = 0; i < n; i++) { const y = YER[[0, 0, 0, 1, 1, 2, 3][Math.floor(r() * 7)]]; l.push({ x0:y[0], en:y[1] - y[0], x:r() * (y[1] - y[0]), z:y[2] + r() * (y[3] - y[2]), z0:y[2], z1:y[3], yuk:yuk * (.35 + r() * .9), boy:boy * (.7 + r() * .6), hiz:hiz * (.7 + r() * .6), f:r() * 6.28, w:.6 + r() * 1.3, es:.42 + r() * .3 }); q.setColorAt(i, cR.set(sc(renk))); } return { q, l }; };
  const kagit = new THREE.PlaneGeometry(.21, .297, 3, 3); { const p = kagit.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, (p.getX(i) ** 2 + p.getY(i) ** 2) * 1.6); kagit.computeVertexNormals(); }
  const L = [tur(26, new THREE.CircleGeometry(.075, 5).scale(1.5, .8, 1), ['#6f8f35', '#8fa63c', '#b98a2e', '#a65f24', '#c9a53a', '#5d7a2c'], 2.6, 1.15, 1), tur(2, kagit, ['#ffffff', '#f6f4ea', '#eef4fa'], 4.2, 1.15, .85)];
  /* toz bulutları */
  const n = 14, p = new Float32Array(n * 3), tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(p, 3)); const tz = new THREE.Points(tg, new THREE.PointsMaterial({ size:7, map:cizim(64, 64, c => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.8)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.clearRect(0, 0, 64, 64); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }), color:'#c9b795', transparent:true, opacity:0, depthWrite:false })); tz.frustumCulled = false; tz.renderOrder = 4; ucusG.add(tz); const tl = Array.from({ length:n }, (_, i) => { const y = YER[[0, 0, 1, 3][i % 4]]; return { x0:y[0], en:y[1] - y[0], x:r() * (y[1] - y[0]), z:y[2] + r() * (y[3] - y[2]), f:r() * 6.28, h:.8 + r() * .5 }; });
  return { L, tz, tl };
})();
const _uE = new THREE.Euler(), _uQ = new THREE.Quaternion(), _uV = new THREE.Vector3(), _uS = new THREE.Vector3(), _uM = new THREE.Matrix4();
function ucusKoy(g, yol, ct) {
  const v = g > .18 && S.mod === 'normal' && !S.rota && !KARLI(S.hava); ucusG.visible = v; if (!v) return; const sm = THREE.MathUtils.smoothstep;
  for (const { q, l } of UCUS.L) { l.forEach((a, i) => {
      const x = mod_(a.x + yol * a.hiz, a.en), kenar = Math.min(1, x / 2, (a.en - x) / 2), k = sm(g, a.es, a.es + .3), ad = yol * a.hiz * .45 * a.w + a.f, zip = Math.abs(Math.sin(ad)) * .6 + Math.max(0, Math.sin(ad * .37 + a.f)) * .8, y = .05 + k * a.yuk * zip, s = a.boy * kenar * sm(g, .18, .34);
      _uE.set(-Math.PI / 2 + k * ad * 1.7, k * ad * 1.1, a.f + k * ad * .8); q.setMatrixAt(i, _uM.compose(_uV.set(a.x0 + x, y, sik(a.z + Math.sin(ad * .6) * .9 * k, a.z0, a.z1)), _uQ.setFromEuler(_uE), _uS.setScalar(Math.max(.0001, s)))); }); q.instanceMatrix.needsUpdate = true; }
  const p = UCUS.tz.geometry.attributes.position; UCUS.tl.forEach((a, i) => { const x = mod_(a.x + yol * a.h, a.en); p.setXYZ(i, a.x0 + x, .7 + Math.sin(yol * .3 + a.f) * .5, a.z + Math.sin(yol * .2 + a.f) * 1.2); }); p.needsUpdate = true; UCUS.tz.material.opacity = .14 * sm(g, .5, .95) * (S.hava === 'acik' || S.hava === 'sonbahar' ? 1 : 0);
}
/* her karede hareketliler() çağırır */
function ruzgarKoy() {
  const ct = sakin && !oynatim && !mesgul ? 24 : sayi.ct, { g, faz, yol } = ruzgar.bak(S, ct); ruzgar.g = g; if (S.mod === 'ic') { ucusG.visible = false; return; } bayrakKoy(g, faz, ct); if (Math.abs(g - (ruzgar.golge ?? 9)) > .22) { ruzgar.golge = g; cizer.shadowMap.needsUpdate = true; } ucusKoy(g, yol, ct); yapraklar.position.set(Math.sin(faz * .32) * .13 * g * g + .06 * g, 0, Math.sin(faz * .23 + 1) * .08 * g * g);
}
{ const k = document.querySelector('#ruzgar'), yaz = () => k.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.rz === S.ruzgar)); k.innerHTML = '<legend>Rüzgâr</legend>' + ['oto', 'yok', 'az', 'sert'].map(n => `<button data-rz="${n}">${RZ_AD[n]}</button>`).join(''); yaz(); k.addEventListener('click', o => { const n = o.target.dataset.rz; if (!n) return; degis({ ruzgar:n }); depo.koy('ruzgar', n); yaz(); }); }
