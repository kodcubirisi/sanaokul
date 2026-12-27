/* Arka bahçedeki anasınıfı oyun parkı, yan bahçedeki üzüm asması ve siyah örtülü oturma yeri.
   Yerleri değiştirmek için PARK ve ASMA sayılarına bakın: [x0, x1, z0, z1], metre. */
const PARK = [-27, -14, -16.3, -9.9], ASMA = [-35.75, -29.3, -16.7, 7], ASMA_ARA = -3.2, ORTU_Y = 2.2;
/* ikili salıncağın yeri ve sallanan parçaları; kaydıraklı kulenin yeri */
const SALINCAK = [-17.2, -14.6], KAYDIRAK = [-23.3, -14.4], salincakG = [];
function bahceKur(sahne) {
  let toh = 77; const r_ = () => (toh = (toh * 16807) % 2147483647) / 2147483647, sec_ = a => a[Math.floor(r_() * a.length)];
  const boru = [], topak = [], yaprak = [], M = new THREE.Matrix4(), Q = new THREE.Quaternion(), UY = new THREE.Vector3(0, 1, 0), V = (x, y, z) => new THREE.Vector3(x, y, z), C = new THREE.Color();
  const cubuk = (a, b, r, renk) => { const p = V(...a), q = V(...b), d = q.clone().sub(p), L = d.length(); boru.push([new THREE.Matrix4().compose(p.add(q).multiplyScalar(.5), new THREE.Quaternion().setFromUnitVectors(UY, d.divideScalar(L)), V(r, L, r)), renk]); };
  const yuvar = (x, y, z, a, b, c, renk) => topak.push([new THREE.Matrix4().makeScale(a, b, c).setPosition(x, y, z), renk]);
  const zemin = (x0, x1, z0, z1, y, map) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map, roughness:1 })); m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; sahne.add(m); };
  konum();

  /* ---- Oyun parkı ---- */
  const [px0, px1, pz0, pz1] = PARK, PM = (px0 + px1) / 2;
  zemin(px0, px1, pz0, pz1, .035, cizim(1024, 504, (c, w, h) => {
    c.fillStyle = '#4f8f6b'; c.fillRect(0, 0, w, h);
    for (const [x, y, r, k] of [[190, 250, 170, '#d9a441'], [530, 270, 190, '#4b87b5'], [860, 190, 150, '#c96a4a'], [840, 440, 110, '#d9a441']]) { c.fillStyle = k; c.beginPath(); for (let i = 0; i <= 40; i++) { const t = i / 40 * 6.2832, q = r * (1 + .09 * Math.sin(t * 3 + x)); c.lineTo(x + q * Math.cos(t), y + q * .82 * Math.sin(t)); } c.fill(); }
    for (let i = 0; i < 9000; i++) { c.fillStyle = r_() < .5 ? '#0000000f' : '#ffffff12'; c.fillRect(r_() * w, r_() * h, 3, 3); }
  }));
  /* renkli alçak çit, ön yüzünde kapı boşluğu */
  const CR = ['#d9534a', '#e8b53a', '#4a90c4', '#5aa562'], cit = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), n = Math.round(L / .34); for (let i = 0; i <= n; i++) { const u = i / n, x = x0 + (x1 - x0) * u, z = z0 + (z1 - z0) * u; kutu('mat', x, .42, z, x1 === x0 ? .05 : .13, .8, x1 === x0 ? .13 : .05, CR[i % 4]); } for (const y of [.25, .62]) kutu('mat', (x0 + x1) / 2, y, (z0 + z1) / 2, Math.max(.035, Math.abs(x1 - x0)), .06, Math.max(.035, Math.abs(z1 - z0)), '#f3f1ea'); };
  cit(px0, pz0, px1, pz0); cit(px0, pz0, px0, pz1); cit(px1, pz0, px1, pz1); cit(px0, pz1, PM - 1, pz1); cit(PM + 1, pz1, px1, pz1);
  /* kaydıraklı kule */
  const [kx, kz] = KAYDIRAK;
  for (const a of [-.75, .75]) for (const b of [-.75, .75]) cubuk([kx + a, 0, kz + b], [kx + a, 2.55, kz + b], .06, '#c8473f');
  kutu('mat', kx, 1.25, kz, 1.6, .1, 1.6, '#e3b23c'); for (const b of [-.75, .75]) kutu('mat', kx, 1.62, kz + b, 1.45, .62, .05, b < 0 ? '#4a90c4' : '#5aa562');
  { const m = new THREE.Mesh(new THREE.ConeGeometry(1.42, .85, 4).rotateY(Math.PI / 4), new THREE.MeshStandardMaterial({ color:'#3f7fb3', roughness:.7, flatShading:true })); m.position.set(kx, 2.95, kz); m.castShadow = true; sahne.add(m); }
  { const s = new THREE.Shape([[.78, 1.3], [2.9, .3], [3.5, .2], [3.5, .12], [2.85, .2], [.78, 1.18]].map(p => new THREE.Vector2(...p))), mal = k => new THREE.MeshStandardMaterial({ color:k, roughness:.45 });
    const g = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth:.7, bevelEnabled:false }), mal('#e9b832')); g.position.set(kx, 0, kz - .35); g.castShadow = true; sahne.add(g);
    for (const b of [-.4, .34]) { const y = new THREE.Mesh(new THREE.ExtrudeGeometry(new THREE.Shape([[.78, 1.52], [2.85, .5], [3.5, .4], [3.5, .12], [2.85, .2], [.78, 1.18]].map(p => new THREE.Vector2(...p))), { depth:.06, bevelEnabled:false }), mal('#d9534a')); y.position.set(kx, 0, kz + b); y.castShadow = true; sahne.add(y); } cubuk([kx + 3.2, 0, kz], [kx + 3.2, .15, kz], .06, '#9aa3a6'); }
  for (const b of [-.32, .32]) cubuk([kx - 1.55, 0, kz + b], [kx - .8, 1.75, kz + b], .04, '#4a90c4'); for (let i = 1; i < 6; i++) { const u = i / 7.2; cubuk([kx - 1.55 + .75 * u, 1.75 * u, kz - .32], [kx - 1.55 + .75 * u, 1.75 * u, kz + .32], .03, '#f3f1ea'); }
  /* ikili salıncak */
  const [sx, sz] = SALINCAK; for (const a of [-1.5, 1.5]) for (const b of [-.75, .75]) cubuk([sx + a, 0, sz + b], [sx + a, 2.1, sz], .055, '#4a90c4'); cubuk([sx - 1.6, 2.1, sz], [sx + 1.6, 2.1, sz], .055, '#d9534a');
  [[-.7, '#e8b53a'], [.7, '#5aa562']].forEach(([a, k]) => { const g = new THREE.Group(), e = (q, r, x, y) => { const m = new THREE.Mesh(q, new THREE.MeshStandardMaterial({ color:r, roughness:.6 })); m.position.set(x, y, 0); m.castShadow = true; g.add(m); }; for (const b of [-.23, .23]) e(new THREE.CylinderGeometry(.012, .012, 1.6, 8), '#7d8588', b, -.8); e(new THREE.BoxGeometry(.5, .045, .24), k, 0, -1.62); g.position.set(sx + a, 2.1, sz); sahne.add(g); salincakG.push(g); });
  /* tahterevalli */
  const tx = -20.6, tz = -11.4; cubuk([tx, 0, tz], [tx, .42, tz], .1, '#8a9396'); cubuk([tx - 1.15, .26, tz], [tx + 1.15, .66, tz], .06, '#e8b53a'); for (const [a, y] of [[-1.05, .3], [1.05, .68]]) { kutu('mat', tx + a, y + .06, tz, .34, .05, .28, '#d9534a'); cubuk([tx + a * .72, y + .02, tz], [tx + a * .72, y + .34, tz], .02, '#5b6366'); cubuk([tx + a * .72, y + .34, tz - .17], [tx + a * .72, y + .34, tz + .17], .02, '#5b6366'); }
  /* kum havuzu */
  const hx = -16.4, hz = -11.5; for (const b of [-1, 1]) { kutu('mat', hx, .12, hz + b, 2.6, .24, .14, '#a9713f'); kutu('mat', hx + b * 1.23, .12, hz, .14, .24, 2, '#a9713f'); } kutu('mat', hx, .1, hz, 2.4, .12, 1.9, '#e2cb95'); yuvar(hx - .4, .16, hz + .2, .42, .2, .36, '#dcc288'); cubuk([hx + .5, .15, hz - .3], [hx + .5, .37, hz - .3], .1, '#d9534a'); cubuk([hx + .75, .15, hz + .4], [hx + .75, .32, hz + .4], .08, '#4a90c4');
  /* bekleyen veliler için bank */
  const bank = (x, z, yon, w = 1.5) => { const o = yer; konum(x, z, yon); for (const a of [-w * .4, w * .4]) kutu('mat', a, .21, 0, .07, .42, .36, '#454c50'); for (const b of [-.13, 0, .13]) kutu('mat', 0, .44, b, w, .045, .11, '#a87445'); for (const y of [.65, .8]) kutu('mat', 0, y, -.22, w, .1, .04, '#a87445'); for (const a of [-w * .4, w * .4]) kutu('mat', a, .62, -.2, .06, .5, .04, '#454c50'); yer = o; };
  bank(-26.3, -13.2, Math.PI / 2);
  { const x = px0 + 1, z = pz1 + .02, m = new THREE.Mesh(new THREE.PlaneGeometry(1.9, .56), new THREE.MeshStandardMaterial({ side:THREE.DoubleSide, roughness:.7, map:cizim(570, 168, (c, w, h) => { c.fillStyle = '#e8b53a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 9; c.strokeRect(9, 9, w - 18, h - 18); c.fillStyle = '#22333c'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 66px Figtree,Arial,sans-serif'; c.fillText('OYUN PARKI', w / 2, h / 2 + 4); }) }));
    m.position.set(px0 + 1.4, 1.45, pz0 + .06); sahne.add(m); for (const a of [-.8, .8]) cubuk([px0 + 1.4 + a, 0, pz0 + .02], [px0 + 1.4 + a, 1.7, pz0 + .02], .035, '#5b6366'); }

  /* Parka açılan kapı (planda "park çıkış kapısı"): bahçeyle aynı düzeyde, merdivensiz */
  { const kx = -14.1, z = -8.5; blok('mat', kx - .8, kx + .8, 0, 2.3, z - .1, z + .02, '#1d2224'); for (const s of [-1, 1]) { blok('mat', kx + s * .37 - .32, kx + s * .37 + .32, .07, 2.16, z - .13, z - .09, '#5f7c86'); blok('mat', kx + s * .1 - .02, kx + s * .1 + .02, .9, 1.3, z - .19, z - .13, '#c8ccce'); }
    blok('mat', kx - 1.05, kx + 1.05, 2.42, 2.52, z - 1, z, '#33383a'); blok('mat', kx - .8, kx + .8, 0, .03, z - .6, z, '#c9c6bd'); }

  /* ---- Yan bahçe ---- */
  const [ax0, ax1, az0, az1] = ASMA, AM = (ax0 + ax1) / 2, yd = '#7fae83';
  zemin(ax0, ax1, az0, ASMA_ARA, .03, cizim(512, 1072, (c, w, h) => { c.fillStyle = '#6f8f4c'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { c.fillStyle = sec_(['#5d7e3f55', '#86a55f55', '#4f6e3655']); c.fillRect(r_() * w, r_() * h, 3, 7); } c.fillStyle = '#b9a988'; c.fillRect(w * .43, 0, w * .16, h); for (let i = 0; i < 900; i++) { c.fillStyle = sec_(['#a3936f', '#cfc1a2']); c.fillRect(w * (.43 + r_() * .155), r_() * h, 6, 5); } }));
  zemin(ax0, ax1, ASMA_ARA, az1, .03, cizim(256, 408, (c, w, h) => { c.fillStyle = '#9b948a'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 17) for (let x = -34; x < w; x += 34) { c.fillStyle = sec_(['#a59d92', '#958d82', '#aca498', '#8d867c']); c.fillRect(x + (y / 17 % 2) * 17 + 1, y + 1, 32, 15); } }));
  /* yeşil bahçe duvarları: aralarında geçiş boşluğu */
  const dv = (x0, x1, z0, z1) => { blok('mat', x0, x1, 0, 1, z0, z1, yd); blok('mat', x0 - .04, x1 + .04, 1, 1.07, z0 - .04, z1 + .04, '#5f8f66'); };
  dv(ax1 - .1, ax1 + .1, az0, -11.6); dv(ax1 - .1, ax1 + .1, -10, ASMA_ARA); dv(ax1 - .1, ax1 + .1, ASMA_ARA, .9); dv(ax1 - .1, ax1 + .1, 2.7, az1); dv(ax0, AM - .7, ASMA_ARA - .1, ASMA_ARA + .1); dv(AM + .7, ax1, ASMA_ARA - .1, ASMA_ARA + .1); dv(ax0, ax1, az1 - .1, az1 + .1);
  /* asma çardağı */
  const cx0 = -35, cx1 = -30.2, cz0 = -13.4, cz1 = -5.2, CY = 2.35, dz = (cz1 - cz0) / 3;
  for (const x of [cx0, cx1]) { for (let i = 0; i < 4; i++) cubuk([x, 0, cz0 + i * dz], [x, CY, cz0 + i * dz], .06, '#7a5a3a'); cubuk([x, CY, cz0 - .25], [x, CY, cz1 + .25], .055, '#7a5a3a'); }
  for (let i = 0; i <= 9; i++) { const z = cz0 + (cz1 - cz0) * i / 9; cubuk([cx0 - .25, CY + .07, z], [cx1 + .25, CY + .07, z], .035, '#8d6c48'); }
  const yaprakAt = (x, y, z, s) => yaprak.push([new THREE.Matrix4().compose(V(x, y, z), Q.setFromEuler(new THREE.Euler(-Math.PI / 2 + (r_() - .5) * 1.1, (r_() - .5) * 1.1, r_() * 6.28)).clone(), V(s, s, s)), sec_(['#5f8f35', '#76a544', '#4d7a2c', '#8bb354', '#6a9a3b'])]);
  /* gövdeler direğin dibinden kıvrılarak çıkar */
  for (const x of [cx0, cx1]) for (let i = 0; i < 4; i++) { const z = cz0 + i * dz; let e = [x + .16, 0, z + .1]; for (let k = 1; k <= 7; k++) { const y = CY * k / 7, n = [x + .11 * Math.cos(k * 1.5), y, z + .11 * Math.sin(k * 1.5)]; cubuk(e, n, .045 - k * .003, '#5d4630'); e = n; if (k > 3) for (let j = 0; j < 4; j++) yaprakAt(n[0] + (r_() - .5) * .4, y + (r_() - .5) * .25, z + (r_() - .5) * .4, .13 + r_() * .07); }
    let y = e; for (let k = 1; k <= 5; k++) { const n = [x + (x < AM ? 1 : -1) * k * .46, CY + .13 + Math.sin(k * 2) * .04, z + Math.sin(k * 1.3 + i) * .35]; cubuk(y, n, .026, '#5d4630'); y = n; } }
  for (let i = 0; i < 760; i++) yaprakAt(cx0 - .3 + r_() * (cx1 - cx0 + .6), CY + .1 + r_() * .2, cz0 - .35 + r_() * (cz1 - cz0 + .7), .14 + r_() * .1);
  for (let i = 0; i < 34; i++) { const x = cx0 + .25 + r_() * (cx1 - cx0 - .5), z = cz0 + r_() * (cz1 - cz0), k = i % 4 ? sec_(['#4b2a5e', '#5b3170', '#3f2450']) : '#a9bf55'; for (let j = 0; j < 11; j++) { const s = Math.floor(j / 4), a = j * 1.7; yuvar(x + Math.cos(a) * (.075 - s * .025), CY - .06 - s * .075, z + Math.sin(a) * (.075 - s * .025), .045, .05, .045, k); } }
  /* küçük ağaçlar ve çiçekler */
  for (const [x, z, h, r] of [[-34.7, -15.6, 1.5, .8], [-31.2, -15.5, 1.2, .7], [-30.4, -4.2, 1.1, .6], [-34.8, -4.1, 1.35, .7]]) { cubuk([x, 0, z], [x, h + .3, z], .06, '#6b5138'); for (let j = 0; j < 6; j++) { const a = j * 1.05, u = j ? r * .55 : 0, s = r * (j ? .55 + r_() * .2 : .8); yuvar(x + Math.cos(a) * u, h + r * (j ? .35 + r_() * .55 : .8), z + Math.sin(a) * u, s, s * .85, s, sec_(['#4f7a37', '#5c8a3f', '#456d33', '#6a9648'])); } }
  for (let i = 0; i < 46; i++) { const sol = i % 2, x = sol ? ax0 + .15 + r_() * .35 : ax1 - .2 - r_() * .35, z = az0 + .4 + r_() * (ASMA_ARA - az0 - .8); if (!sol && z > -11.8 && z < -9.8) continue; cubuk([x, 0, z], [x, .2 + r_() * .1, z], .012, '#4d7a2c'); yuvar(x, .3, z, .06, .05, .06, sec_(['#d9534a', '#e8b53a', '#f3f1ea', '#c86fa8'])); yuvar(x, .09, z, .13, .09, .13, '#5c8a3f'); }

  /* ---- Siyah örtülü oturma yeri: düz, kare bir bez ---- */
  const ox0 = -35.6, ox1 = -29.8, oz0 = -1.9, oz1 = 5.3, on = 20;
  { const g = new THREE.PlaneGeometry(ox1 - ox0, oz1 - oz0, on, on).rotateX(-Math.PI / 2), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = Math.abs(p.getX(i)) / (ox1 - ox0) * 2, v = Math.abs(p.getZ(i)) / (oz1 - oz0) * 2; p.setY(i, -.13 * (1 - u * u) * (1 - v * v) + Math.sin(p.getX(i) * 5) * .008); } g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color:'#17191b', roughness:.95, side:THREE.DoubleSide })); m.position.set((ox0 + ox1) / 2, ORTU_Y, (oz0 + oz1) / 2); m.castShadow = true; sahne.add(m); }
  for (const x of [ox0, ox1]) { for (const z of [oz0, (oz0 + oz1) / 2, oz1]) cubuk([x, 0, z], [x, ORTU_Y + .05, z], .045, '#5b6366'); cubuk([x, ORTU_Y, oz0], [x, ORTU_Y, oz1], .025, '#2a2e30'); } for (const z of [oz0, oz1]) cubuk([ox0, ORTU_Y, z], [ox1, ORTU_Y, z], .025, '#2a2e30');
  for (const [a, b] of [[-.06, 0], [.06, 0]]) for (const z of [oz0, oz1]) kutu('mat', (ox0 + ox1) / 2, ORTU_Y - .1, z + a * .2, ox1 - ox0, .2, .012, '#17191b');
  const masa = (x, z) => { cubuk([x, 0, z], [x, .7, z], .06, '#454c50'); kutu('mat', x, .73, z, 1.1, .05, 1.5, '#b98a5a'); };
  /* oturan kişi: yon 0 iken +z yönüne bakar */
  const oturan = (x, z, yon, ust, alt, ten, bas) => { const c = Math.cos(yon), s = Math.sin(yon), P = (a, y, b) => [x + a * c + b * s, y, z - a * s + b * c]; for (const a of [-.1, .1]) { cubuk(P(a, .54, 0), P(a, .54, .4), .075, alt); cubuk(P(a, .54, .4), P(a, .06, .42), .06, alt); yuvar(...P(a, .05, .48), .06, .05, .1, '#1d2022'); cubuk(P(a * 2.3, .98, 0), P(a * 2.2, .74, .22), .045, ust); cubuk(P(a * 2.2, .74, .22), P(a * 1.2, .76, .42), .04, ust); yuvar(...P(a * 1.1, .77, .45), .045, .04, .045, ten); }
    cubuk(P(0, .5, 0), P(0, 1.02, -.02), .165, ust); yuvar(...P(0, 1.02, -.02), .19, .1, .14, ust); cubuk(P(0, 1.05, 0), P(0, 1.18, 0), .05, ten); yuvar(...P(0, 1.29, .01), .1, .125, .11, ten); yuvar(...P(0, 1.33, -.025), .112, .115, .112, bas); };
  masa(-32.7, -.2); masa(-32.7, 3.6); for (const z of [-.2, 3.6]) { bank(-34, z, Math.PI / 2, 1.7); bank(-31.4, z, -Math.PI / 2, 1.7); for (const [a, b] of [[-.3, -.4], [.3, .35]]) { cubuk([-32.7 + a, .755, z + b], [-32.7 + a, .85, z + b], .032, '#e9d9c0'); } cubuk([-32.7, .755, z], [-32.7, .77, z], .16, '#c9ced0'); }
  oturan(-34, -.55, Math.PI / 2, '#3d5a80', '#2c3038', '#e0b08c', '#3b281a'); oturan(-34, .2, Math.PI / 2, '#8a8f96', '#38424f', '#d9a27c', '#1c1512'); oturan(-31.4, -.2, -Math.PI / 2, '#7a3f58', '#7a3f58', '#e8b996', '#c9b7d6'); oturan(-34, 3.3, Math.PI / 2, '#5c6b52', '#4a4038', '#e0b08c', '#6d5a48'); oturan(-31.4, 3.9, -Math.PI / 2, '#c0a27a', '#38424f', '#d9a27c', '#2a1c14');

  const say = (geo, liste, ek) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness:.75, ...ek }), liste.length); liste.forEach(([a, k], i) => { m.setMatrixAt(i, a); m.setColorAt(i, C.set(k)); }); m.castShadow = m.receiveShadow = true; sahne.add(m); return m; };
  say(new THREE.CylinderGeometry(1, 1, 1, 10), boru); say(new THREE.IcosahedronGeometry(1, 1), topak);
  const yp = new THREE.Shape(); for (let i = 0; i <= 10; i++) { const t = i / 10 * 6.2832, q = i % 2 ? .72 : 1; i ? yp.lineTo(q * Math.cos(t), q * Math.sin(t)) : yp.moveTo(q, 0); } say(new THREE.ShapeGeometry(yp), yaprak, { side:THREE.DoubleSide, roughness:.85 });
}
