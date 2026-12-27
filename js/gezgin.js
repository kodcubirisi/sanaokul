/* Öğrenci ol: seçilen öğrenciyle bahçede ve okulun içinde yürüyüş. İki bakış vardır: öğrencinin gözünden ve arkasından, biraz yukarıdan.
   Öğrencinin yeri sayi.gx…'te, seçimi S.gezgin'de durur; klipler bu yüzden aynı yürüyüşü yeniden çizebilir. */
const GOZ_BOY = 1.42, GIRIS = { x0:6.87, x1:12.57, z:11.4, son:14.46 };      // ana girişin düzlüğü ve basamakları
/* Bahçede içinden geçilemeyen yerler: [x0, x1, z0, z1] */
const BENGEL = [[12.6, 22, 8.4, 11.5], [6.7, 6.95, 8.4, 14.4], [12.5, 12.75, 8.4, 14.4], [-8.4, -4.9, 8.4, 13.6], [20.5, 21.9, 3, 4.4], [22.1, 24.9, 5.6, 8.4], [21.9, 24.7, 10, 12.8], [44.2, 47.8, 18.1, 20.3],
  [PARK[0] - .1, PARK[1] + .1, PARK[2] - .1, PARK[2] + .1], [PARK[0] - .1, PARK[0] + .1, PARK[2], PARK[3]], [PARK[1] - .1, PARK[1] + .1, PARK[2], PARK[3]], [PARK[0], (PARK[0] + PARK[1]) / 2 - 1, PARK[3] - .1, PARK[3] + .1], [(PARK[0] + PARK[1]) / 2 + 1, PARK[1], PARK[3] - .1, PARK[3] + .1],
  [-25, -19.7, -15.3, -13.5], [-18.9, -15.5, -15.2, -14], [-21.8, -19.4, -11.6, -11.2], [-17.8, -15, -12.6, -10.4], [-26.7, -26, -14, -12.4],
  [ASMA[1] - .1, ASMA[1] + .1, ASMA[2], -11.6], [ASMA[1] - .1, ASMA[1] + .1, -10, .9], [ASMA[1] - .1, ASMA[1] + .1, 2.7, ASMA[3]], [ASMA[0], ASMA[1], ASMA[3] - .1, ASMA[3] + .1], [ASMA[0], (ASMA[0] + ASMA[1]) / 2 - .7, ASMA_ARA - .1, ASMA_ARA + .1], [(ASMA[0] + ASMA[1]) / 2 + .7, ASMA[1], ASMA_ARA - .1, ASMA_ARA + .1], [-34.4, -31, -1.1, .7], [-34.4, -31, 2.7, 4.5]];
Object.assign(sayi, { gx:12, gy:0, gz:18, ga:0, gf:0, gn:0, gs:0 });
const bahceYer = (x, z) => x > GIRIS.x0 && x < GIRIS.x1 && z > 8.4 && z < GIRIS.son ? ICY * (1 - sik((z - GIRIS.z) / (GIRIS.son - GIRIS.z), 0, 1)) : 0;
const bahceKapali = (x, z, p = .32) => karAdam.visible && Math.hypot(x - ADAM[0], z - ADAM[1]) < .55 + p || x < DIS.x0 + .5 || x > DIS.x1 - .5 || z < DIS.z0 + .5 || z > DIS.z1 - .5 || DKUTU.some(b => x > b[0] - p && x < b[3] + p && z > b[2] - p && z < b[5] + p) || BENGEL.some(b => x > b[0] - p && x < b[1] + p && z > b[2] - p && z < b[3] + p) || S.nesne.some(n => !['seksek', 'satranc'].includes(n.t) && Math.hypot(x - n.x, z - n.z) < (n.t === 'cardak' ? 2 : 1) * (n.s || 1));

/* sırt çantası */
const cantaG = new THREE.Group(); { const k = (g, r, x, y, z) => { const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color:r, roughness:.8 })); m.position.set(x, y, z); m.castShadow = true; cantaG.add(m); }; k(new THREE.CapsuleGeometry(.13, .2, 5, 14).scale(1.12, 1, .72), '#1f5fa8', 0, 1.04, -.23); k(new THREE.CapsuleGeometry(.085, .09, 4, 12).scale(1.15, 1, .6), '#2f7dd1', 0, .95, -.31); k(new THREE.BoxGeometry(.19, .02, .02), '#f2c21a', 0, 1.07, -.325); for (const s of [-1, 1]) k(new THREE.BoxGeometry(.045, .32, .03), '#17497f', s * .12, 1.12, .155); cantaG.visible = false; sahne.add(cantaG); }
/* seçilen öğrenciyi o anki yerine çizer; insanlariKoy her karede çağırır */
function oyuncuKoy() {
  const g = S.gezgin, hal = g?.hal, sal = hal?.tip === 'salincak', v = g && g.bak === 'arka' && !g.gizli && (S.mod === 'normal' || S.mod === 'ic'); for (let i = 0; i < OYUN; i++) insanYok(OYUN0 + i); for (const p of gezKisi) if (p) p.g.visible = false; cantaG.visible = !!v && !hal; salonHal.konusan(sayi.ct);
  salincakG.forEach((s, i) => { s.rotation.x = sal && hal.i === i ? -sayi.gs : Math.sin(sayi.ct * .9 + i * 2) * .025; }); if (!v) return;
  if (!gezKisi[g.kim]) { gezKisi[g.kim] = kisiYap(GKIM[g.kim]); gezKisi[g.kim].g.rotation.order = 'YXZ'; sahne.add(gezKisi[g.kim].g); } const p = gezKisi[g.kim], G = p.g, b = p.boy, t = sayi.ct, yon = (sayi.ga + 180) * R; G.visible = true; G.position.set(sayi.gx, sayi.gy, sayi.gz); G.rotation.set(0, yon, 0); p.golge.visible = !hal;
  kisiKis(p, S.mod === 'ic' ? null : S.hava); const sem = !hal && S.mod === 'normal' && YAGMURLU(S.hava) && sayi.gy < 1; kisiSem(p, sem ? -1 : 0);
  if (!hal) { kisiPoz(p, t, { gul:.65, yuru:[sayi.gf, sayi.gn], ...(sem ? { el:{ sag:SEM_EL(-1) } } : karEl(g, t)) }); cantaG.position.set(sayi.gx - Math.sin(yon) * -.06, sayi.gy + Math.abs(Math.sin(sayi.gf)) * .018 * sayi.gn + .03, sayi.gz - Math.cos(yon) * -.06); cantaG.rotation.y = yon; cantaG.scale.setScalar(.88); return; }
  if (hal.tip === 'otur') { const sira = hal.yer === 'sinif'; kisiPoz(p, t, { gul:.6, otur:1.5, diz:1.45, bakis:sira ? [0, -.15] : [0, .05], basla:[Math.sin(t * .31) * .12, sira ? .1 : -.04, 0], el:sira ? { sag:[-.15 + Math.sin(t * 3) * .012, 1.17, .34], sol:[.17, 1.17, .32] } : { sag:[-.1, 1.0, .27], sol:[.1, 1.0, .27] } }); return; }
  if (sal) { const h = salincakYer(hal.i, sayi.gs); G.rotation.x = -sayi.gs; G.position.set(h[0], h[1] - .86 * b * Math.cos(sayi.gs), h[2] + .86 * b * Math.sin(sayi.gs)); kisiPoz(p, t, { gul:1, otur:1.42, diz:sik(.75 - sayi.gs * 1.1, .05, 1.6), el:{ sag:[-.235 / b, 1.3, .06], sol:[.235 / b, 1.3, .06] }, disa:[.6, .6] }); return; }
  const q = kaydirakPoz(sayi.gs, b); G.position.set(q.x, q.y, q.z); kisiPoz(p, t, { gul:1, ...q.poz });
}
/* "Öğrenci ol"daki üç öğrenci, kisi.js'teki kişilerdendir */
const GKIM = ['z1', 'z2', 'o1'], gezKisi = [];
/* salıncağın oturağı: ip dikeyken gs = 0; öğrenci okula doğru bakar */
const salincakYer = (i, a) => [SALINCAK[0] + (i ? .7 : -.7), 2.1 - 1.52 * Math.cos(a), SALINCAK[1] + 1.52 * Math.sin(a)];
/* merdivenden çık, kulede yürü, otur, kay, ayağa kalk; t saniye */
const KAY_SURE = 5.7;
function kaydirakPoz(t, b) {
  const [kx, kz] = KAYDIRAK, u = (a, c) => kis((t - a) / (c - a)), y = (p, q, s) => p + (q - p) * s, H = .86 * b, e = q => q * q * (3 - 2 * q);
  if (t < 1.9) { const s = u(0, 1.9); return { x:kx + y(-1.85, -.85, s), y:Math.max(0, y(-.1, 1.3, s)), z:kz, poz:{ yuru:[t * 6.5, 1.15], egil:.22, el:{ sag:[-.3, 1.15 + Math.sin(t * 6.5) * .09, .3], sol:[.3, 1.15 - Math.sin(t * 6.5) * .09, .3] } } }; }
  if (t < 2.7) { const s = u(1.9, 2.7); return { x:kx + y(-.85, .55, s), y:1.3, z:kz, poz:{ yuru:[t * 7, .8 * (1 - s * .6)] } }; }
  if (t < 3.3) { const s = e(u(2.7, 3.3)); return { x:kx + y(.55, .8, s), y:y(1.3, 1.36 - H, s), z:kz, poz:{ otur:.02 + s * 1.2, diz:Math.sin(s * 3.14) * .9 + .1, el:{ sag:[-.3, y(1, .98, s), .1], sol:[.3, y(1, .98, s), .1] } } }; }
  if (t < 4.9) { const s = u(3.3, 4.9) ** 1.6, x = y(.8, 3.25, s), yz = x < 2.9 ? y(1.33, .36, (x - .78) / 2.12) : y(.36, .28, (x - 2.9) / .6), d = e(kis((x - 2.5) / .5)); return { x:kx + x, y:yz + .05 - H, z:kz, poz:{ otur:y(1.08, 1.45, d), diz:.06, egil:-.12 * (1 - d), kas:1, el:{ sag:[-.42, 1.45, .12], sol:[.42, 1.45, .12] }, disa:[.8, .8] } }; }
  const s = e(u(4.9, KAY_SURE)); return { x:kx + y(3.25, 4, s), y:y(.33 - H, 0, s), z:kz, poz:{ otur:1.45 * (1 - s) + .01, diz:Math.sin(s * 3.14) * 1.3 + .05, egil:Math.sin(s * 3.14) * .4 } };
}

const GYER = [['Bahçe', 11.5, 16.6, 8, null], ['Bahçe: ön taraf', -4, 18, 20, null], ['Oyun parkı', -20.5, -8.9, 0, null], ['Kaydırak ve salıncak', -21.2, -12.7, 20, null], ['Asmalı bahçe', -28.5, -10.8, 90, null], ['Pota', 33, -5, 90, null], ['Giriş', 9.9, 7.3, 0, 0], ['5-D sınıfı', 5.6, -5, 80, 0], ['Kantin', 15.9, 1.4, 180, 0], ['1. kat koridoru', 5, 0, 90, KOT], ['Fen laboratuvarı', 11.2, 2.7, 150, KOT], ['Resim sergisi', -11.4, -.4, 106, KOT], ['Çay ocağı', -20.2, -.3, 90, KOT], ['Kadın mescidi', -19.95, -.4, 32, KOT], ['1. kat yangın merdiveni', -16.6, .3, 0, KOT], ['3. kat koridoru', 4, 0, 90, 3 * KOT], ['Bilişim sınıfı', -16.3, 3, 160, 3 * KOT], ['Kütüphane', -26.2, -2.6, -28, 3 * KOT], ['Sağ yangın merdiveni', -16.1, .5, 0, 3 * KOT], ['Sol yangın merdiveni', 18.2, 0, -90, 3 * KOT], ['4. kat toplanma yeri', -13.6, -.1, -90, ENUST], ['Konferans salonu', -3.5, 5.75, -76, SALON.arka], ['Sahne', 14, .75, 90, SALON.sahne], ['Mescit', 5, .1, 50, -KOT]];
const KIM = ['Kız', 'Başörtülü kız', 'Erkek'];
BOLUMLER.gezgin = { ad:'Öğrenci ol', x:12, z:19, y:0, zy:0, ic:false, a:180, e:0, v:[0, 0], hizli:false, tg:{}, L:3, P:20, kim:sik(depo.al('gezKim', 0) | 0, 0, 2), bak:depo.al('gezBak', 'arka') === 'goz' ? 'goz' : 'arka',
  gir() {
    icMekanKur(); this.isinla(GYER[0], true); degis({ mod:'normal', rota:null, vurgu:null, robot:false, engel:[], hedefK:null, isik:null, drone:null, gezgin:{ kim:this.kim, bak:this.bak } }); sayi.by = 1; lens(1); this.ciz(); this.kare(0);
    if (!this.gordu) { this.gordu = true; mesaj(matchMedia('(pointer:coarse)').matches ? 'Çubukla yürü, ekranı sürükleyerek etrafına bak.' : 'Ok tuşları ya da W A S D ile yürü, fareyle sürükleyerek etrafına bak.'); }
  },
  cik() { atik.bitti(); this.hal = null; $('#gezIs').innerHTML = ''; this.v = [0, 0]; YURU[0] = YURU[1] = 0; degis({ gezgin:null, mod:'normal' }); hedef = kopya(ACI.genel); Object.assign(durum, kopya(hedef)); lens(1); acilarCiz(true); },
  isinla(q, ilk) { const [, x, z, a, zy] = q; Object.assign(this, { hal:null, x, z, a, e:0, ic:zy !== null, zy:zy ?? 0, v:[0, 0], L:.6, P:20 }); this.y = this.ic ? ICY + zy : bahceYer(x, z); sayi.ga = a; sayi.gn = 0; if (!ilk) this.modYaz(); },
  modYaz() { const m = this.ic ? 'ic' : 'normal'; if (S.mod !== m) { degis({ mod:m }); lens(1); } },
  gez(ek = {}) { degis({ gezgin:{ kim:this.kim, bak:this.bak, ...(this.hal ? { hal:this.hal } : {}), ...ek } }); },
  sec(p) { Object.assign(this, p); depo.koy('gezKim', this.kim); depo.koy('gezBak', this.bak); this.gez(); this.L = .6; this.ciz(); },
  ciz() { $('#gezBar').innerHTML = `<div role="group" aria-label="Öğrenci">${KIM.map((k, i) => `<button data-kim="${i}" aria-pressed="${i === this.kim}">${k}</button>`).join('')}</div><div role="group" aria-label="Bakış"><button data-bak="goz" aria-pressed="${this.bak === 'goz'}">Gözünden</button><button data-bak="arka" aria-pressed="${this.bak === 'arka'}">Arkadan</button></div><button data-kos="1" aria-pressed="${this.hizli}">Koş</button><button data-atik="1"${S.atik ? ' hidden' : ''}>Sıfır atık oyunu</button><select id="gezYer" aria-label="Bir yere git"><option value="">Bir yere git</option>${GYER.map((q, i) => `<option value="${i}">${q[0]}</option>`).join('')}</select>`; },
  tus(k) { this.tg[k] = 1; },

  /* ---- Yakındaki kaydırak, salıncak ve koltuklar ---- */
  bul() {
    if (this.hal) return null; const { x, z } = this; if (S.atik && !this.ic) { const i = atik.yakin(x, z); if (i > -1 && atik.el.length < ATIK_EN) return { tip:'atik', i, ad:`Al: ${ATIK[S.atik.l[i].t][0]}` }; } if (!this.ic) { if (Math.hypot(x - KAYDIRAK[0], z - KAYDIRAK[1]) < 2.9) return { tip:'kaydirak', ad:'Kaydıraktan kay' }; for (const i of [0, 1]) if (Math.abs(x - salincakYer(i, 0)[0]) < (i ? 1.6 : .7) && Math.abs(z - SALINCAK[1]) < 2) return { tip:'salincak', i, ad:'Salıncağa bin' }; if (Math.abs(x - SALINCAK[0]) < 2.4 && Math.abs(z - SALINCAK[1]) < 2) return { tip:'salincak', i:x > SALINCAK[0] ? 1 : 0, ad:'Salıncağa bin' }; return KARLI(S.hava) ? { tip:'kartopu', ad:'Kartopu at' } : null; }
    if (this.zy === 0 && z < S5.D - .2 && x > S5.A && x < S5.B) return { tip:'otur', yer:'sinif', ad:'Sıraya otur' }; if (this.zy > 3.5 * KOT && salonIci(x, z) && x < SALON.CX - SALON.sx - 1) return { tip:'otur', yer:'salon', ad:'Koltuğa otur' }; return null;
  },
  /* oturulabilecek yerler: [x, kalça yüksekliği, z, dolu mu] */
  yerler(yer) { if (yer === 'sinif') return SIRA5D.map(q => [q[0], ICY + q[1] + .075, q[2], false]); const n = S.salon ? Math.round(salonHal.KOLTUK.length * S.salon.n / 100) : 0; return salonHal.KOLTUK.map((q, i) => [q[0], q[1] + .64, q[2], i < n]); },
  yap(q) {
    q ||= this.bul(); if (!q) return; if (q.tip === 'atik') return atik.al(q.i); if (q.tip === 'kartopu') return kartopuAt(this); if (q.tip === 'otur') { const l = this.yerler(q.yer).filter(k => !k[3]).sort((a, b) => Math.hypot(a[0] - this.x, a[2] - this.z) - Math.hypot(b[0] - this.x, b[2] - this.z)); if (!l.length) return mesaj('Salonda boş koltuk yok.'); return this.oturYer(q.yer, l[0]); }
    this.once = [this.x, this.z, this.zy]; this.v = [0, 0]; this.hal = q.tip === 'salincak' ? { tip:'salincak', i:q.i } : { tip:'kaydirak' }; this.A = .12; this.faz = 0; sayi.gs = 0; sayi.gn = 0; this.a = q.tip === 'salincak' ? (this.bak === 'arka' ? 215 : 180) : (this.bak === 'arka' ? -40 : -90); this.e = 0; sayi.ga = q.tip === 'salincak' ? 180 : -90; this.gez(); if (q.tip === 'salincak' && !this.salAnlat) { this.salAnlat = true; mesaj(matchMedia('(pointer:coarse)').matches ? 'Çubuğu ileri itersen hızlanır, geri çekersen yavaşlar.' : 'İleri tuşu hızlandırır, geri tuşu yavaşlatır.'); } this.isYaz();
  },
  oturYer(yer, k) { if (this.hal?.tip !== 'otur') { this.once = [this.x, this.z, this.zy]; this.a = -90; this.e = yer === 'sinif' ? -4 : -3; } this.v = [0, 0]; this.hal = { tip:'otur', yer }; this.x = k[0]; this.z = k[2]; this.kal = k[1]; sayi.gn = 0; sayi.gs = 0; sayi.ga = -90; this.gez(); this.isYaz(); },
  /* aynı sırada yandaki boş yere geçer; yon +1 sağ */
  yanGec(yon) { const l = this.yerler(this.hal.yer).filter(k => !k[3] && Math.abs(k[0] - this.x) < .2 && (k[2] - this.z) * yon > .1).sort((a, b) => (a[2] - b[2]) * yon); if (l[0]) this.oturYer(this.hal.yer, l[0]); else mesaj('Bu yönde boş yer yok.'); },
  kalk() { if (!this.hal) return; const k = this.hal.tip === 'kaydirak', [x, z, zy] = this.once; this.hal = null; Object.assign(this, k ? { x:KAYDIRAK[0] + 4, z:KAYDIRAK[1], zy:0 } : { x, z, zy }); this.y = this.ic ? ICY + this.zy : bahceYer(this.x, this.z); sayi.gs = 0; this.gez(); this.isYaz(); },
  isYaz() { const q = this.bul(), h = this.hal, im = h ? h.tip : q ? q.ad : ''; if (this.isIm === im && $('#gezIs').firstChild) return; this.isIm = im; $('#gezIs').innerHTML = h ? h.tip === 'kaydirak' ? '' : h.tip === 'otur' ? '<button data-is="sol">← Yana geç</button><button class="ana" data-is="kalk">Kalk</button><button data-is="sag">Yana geç →</button>' : '<button class="ana" data-is="kalk">Salıncaktan in</button>' : q ? `<button class="ana" data-is="yap">${q.ad}</button>` : ''; },
  /* oturduğu ya da sallandığı sürece her karede */
  halKare(dt, on) {
    const h = this.hal, b = kisiBoy(GKIM[this.kim]); let bas; if (h.tip === 'otur') { sayi.gx = this.x; sayi.gz = this.z; sayi.gy = this.kal - .86 * b; bas = [this.x, sayi.gy + 1.6 * b, this.z]; }
    else if (h.tip === 'salincak') { this.A += ((on > .2 ? 1 : on < -.2 ? .06 : .52) - this.A) * Math.min(1, dt * .45); this.faz += dt * 2.45; const a = sayi.gs = this.A * Math.sin(this.faz), q = salincakYer(h.i, a); bas = [q[0], q[1] + .74 * b * Math.cos(a), q[2] - .74 * b * Math.sin(a)]; [sayi.gx, sayi.gy, sayi.gz] = q; }
    else { sayi.gs += dt; if (sayi.gs >= KAY_SURE) { this.kalk(); this.a = -90; return this.kamera(dt || 1); } const q = kaydirakPoz(sayi.gs, b); bas = [q.x + .05, q.y + 1.58 * b, q.z]; [sayi.gx, sayi.gy, sayi.gz] = [q.x, q.y, q.z]; }
    if (this.bak === 'arka') { const k = h.tip === 'salincak' ? .25 : 1; if (k < 1) { const q = salincakYer(h.i, 0); bas = [q[0], q[1] + .74 * b + (bas[1] - q[1] - .74 * b) * k, q[2] + (bas[2] - q[2]) * k]; } } this.x = bas[0]; this.z = bas[2]; this.y = bas[1] - (this.bak === 'goz' ? GOZ_BOY : 1.38); this.kamera(dt || 1); if (h.tip === 'otur') { this.x = sayi.gx; this.z = sayi.gz; }
  },
  /* koltuğa dokununca oraya oturur */
  koltukTikla(cx, cy) {
    if (!this.ic) return false; const sn = this.zy === 0 && this.z < S5.D - .2 && this.x > S5.A && this.x < S5.B ? 'sinif' : this.zy > 3.5 * KOT && salonIci(this.x, this.z) ? 'salon' : null; if (!sn) return false; const k = tuval.getBoundingClientRect(), r = new THREE.Raycaster(), P = new THREE.Vector3(); r.setFromCamera(new THREE.Vector2((cx - k.left) / k.width * 2 - 1, 1 - (cy - k.top) / k.height * 2), kamera); let en = null, m = .3; for (const q of this.yerler(sn)) { P.set(q[0] - .1, q[1] + .1, q[2]); const u = P.distanceTo(r.ray.origin); if (u > 14 || P.clone().sub(r.ray.origin).dot(r.ray.direction) < 0) continue; const d = r.ray.distanceToPoint(P) + u * .012; if (d < m) { m = d; en = q; } } if (!en) return false; if (en[3]) mesaj('Bu koltuk dolu. Boş bir koltuğa dokun.'); else this.oturYer(sn, en); return true;
  },

  adim(x, z) {
    if (x > 9.2 && x < 10.75 && z > 7.6 && z < 9.3 && (this.ic ? this.zy === 0 : this.z < 10.5)) { this.x = x; this.z = z; this.zy = 0; this.ic = z < 8.5; return true; }
    if (this.ic) { if (z >= 7.96 || !yurunur(x, z, this.zy)) return false; this.zy = yuzey(x, z, this.zy); this.x = x; this.z = z; return true; }
    if (bahceKapali(x, z) || Math.abs(bahceYer(x, z) - bahceYer(this.x, this.z)) > .35) return false; this.x = x; this.z = z; return true;
  },
  kare(dt) {
    atik.tik(dt); const t = this.tg; this.tg = {}; const on = sik((t.yukari ? 1 : 0) - (t.asagi ? 1 : 0) - YURU[1], -1, 1), yan = (t.yanSag ? 1 : 0) - (t.yanSol ? 1 : 0), don = (t.sol ? 1 : 0) - (t.sag ? 1 : 0) - YURU[0] * (Math.abs(YURU[1]) > .3 ? .8 : 1); this.a += don * 105 * dt; if (t.yakin) this.e = Math.min(60, this.e + 40 * dt); if (t.uzak) this.e = Math.max(-55, this.e - 40 * dt);
    if (this.hal) return this.halKare(dt, on);
    const h = (this.hizli ? 5.2 : 2.5) * (this.ic ? .85 : 1.1), s = 1 - Math.exp(-dt * (!this.ic && buzda(this.x, this.z) ? .75 : 9)), v = this.v; v[0] += (on * h * (on < 0 ? .6 : 1) - v[0]) * s; v[1] += (yan * h * .8 - v[1]) * s; const A = this.a * R, x0 = this.x, z0 = this.z;
    let dx = (-Math.sin(A) * v[0] + Math.cos(A) * v[1]) * dt, dz = (-Math.cos(A) * v[0] - Math.sin(A) * v[1]) * dt; const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / .06)); dx /= n; dz /= n;
    for (let i = 0; i < n; i++) if (!this.adim(this.x + dx, this.z + dz)) { const a = this.adim(this.x + dx, this.z), b = this.adim(this.x, this.z + dz); if (!a && Math.abs(dx) > .008) this.adim(this.x + dx, this.z + .06) || this.adim(this.x + dx, this.z - .06); if (!b && Math.abs(dz) > .008) this.adim(this.x + .06, this.z + dz) || this.adim(this.x - .06, this.z + dz); }
    this.modYaz(); const yol = Math.hypot(this.x - x0, this.z - z0), yer_ = this.ic ? ICY + this.zy : bahceYer(this.x, this.z); this.y += (yer_ - this.y) * Math.min(1, dt * 13);
    if (yol > 1e-4 && dt) { const f = ((Math.atan2(-(this.x - x0), -(this.z - z0)) / R - sayi.ga + 540) % 360 + 360) % 360 - 180; if (yol / dt > .25) sayi.ga += f * Math.min(1, dt * 10); }
    const hiz = dt ? yol / dt : 0; const buz = !this.ic && buzda(this.x, this.z); sayi.gf += yol * (this.hizli ? 2.5 : 3.1) * (buz ? .12 : 1); sayi.gn += ((buz ? .35 : 1) * Math.min(1.15, hiz / 2.4) - sayi.gn) * Math.min(1, dt * 10); if (hiz < .1 && sayi.gn < .05) sayi.gf = 0; Object.assign(sayi, { gx:this.x, gy:this.y, gz:this.z }); this.isYaz(); this.kamera(dt || 1);
  },
  /* kameranın durabileceği yer mi; k: önceki noktanın zemini */
  bos(x, y, z, k) {
    if (this.hal?.tip === 'otur') return this.hal.yer === 'sinif' ? (x > S5.A + .15 && x < S5.B - .15 && z > S5.C + .15 && z < S5.D - .15 && y > ICY + .9 && y < ICY + TAV - .2 ? 0 : null) : salonIci(x, z) && salonIci(x - .25, z) && Math.abs(z - SALON.CZ) < SALON.z1 - .25 && y > ICY + salonY(x, z) + 1 && y < ICY + salonTavan(x, z) - .3 ? 0 : null;
    if (!this.ic) return disEngel(x, y, z, .25) || y < bahceYer(x, z) + .25 || (y < 2.7 && (x < DIS.x0 + .3 || x > DIS.x1 - .3 || z < DIS.z0 + .3 || z > DIS.z1 - .3)) ? null : 0; if (z > 7.95) return null;
    const h = yuzey(x, z, k); if (Math.abs(h - k) > .32 || !droneAlan(x, z, h, y - ICY - h > .9 ? 2 : 0)) return null; return y - ICY > h + .25 && y - ICY < icTavan(x, z, h) + .1 ? h : null;
  },
  kamera(dt) {
    const A = this.a * R;
    if (this.bak === 'goz') { const E = this.e * R, y = this.y + GOZ_BOY; Object.assign(durum, { a:this.a, e:-this.e, r:1, h:[this.x - Math.sin(A) * Math.cos(E), y + Math.sin(E), this.z - Math.cos(A) * Math.cos(E)] }); }
    else {
      /* arkadan ve biraz yukarıdan; duvara gelince yaklaşır, hiç yer yoksa daha yukarıdan bakar */
      const H = [this.x, this.y + 1.38, this.z], L0 = this.ic ? 3 : 4.2; const uzak = P => { const c = Math.cos(P * R), s = Math.sin(P * R); let L = 0, k = this.zy; for (let t = .1; t <= L0 + .01; t += .1) { const q = this.bos(H[0] + Math.sin(A) * c * t, H[1] + s * t, H[2] + Math.cos(A) * c * t, k); if (q === null) break; k = q; L = t; } return L; }; let en = 0, enP = 0; for (const ek of [0, 16, 32, 46]) { const P = sik(19 - this.e + ek, this.ic ? 4 : 2, 74), L = uzak(P); if (L > en + .25) { en = L; enP = P; } if (L > 1.9) break; }
      if (!enP) enP = 40; this.P += (enP - this.P) * Math.min(1, dt * 7); en = Math.max(.35, uzak(this.P)); this.L = Math.min(en, this.L + (en - this.L) * Math.min(1, dt * 3.5)); const g = this.L < .75; if (!!S.gezgin.gizli !== g) this.gez(g ? { gizli:true } : {}); Object.assign(durum, { a:this.a, e:this.P, r:this.L, h:H });
    }
    hedef = kopya(durum);
  },
  dokun(o) { const id = o.pointerId, bx = o.clientX, by = o.clientY; let x = bx, y = by; tuval.setPointerCapture(id); dokundu(); const t = m => { if (m.pointerId !== id) return; this.a -= (m.clientX - x) * .22; this.e = sik(this.e - (m.clientY - y) * .16, -55, 60); x = m.clientX; y = m.clientY; }, b = m => { if (m.pointerId !== id) return; if (m.type === 'pointerup' && Math.hypot(m.clientX - bx, m.clientY - by) < 6) sergi.tikla(m.clientX, m.clientY) || this.koltukTikla(m.clientX, m.clientY); for (const [k, f] of [['pointermove', t], ['pointerup', b], ['pointercancel', b]]) tuval.removeEventListener(k, f); }; tuval.addEventListener('pointermove', t); tuval.addEventListener('pointerup', b); tuval.addEventListener('pointercancel', b); return true; }
};
$('#gezIs').addEventListener('click', o => { const q = o.target.closest('button')?.dataset.is, g = BOLUMLER.gezgin; if (q === 'yap') g.yap(); if (q === 'kalk') g.kalk(); if (q === 'sol' || q === 'sag') g.yanGec(q === 'sag' ? 1 : -1); });
addEventListener('keydown', o => { if (bolum !== 'gezgin' || !/^[eE ]$/.test(o.key) || /INPUT|TEXTAREA|SELECT|BUTTON/.test(o.target.tagName)) return; const g = BOLUMLER.gezgin; o.preventDefault(); g.hal ? g.hal.tip !== 'kaydirak' && g.kalk() : g.yap(); });
$('#gezBar').addEventListener('click', o => { const b = o.target.closest('button'), g = BOLUMLER.gezgin; if (!b) return; if (b.dataset.kim) g.sec({ kim:+b.dataset.kim }); else if (b.dataset.bak) g.sec({ bak:b.dataset.bak }); else if (b.dataset.atik) atik.basla(); else { g.hizli = !g.hizli; b.setAttribute('aria-pressed', g.hizli); } });
$('#gezBar').addEventListener('change', o => { const q = GYER[o.target.value]; o.target.value = ''; o.target.blur(); if (q) BOLUMLER.gezgin.isinla(q); });
