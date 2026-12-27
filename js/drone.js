/* Drone: elle ya da çizilen rotayla uçar, ana kapıdan içeri girip katları gezer.
   Üç kamera vardır: drone kamerası, drone'u izleyen kamera, kumandayı tutan öğrencinin yanı.
   Drone'un yeri sayi.dx…'te, kamera seçimi S.drone'da durur; bu yüzden klipler ve video aynısını yeniden çizebilir. */
Object.assign(sayi, { dx:12.4, dy:2.8, dz:18.6, da:12, dg:-6, dr:0, dp:0 });
const PILOT = [16, 0, 17], DRK = [9.97, 3.25];      // öğrencinin yeri; ana kapı açıklığının ortası (x, y)
const ictemi = (x, y, z) => z > -8.3 && (x > -19.9 && x < 19.9 && z < 8.55 && y < ICY + SALON.tavan + .5 || x > -27.8 && x <= -19.9 && z < 8.2 && y < 16.7);

/* ---------- Modeller ---------- */
const droneG = new THREE.Group(), pervane = [], pilotG = new THREE.Group(), pilotBas = new THREE.Group(), koniG = new THREE.Group(), droneGolge = new THREE.Mesh(new THREE.CircleGeometry(.34, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color:'#0c1420', transparent:true, opacity:.32, depthWrite:false }));
const kapiPl = new THREE.Mesh(new THREE.PlaneGeometry(1.95, 2.02), new THREE.MeshBasicMaterial({ color:'#fff' })); kapiPl.position.set(9.97, ICY + 1.06, 8.57);
let gimbal;
{
  const M = (r, o = {}) => new THREE.MeshStandardMaterial({ color:r, roughness:.45, ...o }), koyu = M('#23272c'), gri = M('#dfe3e6'), k = (g, m, x, y, z, u = droneG) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); u.add(q); return q; };
  const gv = k(new THREE.CapsuleGeometry(.075, .15, 6, 16).rotateX(Math.PI / 2), gri, 0, 0, 0); gv.scale.set(1.15, .72, 1); k(new THREE.BoxGeometry(.09, .03, .15), koyu, 0, .05, .01); k(new THREE.BoxGeometry(.1, .014, .03), M('#e2574c'), 0, .058, -.075);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    const kol = k(new THREE.BoxGeometry(.24, .02, .032), gri, x * .13, .012, z * .13); kol.rotation.y = -Math.atan2(z, x); k(new THREE.CylinderGeometry(.024, .027, .05, 14), koyu, x * .21, .026, z * .21); k(new THREE.CylinderGeometry(.007, .007, .07, 6), koyu, x * .21, -.03, z * .21);
    k(new THREE.SphereGeometry(.012, 8, 6), new THREE.MeshBasicMaterial({ color:z < 0 ? '#ff4a3d' : '#46ff8a' }), x * .21, -.002, z * .245);
    const p = new THREE.Group(); p.position.set(x * .21, .057, z * .21); droneG.add(p); k(new THREE.BoxGeometry(.24, .004, .02), koyu, 0, 0, 0, p); k(new THREE.CylinderGeometry(.125, .125, .002, 24), new THREE.MeshBasicMaterial({ color:'#aeb9c2', transparent:true, opacity:.22, depthWrite:false }), 0, .001, 0, p); pervane.push([p, x * z]);
  }
  gimbal = new THREE.Group(); gimbal.position.set(0, -.045, -.11); droneG.add(gimbal); k(new THREE.SphereGeometry(.036, 16, 12), koyu, 0, 0, 0, gimbal); k(new THREE.CylinderGeometry(.018, .018, .02, 14).rotateX(Math.PI / 2), M('#0b1016', { roughness:.1 }), 0, 0, -.036, gimbal);
  droneG.scale.setScalar(1.15);

  /* elinde kumanda tutan öğrenci */
  const ten = M('#e0ac84', { roughness:.8 }), mont = M('#1f5fae', { roughness:.85 }), pan = M('#2a3340', { roughness:.9 }), sac = M('#2b1c14', { roughness:.9 }), ayk = M('#eceae4');
  for (const x of [-.09, .09]) { k(new THREE.CapsuleGeometry(.065, .5, 4, 10), pan, x, .4, 0, pilotG); k(new THREE.BoxGeometry(.11, .07, .24), ayk, x, .04, -.03, pilotG); }
  k(new THREE.CapsuleGeometry(.17, .34, 6, 16), mont, 0, .97, 0, pilotG).scale.z = .72; k(new THREE.BoxGeometry(.3, .4, .15), M('#c8452e', { roughness:.85 }), 0, 1, .19, pilotG); k(new THREE.CylinderGeometry(.055, .06, .08, 10), ten, 0, 1.27, 0, pilotG);
  for (const s of [-1, 1]) { const a = new THREE.Vector3(s * .2, 1.17, 0), b = new THREE.Vector3(s * .25, .93, -.08), c = new THREE.Vector3(s * .11, .98, -.32); for (const [p, q, r, m] of [[a, b, .052, mont], [b, c, .046, mont]]) { const u = k(new THREE.CapsuleGeometry(r, p.distanceTo(q), 4, 8), m, 0, 0, 0, pilotG); u.position.copy(p).add(q).multiplyScalar(.5); u.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize()); } k(new THREE.SphereGeometry(.045, 10, 8), ten, s * .1, .985, -.34, pilotG); }
  const ku = new THREE.Group(); ku.position.set(0, 1, -.37); ku.rotation.x = .45; pilotG.add(ku); k(new THREE.BoxGeometry(.24, .035, .12), koyu, 0, 0, 0, ku); for (const x of [-.07, .07]) { k(new THREE.CylinderGeometry(.006, .006, .045, 6), gri, x, .035, .015, ku); k(new THREE.SphereGeometry(.012, 8, 6), gri, x, .058, .015, ku); const an = k(new THREE.CylinderGeometry(.005, .005, .15, 6), koyu, x * 1.2, .05, -.09, ku); an.rotation.x = -.7; } k(new THREE.BoxGeometry(.1, .008, .055), new THREE.MeshBasicMaterial({ color:'#7fd0ff' }), 0, .02, -.02, ku);
  pilotBas.position.set(0, 1.42, 0); pilotG.add(pilotBas); k(new THREE.SphereGeometry(.125, 20, 16), ten, 0, 0, 0, pilotBas).scale.set(.92, 1.08, .98); const sc = k(new THREE.SphereGeometry(.135, 20, 14, 0, 6.29, 0, 1.75), sac, 0, .022, .018, pilotBas); sc.rotation.x = .35; for (const x of [-.045, .045]) k(new THREE.SphereGeometry(.014, 8, 6), koyu, x, .012, -.115, pilotBas); for (const x of [-.118, .118]) k(new THREE.SphereGeometry(.025, 8, 6), ten, x, -.005, 0, pilotBas);
  const pg = new THREE.Mesh(new THREE.CircleGeometry(.36, 18).rotateX(-Math.PI / 2), droneGolge.material); pg.position.y = .035; pilotG.add(pg); pilotG.position.set(...PILOT);

  /* kameranın gördüğü alan */
  const L = 1, h = Math.tan(33 * R) * L, w = h * 16 / 9, u = [[-w, h], [w, h], [w, -h], [-w, -h]].map(p => [p[0], p[1], -L]), t = [], c = []; for (let i = 0; i < 4; i++) { const a = u[i], b = u[(i + 1) % 4]; t.push(0, 0, 0, ...a, ...b); c.push(0, 0, 0, ...a, ...a, ...b); }
  const gt = new THREE.BufferGeometry(), gc = new THREE.BufferGeometry(); gt.setAttribute('position', new THREE.Float32BufferAttribute(t, 3)); gc.setAttribute('position', new THREE.Float32BufferAttribute(c, 3)); const kt = new THREE.Mesh(gt, new THREE.MeshBasicMaterial({ color:'#ffd23c', transparent:true, opacity:.13, side:THREE.DoubleSide, depthWrite:false })), kc = new THREE.LineSegments(gc, new THREE.LineBasicMaterial({ color:'#ffc400', transparent:true, opacity:.9 })); kt.renderOrder = kc.renderOrder = 5; koniG.add(kt, kc);
  const rotaC = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color:'#ff6a1f' })); rotaC.name = 'rota'; rotaC.frustumCulled = false; sahne.add(rotaC);
  for (const g of [droneG, pilotG, koniG, droneGolge, kapiPl]) { g.visible = false; g.traverse(o => { o.frustumCulled = false; }); sahne.add(g); }
}
const rotaCizgi = sahne.getObjectByName('rota'), rotaIsaret = new THREE.Group(); sahne.add(rotaIsaret); rotaCizgi.visible = rotaIsaret.visible = false;

/* Drone'u ve öğrenciyi sayi'deki yere koyar (her karede) */
function droneKoy() {
  const v = !!S.drone && (S.mod === 'normal' || S.mod === 'ic'); droneG.visible = pilotG.visible = droneGolge.visible = v; if (!v) { koniG.visible = kapiPl.visible = false; return; }
  const { dx, dy, dz, da, dg, dr, dp, ct } = sayi, salin = Math.sin(ct * 2.3) * .012; droneG.position.set(dx, dy + salin, dz); droneG.rotation.set(dp * R, da * R, dr * R, 'YXZ'); gimbal.rotation.x = (dg - dp) * R; pervane.forEach(([p, y], i) => { p.rotation.y = y * (ct * 41 + i); });
  koniG.position.copy(droneG.position); koniG.position.y -= .05; koniG.rotation.set(dg * R, da * R, 0, 'YXZ'); const ic_ = ictemi(dx, dy, dz); koniG.scale.setScalar(ic_ ? .8 : 2.2); koniG.visible = !!S.drone.koni && S.drone.bak !== 'kam';
  const yer = ic_ ? ICY + yuzey(dx, dz, dy - ICY - 1.2) : zeminDis(dx, dz); droneGolge.position.set(dx, yer + .03, dz); droneGolge.scale.setScalar(1 + Math.min(2, (dy - yer) * .08)); droneGolge.visible = dy - yer < 14 && (ic_ || !DKUTU.some(b => dx > b[0] && dx < b[3] && dz > b[2] && dz < b[5]));
  const ux = dx - PILOT[0], uz = dz - PILOT[2], uy = dy - 1.4; pilotG.rotation.y = Math.atan2(-ux, -uz); pilotBas.rotation.x = sik(Math.atan2(uy, Math.hypot(ux, uz)), -.3, .95);
}

/* ---------- Çizim: küçük ekranda drone kamerası ---------- */
const pipKam = new THREE.PerspectiveCamera(66, 16 / 9, .08, 1000), pipBoy = new THREE.Vector2();
/* Bina dışı ile içi arasında hızlı geçiş (sahnenin tamamını yeniden kurmadan) */
function mekanGorun(im) { icG.visible = im; cekirdek.visible = true; zeminYama.forEach(m => { m.visible = !im; }); binaMal.forEach(m => { m.depthWrite = !im; m.colorWrite = !im; }); kapiPl.visible = !im && !!(S.drone || S.gezgin) && !!kapiPl.userData.hazir; }
function pipYer() {
  cizer.getSize(pipBoy); const W = pipBoy.x, H = pipBoy.y; let x = 0, y = 0, w = W, h = H, canli = false; if (!mesgul) { if (kadrajAcik()) { const o = FORMAT[bicim].w / FORMAT[bicim].h; h = Math.min(H, W / o); w = h * o; x = (W - w) / 2; y = (H - h) / 2; } else canli = true; }
  const pw = canli ? Math.min(300, W * .42) : w > h ? w * .3 : w * .5, ph = pw * 9 / 16; return { x:x + w - pw - (canli ? 12 : w * .04), y:canli ? (document.body.classList.contains('tam') && !document.body.classList.contains('arac') ? 118 : 66) : y + h * .055, w:pw, h:ph, H };
}
function sahneCiz() {
  const d = S.drone; if (!d || (S.mod !== 'normal' && S.mod !== 'ic')) { if (S.gezgin && S.mod === 'normal') { kapiPl.visible = !!kapiPl.userData.hazir; kapiResmi(...kamera.position); } cizer.render(sahne, kamera); return; }
  const im = S.mod === 'ic'; droneG.visible = d.bak !== 'kam'; if (im) kapiPl.visible = false; else kapiResmi(...kamera.position); cizer.render(sahne, kamera); if (!d.pip || d.bak === 'kam') return;
  const p = pipYer(), k = Math.max(2, p.w * .008), alt = p.H - p.y - p.h, { dx, dy, dz, da, dg } = sayi, D = ictemi(dx, dy, dz), eskiK = koniG.visible, eskiR = rotaCizgi.visible, eskiI = rotaIsaret.visible, c = new THREE.Color();
  pipKam.position.set(dx, dy - .06, dz); pipKam.rotation.set(dg * R, da * R, 0, 'YXZ'); pipKam.updateMatrixWorld(); kubbe.position.copy(pipKam.position); yildiz.position.copy(pipKam.position);
  droneG.visible = koniG.visible = rotaCizgi.visible = rotaIsaret.visible = false; if (!D) kapiResmi(dx, dy - .06, dz); if (D || im) mekanGorun(D); if (D) icIsikYeri(dx, dy, dz);
  cizer.setScissorTest(true); cizer.getClearColor(c); const al = cizer.getClearAlpha(); cizer.setScissor(p.x - k, alt - k, p.w + 2 * k, p.h + 2 * k); cizer.setClearColor('#ffffff', 1); cizer.clear(); cizer.setClearColor(c, al);
  cizer.setViewport(p.x, alt, p.w, p.h); cizer.setScissor(p.x, alt, p.w, p.h); cizer.render(sahne, pipKam);
  cizer.setScissorTest(false); cizer.setViewport(0, 0, pipBoy.x, pipBoy.y); mekanGorun(im); kubbe.position.copy(kamera.position); yildiz.position.copy(kamera.position); droneG.visible = true; koniG.visible = eskiK; rotaCizgi.visible = eskiR; rotaIsaret.visible = eskiI;
}
/* Dışarıdan bakınca açık kapıdan holün görünmesi: kapı düzlemine, bakan kameranın göreceği iç görüntü çizilir */
const kapiKam = new THREE.PerspectiveCamera(); let kapiHedef = null; kapiKam.matrixAutoUpdate = true;
function kapiResmi(x, y, z) {
  const d = z - 8.57, uzak = Math.hypot(x - 9.97, y - 3, d); if (d < .02) { kapiPl.visible = false; return; } if (uzak > 26 && kapiPl.userData.hazir) return;
  icMekanKur(); kapiHedef ??= new THREE.WebGLRenderTarget(640, 662, { colorSpace:THREE.LinearSRGBColorSpace, type:THREE.HalfFloatType }); const k = kapiKam; k.position.set(x, y, z); k.projectionMatrix.makePerspective(9.97 - .975 - x, 9.97 + .975 - x, ICY + 2.07 - y, ICY + .05 - y, d, d + 45); k.projectionMatrixInverse.copy(k.projectionMatrix).invert(); k.updateMatrixWorld();
  const kn = koniG.visible, rt = rotaCizgi.visible, ri = rotaIsaret.visible; koniG.visible = rotaCizgi.visible = rotaIsaret.visible = false; mekanGorun(true); icIsikYeri(9.97, 3.36, 6); cizer.setRenderTarget(kapiHedef); cizer.clear(); cizer.render(sahne, k); cizer.setRenderTarget(null); koniG.visible = kn; rotaCizgi.visible = rt; rotaIsaret.visible = ri; kapiPl.userData.hazir = true; if (!kapiPl.material.map) { kapiPl.material.map = kapiHedef.texture; kapiPl.material.needsUpdate = true; } mekanGorun(false);
}
/* Videoda drone ekranı yazıları */
function droneYazi(c, W, H) {
  const m = Math.min(W, H) / 1080, x0 = W * .07, x1 = W * .93, y0 = H * .06, y1 = H * .94, u = 70 * m; c.save(); c.strokeStyle = '#ffffffd0'; c.lineWidth = 5 * m; c.beginPath(); for (const [x, y, a, b] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]]) { c.moveTo(x + a * u, y); c.lineTo(x, y); c.lineTo(x, y + b * u); } c.moveTo(W / 2 - 22 * m, H / 2); c.lineTo(W / 2 + 22 * m, H / 2); c.moveTo(W / 2, H / 2 - 22 * m); c.lineTo(W / 2, H / 2 + 22 * m); c.stroke();
  c.font = `800 ${Math.round(36 * m)}px Figtree,Arial,sans-serif`; c.textBaseline = 'middle'; c.shadowColor = '#000a'; c.shadowBlur = 8 * m; c.textAlign = 'left'; c.fillStyle = '#ff4a3d'; c.beginPath(); c.arc(x0 + 48 * m, y0 + 52 * m, 13 * m, 0, 7); c.fill(); c.fillStyle = '#fff'; c.fillText('REC', x0 + 74 * m, y0 + 54 * m); c.textAlign = 'right'; c.fillText('Yükseklik ' + sayi.dy.toFixed(1).replace('.', ',') + ' m', x1 - 34 * m, y1 - 46 * m); c.restore();
}

/* ---------- Uçuş alanı ---------- */
const DKUTU = [[-20,0,-8.5,20,24.4,8.5],[-28,0,-8.5,-20,16.8,8.3],[20,0,-9.6,26,23,2.4]], zeminDis = (x, z) => x > 5.5 && x < 14 && z > 8 && z < 12.8 ? ICY : 0;
const ALCAK = [[0, 3, 4, 5, 8, 9, 10], [0, 2, 3, 6, 7, 8], [0, 1, 2, 3], [2], [], [1, 2, 4, 5]], EK_ALAN = [[[4.55, 5.1, -2.6, -1]], [[11.05, 11.75, 1, 2.6]], [[-3.3, 12.9, -4.5, 6], [13.1, 17, -4.5, 6], [-15.7, -14.2, -1.2, .8], [12.2, 13.1, 6, 7.2], [12.2, 13.1, -5.9, -4.4]], [], [], [[-26.5, -25.8, -2.6, -1], [-16.45, -15.75, 1, 2.6]]];      // üstünden geçilebilen eşyalar; drone'a açık kapı aralığı
const kapida = x => x > 9.2 && x < 10.74;
function droneAlan(x, z, h, yuk) { if (merdivende(x, z, h)) return merdivenAlani(x, z, h); const k = katNo(h); return [...GEZ_ALAN[k], ...EK_ALAN[k]].some(a => alanda(a, x, z)) && !ENGEL[k].some((a, i) => alanda(a, x, z) && !(yuk > 1.5 && ALCAK[k].includes(i))); }
const disEngel = (x, y, z, pay) => DKUTU.some(b => x > b[0] - pay && x < b[3] + pay && y < b[4] + pay && z > b[2] - pay && z < b[5] + pay);
/* s konumunu yeni noktaya götürür; geçilemiyorsa false. İçeride yükseklik yer ile tavan arasında tutulur */
const icTavan = (x, z, h) => katNo(h) === 2 && !merdivende(x, z, h) ? salonTavan(x, z) - .3 : h + 2.65;
function droneAdim(s, x, y, z, pay = .75) {
  if (z >= 7.9 && z < 9.35 && kapida(x) && (s.ic || y < 6)) { s.x = x; s.z = z; s.y = sik(y, ICY + .5, ICY + 1.85); s.ic = z < 8.55; s.zy = 0; return true; }
  if (s.ic) { if (z >= 7.9) return false; const h = yuzey(x, z, s.zy); if ((Math.abs(h - s.zy) > .45 && !(katNo(h) === 2 && katNo(s.zy) === 2 && y - ICY - h > .35)) || !droneAlan(x, z, h, y - ICY - h)) return false; s.x = x; s.z = z; s.zy = h; s.y = sik(y, ICY + h + .4, ICY + icTavan(x, z, h)); return true; }
  if (Math.abs(x) > 170 || Math.abs(z) > 170) return false; const tasma = Math.max(-53 - x, x - 66, DIS.z0 - z, z - 36, 0); y = sik(y, Math.max(zeminDis(x, z) + .45, tasma ? 4 + sik(tasma / 7, 0, 1) * 13 : 0), 48); if (disEngel(x, y, z, pay)) return false; s.x = x; s.y = y; s.z = z; s.zy = 0; return true;
}

/* ---------- Rota hesabı ---------- */
const uz3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
function disAcik(a, b) { const n = Math.ceil(uz3(a, b) / .6); for (let i = 0; i <= n; i++) { const u = i / Math.max(1, n), x = a.x + (b.x - a.x) * u, y = a.y + (b.y - a.y) * u, z = a.z + (b.z - a.z) * u; if (disEngel(x, y, z, .8) || y < zeminDis(x, z) + .4) return false; } return true; }
/* Bina çevresinden ya da üstünden en kısa açık yol */
function disYolu(a, b) {
  if (disAcik(a, b)) return [b]; const N = [a, b]; for (const [x, z] of [[-31, -12.5], [-31, 12], [0, 12.5], [29.5, 12], [29.5, -12.5], [0, -12.5]]) for (const y of new Set([Math.max(2.4, a.y), Math.max(2.4, b.y), 27])) N.push({ x, y, z }); for (const p of [a, b]) N.push({ x:p.x, y:Math.max(27, p.y), z:p.z });
  const n = N.length, d = Array(n).fill(1e9), o = Array(n).fill(-1), k = new Set(N.keys()); d[0] = 0; while (k.size) { let i = -1; for (const j of k) if (i < 0 || d[j] < d[i]) i = j; k.delete(i); if (i === 1 || d[i] > 1e8) break; for (const j of k) { const u = d[i] + uz3(N[i], N[j]) + 1.5; if (u < d[j] && disAcik(N[i], N[j])) { d[j] = u; o[j] = i; } } }
  if (d[1] > 1e8) return [b]; const y = []; for (let i = 1; i > 0; i = o[i]) y.unshift(N[i]); return y;
}
function icDuz(a, b) { const n = Math.ceil(Math.hypot(a.x - b.x, a.z - b.z) / .1); let h = a.zy; for (let i = 0; i <= n; i++) { const u = i / Math.max(1, n), x = a.x + (b.x - a.x) * u, z = a.z + (b.z - a.z) * u, q = yuzey(x, z, h); if (Math.abs(q - h) > .3 || !droneAlan(x, z, q, 1)) return false; h = q; } return Math.abs(h - b.zy) < .3; }
function icYolu(a, b) {
  if (icDuz(a, b)) return [b]; const nk = k => ({ x:DUGUM[k][0], z:DUGUM[k][1], zy:DUGUM[k][2] || 0 }), gor = p => { const l = Object.keys(DUGUM).map(k => [k, Math.hypot(DUGUM[k][0] - p.x, DUGUM[k][1] - p.z, ((DUGUM[k][2] || 0) - p.zy) * 6)]).sort((u, w) => u[1] - w[1]); return (l.find(q => icDuz(p, nk(q[0]))) || l[0])[0]; };
  const t = [a, ...dugumYol(gor(a), gor(b)).map(nk), b], y = []; let i = 0; while (i < t.length - 1) { let j = t.length - 1; while (j > i + 1 && !icDuz(t[i], t[j])) j--; y.push(t[j]); i = j; } return y;
}
const nokYer = n => n.kat < 0 ? { x:n.x, y:n.y, z:n.z, ic:false, zy:0 } : (zy => ({ x:n.x, z:n.z, zy, ic:true, h:n.y, y:ICY + zy + n.y }))(yuzey(n.x, n.z, KATZ[n.kat]));
/* Noktalardan zamana bağlı uçuş: [süre, x, y, z, yön, kamera eğimi, içeride mi, yer yüksekliği] */
function rotaHesapla(nok, hiz, acilar_ = { dis:-10, ic:-5 }) {
  const P = nok.map(nokYer), H = []; let c = { ...P[0] }; const ekle = (q, m) => { const n = Math.max(1, Math.ceil(Math.hypot(q.x - c.x, (q.y ?? c.y) - c.y, q.z - c.z) / .15)); let zy = c.zy; const c0 = { ...c }; for (let i = 1; i <= n; i++) { const u = i / n, x = c0.x + (q.x - c0.x) * u, z = c0.z + (q.z - c0.z) * u; if (q.ic) zy = yuzey(x, z, zy); H.push({ x, z, ic:(!!q.ic || !!c0.ic) && z < 8.55, zy, y:q.ic ? ICY + zy + (c0.h ?? 1.45) + ((q.h ?? 1.45) - (c0.h ?? 1.45)) * u : c0.y + (q.y - c0.y) * u, m }); } c = { ...q, zy:q.ic ? zy : 0, y:H.at(-1).y }; };
  H.push({ x:c.x, y:c.y, z:c.z, ic:c.ic, zy:c.zy, m:0 }); const dur = [];
  for (let i = 1; i < P.length; i++) {
    const a = P[i - 1], b = P[i], K1 = { x:DRK[0], y:3.6, z:13.4 }, K2 = { x:DRK[0], y:DRK[1], z:9.8 }, KI = { x:DRK[0], z:7.7, zy:0, ic:true, h:1.45 }; let l = [];
    const icl = (p, q) => { const y = icYolu(p, q), n = y.length; return y.map((r, j) => ({ ...r, ic:true, h:p.h + (q.h - p.h) * (j + 1) / n })); };
    if (!a.ic && !b.ic) l = disYolu(a, b); else if (!a.ic) l = [...(a.z < 11 && Math.abs(a.x - DRK[0]) < 1 && a.z > 8.5 ? [] : [...disYolu(a, K1), K2]), KI, ...icl(KI, b)]; else if (!b.ic) l = [...icl(a, KI), { ...K2, ic:false }, ...disYolu(K1, b).length ? [K1, ...disYolu(K1, b)] : [b]]; else l = icl(a, b);
    l.forEach(q => ekle(q, i)); dur.push(H.length - 1);
  }
  /* köşeleri yumuşat: içeride az, dışarıda çok */
  const s = [0]; for (let i = 1; i < H.length; i++) s.push(s[i - 1] + uz3(H[i], H[i - 1])); const top = s.at(-1); if (top < .3) return null;
  const w = H.map((q, i) => { const g = q.ic || (q.z < 14 && q.z > 8 && Math.abs(q.x - DRK[0]) < 3) ? .42 : 3.2; return Math.min(g, s[i], top - s[i]); }); for (let i = 1; i < w.length; i++) w[i] = Math.min(w[i], w[i - 1] + (s[i] - s[i - 1]) * .5); for (let i = w.length - 2; i >= 0; i--) w[i] = Math.min(w[i], w[i + 1] + (s[i + 1] - s[i]) * .5);
  const T = [[0, 0, 0]]; for (const q of H) { const k = T.at(-1); T.push([k[0] + q.x, k[1] + q.y, k[2] + q.z]); } let l0 = 0, l1 = 0; const G = H.map((q, i) => { while (s[l0] < s[i] - w[i] - 1e-6) l0++; while (l0 > 0 && s[l0 - 1] >= s[i] - w[i] - 1e-6) l0--; l1 = Math.max(l1, i); while (l1 < H.length - 1 && s[l1 + 1] <= s[i] + w[i] + 1e-6) l1++; while (l1 > i && s[l1] > s[i] + w[i] + 1e-6) l1--; const n = l1 - l0 + 1, a = T[l0], b = T[l1 + 1]; return { ...q, x:(b[0] - a[0]) / n, y:(b[1] - a[1]) / n, z:(b[2] - a[2]) / n }; });
  /* hız: içeride ve kapıda yavaş, dönüşte daha yavaş, duraklarda sıfır */
  const V = hiz === 'yavas' ? [1, 3.2] : hiz === 'hizli' ? [2.2, 9] : [1.5, 5.5], S_ = [0]; for (let i = 1; i < G.length; i++) S_.push(S_[i - 1] + uz3(G[i], G[i - 1]));
  const ileri = (i, m) => { let j = i; while (j < G.length - 1 && S_[j] < S_[i] + m) j++; return j; }, yon = (i, m) => { const j = ileri(i, m), k = j === i ? Math.max(0, i - 6) : i; return Math.atan2(-(G[Math.max(j, i)].x - G[k].x), -(G[Math.max(j, i)].z - G[k].z)); };
  const v_ = G.map((q, i) => { const kapi = q.z < 14 && q.z > 7 && Math.abs(q.x - DRK[0]) < 4, d = Math.abs(((yon(i, .5) - yon(Math.max(0, i - 5), .5)) + 9.4248) % 6.2832 - 3.1416); return (q.ic ? V[0] : kapi ? V[0] * 1.5 : V[1]) / (1 + d * (q.ic ? 1.3 : .5)); });
  const durak = nok.map((n, i) => i && (n.bak === 'dur' || n.bak === 'don') ? dur[i - 1] : -1); durak.forEach(i => { if (i >= 0) v_[i] = .08; }); v_[0] = v_[v_.length - 1] = .08; const A = i => G[i].ic ? 1.4 : 3; for (let i = 1; i < v_.length; i++) v_[i] = Math.min(v_[i], Math.sqrt(v_[i - 1] ** 2 + 2 * A(i) * (S_[i] - S_[i - 1]))); for (let i = v_.length - 2; i >= 0; i--) v_[i] = Math.min(v_[i], Math.sqrt(v_[i + 1] ** 2 + 2 * A(i) * (S_[i + 1] - S_[i])));
  const z_ = [0], bekle = []; for (let i = 1; i < G.length; i++) { let t = z_[i - 1] + 2 * (S_[i] - S_[i - 1]) / Math.max(.1, v_[i] + v_[i - 1]); z_.push(t); const k = durak.indexOf(i); if (k > 0) { const b = nok[k].bak === 'don' ? 9 : 2.5; bekle.push([t, t + b, nok[k].bak]); z_[i] = t + b; } }
  /* eşit aralıklı örnekler */
  const sure = z_.at(-1), O = [], dt = .05; let j = 0, onceA = null; for (let t = 0; t <= sure + 1e-6; t += dt) {
    while (j < z_.length - 2 && z_[j + 1] < t) j++; const bk = bekle.find(b => t >= b[0] && t < b[1]), t0 = z_[j], t1 = bk ? bk[0] : z_[j + 1], u = bk ? 1 : sik((t - t0) / Math.max(1e-6, t1 - t0), 0, 1), a = G[j], b = G[Math.min(j + 1, G.length - 1)], x = a.x + (b.x - a.x) * u, y = a.y + (b.y - a.y) * u, z = a.z + (b.z - a.z) * u, okul = nok[b.m]?.bak === 'okul' && !b.ic;
    let yo = yon(Math.min(j + 1, G.length - 1), b.ic ? .9 : 3.5) / R, eg = b.ic ? acilar_.ic : acilar_.dis; if (okul) { yo = Math.atan2(-(-1 - x), -(0 - z)) / R; eg = sik(Math.atan2(9 - y, Math.hypot(x + 1, z)) / R, -60, 25); } else { const k = ileri(j, 1.2), d = Math.hypot(G[k].x - x, G[k].z - z), dy = G[k].y - y; if (d > .4) eg += sik(Math.atan2(dy, d) / R, -30, 30) * .55; else if (Math.abs(dy) > .5) yo = onceA ?? yo; }
    if (onceA !== null) yo += Math.round((onceA - yo) / 360) * 360; onceA = yo; O.push([t, x, y, z, yo, eg, b.ic ? 1 : 0, b.zy]);
  }
  const yum = (k, n) => { const e = O.map(o => o[k]), t = [0]; for (const x of e) t.push(t.at(-1) + x); O.forEach((o, i) => { const a = Math.max(0, i - n), b = Math.min(O.length, i + n + 1); o[k] = (t[b] - t[a]) / (b - a); }); }; yum(4, 15); yum(4, 11); yum(5, 12); yum(5, 8);
  for (const [b0, b1, tur] of bekle) if (tur === 'don') { for (const o of O) { const u = sik((o[0] - b0 - .3) / (b1 - b0 - .6), 0, 1); o[4] += 360 * u * u * (3 - 2 * u); } }
  return { orn:O, sure:O.at(-1)[0], uz:S_.at(-1) };
}

/* ---------- Yerler ve hazır rotalar ---------- */
const DYER = [
  ['Bahçe', { kat:-1, x:-6, y:4, z:17 }], ['Kapının önü', { kat:-1, x:9.97, y:3.6, z:15 }], ['Ön cephe', { kat:-1, x:-2, y:10, z:27 }], ['Çatının üstü', { kat:-1, x:0, y:29, z:3 }], ['Bayrak', { kat:-1, x:25, y:8.5, z:12 }], ['Basket potası', { kat:-1, x:33, y:4.5, z:-4 }], ['Arka bahçe', { kat:-1, x:0, y:8, z:-14 }], ['Oyun parkı', { kat:-1, x:-20.5, y:5.5, z:-13 }], ['Asmalı bahçe', { kat:-1, x:-33, y:5.5, z:-13 }],
  ['5-D sınıfı', { kat:0, x:5.6, y:1.6, z:-5.4 }], ['Giriş holü', { kat:0, x:9.7, y:1.6, z:3 }], ['Kantin', { kat:0, x:15.5, y:1.6, z:3.4 }], ['5-D koridoru', { kat:0, x:-3.8, y:1.6, z:.1 }],
  ['1. kat merdiven başı', { kat:1, x:11.2, y:1.6, z:-.6 }], ['İstanbul panosu', { kat:1, x:9.4, y:1.7, z:-.9 }], ['Fen laboratuvarı', { kat:1, x:10.8, y:1.8, z:3.6 }], ['Müdür odası koridoru', { kat:1, x:-12.4, y:1.7, z:0 }], ['Bekleme yeri', { kat:1, x:-16.3, y:1.6, z:.5 }], ['8-C kapısı', { kat:1, x:14.6, y:1.6, z:-.3 }], ['Sağ koridor sonu', { kat:1, x:18, y:1.6, z:0 }],
  ['3. kat koridoru', { kat:5, x:0, y:1.7, z:0 }], ['Bilişim sınıfı', { kat:5, x:-18.025, y:1.7, z:5.2 }], ['Kütüphane', { kat:5, x:-23.8, y:1.85, z:-3.3 }], ['Toplanma yeri', { kat:2, x:-12, y:1.8, z:.2 }], ['Konferans salonu', { kat:2, x:-2.4, y:1.9, z:.75 }], ['Konferans sahnesi', { kat:2, x:14.8, y:1.6, z:.75 }], ['Sağ yürüyüş yolu', { kat:2, x:3, y:1.7, z:7.3 }], ['Mescit', { kat:3, x:1.3, y:1.6, z:-.6 }]];
const dYer = (ad, bak = 'ileri') => ({ ...DYER.find(q => q[0] === ad)[1], bak });
const HROTA = {
  sinif:['Bahçeden bilişim sınıfına', () => [{ kat:-1, x:18, y:2.2, z:14.5, bak:'ileri' }, { kat:-1, x:3, y:9, z:25, bak:'okul' }, dYer('Kapının önü'), dYer('Giriş holü'), dYer('1. kat merdiven başı'), dYer('3. kat koridoru'), dYer('Bilişim sınıfı', 'don')]],
  cevre:['Okulun çevresi', () => [{ kat:-1, x:18, y:2.2, z:14.5, bak:'ileri' }, { kat:-1, x:36, y:9, z:14, bak:'okul' }, { kat:-1, x:34, y:14, z:-15, bak:'okul' }, { kat:-1, x:-34, y:16, z:-15, bak:'okul' }, { kat:-1, x:-35, y:11, z:14, bak:'okul' }, { kat:-1, x:0, y:8, z:28, bak:'okul' }]],
  oda:['Bilişim sınıfı, kütüphane ve Fen laboratuvarı', () => [dYer('Kapının önü'), dYer('Giriş holü'), dYer('1. kat merdiven başı'), dYer('Fen laboratuvarı', 'don'), dYer('3. kat koridoru'), dYer('Bilişim sınıfı', 'don'), dYer('Kütüphane', 'don')]],
  salon:['Konferans salonu', () => [dYer('Kapının önü'), dYer('Giriş holü'), dYer('3. kat koridoru'), dYer('Toplanma yeri'), dYer('Konferans salonu', 'don'), dYer('Konferans sahnesi', 'don')]],
  bahce:['Oyun parkı ve asmalı bahçe', () => [{ kat:-1, x:2, y:10, z:-20, bak:'ileri' }, { kat:-1, x:-12, y:5, z:-13.5, bak:'ileri' }, dYer('Oyun parkı'), dYer('Asmalı bahçe'), { kat:-1, x:-33, y:4.5, z:-3, bak:'ileri' }, { kat:-1, x:-33, y:6, z:12, bak:'okul' }]],
  mescit:['Mescit', () => [dYer('Kapının önü'), dYer('Giriş holü'), dYer('Mescit', 'don')]],
  ic:['Bütün okulun içi', () => [dYer('Kapının önü'), dYer('Kantin', 'don'), dYer('1. kat merdiven başı'), dYer('Fen laboratuvarı', 'don'), dYer('Müdür odası koridoru'), dYer('Bilişim sınıfı', 'don'), dYer('Kütüphane', 'don'), dYer('Toplanma yeri'), dYer('Konferans salonu', 'don'), dYer('Mescit', 'don')]] };
const BAKIS = { ileri:'İleri baksın', okul:'Okula baksın', dur:'Burada dursun', don:'Durup etrafına baksın' };
/* Hazır drone çekimleri: Film bölümündeki aynı adlı çekimlerin yolunu drone uçar (görüş açısı farkı uzaklıkla dengelenir) */
const DCEKIM = ['zoomust', 'solsag', 'sagsol', 'tur360'];
function cekimYolu(k) {
  const c = CEKIM[k], O = [], f = Math.tan(21 * R) / Math.tan(33 * R) * (FORMAT[BOLUMLER.film.f.bicim || 'reels'].w > 1080 ? .7 : 1);
  for (let t = 0; t <= c.s + 1e-6; t += .05) { const u = t / c.s, p = c.f(k === 'tur360' ? u : yumusak(u)), r = p.r * f, A = p.a * R, E = p.e * R; O.push([t, p.h[0] + r * Math.sin(A) * Math.cos(E), Math.max(18, p.h[1] + r * Math.sin(E)), p.h[2] + r * Math.cos(A) * Math.cos(E), p.a, -p.e, 0, 0]); }
  for (const o of O) { const p = c.f(k === 'tur360' ? o[0] / c.s : yumusak(o[0] / c.s)).h; o[5] = Math.atan2(p[1] - o[2], Math.hypot(p[0] - o[1], p[2] - o[3])) / R; } return { orn:O, sure:O.at(-1)[0], uz:0 };
}
/* Dar geçitlerde drone'u kapının ortasına çeken yardım: [orta x, z başı, z sonu, genişlik, kat] */
const HIZALA = [[9.97, 8.3, 11.8, 2, -1], [15.9, .7, 2.6, 1.1, 0], [-16.1, .2, 3, .9, 5], [-16.6, -2.4, -.6, .8, 5], [-16.1, -3.7, -2.6, .9, 5], [-17.9, -2.4, -.8, .8, 2], [-26.15, -3, -.2, .9, 5], [11.42, .1, 2.6, .8, 1], [8.25, -3.6, -2.2, 1.1, 0], [11.4, -3.6, -2.2, 1.1, 1], [11.3, -3.6, -2.2, .9, 0], [8.25, -3.6, -2.2, 1.1, 3], [8.25, -3.6, -2.2, 1.1, 4], [11.4, -3.6, -2.2, 1.1, 4], [11.4, -3.6, -2.2, 1.1, 5], [-18.4, -3.6, -2.2, 1, 2], [14.4, 5.7, 7.4, .9, 2], [14.4, -6.6, -4.2, .9, 2]];

/* ---------- Bölüm ---------- */
BOLUMLER.drone = { ad:'Drone', d:{ x:12.4, y:2.8, z:18.6, a:12, g:-6, ic:false, zy:0 }, v:[0, 0, 0, 0], tg:{}, cubuk:{ sol:[0, 0], sag:[0, 0] }, oa:0, oe:0, yak:1, L:3.6, ka:20, ucus:null, sekme:'elle', harita:-1, hiz:'normal', noktalar:depo.al('drone', []), gor:{ bak:'takip', pip:true, koni:true, hud:false, ...depo.al('droneGor', {}) },
  gir() { icMekanKur(); degis({ mod:'normal', rota:null, vurgu:null, robot:false, engel:[], hedefK:null, isik:null, drone:{ ...this.gor } }); sayi.by = 1; this.ucus = null; this.v = [0, 0, 0, 0]; this.sayiYaz(); this.kameraSifir(); this.kamera(1); lens(1); this.ciz(); this.rotaGoster(); if (!this.gordu) { this.gordu = true; mesaj('Çubuklarla ya da W A S D ve ok tuşlarıyla uçur. E yükseltir, Q alçaltır.'); } },
  cik() { this.ucus = null; rotaCizgi.visible = rotaIsaret.visible = false; degis({ drone:null, mod:'normal' }); hedef = kopya(ACI.genel); Object.assign(durum, kopya(hedef)); lens(1); acilarCiz(true); },
  sakla() { depo.koy('drone', this.noktalar); }, gorAyar(p) { Object.assign(this.gor, p); depo.koy('droneGor', this.gor); degis({ drone:{ ...this.gor } }); if ('bak' in p) { this.kameraSifir(); this.oa = this.oe = 0; } lens(1); this.dugmeYaz(); },
  sayiYaz() { const d = this.d; Object.assign(sayi, { dx:d.x, dy:d.y, dz:d.z, da:d.a, dg:d.g }); }, kameraSifir() { this.ka = this.d.a; this.L = .3; this.kp = null; },

  /* ---- elle uçuş ---- */
  tus(k) { this.tg[k] = 1; },
  kare(dt) {
    const t = this.tg, c = this.cubuk; this.tg = {}; let ileri = (t.yukari ? 1 : 0) - (t.asagi ? 1 : 0) - c.sag[1], yan = (t.yanSag ? 1 : 0) - (t.yanSol ? 1 : 0) + c.sag[0], don = (t.sol ? 1 : 0) - (t.sag ? 1 : 0) - c.sol[0], dik = (t.yuksel ? 1 : 0) - (t.alcal ? 1 : 0) - c.sol[1]; if (t.yakin) this.yak = Math.max(.5, this.yak * (1 - dt * 1.5)); if (t.uzak) this.yak = Math.min(2.2, this.yak * (1 + dt * 1.5));
    const el = Math.abs(ileri) + Math.abs(yan) + Math.abs(don) + Math.abs(dik) > .05; if (el && this.ucus) this.durdur('Kumanda sende: rota durdu.');
    if (this.ucus) { this.ucus.t += dt; this.ornekKoy(this.ucus.yol, this.ucus.t, dt); const b = $('#dSure'); if (b) b.value = this.ucus.t / this.ucus.yol.sure * 100; if (this.ucus.t >= this.ucus.yol.sure) { const s = this.ucus.son; this.durdur(); s?.(); } }
    else this.elle(dt, sik(ileri, -1, 1), sik(yan, -1, 1), sik(don, -1, 1), sik(dik, -1, 1));
    this.sayiYaz(); this.kamera(dt); hedef = kopya(durum); this.gosterge(); const cizgi = !kayit && this.sekme === 'rota' && this.gor.bak !== 'kam'; rotaCizgi.visible = cizgi && !!this.yol; rotaIsaret.visible = cizgi; if (cizgi) { const P = [durum.h[0] + Math.sin(durum.a * R) * Math.cos(durum.e * R), durum.h[1] + Math.sin(durum.e * R), durum.h[2] + Math.cos(durum.a * R) * Math.cos(durum.e * R)]; rotaIsaret.children.forEach(m => { const u = Math.hypot(m.position.x - P[0], m.position.y - P[1], m.position.z - P[2]); m.scale.setScalar(sik(u * .055, .01, 1.4)); m.visible = u > 1.6; }); }
  },
  elle(dt, ileri, yan, don, dik) {
    const d = this.d, v = this.v, h = { yavas:[.9, 3], normal:[1.7, 7], hizli:[2.8, 13] }[this.hiz][d.ic || (d.z < 13 && Math.abs(d.x - 10) < 3) ? 0 : 1], s = 1 - Math.exp(-dt * 3.2), A = d.a * R; v[0] += (ileri * h - v[0]) * s; v[1] += (yan * h - v[1]) * s; v[2] += (dik * (d.ic ? .8 : h * .55) - v[2]) * s; v[3] += (don * 75 - v[3]) * (1 - Math.exp(-dt * 6)); d.a += v[3] * dt;
    let vx = -Math.sin(A) * v[0] + Math.cos(A) * v[1], vz = -Math.cos(A) * v[0] - Math.sin(A) * v[1]; const kt = d.ic ? katNo(d.zy) : -1; for (const [x, z0, z1, g, k] of HIZALA) if ((k === kt || (k < 0 && d.z > 7.5)) && d.z > z0 && d.z < z1 && Math.abs(d.x - x) < g && Math.abs(vz) > .25 && (k >= 0 || vz < 0)) { vx += (x - d.x) * 2.4; if (k < 0) d.y += (DRK[1] - d.y) * Math.min(1, dt * 2.2); }
    const n = Math.max(1, Math.ceil(Math.hypot(vx, v[2], vz) * dt / .08)); for (let i = 0; i < n; i++) { const dx = vx * dt / n, dz = vz * dt / n, dy = v[2] * dt / n, z0 = d.zy, y = d.y + dy; if (!droneAdim(d, d.x + dx, y, d.z + dz)) { const x_ = droneAdim(d, d.x + dx, y, d.z), z__ = droneAdim(d, d.x, y, d.z + dz), kay = (a, b) => droneAdim(d, d.x + a, y, d.z + b);      // köşeye takılınca yana kaydır
      if (!x_ && Math.abs(dx) > .01) kay(dx, .07) || kay(dx, -.07); if (!z__ && Math.abs(dz) > .01) kay(.07, dz) || kay(-.07, dz); if (!x_ && !z__) { v[0] *= .8; v[1] *= .8; if (!droneAdim(d, d.x, y, d.z)) v[2] = 0; } } if (d.ic && d.zy !== z0) droneAdim(d, d.x, d.y + d.zy - z0, d.z); }
    const o = 1 - Math.exp(-dt * 5); sayi.dp += (-v[0] / 13 * 16 - sayi.dp) * o; sayi.dr += (-v[1] / 13 * 16 - sayi.dr) * o;
  },
  dokun(o) {
    const id = o.pointerId; let x = o.clientX, y = o.clientY; tuval.setPointerCapture(id); dokundu(); const d = this.d, kam = () => this.gor.bak === 'kam';
    const t = m => { if (m.pointerId !== id) return; const dx = m.clientX - x, dy = m.clientY - y; x = m.clientX; y = m.clientY; if (kam()) { if (!this.ucus) d.a += dx * .16; d.g = sik(d.g + dy * .13, -85, 30); this.egim = d.g; } else { this.oa -= dx * .35; this.oe = sik(this.oe + dy * .2, -18, 60); } };
    const b = m => { if (m.pointerId !== id) return; tuval.removeEventListener('pointermove', t); tuval.removeEventListener('pointerup', b); tuval.removeEventListener('pointercancel', b); }; tuval.addEventListener('pointermove', t); tuval.addEventListener('pointerup', b); tuval.addEventListener('pointercancel', b); return true;
  },

  /* ---- kamera ---- */
  kamera(dt) {
    const d = this.d, b = S.drone?.bak || 'takip'; let P, yon;
    if (b === 'kam') { P = [d.x, d.y - .06, d.z]; yon = [-Math.sin(d.a * R) * Math.cos(d.g * R), Math.sin(d.g * R), -Math.cos(d.a * R) * Math.cos(d.g * R)]; }
    else if (b === 'takip') {
      this.ka += (d.a + this.oa - this.ka) * (1 - Math.exp(-dt * 3)); const A = this.ka * R, E = (d.ic ? 11 : 17) * R + this.oe * R, U = [Math.sin(A) * Math.cos(E), Math.sin(E), Math.cos(A) * Math.cos(E)], M = (d.ic ? 1.7 : 3.8) * this.yak, s = { ...d }; let L = 0; for (let l = .1; l <= M + 1e-6; l += .1) { if (!droneAdim(s, d.x + U[0] * l, d.y + U[1] * l, d.z + U[2] * l, .35)) break; L = l; } this.L = Math.min(L, this.L + dt * 2.6); s.x = d.x + U[0] * this.L; s.z = d.z + U[2] * this.L; s.y = Math.min(d.y + U[1] * this.L, s.ic || d.ic ? ICY + Math.max(d.zy, s.zy) + 2.75 : 1e3);
      P = [s.x, Math.max(s.y, d.y + .12), s.z]; const h = [d.x - Math.sin(d.a * R) * .4, d.y + .12, d.z - Math.cos(d.a * R) * .4]; yon = [h[0] - P[0], h[1] - P[1], h[2] - P[2]];
    } else { const ux = d.x - PILOT[0], uz = d.z - PILOT[2], l = Math.max(.1, Math.hypot(ux, uz)), A = Math.atan2(ux, uz) + (this.oa + 14) * R, g = 3 * this.yak; P = [PILOT[0] - Math.sin(A) * g, 1 + this.oe * .04, PILOT[2] - Math.cos(A) * g]; const w = sik(l / 12, .35, 1), e = sik(Math.atan2(d.y - P[1], l + g), -.12, .5), Y = Math.atan2(ux * w + (PILOT[0] - P[0]) * (1 - w) + PILOT[0] - P[0], uz * w + (PILOT[2] - P[2]) * (1 - w) + PILOT[2] - P[2]); yon = [Math.sin(Y) * Math.cos(e), Math.sin(e), Math.cos(Y) * Math.cos(e)]; }
    if (b === 'ogrenci') { const k = 1 - Math.exp(-dt * 5); this.kp = this.kp ? this.kp.map((q, i) => q + ([...P, ...yon][i] - q) * k) : [...P, ...yon]; P = this.kp.slice(0, 3); yon = this.kp.slice(3); }
    const l = Math.hypot(...yon) || 1; yon = yon.map(q => q / l); let a = Math.atan2(-yon[0], -yon[2]) / R; a += Math.round((durum.a - a) / 360) * 360; Object.assign(durum, { a, e:-Math.asin(sik(yon[1], -1, 1)) / R, r:1, h:[P[0] + yon[0], P[1] + yon[1], P[2] + yon[2]] });
    const m = ictemi(...P) ? 'ic' : 'normal'; if (S.mod !== m) { degis({ mod:m }); if (!this.hesap) lens(1); }
  },

  /* ---- rota uçuşu ---- */
  ornekKoy(yol, t, dt) { const O = yol.orn, f = sik(t / .05, 0, O.length - 1), i = Math.floor(f), u = f - i, a = O[i], b = O[Math.min(i + 1, O.length - 1)], v = k => a[k] + (b[k] - a[k]) * u, d = this.d, ex = d.x, ez = d.z; Object.assign(d, { x:v(1), y:v(2), z:v(3), a:v(4), g:v(5), ic:!!(u < .5 ? a : b)[6], zy:(u < .5 ? a : b)[7] }); const A = d.a * R, vx = (d.x - ex) / dt, vz = (d.z - ez) / dt, o = 1 - Math.exp(-dt * 4); if (Math.hypot(vx, vz) < 20) { sayi.dp += (-(-Math.sin(A) * vx - Math.cos(A) * vz) * 1.2 - sayi.dp) * o; sayi.dr += (-(Math.cos(A) * vx - Math.sin(A) * vz) * 1.2 - sayi.dr) * o; } },
  hesapla(n = this.noktalar) { return n.length > 1 ? rotaHesapla(n, this.hiz) : null; },
  simdi() { const d = this.d; return { kat:d.ic ? katNo(d.zy) : -1, x:d.x, z:d.z, y:d.ic ? d.y - ICY - d.zy : d.y, bak:'ileri' }; },
  ucur(yol, son) { if (!yol) return mesaj('Önce en az iki nokta koy ya da hazır bir rota seç.'); this.v = [0, 0, 0, 0]; this.ucus = { t:0, yol, son }; this.ornekKoy(yol, 0, 1); this.kameraSifir(); this.dugmeYaz(); },
  /* bulunduğu yerden seçilen yere kendi gider */
  gitYer(n) { const s = this.simdi(), d = this.d; if (d.ic && merdivende(d.x, d.z, d.zy)) return mesaj('Drone merdivende. Önce bir kata çıkar, sonra yeri seç.'); const y = rotaHesapla([s, { ...n, bak:'ileri' }], this.hiz); if (y) { const f = d.a - y.orn[0][4], k = Math.round(f / 360) * 360; y.orn.forEach(o => { o[4] += k; }); y.orn.forEach(o => { const u = Math.max(0, 1 - o[0] / 1.6); o[4] += (f - k) * u * u * (3 - 2 * u); }); this.v = [0, 0, 0, 0]; this.ucus = { t:0, yol:y }; this.dugmeYaz(); } },
  durdur(y) { this.ucus = null; this.v = [0, 0, 0, 0]; if (y) mesaj(y); this.dugmeYaz(); },

  /* ---- uçuştan klip: gerçek süreyi beklemeden üretilir ---- */
  klipUret(yol, t0, t1, bak, ad) {
    const E = { S, sayi:{ ...sayi }, d:{ ...this.d }, du:kopya(durum) }, gor = this.gor; this.hesap = true; const ornek = [], olay = []; let sonS = null;
    S = { ...S, drone:{ ...gor, bak } }; const D = .05, i0 = Math.max(0, t0 - 1.2); this.ornekKoy(yol, i0, 1); this.oa = this.oe = 0; this.kameraSifir(); this.L = 9; this.sayiYaz(); this.kamera(1); const ct = sayi.ct;
    for (let t = i0; t <= t1 + 1e-6; t += D) { this.ornekKoy(yol, t, D); this.sayiYaz(); sayi.ct = ct + t; this.kamera(D); if (t < t0 - 1e-6) continue; const s = +(t - t0).toFixed(3); if (S !== sonS) { olay.push([ornek.length ? s : 0, S]); sonS = S; } ornek.push(ornekAl(s)); }
    this.hesap = false; Object.assign(sayi, E.sayi); Object.assign(this.d, E.d); Object.assign(durum, E.du); S = E.S; uygula(); this.kameraSifir(); lens(1); return { ad, ornek, olay, sure:ornek.at(-1)[0], q:1 };
  },
  klipYap() { const y = this.hesapla(); if (!y) return mesaj('Önce en az iki nokta koy ya da hazır bir rota seç.'); this.durdur(); BOLUMLER.film.ekle(this.klipUret(y, 0, y.sure, this.gor.bak, 'Drone: ' + { kam:'drone kamerası', takip:'izleyen kamera', ogrenci:'öğrencinin yanı' }[this.gor.bak])); this.kamera(1); },
  /* aynı uçuşu üç kameradan sırayla keserek filme koyar */
  montaj() {
    const y = this.hesapla(); if (!y) return mesaj('Önce en az iki nokta koy ya da hazır bir rota seç.'); this.durdur(); const F = BOLUMLER.film, T = y.sure, disar = t => !y.orn[Math.min(y.orn.length - 1, Math.round(t / .05))][6], ad = { kam:'Drone kamerası', takip:'Drone’u izle', ogrenci:'Kumandadaki öğrenci' }; let t = 0, i = 0, n = 0; const sira = ['ogrenci', 'kam', 'takip', 'kam'];
    while (t < T - .8) { let b = sira[i % 4], s = b === 'ogrenci' ? 4 : b === 'takip' ? 5.5 : 7; if (b === 'ogrenci' && !(disar(t) && disar(Math.min(T, t + 3)))) { b = 'takip'; s = 5.5; } if (T - t - s < 2.5) s = T - t; F.ekle(this.klipUret(y, t, Math.min(T, t + s), b, ad[b])); t += s; i++; n++; }
    mesaj(`${n} kliplik drone filmi hazır.`, 'Filme git', () => bolumAc('film')); this.kamera(1);
  },

  /* ---- rota noktaları ---- */
  ekleNokta(n) { if (this.noktalar.length >= 24) return mesaj('Bir rotada en çok 24 nokta olur.'); this.noktalar.push({ bak:'ileri', ...n, x:+n.x.toFixed(2), y:+n.y.toFixed(2), z:+n.z.toFixed(2) }); this.degisti(); },
  degisti() { this.sakla(); if (this.ucus) this.durdur(); this.rotaGoster(); this.listeCiz(); this.haritaCiz(); },
  rotaGoster() {
    this.yol = this.hesapla(); rotaIsaret.clear(); const g = $('#dBilgi'); if (g) g.textContent = this.yol ? `${this.noktalar.length} nokta, ${Math.round(this.yol.uz)} metre, ${Math.round(this.yol.sure)} saniye.` : this.noktalar.length ? 'Bir nokta daha koy.' : 'Henüz nokta yok.';
    this.noktalar.forEach((n, i) => { const p = nokYer(n), m = new THREE.Sprite(new THREE.SpriteMaterial({ map:cizim(96, 96, c => { c.beginPath(); c.arc(48, 48, 42, 0, 7); c.fillStyle = '#ff6a1f'; c.fill(); c.lineWidth = 6; c.strokeStyle = '#fff'; c.stroke(); c.fillStyle = '#fff'; c.font = '800 48px Figtree,Arial'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(i + 1, 48, 51); }) })); m.position.set(p.x, p.y, p.z); rotaIsaret.add(m); });
    if (this.yol) { const o = this.yol.orn.filter((_, i) => i % 3 === 0); rotaCizgi.geometry.dispose(); rotaCizgi.geometry = new THREE.BufferGeometry(); rotaCizgi.geometry.setAttribute('position', new THREE.Float32BufferAttribute(o.flatMap(q => [q[1], q[2], q[3]]), 3)); }
  },

  /* ---- harita ---- */
  alanH() { return this.harita < 0 ? [-40, 52, -20, 37.5] : this.harita === 5 ? [-29, 21, -9.5, 9.5] : [-21, 21, -9.5, 9.5]; },
  haritaCiz() {
    const k = $('#dHarita'); if (!k) return; const c = k.getContext('2d'), W = k.width, H = k.height, [x0, x1, z0, z1] = this.alanH(), q = Math.min(W / (x1 - x0), H / (z1 - z0)), X = x => (x - x0) * q + (W - (x1 - x0) * q) / 2, Z = z => (z - z0) * q + (H - (z1 - z0) * q) / 2; this.hc = { X, Z, q, x0, z0, W, H, x1, z1 };
    const kut = (a, b, u, w, r) => { c.fillStyle = r; c.fillRect(X(a), Z(u), (b - a) * q, (w - u) * q); }, yz = (t, x, z, n = 20, r = '#26343c') => { c.fillStyle = r; c.font = `700 ${n}px Figtree,Arial`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, X(x), Z(z)); }; c.fillStyle = this.harita < 0 ? '#c9d3bd' : '#dfe3e2'; c.fillRect(0, 0, W, H);
    if (this.harita < 0) { kut(-200, 200, 22.5, 34.5, '#8f959a'); kut(-51, -42, -60, 60, '#8f959a'); kut(56, 65, -60, 60, '#8f959a'); kut(DIS.x0, DIS.x1, DIS.z0, DIS.z1, '#a9b0ae'); kut(-20, 20, -8.5, 8.5, '#f6f3ea'); kut(-28, -20, -8.5, 8.3, '#eae5d8'); kut(20, 26, -9.6, 2.4, '#e2dccd'); kut(7.6, 12.2, 8.5, 12.4, '#b98a63'); yz('OKUL', 0, -1, 30); kut(PARK[0], PARK[1], PARK[2], PARK[3], '#7fb394'); kut(ASMA[0], ASMA[1], ASMA[2], ASMA_ARA, '#8fae6c'); kut(ASMA[0], ASMA[1], ASMA_ARA, ASMA[3], '#3a3f42'); yz('park', -20.5, -13, 18); yz('asma', -32.5, -10, 18); yz('kapı', 9.9, 14.2, 18); yz('yol', -20, 28.5, 20, '#fff'); kut(PILOT[0] - .7, PILOT[0] + .7, PILOT[2] - .7, PILOT[2] + .7, '#1f5fae'); yz('öğrenci', PILOT[0] + 6, PILOT[2], 18); }
    else { const k_ = this.harita; if (k_ === 5) kut(-28, -20, -8.5, 8.3, '#eae5d8'); kut(-20, 20, -8.5, 8.5, '#f6f3ea'); for (const a of [...GEZ_ALAN[k_], ...EK_ALAN[k_]]) kut(a[0] - .3, a[1] + .3, a[2] - .3, a[3] + .3, '#bcd7c6'); if (k_ !== 2) kut(SX0, SX1, -8.2, SZ, '#e3c49a'); if (k_ === 5 || k_ === 2) kut(YM.x0, YM.x1, -8.2, SZ, '#e3c49a'); if (k_ === 5 || k_ === 2) kut(19.7, 25.8, -1.7, 1.7, '#e3c49a'); if (k_ === 2) kut(-3.6, 11.5, -3.5, 5, '#93a59b'); for (const a of ENGEL[k_]) kut(Math.max(-27.8, a[0]), Math.min(19.8, a[1]), Math.max(-8.3, a[2]), Math.min(8.3, a[3]), '#93a59b'); if (k_ !== 2) yz('merdiven', 9.9, -5.9, 17); if (k_ === 2 || k_ === 5) yz('merdiven', -17.2, -5.9, 17); if (k_ === 2) { yz('Koltuklar', 4, .75, 20, '#fff'); yz('Sahne', 15.2, .75, 17); yz('Toplanma', -11.6, .4, 17); yz('Yürüyüş yolu', 3, 7.35, 15); yz('Yürüyüş yolu', 3, -6.6, 15); } else if (k_ === 5) { yz('Kütüphane', -24.3, -4.9, 16); yz('3. kat koridoru', -1, 0, 18); yz('Bilişim', -18.3, 5.6, 16); yz('Lavabo', -20.4, -2.6, 11); yz('Lavabo', 17.85, -2.6, 11); } else if (k_ > 3) yz(KATAD[k_], -2, 0, 24); else if (k_ === 3) { yz('Mescit', 1.3, -1.5, 22); yz('Mihrap', 1.3, -6.4, 15, '#fff'); yz('Mescit önü', 9.8, -.5, 16); } else if (k_) { yz('Fen lab.', 9, 5.4, 17); yz('Bekleme', -16.7, 3.2, 16); } else { yz('Kantin', 15.4, 4.6, 18); yz('Giriş', 9.3, 5, 18); yz('5-D', 4.9, -3, 17, '#8a8f8e'); } }
    if (this.yol) { c.lineWidth = 5; c.lineJoin = 'round'; let once = null; for (const o of this.yol.orn) { const kt = o[6] ? katNo(o[7]) : -1, var_ = kt === this.harita; if (once) { c.strokeStyle = var_ ? '#ff6a1f' : '#ff6a1f40'; if (var_ || this.harita < 0) { c.beginPath(); c.moveTo(X(once[1]), Z(once[3])); c.lineTo(X(o[1]), Z(o[3])); c.stroke(); } } once = o; } }
    this.noktalar.forEach((n, i) => { if (n.kat !== this.harita) return; c.beginPath(); c.arc(X(n.x), Z(n.z), 17, 0, 7); c.fillStyle = '#ff6a1f'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke(); yz(i + 1, n.x, n.z, 20, '#fff'); });
    const s = this.simdi(); if (s.kat === this.harita) { c.save(); c.translate(X(s.x), Z(s.z)); c.rotate(-this.d.a * R); c.beginPath(); c.moveTo(0, -20); c.lineTo(13, 13); c.lineTo(0, 6); c.lineTo(-13, 13); c.closePath(); c.fillStyle = '#c4262d'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke(); c.restore(); }
  },
  haritaKur() {
    const k = $('#dHarita'); if (!k) return; let tut = -1, ciz_ = null, bas = null; const nok = o => { const r = k.getBoundingClientRect(), h = this.hc, px = (o.clientX - r.left) / r.width * h.W, py = (o.clientY - r.top) / r.height * h.H; return { px, py, x:(px - (h.W - (h.x1 - h.x0) * h.q) / 2) / h.q + h.x0, z:(py - (h.H - (h.z1 - h.z0) * h.q) / 2) / h.q + h.z0 }; };
    /* geçilemeyen yere dokunulursa en yakın açık yere kaydır */
    const uygun = p => { const kt = this.harita, y = kt < 0 ? +$('#dYuk').value : 1.6, zy = KATZ[kt], tamam = (x, z) => kt < 0 ? !disEngel(x, y, z, 1) && x > -62 && x < 74 && z > -38 && z < 50 : !merdivende(x, z, zy) && droneAlan(x, z, yuzey(x, z, zy), 1); for (let r = 0; r < (kt < 0 ? 14 : 4); r += kt < 0 ? .6 : .2) for (let i = 0; i < (r ? 16 : 1); i++) { const x = p.x + Math.cos(i * .3927) * r, z = p.z + Math.sin(i * .3927) * r; if (tamam(x, z)) return { kat:kt, x, y, z }; } return null; };
    k.onpointerdown = o => { k.setPointerCapture(o.pointerId); const p = nok(o); bas = p; ciz_ = null; tut = this.noktalar.findIndex(n => n.kat === this.harita && Math.hypot(this.hc.X(n.x) - p.px, this.hc.Z(n.z) - p.py) < 26); };
    k.onpointermove = o => { if (!bas) return; const p = nok(o); if (tut >= 0) { const u = uygun(p); if (u) { Object.assign(this.noktalar[tut], { x:+u.x.toFixed(2), z:+u.z.toFixed(2) }); this.haritaCiz(); } return; } const e = ciz_ || bas; if (Math.hypot(p.px - e.px, p.py - e.py) > (this.harita < 0 ? 62 : 54)) { if (!ciz_) { const a = uygun(bas); if (a) this.ekleNokta(a); } ciz_ = p; const u = uygun(p); if (u) this.ekleNokta(u); } };
    k.onpointerup = o => { if (!bas) return; if (tut >= 0) this.degisti(); else if (!ciz_) { const u = uygun(nok(o)); u ? this.ekleNokta(u) : mesaj('Buraya nokta konamıyor. Yeşil yerlere dokun.'); } bas = null; tut = -1; }; k.onpointercancel = () => { bas = null; };
  },

  /* ---- panel ---- */
  ciz() {
    const yerler = `<div class="dyer" id="dYerler">${DYER.map((q, i) => `<button data-y="${i}">${q[0]}</button>`).join('')}</div>`, e = this.sekme === 'elle', hazir = `<h3>Hazır çekimler</h3><div id="dCekim" class="liste">${DCEKIM.map(k => `<div class="dcekim"><span>${CEKIM[k].ad}<small>${CEKIM[k].s} saniye</small></span><button data-u="${k}">Uçur</button><button data-f="${k}">Filme ekle</button></div>`).join('')}</div>`;
    $('#panel').innerHTML = `<h2>Drone</h2><div class="sira" id="dSekme"><button data-s="elle" aria-pressed="${e}">Elle uçur</button><button data-s="rota" aria-pressed="${!e}">Rota çiz</button></div>
      ${e ? `<p class="kucuk">Sol çubuk yükseltir ve döndürür, sağ çubuk ilerletir. Klavyede W A S D ve ok tuşları, E yukarı, Q aşağı. Ana kapıya yaklaşıp ilerlersen içeri girer.</p>${hazir}<h3>Kendi gitsin</h3>${yerler}`
    : `<label class="alan">Hazır rota<select id="dHazir"><option value="">Kendim çizeceğim</option>${Object.entries(HROTA).map(([k, q]) => `<option value="${k}">${q[0]}</option>`).join('')}</select></label>
      <div class="sira" id="dKat">${[[-1, 'Bahçe'], [0, 'Zemin kat'], [1, '1. kat'], [5, '3. kat'], [2, 'Konferans salonu'], [3, 'Mescit']].map(q => `<button data-k="${q[0]}" aria-pressed="${q[0] === this.harita}">${q[1]}</button>`).join('')}</div>
      <canvas id="dHarita" width="676" height="${this.harita < 0 ? 422 : 306}" role="img" aria-label="Rota haritası. Dokununca nokta eklenir."></canvas><p class="kucuk">Dokun: nokta ekle. Parmağını sürükle: yol çiz. Noktayı sürükle: yerini değiştir.${this.harita < 0 ? '' : ' Katlar arasındaki merdiven yolunu drone kendi bulur.'}</p>
      <label class="alan"${this.harita < 0 ? '' : ' hidden'}>Yeni noktanın yüksekliği: <output id="dYukO">6 m</output><input type="range" id="dYuk" min="2" max="36" value="6"></label><div class="sira"><button id="dBurada">Drone’un yerini ekle</button><button id="dTemiz">Hepsini sil</button></div>
      <details><summary>Listeden yer ekle</summary>${yerler}</details><p id="dBilgi" class="kucuk" role="status"></p><div id="dListe" class="liste"></div>
      <div class="sira"><button class="ana" id="dUcur">Rotayı uçur</button></div><input type="range" id="dSure" min="0" max="100" value="0" step=".1" aria-label="Uçuştaki yer"><h3>Videoya çevir</h3><p class="kucuk">Klip seçili kamerayla çekilir. Montaj aynı uçuşu üç kameradan sırayla gösterir.</p><div class="sira"><button id="dKlip">Bu kamerayla klip yap</button><button id="dMontaj" class="ana">Otomatik montaj yap</button></div>`}
      ${e ? '' : hazir}
      <h3>Hız</h3><div class="sira" id="dHiz">${[['yavas', 'Yavaş'], ['normal', 'Normal'], ['hizli', 'Hızlı']].map(q => `<button data-h="${q[0]}" aria-pressed="${q[0] === this.hiz}">${q[1]}</button>`).join('')}</div>
      <h3>Kamera</h3><label class="kontrol"><input type="checkbox" id="dPip"> Küçük ekranda drone kamerasını göster</label><label class="kontrol"><input type="checkbox" id="dKoni"> Drone’un baktığı yeri sarı ışınla göster</label><label class="kontrol"><input type="checkbox" id="dHudK"> Drone kamerasında REC ve yükseklik yazısı</label>
      <p class="kucuk">Uçarken “Klip çek”e basarsan elle yaptığın uçuş da filme eklenir. Çekim sürerken kamera değiştirebilirsin.</p>`;
    $('#dSekme').onclick = o => { const s = o.target.dataset.s; if (s && s !== this.sekme) { this.durdur(); this.sekme = s; this.ciz(); this.rotaGoster(); } }; $('#dHiz').onclick = o => { const h = o.target.dataset.h; if (h) { this.hiz = h; document.querySelectorAll('#dHiz button').forEach(b => b.setAttribute('aria-pressed', b.dataset.h === h)); if (this.ucus) this.durdur(); this.rotaGoster(); this.haritaCiz(); } };
    for (const [id, k] of [['#dPip', 'pip'], ['#dKoni', 'koni'], ['#dHudK', 'hud']]) { $(id).checked = this.gor[k]; $(id).onchange = o => this.gorAyar({ [k]:o.target.checked }); }
    $('#dCekim').onclick = o => { const { u, f } = o.target.dataset; if (u) { const e = { ...this.d }; if (this.gor.bak !== 'kam') this.gorAyar({ bak:'kam' }); this.ucur(cekimYolu(u), () => { Object.assign(this.d, e); this.kameraSifir(); }); } else if (f) { this.durdur(); BOLUMLER.film.ekle(this.klipUret(cekimYolu(f), 0, CEKIM[f].s, 'kam', 'Drone: ' + CEKIM[f].ad)); this.kamera(1); } };
    $('#dYerler').onclick = o => { const i = o.target.dataset.y; if (i === undefined) return; this.sekme === 'elle' ? this.gitYer(DYER[i][1]) : this.ekleNokta(DYER[i][1]); };
    if (!e) {
      $('#dHazir').onchange = o => { const q = HROTA[o.target.value]; if (!q) return; const once = this.noktalar; this.noktalar = q[1](); this.degisti(); if (once.length) mesaj('Rota değişti.', 'Geri al', () => { this.noktalar = once; this.degisti(); }); }; $('#dKat').onclick = o => { const k = o.target.dataset.k; if (k !== undefined) { this.harita = +k; this.ciz(); } }; $('#dYuk').oninput = o => $('#dYukO').textContent = o.target.value + ' m';
      $('#dBurada').onclick = () => { if (this.d.ic && merdivende(this.d.x, this.d.z, this.d.zy)) return mesaj('Merdivenin üstüne nokta konamıyor. Drone’u bir kata çıkar.'); this.ekleNokta(this.simdi()); }; $('#dTemiz').onclick = () => { const once = this.noktalar; if (!once.length) return; this.noktalar = []; this.degisti(); mesaj('Bütün noktalar silindi.', 'Geri al', () => { this.noktalar = once; this.degisti(); }); };
      $('#dUcur').onclick = () => this.ucus ? this.durdur() : this.ucur(this.hesapla()); $('#dSure').oninput = o => { const y = this.ucus?.yol || this.hesapla(); if (!y) return; if (!this.ucus) this.ucus = { t:0, yol:y }; this.ucus.t = o.target.value / 100 * y.sure; this.dugmeYaz(); }; $('#dKlip').onclick = () => this.klipYap(); $('#dMontaj').onclick = () => this.montaj(); this.listeCiz(); this.haritaCiz(); this.haritaKur();
    }
    this.dugmeYaz();
  },
  listeCiz() {
    const k = $('#dListe'); if (!k) return; k.innerHTML = this.noktalar.map((n, i) => `<div class="dnokta" data-i="${i}"><b>${i + 1}</b><span>${n.kat < 0 ? 'Bahçe' : KATAD[n.kat]}</span><label><input type="number" id="dn-${i}" step=".5" min="${n.kat < 0 ? 1 : .6}" max="${n.kat < 0 ? 40 : 2.4}" value="${n.y}" aria-label="${i + 1}. noktanın yüksekliği"> m</label><select id="db-${i}" aria-label="${i + 1}. noktada kamera">${Object.entries(BAKIS).filter(q => n.kat < 0 || q[0] !== 'okul').map(q => `<option value="${q[0]}"${q[0] === n.bak ? ' selected' : ''}>${q[1]}</option>`).join('')}</select><button aria-label="${i + 1}. noktayı sil"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`).join('');
    k.onclick = o => { const b = o.target.closest('button'); if (b) { this.noktalar.splice(+b.parentNode.dataset.i, 1); this.degisti(); } }; k.onchange = o => { const n = this.noktalar[+o.target.closest('.dnokta').dataset.i]; if (o.target.tagName === 'SELECT') n.bak = o.target.value; else n.y = sik(+o.target.value || 1.5, +o.target.min, +o.target.max); if (n.kat < 0 && disEngel(n.x, n.y, n.z, .8)) { n.y = 27; mesaj('Bu nokta binanın içinde kalıyordu, çatının üstüne aldım.'); } this.degisti(); };
  },
  dugmeYaz() { document.querySelectorAll('#droneBar [data-b]').forEach(b => b.setAttribute('aria-pressed', b.dataset.b === this.gor.bak)); const u = $('#dUcur'); if (u) u.textContent = this.ucus ? 'Durdur' : 'Rotayı uçur'; },
  gosterge() {
    const d = this.d, h = $('#droneHud'), y = `Yükseklik ${(d.ic ? d.y - ICY - d.zy : d.y).toFixed(1).replace('.', ',')} m, ${d.ic ? (merdivende(d.x, d.z, d.zy) ? 'merdiven' : KATAD[katNo(d.zy)].replace(/^[ZKM]/, h => h.toLowerCase())) : 'dışarıda'}`; if (h.textContent !== y) h.textContent = y;
    const p = $('#pipBtn'), v = this.gor.pip && this.gor.bak !== 'kam'; p.hidden = !v; if (v) { const q = pipYer(), k = q.x + ',' + q.y + ',' + q.w; if (this.pk !== k) { this.pk = k; Object.assign(p.style, { left:q.x + 'px', top:q.y + 'px', width:q.w + 'px', height:q.h + 'px' }); } } this.hs = (this.hs || 0) + 1; if (this.sekme === 'rota' && this.hs % 6 === 0) this.haritaCiz();
  } };
$('#droneBar').addEventListener('click', o => { const b = o.target.closest('button'); if (!b) return; BOLUMLER.drone.gorAyar({ bak:b.dataset.b }); });
$('#pipBtn').addEventListener('click', () => BOLUMLER.drone.gorAyar({ bak:'kam' }));
/* Kumanda çubukları; YURU: "Öğrenci ol" bölümünün yürüme çubuğu */
const YURU = [0, 0];
document.querySelectorAll('.cubuk').forEach(k => {
  const t = k.firstElementChild, c = k.dataset.c === 'yuru' ? YURU : BOLUMLER.drone.cubuk[k.dataset.c]; let id = null; const ayar = o => { const r = k.getBoundingClientRect(), g = r.width / 2; let x = (o.clientX - r.left - g) / (g * .72), y = (o.clientY - r.top - g) / (g * .72); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } t.style.transform = `translate(${x * g * .55}px,${y * g * .55}px)`; const olu = q => Math.abs(q) < .14 ? 0 : (q - Math.sign(q) * .14) / .86; c[0] = olu(x); c[1] = olu(y); }, birak = () => { id = null; c[0] = c[1] = 0; t.style.transform = ''; };
  k.addEventListener('pointerdown', o => { id = o.pointerId; k.setPointerCapture(id); ayar(o); dokundu(); o.preventDefault(); }); k.addEventListener('pointermove', o => o.pointerId === id && ayar(o)); for (const e of ['pointerup', 'pointercancel', 'lostpointercapture']) k.addEventListener(e, birak); k.addEventListener('contextmenu', o => o.preventDefault());
});
