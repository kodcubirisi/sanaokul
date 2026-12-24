/* Canlı bahçe ve hava: öğrenciler, araçlar, yayalar, kar, yağmur, sonbahar.
   Her şeyin yeri yalnız sayi.ct (yaşam saati) ile hesaplanır; böylece çekilen klip videoda birebir aynı çıkar. */
const cVec = new THREE.Vector3(), cQ = new THREE.Quaternion(), cM = new THREE.Matrix4(), cM2 = new THREE.Matrix4(), cS = new THREE.Vector3(), cR = new THREE.Color(), cE = new THREE.Euler();
const mod_ = (a, n) => ((a % n) + n) % n, ara01 = (v, a, b) => { const u = Math.min(1, Math.max(0, (v - a) / (b - a))); return u * u * (3 - 2 * u); };

/* ---------- Kar örtüsü ve ıslaklık: yukarı bakan yüzeyler ---------- */
const havaU = { uKar:{ value:0 }, uIslak:{ value:0 } };
function havaMal(m) {
  if (!m.isMeshStandardMaterial || m.userData.hava) return; m.userData.hava = true;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, havaU);
    s.vertexShader = 'varying vec3 vKN;varying vec3 vKP;\n' + s.vertexShader
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        vec3 kn = objectNormal;
        #ifdef USE_INSTANCING
          mat3 kIm = mat3(instanceMatrix); kn /= vec3(dot(kIm[0],kIm[0]), dot(kIm[1],kIm[1]), dot(kIm[2],kIm[2])); kn = kIm * kn;
        #endif
        vKN = normalize(mat3(modelMatrix) * kn);`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vec4 kp = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          kp = instanceMatrix * kp;
        #endif
        vKP = (modelMatrix * kp).xyz;`);
    s.fragmentShader = 'uniform float uKar,uIslak;varying vec3 vKN;varying vec3 vKP;\n' + s.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        float yk = smoothstep(.35, .75, normalize(vKN).y), yol = step(-.05, vKP.y) * step(vKP.y, -.005);
        float leke = .5 + .25 * sin(vKP.x * .83 + sin(vKP.z * .57) * 1.7) + .25 * sin(vKP.z * 1.13 + vKP.x * .31);
        float ort = yk * smoothstep(leke * .55, leke * .55 + .45, uKar) * (1. - yol * (.45 + .3 * leke));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.9, .93, .97), ort);
        diffuseColor.rgb *= 1. - .42 * uIslak * yk;`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = mix(roughnessFactor, .28, uIslak * yk * smoothstep(.35, .8, leke));');
  };
  m.customProgramCacheKey = () => 'okul-hava'; m.needsUpdate = true;
}
sahne.traverse(o => { let p = o; while (p) { if (p === ic || p === kisiG || p === robotG || p === izG) return; p = p.parent; } if (o.isMesh) [].concat(o.material).forEach(havaMal); });

/* ---------- Yağan şeyler: kamera çevresinde dönen kutu ---------- */
const yagU = { t:{ value:0 }, merkez:{ value:new THREE.Vector3() }, guc:{ value:0 }, renk:{ value:new THREE.Color('#fff') }, olcek:{ value:1 } };
function yagis(n, kutuB, hiz, ruzgar, cizgi, boy, tur) {
  const g = new THREE.BufferGeometry(), k = cizgi ? 2 : 1, p = new Float32Array(n * k * 3), e = new Float32Array(n * k * 2);
  for (let i = 0; i < n; i++) { const a = [rnd() * kutuB[0], rnd() * kutuB[1], rnd() * kutuB[2]], r = rnd(); for (let j = 0; j < k; j++) { p.set(a, (i * k + j) * 3); e.set([r, j], (i * k + j) * 2); } }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('ek', new THREE.BufferAttribute(e, 2));
  const m = new THREE.ShaderMaterial({ transparent:true, depthWrite:false, uniforms:{ ...yagU, kutu:{ value:new THREE.Vector3(...kutuB) }, hiz:{ value:hiz }, ruz:{ value:new THREE.Vector2(...ruzgar) }, boy:{ value:boy }, tur:{ value:tur } },
    vertexShader:`attribute vec2 ek;uniform float t,hiz,boy,olcek,tur,guc;uniform vec3 merkez,kutu;uniform vec2 ruz;varying float vR;varying float vA;
      void main(){float v=hiz*(.75+.5*ek.x);vec3 d=vec3(ruz.x,-v,ruz.y);vec3 p=position+d*t;
      if(tur<1.5||tur>2.5){p.x+=sin(t*(.6+ek.x)+ek.x*40.)*(tur>2.5?1.6:.6);p.z+=cos(t*(.5+ek.x)+ek.x*70.)*(tur>2.5?1.3:.5);}
      p=mod(p-merkez,kutu)-kutu*.5+merkez;if(p.y<0.||(p.y<19.&&abs(p.x)<20.2&&abs(p.z)<8.4))p.y=-5.;p+=normalize(d)*(-ek.y*boy);
      vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=min(boy*olcek*(.6+.8*ek.x)/max(.1,-q.z),olcek*.02);
      vR=ek.x;vA=step(ek.x,guc)*(p.y<-1.?0.:1.)*smoothstep(1.5,4.,-q.z);}`,
    fragmentShader:`uniform vec3 renk;uniform float tur;varying float vR;varying float vA;
      void main(){if(vA<.01)discard;if(tur<1.5){float r=length(gl_PointCoord-.5);if(r>.5)discard;gl_FragColor=vec4(renk,vA*smoothstep(.5,.2,r)*.95);}
      else if(tur<2.5)gl_FragColor=vec4(renk,.42*vA);
      else{vec2 c=gl_PointCoord-.5;float a=vR*30.;c=mat2(cos(a),-sin(a),sin(a),cos(a))*c;if(length(c*vec2(1.,2.1))>.48)discard;gl_FragColor=vec4(mix(vec3(.80,.33,.08),vec3(.93,.68,.16),fract(vR*17.)),vA);}
      gl_FragColor=linearToOutputTexel(gl_FragColor);}` });
  const o = cizgi ? new THREE.LineSegments(g, m) : new THREE.Points(g, m); o.frustumCulled = false; o.visible = false; o.renderOrder = 5; sahne.add(o); return o;
}
const YAGAN = { kar:yagis(9000, [90, 46, 90], 2.6, [1.1, .5], false, .17, 1), yagmur:yagis(5200, [70, 40, 70], 26, [2.4, 1], true, .75, 2), sonbahar:yagis(420, [90, 30, 90], 1.5, [1.8, .7], false, .42, 3) };

/* Sonbaharda yerdeki yapraklar */
const yerYaprak = new THREE.InstancedMesh(new THREE.CircleGeometry(.17, 5).rotateX(-Math.PI / 2).scale(1.4, 1, .8), new THREE.MeshStandardMaterial({ roughness:1, side:THREE.DoubleSide }), 1500);
for (let i = 0; i < 1500; i++) { const y = i % 3; let x, z;                              // ağaç dipleri, bahçe, kaldırım
  if (!y) { const a = rnd() * 6.28, r = rnd() * 5; x = 43.4 + Math.cos(a) * r; z = Math.min(20.7, 18.5 + Math.sin(a) * r); if (x > 49.7) x = 49.7 - rnd() * 6; } else if (y === 1) { x = -35 + rnd() * 84; z = 13 + rnd() * 7.6; } else { x = -40 + rnd() * 94; z = rnd() < .5 ? 21.6 + rnd() * 2 : 34.6 + rnd() * 1.5; }
  yerYaprak.setMatrixAt(i, cM.compose(cVec.set(x, .075 + rnd() * .02, z), cQ.setFromEuler(cE.set((rnd() - .5) * .4, rnd() * 6, (rnd() - .5) * .4)), cS.setScalar(.7 + rnd() * .7))); yerYaprak.setColorAt(i, cR.set(sec(['#c4611f','#d99a2b','#a8431c','#e0b03a','#8f5a22']))); }
yerYaprak.visible = false; yerYaprak.receiveShadow = true; sahne.add(yerYaprak);
const yazYaprak = []; for (let i = 0; i < yapraklar.count; i++) { yapraklar.getColorAt(i, cR); yazYaprak.push('#' + cR.getHexString()); }
function havaKur() {
  const h = S.hava; for (const k in YAGAN) YAGAN[k].visible = k === h; yerYaprak.visible = h === 'sonbahar'; yagU.renk.value.set(h === 'yagmur' ? '#c9d9e6' : '#ffffff');
  yazYaprak.forEach((r, i) => yapraklar.setColorAt(i, cR.set(h === 'sonbahar' ? ['#c8641e','#d9962a','#b0481c','#dfb23c'][i % 4] : h === 'kar' ? ['#6b7a62','#5f6f58'][i % 2] : r))); yapraklar.instanceColor.needsUpdate = true;
}
/* Gökyüzü ve ışık üzerindeki etkisi: [üst renk, ufuk rengi, karışım, güneş çarpanı, gök çarpanı, sis yakın, sis uzak] */
const HAVA = { acik:{ ad:'Açık' }, kar:{ ad:'Kar', e:['#8fa3b5','#dde5ec',.85,.38,1.25,70,300] }, yagmur:{ ad:'Yağmur', e:['#5f6d79','#9aa7b0',.88,.22,1,55,280] }, sonbahar:{ ad:'Sonbahar', e:['#7f9fc0','#efdcc0',.5,.85,1,130,400] } };

/* ---------- İnsanlar ---------- */
const INSAN = 110, insanG = new THREE.Group(); sahne.add(insanG);
const inMal = () => new THREE.MeshStandardMaterial({ roughness:.85 }), P_ = (g, n = INSAN) => { const m = new THREE.InstancedMesh(g, inMal(), n); m.frustumCulled = false; insanG.add(m); return m; };
const iGovde = P_(new THREE.CapsuleGeometry(.2, .34, 4, 10).scale(1.08, 1, .78).translate(0, 1.0, 0)), iBas = P_(new THREE.SphereGeometry(.17, 14, 10).scale(1, 1.12, 1).translate(0, 1.5, 0)), iSac = P_(new THREE.SphereGeometry(.185, 14, 8, 0, 6.3, 0, 1.6).scale(1.03, 1.12, 1.06).rotateX(-.42).translate(0, 1.525, -.02)),
  iCanta = P_(new THREE.BoxGeometry(.3, .36, .16).translate(0, 1.03, -.23)), iBacak = P_(new THREE.CapsuleGeometry(.078, .52, 3, 8).translate(0, -.34, 0), INSAN * 2), iKol = P_(new THREE.CapsuleGeometry(.056, .4, 3, 8).translate(0, -.24, 0), INSAN * 2), iGoz = P_(new THREE.SphereGeometry(.021, 8, 6), INSAN * 2);
const iGolge = new THREE.InstancedMesh(new THREE.CircleGeometry(.36, 16).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color:'#0c1420', transparent:true, opacity:.28, depthWrite:false }), INSAN); iGolge.frustumCulled = false; insanG.add(iGolge);
const potaTop = new THREE.Mesh(new THREE.SphereGeometry(.15, 16, 12), new THREE.MeshStandardMaterial({ color:'#d9691e', roughness:.7 })); insanG.add(potaTop);
const OGR = 84;
const kisiVeri = Array.from({ length:INSAN }, (_, i) => { const yaya = i >= OGR; return { ust:yaya ? sec(['#7b4a3a','#3d5a80','#5c6b52','#8a8f96','#7a3f58','#c0a27a']) : sec(['#1f3a63','#1f3a63','#24456f','#8c2430','#5a6b78','#2f6b45']), alt:yaya ? sec(['#2c3038','#4a4038','#38424f']) : sec(['#4c535b','#3a4048','#4c535b']), ten:sec(['#e8b996','#d9a27c','#f0c8a8','#c98f68']), sac:sec(['#2a1c14','#3b281a','#1c1512','#5a3c22','#6d4a2c']), canta:sec(['#d8483e','#2f7fc4','#e0a21c','#3c9a63','#7b55a8','#33393f']) }; });
kisiVeri.forEach((k, i) => { iGovde.setColorAt(i, cR.set(k.ust)); iBas.setColorAt(i, cR.set(k.ten)); iSac.setColorAt(i, cR.set(k.sac)); iCanta.setColorAt(i, cR.set(k.canta)); for (const j of [0, 1]) { iGoz.setColorAt(i * 2 + j, cR.set('#1b1512')); iBacak.setColorAt(i * 2 + j, cR.set(k.alt)); iKol.setColorAt(i * 2 + j, cR.set(k.ust)); } });
/* boy, yer, yön, adım fazı ve genliği verilen kişiyi çizer */
function insanCiz(i, x, y, z, yon, faz, gen, b, el = 0, canta = true) {
  const zip = Math.abs(Math.sin(faz)) * .05 * gen; cQ.setFromAxisAngle(UST, yon); cM.compose(cVec.set(x, y + zip, z), cQ, cS.setScalar(b));
  iGovde.setMatrixAt(i, cM); iBas.setMatrixAt(i, cM); iSac.setMatrixAt(i, cM); iCanta.setMatrixAt(i, canta ? cM : cM2.makeScale(0, 0, 0));
  for (const j of [0, 1]) { iGoz.setMatrixAt(i * 2 + j, cM2.makeTranslation(j ? .062 : -.062, 1.505, .158).premultiply(cM)); const y_ = j ? 1 : -1, a = Math.sin(faz) * .62 * gen * y_; cM2.makeRotationX(a).setPosition(y_ * .1, .68, 0).premultiply(cM); iBacak.setMatrixAt(i * 2 + j, cM2); cM2.makeRotationFromEuler(cE.set(-a * .9 - el, 0, y_ * .13)).setPosition(y_ * .245, 1.24, 0).premultiply(cM); iKol.setMatrixAt(i * 2 + j, cM2); }
  iGolge.setMatrixAt(i, cM2.makeScale(b, 1, b).setPosition(x, y + .03, z));
}
const YOK = new THREE.Matrix4().makeScale(0, 0, 0);
function insanYok(i) { for (const m of [iGovde, iBas, iSac, iCanta, iGolge]) m.setMatrixAt(i, YOK); for (const j of [0, 1]) { iGoz.setMatrixAt(i * 2 + j, YOK); iBacak.setMatrixAt(i * 2 + j, YOK); iKol.setMatrixAt(i * 2 + j, YOK); } }

/* Her öğrencinin teneffüs planı: kapıdan çıkış yolu + bahçede yapacağı iş */
const POTA = [27.28, 3.05, -5];
const ogrenci = Array.from({ length:OGR }, (_, i) => {
  const kapi = i % 3 ? 'ana' : 'iki', c = KAPILAR[kapi], V = (x, y, z) => new THREE.Vector3(x, y, z), k = { b:.86 + rnd() * .2, gec:rnd() * 13, hiz:1.5 + rnd() * .7, ruh:rnd() * 6.28 }; let hx, hz;
  const tur = i < 5 ? 'pota' : i % 7 === 0 ? 'kos' : i % 3 === 1 ? 'grup' : 'gez'; k.tur = tur;
  if (tur === 'pota') { hx = [32.6, 31.2, 33.4, 34.6, 31][i]; hz = [-5, -2, -8, -4, -8.6][i]; k.gec = i * 1.2; }
  else if (tur === 'kos') { hx = 32 + rnd() * 3; hz = 1 + rnd() * 5; k.rx = 5 + rnd() * 2; k.rz = 2.5 + rnd() * 1.5; k.w = .42 + rnd() * .12; }
  else if (tur === 'grup') { const g = Math.floor(i / 3) % 9, m = [[33, 13], [38.5, 9], [44, 12], [45, 3], [38, -11], [46, -9], [-13, 15.6], [2, 16.4], [-26, 12.5]][g]; const a = Math.floor(i / 27) * 2.1 + g; hx = m[0] + Math.cos(a) * .85; hz = m[1] + Math.sin(a) * .85; k.bak = [m[0], m[1]]; }
  else { const s = kapi === 'iki'; hx = s ? -20 + rnd() * 22 : 31 + rnd() * 13; hz = s ? 14.4 + rnd() * 1.5 : -9 + rnd() * 21; k.rx = s ? 3 + rnd() * 2.5 : 2 + rnd() * 2.6; k.rz = s ? 1 + rnd() * .5 : 1.5 + rnd() * 1.6; k.w = .13 + rnd() * .09; }
  const p = [V(c.x + (rnd() - .5) * 1.2, 1.8, 6.6), V(c.x + (rnd() - .5) * 1.4, 1.8, c.z), V(c.x + (rnd() - .5) * 2, 0, c.z + 3.1), V(c.x + (hx > c.x ? 1 : -1) * 1.5, 0, 16.6 + rnd() * 1.6)];
  if (hx > 26) p.push(V(27.8 + rnd() * 1.4, 0, 15 + rnd() * 2)); p.push(V(hx, 0, hz)); k.p = p; k.u = uzunluk(p); return k;
});
/* u saniyedir işinin başında olan öğrencinin yeri; hepsi durduğu noktadan başlar */
function is(k, i, u, ct, c) {
  const s = k.p.at(-1); c.y = 0; c.el = 0;
  if (k.tur === 'kos' || k.tur === 'gez') { const a = u * k.w, dx = k.rx * k.w * Math.cos(a), dz = k.rz * k.w * Math.sin(a); c.x = s.x + k.rx * Math.sin(a); c.z = s.z + k.rz * (1 - Math.cos(a)) * (s.z > 13 ? -.35 : 1); c.yon = Math.atan2(dx, dz * (s.z > 13 ? -.35 : 1)); const v = Math.hypot(dx, dz); c.faz = u * Math.max(2.2, v * 3.6); c.gen = Math.min(1.25, .25 + v * .42); }
  else { c.x = s.x; c.z = s.z; c.faz = 0; c.gen = 0; if (k.tur === 'grup') { c.yon = Math.atan2(k.bak[0] - s.x, k.bak[1] - s.z) + Math.sin(ct * .7 + k.ruh) * .25; c.el = Math.max(0, Math.sin(ct * 1.3 + k.ruh * 3)) * .8; } else { c.yon = Math.atan2(POTA[0] - s.x, POTA[2] - s.z); const a = Math.floor(ct / 3.2) % 5 === i ? mod_(ct, 3.2) : 9; c.el = a < .9 ? 2.4 : .15; } }
}
const cik = {}, OGR_V = 3;
function ogrencileriKoy(ct) {
  const T0 = S.tenBas, T1 = S.tenBit; let potada = 0;
  for (let i = 0; i < OGR; i++) {
    const k = ogrenci[i], L = k.u.at(-1), v = k.hiz * OGR_V / 2; if (T0 == null || ct < T0) { insanYok(i); continue; }
    const yolda_ = (s, geri) => { yolda(k.p, k.u, s, _v); yolda(k.p, k.u, s + (geri ? -.3 : .3), _w); cik.x = _v.x; cik.y = _v.y; cik.z = _v.z; cik.yon = Math.atan2(_w.x - _v.x, _w.z - _v.z); cik.faz = s * 3.1 + k.ruh; cik.gen = 1; cik.el = 0; };
    const yer_ = t => { const s = v * (t - T0 - k.gec); if (s <= 0) return -1; if (s < L) { yolda_(s); return s; } is(k, i, (s - L) / v, t, cik); return L; };
    if (T1 == null || ct < T1 + k.gec * .35) { if (yer_(ct) < 0) { insanYok(i); continue; } if (k.tur === 'pota' && v * (ct - T0 - k.gec) > L) potada++; }
    else {
      const t1 = T1 + k.gec * .35, s1 = yer_(t1); if (s1 < 0) { insanYok(i); continue; } let g = v * 1.15 * (ct - t1);
      if (s1 >= L) { const e = k.p.at(-1), d = Math.hypot(e.x - cik.x, e.z - cik.z); if (g < d) { const y = Math.atan2(e.x - cik.x, e.z - cik.z); cik.x += (e.x - cik.x) * g / d; cik.z += (e.z - cik.z) * g / d; cik.yon = y; cik.faz = g * 3.1; cik.gen = 1; cik.el = 0; g = -1; } else g -= d; }
      if (g >= 0) { const s = s1 - g; if (s <= 0) { insanYok(i); continue; } yolda_(s, true); }
    }
    insanCiz(i, cik.x, cik.y, cik.z, cik.yon, cik.faz, cik.gen, k.b, cik.el, i % 4 === 0);
  }
  potaTop.visible = potada === 5 && (T1 == null || ct < T1);
  if (potaTop.visible) { const n = Math.floor(ct / 3.2) % 5, e = (n + 1) % 5, u = mod_(ct, 3.2), a = ogrenci[n].p.at(-1), b = ogrenci[e].p.at(-1);
    if (u < .7) potaTop.position.set(a.x, 1.75, a.z); else if (u < 1.7) { const q = (u - .7); potaTop.position.set(a.x + (POTA[0] - a.x) * q, 1.75 + (POTA[1] - 1.75) * q + 7.4 * q * (1 - q), a.z + (POTA[2] - a.z) * q); } else { const q = (u - 1.7) / 1.5, z = Math.abs(Math.cos(q * Math.PI * 1.5)) * (1 - q) * 2.9 + q * 1.6; potaTop.position.set(POTA[0] + (b.x - POTA[0]) * q, Math.max(.16, z), POTA[2] + (b.z - POTA[2]) * q); } }
}
/* Kaldırımdaki yayalar */
function yayalariKoy(ct) {
  for (let i = OGR; i < INSAN; i++) { if (!S.arac) { insanYok(i); continue; } const j = i - OGR, yon = j % 2 ? 1 : -1, v = 1.15 + (j % 5) * .1, W = 100, x = -40.5 + mod_(yon * v * ct + j * 27.7, W) * .94, z = j % 3 ? 22 + (j % 4) * .42 : 35 + (j % 2) * .5; insanCiz(i, x, .06, z, yon * Math.PI / 2, v * ct * 3.1 + j, .85, 1.12 + (j % 4) * .04, 0, false); }
}

/* ---------- Araçlar ---------- */
const TUR_S = 57.5, AV = 8, AL = TUR_S * AV, SOKAK = [-46.5, 60.5];
const aracG = new THREE.Group(); sahne.add(aracG); const SERVIS = { u:6, y:2.5, renk:'#f7f7f4' }, OTO = r => ({ u:4.2, y:1.45, renk:r });
const araclar = [];
{ /* kavşakta çarpışmasın: her araca, geçişleri çakışmayan bir başlangıç anı aranır */
  const dolu = [[], []], gecis = (s, f) => s.yatay ? SOKAK.map((x, j) => [j, mod_((s.yon > 0 ? x + AL / 2 : AL / 2 - x) / AV - f, TUR_S)]) : [[s.j, mod_((s.yon > 0 ? 29 + AL / 2 : AL / 2 - 29) / AV - f, TUR_S)]];
  const uyar = (s, f) => gecis(s, f).every(([j, t]) => dolu[j].every(([t2, s2]) => { const d = Math.abs(mod_(t - t2 + TUR_S / 2, TUR_S) - TUR_S / 2); return s2.ad === s.ad ? d > 1.5 : s.yatay && s2.yatay ? true : d > 2.9; }));
  const D = { yatay:true, yon:1, z:31.9, ad:'D' }, B_ = { yatay:true, yon:-1, z:28.2, ad:'B' }, N = j => ({ j, yon:-1, x:SOKAK[j] + 2.2, ad:'N' + j }), G = j => ({ j, yon:1, x:SOKAK[j] - 2.2, ad:'G' + j });
  [[D, OTO('#30507a'), 0], [D, SERVIS, 1.9], [D, OTO('#c9ccc9'), 4], [D, OTO('#a32c2c'), 6], [B_, OTO('#e9eae7'), 0], [B_, OTO('#3d4a55'), 2], [B_, SERVIS, 4], [B_, OTO('#d8a23a'), 6.2], [N(0), OTO('#6d8a9c'), 0], [G(0), OTO('#8c2f2f'), 9], [N(1), SERVIS, 0], [G(1), OTO('#3d5a48'), 12], [N(0), OTO('#dfe1e0'), 25], [G(1), OTO('#565c61'), 33]].forEach(([s, t, f0]) => { for (let d = 0; d < TUR_S; d += .5) { const f = f0 + d; if (uyar(s, f)) { gecis(s, f).forEach(([j, g]) => dolu[j].push([g, s])); araclar.push({ s, t, f }); break; } } }); }
const aParca = [], ap = (a, x, y, z, gx, gy, gz, r) => aParca.push({ a, m:new THREE.Matrix4().makeScale(gx, gy, gz).setPosition(x, y, z), r });
araclar.forEach(({ t }, a) => { const u = t.u, sv = t === SERVIS;                          // ileri yön +x
  if (sv) { ap(a, 0, 1.35, 0, u, 1.75, 2, t.renk); ap(a, -.1, 1.75, 0, u * .84, .62, 2.03, '#25303a'); ap(a, u / 2 - .02, 1.7, 0, .06, .8, 1.7, '#25303a'); ap(a, 0, 1.08, 0, u + .02, .17, 2.04, '#e3a81c'); ap(a, .2, 2.3, 0, 1.5, .2, 1, '#e3a81c'); }
  else { ap(a, 0, .62, 0, u, .6, 1.75, t.renk); ap(a, -.2, 1.13, 0, u * .56, .46, 1.56, '#25303a'); ap(a, -.2, 1.38, 0, u * .5, .07, 1.46, t.renk); }
  for (const p of [-1, 1]) for (const q of [-1, 1]) ap(a, p * u * .31, .33, q * .84, .64, .64, .2, '#15181a'); for (const q of [-1, 1]) { ap(a, u / 2 + .01, .72, q * .6, .05, .17, .32, '#fff6d8'); ap(a, -u / 2 - .01, .74, q * .62, .05, .16, .28, '#c3181c'); } });
const aracI = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness:.45 }), aParca.length); aParca.forEach((p, i) => aracI.setColorAt(i, cR.set(p.r))); aracI.frustumCulled = false;
const aGolge = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), iGolge.material, araclar.length); aGolge.frustumCulled = false; aracG.add(aracI, aGolge);
const far = new THREE.InstancedMesh(new THREE.PlaneGeometry(9, 3.4).rotateX(-Math.PI / 2).translate(6, 0, 0), new THREE.MeshBasicMaterial({ color:'#ffe9b0', transparent:true, opacity:.2, depthWrite:false }), araclar.length); far.frustumCulled = false; aracG.add(far);
const aYer = araclar.map(() => new THREE.Matrix4());
function araclariKoy(ct) {
  aracG.visible = S.arac && S.mod !== 'xray'; if (!aracG.visible) return; far.visible = S.zaman !== 'gunduz';
  araclar.forEach(({ s, t, f }, i) => { const d = mod_((ct + f) * AV, AL) - AL / 2, p = s.yon * d; if (s.yatay) aYer[i].makeRotationY(s.yon > 0 ? 0 : Math.PI).setPosition(p, 0, s.z); else aYer[i].makeRotationY(s.yon > 0 ? -Math.PI / 2 : Math.PI / 2).setPosition(s.x, 0, p);
    aGolge.setMatrixAt(i, cM.copy(aYer[i]).multiply(cM2.makeScale(t.u + .3, 1, 2.1).setPosition(-.1, .012, 0))); far.setMatrixAt(i, cM.copy(aYer[i]).multiply(cM2.makeTranslation(0, .03, 0))); });
  aParca.forEach((p, i) => aracI.setMatrixAt(i, cM.multiplyMatrices(aYer[p.a], p.m))); aracI.instanceMatrix.needsUpdate = aGolge.instanceMatrix.needsUpdate = far.instanceMatrix.needsUpdate = true;
}

/* ---------- Her karede ---------- */
function canliKoy() {
  const ct = sayi.ct, gun = (S.mod === 'normal' || S.mod === 'ic') && !S.rota; insanG.visible = gun;
  if (gun) { if (S.robot) { for (let i = 0; i < OGR; i++) insanYok(i); potaTop.visible = false; } else ogrencileriKoy(ct); yayalariKoy(ct); insanG.children.forEach(m => { if (m.isInstancedMesh) m.instanceMatrix.needsUpdate = true; }); }
  araclariKoy(ct);
  const u = Math.max(0, ct - S.havaBas), dis = S.mod === 'xray' ? 0 : 1; havaU.uKar.value = S.hava === 'kar' ? ara01(u, .5, 9) * dis : 0; havaU.uIslak.value = S.hava === 'yagmur' ? ara01(u, .3, 4) * dis : 0;
  yagU.t.value = mod_(ct, 3600); yagU.guc.value = ara01(u, 0, 2.5) * dis;
}
function yagisMerkez() { const e = kamera.getWorldDirection(cVec); yagU.merkez.value.set(kamera.position.x + e.x * 34, Math.max(20, kamera.position.y + e.y * 26), kamera.position.z + e.z * 34); yagU.olcek.value = cizer.domElement.height / (2 * Math.tan(kamera.fov * Math.PI / 360)); }
const havaSec = h => degis({ hava:h, havaBas:sayi.ct });
/* Zil: ilk basışta teneffüs, ikincide ders */
const teneffuste = () => S.tenBas != null && S.tenBit == null;
function zilCal() { teneffuste() ? degis({ tenBit:sayi.ct }) : degis({ tenBas:sayi.ct, tenBit:null }); zilYaz(); ortam.zil(); }
function zilYaz() { document.querySelector('#zilBtn').textContent = teneffuste() ? 'Ders zili' : 'Teneffüs zili'; }
