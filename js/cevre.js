/* Bahçe, saha, yol, ağaçlar ve mahalle */
const DIS = { x0:-36, x1:50, z0:-17, z1:21 };         // okul arsası

function cevreKur(sahne) {
  const duz = (x0, x1, z0, z1, y, renk, map) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), new THREE.MeshStandardMaterial({ color:map ? '#ffffff' : renk, map, roughness:1 }));
    m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; sahne.add(m); return m;
  };
  duz(-600, 600, -600, 600, -.12, '#a9aa98');
  duz(DIS.x0, DIS.x1, DIS.z0, DIS.z1, 0, '', cizim(1720, 760, (c, w, h) => {       // asfalt + çizgiler, 20 piksel = 1 m
    c.fillStyle = '#5c6165'; c.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { c.fillStyle = rnd() < .5 ? '#00000008' : '#ffffff07'; const s = 2 + rnd() * 5; c.fillRect(rnd() * w, rnd() * h, s, s); }
    const X = v => (v - DIS.x0) * 20, Z = v => (v - DIS.z0) * 20;
    c.fillStyle = '#b8ab8a'; c.fillRect(0, 0, X(-29.5), h); c.fillStyle = '#a5675a'; c.fillRect(X(-31.4), 0, 38, h * .72);
    c.strokeStyle = '#e8ebea'; c.lineWidth = 2.4;
    c.lineWidth = 2; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(X(-19 + i * 2.6), Z(13.2)); c.lineTo(X(-19 + i * 2.6), Z(17.4)); c.stroke(); }
  }));

  konum();
  /* Duvarlar: önde krem duvar ve parmaklık, yanlarda yeşil */
  const yd = '#7fae83', kapi = [25, 31];
  blok('mat', DIS.x0, DIS.x1, 0, 1.7, DIS.z0 - .25, DIS.z0, yd);
  blok('mat', DIS.x0 - .25, DIS.x0, 0, 1.7, DIS.z0, DIS.z1, yd); blok('mat', DIS.x1, DIS.x1 + .25, 0, 1.7, DIS.z0, DIS.z1, yd);
  for (const [a, b] of [[DIS.x0, kapi[0]], [kapi[1], DIS.x1]]) {
    blok('mat', a, b, 0, .9, DIS.z1, DIS.z1 + .3, '#d8cfae');
    for (const y of [1.15, 2]) blok('mat', a, b, y, y + .06, DIS.z1 + .12, DIS.z1 + .18, '#3c4a40');
    for (let x = a + .2; x < b; x += .42) kutu('mat', x, 1.5, DIS.z1 + .15, .04, 1.2, .04, '#3c4a40');
  }
  /* Parmaklığa gerilmiş yeşil bez: dokuma deseni, dikişler, bağlama halkaları ve hafif dalga */
  const bezD = cizim(512, 256, (c, w, h) => {
    c.fillStyle = '#2f8a4c'; c.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 4) { c.fillStyle = y % 8 ? '#0000001c' : '#ffffff14'; c.fillRect(0, y, w, 2); } for (let x = 0; x < w; x += 4) { c.fillStyle = x % 8 ? '#00000018' : '#ffffff10'; c.fillRect(x, 0, 2, h); }
    for (let i = 0; i < 9; i++) { const x = (i * 197) % w, g = c.createLinearGradient(x, 0, x + 44, 0); g.addColorStop(0, '#0b331800'); g.addColorStop(.5, i % 2 ? '#0b33183c' : '#d6ffe022'); g.addColorStop(1, '#0b331800'); c.fillStyle = g; c.fillRect(x, 0, 44, h); }
    c.fillStyle = '#1d6334'; c.fillRect(0, 0, w, 15); c.fillRect(0, h - 15, w, 15); c.fillRect(0, 0, 5, h); for (let x = 32; x < w; x += 64) for (const y of [8, h - 8]) { c.fillStyle = '#d9dedb'; c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); c.fillStyle = '#15301f'; c.beginPath(); c.arc(x, y, 2.4, 0, 7); c.fill(); }
  }); bezD.wrapS = THREE.RepeatWrapping;
  const bezM = new THREE.MeshStandardMaterial({ map:bezD, roughness:.95, side:THREE.DoubleSide });
  for (const [a, b] of [[DIS.x0, kapi[0] - .25], [kapi[1] + .25, DIS.x1]]) {
    const L = b - a, n = Math.round(L / .21), g = new THREE.PlaneGeometry(L, 1.13, n, 3), k = g.attributes.position, u = g.attributes.uv;
    for (let i = 0; i < k.count; i++) { const x = k.getX(i), t = u.getY(i), kabar = .35 + Math.sin(t * Math.PI) * .65; k.setZ(i, kabar * (.022 * Math.sin(x * 7.4) + .02 * Math.sin(x * 3.1 + t * 2)) ); if (t === 1) k.setY(i, k.getY(i) - .018 * (1 - Math.cos(x * 7.4))); u.setX(i, (x + L / 2) / 2.52); }
    g.computeVertexNormals(); const m = new THREE.Mesh(g, bezM); m.position.set((a + b) / 2, 1.5, DIS.z1 + .235); m.castShadow = m.receiveShadow = true; sahne.add(m);
  }
  for (const x of kapi) kutu('mat', x, 1.5, DIS.z1 + .15, .5, 3, .5, '#d8cfae');
  blok('mat', kapi[0] - .3, kapi[1] + .3, 3, 3.5, DIS.z1, DIS.z1 + .3, '#2f6b45');

  /* Yol */
  const Y0 = DIS.z1 + .3;
  /* Okulun ön iki köşesinde dört yol ağzı: ön yolu kesen iki sokak, hem aşağı hem yukarı uzar */
  const SY = [-46.5, 60.5], sw = 4.6, kald = 2.2, on0 = Y0 + 2.4, on1 = Y0 + 13;
  const parcalar = [[-260, SY[0] - sw], [SY[0] + sw, SY[1] - sw], [SY[1] + sw, 260]];
  for (const [a, b] of parcalar) { blok('mat', a, b, -.1, .06, Y0, on0, '#b9b7ae'); blok('mat', a, b, -.1, .06, on1, on1 + 2, '#b9b7ae'); }
  for (const s of SY) {
    duz(s - sw, s + sw, -260, 260, -.035, '#7c7f80');
    for (const y of [-1, 1]) for (const [a, b] of [[-260, Y0], [on1 + 2, 260]]) { const k = s + y * (sw + kald / 2); blok('mat', k - kald / 2, k + kald / 2, -.1, .06, a, b, '#b9b7ae'); }
    for (let z = -200; z < 200; z += 5) if (z < Y0 - 4 || z > on1 + 5) kutu('mat', s, -.02, z, .14, .02, 2.2, '#e4e5e2');
    /* yaya geçitleri: dört kolda da */
    for (let i = -4; i <= 4; i++) { for (const z of [Y0 + .6, on1 + 1.4]) kutu('mat', s + i * .98, -.02, z, .5, .025, 2.4, '#eceeec'); for (const y of [-1, 1]) kutu('mat', s + y * (sw + 1.6), -.02, (on0 + on1) / 2 + i * 1.12, 2.4, .025, .56, '#eceeec'); }
    /* dur levhaları */
    for (const [dx, z] of [[-sw - .5, Y0 - .6], [sw + .5, on1 + 2.6]]) { kutu('mat', s + dx, 1.3, z, .08, 2.6, .08, '#8a9092'); kutu('mat', s + dx, 2.5, z, .7, .7, .06, '#c4262d'); kutu('mat', s + dx, 2.5, z, .5, .13, .08, '#ffffff'); }
  }
  duz(-260, 260, Y0 + 2.4, Y0 + 13, -.03, '#7c7f80');
  for (let x = -40; x < 55; x += 1.6) kutu('mat', x, -.01, Y0 + 2.48, .8, .16, .18, (x / 1.6 | 0) % 2 ? '#e0b63a' : '#d9d8d0');
  for (let x = -160; x < 160; x += 5) if (SY.every(s => Math.abs(x - s) > sw + 4)) kutu('mat', x, -.02, Y0 + 8.4, 2.2, .02, .14, '#e4e5e2');
  const araba = (x, z, renk, yuk = 1.45, uz = 4.2, aci = 0) => {
    konum(x, z, aci); x = z = 0;
    kutu('mat', x, .62, z, uz, .62, 1.75, renk); kutu('mat', x - .15, .9 + (yuk - .9) / 2, z, uz * .62, yuk - .9, 1.55, '#263036'); kutu('mat', x - .15, yuk, z, uz * .56, .07, 1.45, renk);
    for (const a of [-1, 1]) for (const b of [-1, 1]) kutu('mat', x + a * uz * .31, .32, z + b * .82, .62, .62, .2, '#17191a');
    konum();
  };
  [[-16,'#b3262a'],[-3,'#e8e9e7',2.1,4.9],[3.5,'#eceded',2.4,5.4],[10,'#7fb7bd'],[37,'#4d5a66']].forEach(a => araba(a[0], Y0 + 3.7, a[1], a[2], a[3]));
  /* hareket eden araçlar canli.js içinde */

  /* Bahçedeki tek pota: merdiven kulesinin yan duvarında, camın sağında */
  konum(26, -5, Math.PI / 2);
  for (const a of [-.45, .45]) { kutu('mat', a, 3.75, .48, .08, .08, .96, '#1f59b5'); kutu('mat', a, 3.2, .48, .08, .08, .96, '#1f59b5'); }
  kutu('mat', 0, 3.47, .04, 1.3, .9, .08, '#1f59b5'); kutu('mat', 0, 3.5, .95, 2.04, 1.29, .06, '#1f59b5'); kutu('mat', 0, 3.5, .985, 1.8, 1.05, .06, '#f2f4f4'); kutu('mat', 0, 3.38, 1.03, .6, .45, .04, '#1f59b5');
  { const c = new THREE.Mesh(new THREE.TorusGeometry(.23, .025, 8, 24), new THREE.MeshStandardMaterial({ color:'#e0592a' })); c.rotation.x = Math.PI / 2; c.position.set(0, 3.05, 1.28); c.updateMatrix(); c.applyMatrix4(yer); sahne.add(c); }
  konum();

  /* Bayrak direği ve bayrak */
  const F = [21.3, 7.4];                                // iç köşe: bayrak, büst ve kulübe çapraz bir sırada, önden de sahadan da bakınca soldan sağa
  kutu('mat', F[0], 5, F[1], .12, 10, .12, '#dfe3e3'); kutu('mat', F[0], .15, F[1], 1.2, .3, 1.2, '#b9b7ae');
  const bt = cizim(600, 400, (c, w, G) => {
    c.fillStyle = '#e30a17'; c.fillRect(0, 0, w, G); const d = (x, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x * G, G / 2, r * G, 0, 7); c.fill(); };
    d(.5, .25, '#fff'); d(.5625, .2, '#e30a17'); c.fillStyle = '#fff'; c.beginPath();
    for (let i = 0; i < 10; i++) { const r = (i % 2 ? .0477 : .125) * G, t = Math.PI + i * Math.PI / 5; c.lineTo(.8208 * G + r * Math.cos(t), G / 2 + r * Math.sin(t)); } c.fill();
  });
  const bayrak = new THREE.Mesh(new THREE.PlaneGeometry(3, 2, 18, 4).translate(1.5, 0, 0), new THREE.MeshStandardMaterial({ map:bt, side:THREE.DoubleSide, roughness:.8 }));
  bayrak.position.set(F[0] + .06, 8.85, F[1]); bayrak.rotation.y = Math.PI / 4; bayrak.castShadow = true; sahne.add(bayrak);
  const bp = bayrak.geometry.attributes.position;
  const dalga = t => { for (let i = 0; i < bp.count; i++) { const x = bp.getX(i); bp.setZ(i, Math.sin(x * 2.3 - t * 3.4) * .13 * x); } bp.needsUpdate = true; bayrak.geometry.computeVertexNormals(); };

  /* Bayrağın yanında Atatürk büstü, onun yanında bekçi kulübesi */
  const levha = (w, h, x, y, z, map) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness:.6 })); m.position.set(x, y, z); m.receiveShadow = true; m.updateMatrix(); m.applyMatrix4(yer); sahne.add(m); };
  konum(22.8, 5.6, Math.PI / 4);
  const bx = 0, bz = 0, mermer = '#e9e6de';
  kutu('mat', bx, .1, bz, 2.5, .2, 2.1, '#c9c5ba'); kutu('mat', bx, .28, bz, 1.9, .16, 1.6, mermer); kutu('mat', bx, 1.16, bz, 1.12, 1.6, .92, mermer); kutu('mat', bx, 2, bz, 1.3, .12, 1.08, '#d8d4c9');
  levha(.92, .5, bx, 1.28, bz + .465, cizim(460, 250, (c, w, h) => { c.fillStyle = '#7d6235'; c.fillRect(0, 0, w, h); c.strokeStyle = '#e8d59c'; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20); c.fillStyle = '#fff3cf'; c.textAlign = 'center'; c.font = '700 42px Figtree,Arial,sans-serif'; c.fillText('Mustafa Kemal', w / 2, 84); c.font = '800 62px Figtree,Arial,sans-serif'; c.fillText('ATATÜRK', w / 2, 150); c.font = '700 36px Figtree,Arial,sans-serif'; c.fillText('1881 – 1938', w / 2, 208); }));
  { const tunc = new THREE.MeshStandardMaterial({ color:'#a57c3c', roughness:.42, metalness:.35 }), koyu = new THREE.MeshStandardMaterial({ color:'#7f5d2a', roughness:.5, metalness:.3 }), g = new THREE.Group();
    const p = (geo, x, y, z, m = tunc, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.scale.set(sx, sy, sz); q.rotation.set(rx, 0, rz); q.castShadow = true; g.add(q); }, kure = new THREE.SphereGeometry(1, 28, 20), kutuG = new THREE.BoxGeometry(1, 1, 1);
    p(new THREE.CylinderGeometry(.2, .27, .14, 24), 0, .07, 0);                                                         // ayak
    p(new THREE.LatheGeometry([[0, 0],[.2, 0],[.33, .1],[.44, .26],[.46, .38],[.38, .48],[.2, .55],[.13, .6],[0, .6]].map(a => new THREE.Vector2(...a)), 32), 0, .12, 0, tunc, 1.24, 1, .68);      // omuz ve göğüs
    for (const s of [-1, 1]) { p(kutuG, s * .105, .47, .305, koyu, .085, .3, .035, -.2, -s * .38); }                           // ceket yakaları
    p(kutuG, 0, .5, .295, koyu, .05, .24, .04, -.25);                                                                 // kravat
    p(new THREE.CylinderGeometry(.115, .14, .22, 20), 0, .76, .01);                                                     // boyun
    p(kure, 0, 1.02, .02, tunc, .185, .25, .21); p(kure, 0, .89, .07, tunc, .125, .11, .13);                              // baş ve çene
    p(kure, 0, 1.12, -.03, koyu, .198, .185, .215); p(kure, 0, 1.23, .07, koyu, .15, .065, .12, -.25);                    // geriye taranmış saç
    p(kutuG, 0, 1, .228, tunc, .042, .11, .06, -.2); p(kutuG, 0, .905, .2, koyu, .085, .012, .02);                        // burun ve ağız
    for (const s of [-1, 1]) { p(kutuG, s * .075, 1.075, .205, koyu, .085, .018, .035, 0, -s * .07); p(kure, s * .073, 1.035, .195, koyu, .028, .014, .018); p(kure, s * .187, 1, .01, tunc, .025, .055, .035); }
    g.scale.setScalar(1.25); g.position.set(bx, 2.06, bz); g.updateMatrix(); g.applyMatrix4(yer); sahne.add(g); }
  konum(24.9, 4.15, Math.PI / 4);
  const kx = 0, kz = 0, kw = .95;
  kutu('mat', kx, .08, kz, 2.2, .16, 2.2, '#a9aaa4'); kutu('mat', kx, .66, kz, kw * 2, 1, kw * 2, '#fbfcfc'); kutu('mat', kx, 1.2, kz, kw * 2 + .06, .1, kw * 2 + .06, '#d3d8d8');
  kutu('isik', kx, 1.75, kz, kw * 2 - .12, 1, kw * 2 - .12, '#5f7c86'); kutu('mat', kx, 2.36, kz, kw * 2, .24, kw * 2, '#fbfcfc');
  for (const a of [-1, 1]) for (const b of [-1, 1]) kutu('mat', kx + a * (kw - .05), 1.75, kz + b * (kw - .05), .1, 1.05, .1, '#fbfcfc');
  kutu('mat', kx, 1.75, kz + kw - .04, .06, 1, .06, '#fbfcfc'); kutu('mat', kx, 2.55, kz, 2.2, .14, 2.1, '#fbfcfc');
  kutu('mat', kx - kw, 1.18, kz, .06, 2.04, .84, '#d3d8d8'); kutu('mat', kx - kw - .03, 1.75, kz, .03, .7, .56, '#5f7c86'); kutu('mat', kx - kw - .05, 1.12, kz + .3, .05, .05, .14, '#d9dddd');   // kapı
  levha(1.3, .22, kx, 2.36, kz + kw + .01, cizim(520, 88, (c, w, h) => { c.fillStyle = '#1f5fa8'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '800 58px Figtree,Arial,sans-serif'; c.fillText('GÜVENLİK', w / 2, h / 2 + 3); }));

  /* Mavi konteyner: bahçenin sağ ön köşesinde */
  konum();
  const konteyner = (x, z, yazi) => { const gx = 0, gz = 0, o = 1.5; yer = new THREE.Matrix4().makeScale(o, o, o).setPosition(x, 0, z); const mavi = '#1d63b8';
  kutu('mat', gx, .78, gz, 1.9, 1.05, 1.1, mavi); kutu('mat', gx, 1.34, gz, 2.02, .1, 1.22, '#174f94'); kutu('mat', gx, 1.44, gz - .05, 1.8, .12, .95, '#2a78d4');
  for (const a of [-1, 1]) { kutu('mat', gx + a * 1, 1.05, gz, .12, .12, .5, '#174f94'); for (const b of [-1, 1]) kutu('mat', gx + a * .75, .14, gz + b * .38, .2, .28, .16, '#1c2023'); }
  const geri = cizim(520, 270, (c, w, h) => { c.fillStyle = mavi; c.fillRect(0, 0, w, h); c.fillStyle = c.strokeStyle = '#fff'; c.lineWidth = 17; for (let i = 0; i < 3; i++) { c.save(); c.translate(w / 2, 100); c.rotate(i * 2 * Math.PI / 3); c.beginPath(); c.arc(0, 0, 56, -2.25, -.85); c.stroke(); c.translate(56 * Math.cos(-.78), 56 * Math.sin(-.78)); c.rotate(-.78 + Math.PI / 2); c.beginPath(); c.moveTo(-6, -25); c.lineTo(28, 0); c.lineTo(-6, 25); c.fill(); c.restore(); } c.textAlign = 'center'; c.font = '800 50px Figtree,Arial,sans-serif'; c.fillText(yazi, w / 2, 238); });
  levha(1.7, .88, gx, .78, gz + .556, geri);
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.7, .88), new THREE.MeshStandardMaterial({ map:geri, roughness:.6 })); m.position.set(gx, .78, gz - .556); m.rotation.y = Math.PI; m.updateMatrix(); m.applyMatrix4(yer); sahne.add(m); }   // arka yüzü
    konum();
  };
  konteyner(47, 19.2, 'ÇÖP');

  /* Lambalar */
  const lambalar = [[-14, 19], [6, 19], [16.5, 19], [-34.5, -8]].map(([x, z]) => {
    kutu('mat', x, 3, z, .12, 6, .12, '#6a7172'); kutu('mat', x, 6, z - .5, .12, .1, 1.2, '#6a7172'); kutu('isik', x, 5.92, z - 1, .35, .12, .5, '#f5efdc');
    const l = new THREE.PointLight('#ffd08a', 0, 26, 1.6); l.position.set(x, 5.6, z - 1); sahne.add(l); return l;
  });

  /* Ağaçlar: bahçede yalnız sağ ön köşedeki, gerisi sokakta */
  const ag = [[43.4,19],[-54.5,16],[-38.4,41],[52.5,41],[68.8,15]];
  const govde = new THREE.InstancedMesh(new THREE.CylinderGeometry(.13, .2, 1, 7), new THREE.MeshStandardMaterial({ color:'#6b5138', roughness:1 }), ag.length);
  const yap = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), new THREE.MeshStandardMaterial({ roughness:1, flatShading:true }), ag.length * 5), M = new THREE.Matrix4(), C = new THREE.Color();
  ag.forEach(([x, z], i) => {
    const h = 1.7 + rnd() * 1.1, r = 1.1 + rnd() * .5;
    govde.setMatrixAt(i, M.makeScale(1, h + .8, 1).setPosition(x, (h + .8) / 2, z));
    for (let j = 0; j < 5; j++) { const t = j * 1.6 + rnd(), u = j ? r * .7 : 0, s = r * (j ? .65 + rnd() * .3 : 1.05);
      yap.setMatrixAt(i * 5 + j, M.makeRotationY(rnd() * 6).scale(new THREE.Vector3(s, s * .9, s)).setPosition(x + Math.cos(t) * u, h + r * .7 + (j ? rnd() * r * .8 : r * .5), z + Math.sin(t) * u));
      yap.setColorAt(i * 5 + j, C.set(sec(['#4f7a37','#5c8a3f','#456d33','#6a9648']))); }
  });
  govde.castShadow = yap.castShadow = yap.receiveShadow = true; sahne.add(govde, yap);

  kovalariBosalt(sahne, CMAL);
  const mahalle = new THREE.Group(); sahne.add(mahalle);
  /* Mahalle evleri: ayrı grupta, bina saydamken gizlenir */
  const evler = [], ek = (x, z, w, d, h) => evler.push([x, z, w, d, h]);
  for (let gx = -13; gx <= 13; gx++) for (let gz = -12; gz <= 9; gz++) {
    const x = gx * 18 + rnd() * 4, z = gz * 17 + (gz > 0 ? 9 : -7) + rnd() * 3, w = 10 + rnd() * 3.5, d = 9 + rnd() * 3.5;
    if (Math.hypot(x, z) > 215 || rnd() < .1) continue;
    if (x > DIS.x0 - 9 && x < DIS.x1 + 9 && z > DIS.z0 - 9 && z < 46) continue;
    if (z > 10 && z < 47) continue;
    if (SY.some(s => Math.abs(x - s) < sw + kald + w / 2 + .8)) continue;
    ek(x, z, w, d, (z > 40 ? 5.6 : 8.4) + Math.floor(rnd() * 3) * (z > 40 ? 1 : 2.8));
  }
  const catiG = new THREE.ConeGeometry(Math.SQRT1_2, 1, 4, 1).rotateY(Math.PI / 4);
  const catilar = new THREE.InstancedMesh(catiG, new THREE.MeshStandardMaterial({ roughness:1, flatShading:true }), evler.length);
  evler.forEach(([x, z, w, d, h], i) => {
    kutu('mat', x, h / 2, z, w, h, d, sec(['#e6dcc4','#efe9dc','#d9c3a4','#bd9682','#d8dcd6','#9c6555','#e9e2c6','#cdd5cf']));
    catilar.setMatrixAt(i, M.makeScale(w + 1.2, 2.3, d + 1.2).setPosition(x, h + 1.15, z)); catilar.setColorAt(i, C.set(sec(['#94604f','#a06d5a','#845247','#956a58','#7f685b'])));
    for (let y = 1.6; y < h - 1; y += 2.8) for (const s of [-1, 1]) for (const k of [-.32, 0, .32]) {
      kutu(rnd() < .4 ? 'isik' : 'cam', x + k * w, y, z + s * (d / 2 + .01), 1.3, 1.25, .06, '#3b484d');
      if (k) kutu(rnd() < .4 ? 'isik' : 'cam', x + s * (w / 2 + .01), y, z + k * d, .06, 1.25, 1.2, '#3b484d');
    }
  });
  catilar.castShadow = true; mahalle.add(catilar);
  /* Ufuktaki siteler */
  for (let i = 0; i < 16; i++) { const t = -2.75 + i * .15 + rnd() * .05, r = 250 + rnd() * 40, h = 38 + rnd() * 22, x = Math.cos(t) * r, z = Math.sin(t) * r;
    kutu('mat', x, h / 2, z, 17, h, 15, sec(['#cfd2d2','#dcd8cf','#bcc4c8']));
    for (let y = 4; y < h - 2; y += 4) kutu(rnd() < .4 ? 'isik' : 'cam', x, y, z + 7.6, 14, 1.4, .1, '#6f7f88'); }
  kovalariBosalt(mahalle, CMAL);
  return { dalga, lambalar, bayrak, mahalle, yapraklar:yap };
}
