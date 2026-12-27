/* Canlı bahçe ve hava: öğrenciler, araçlar, yayalar, kar, yağmur, sonbahar.
   Her şeyin yeri yalnız sayi.ct (yaşam saati) ile hesaplanır; böylece çekilen klip videoda birebir aynı çıkar. */
const cVec = new THREE.Vector3(), cQ = new THREE.Quaternion(), cM = new THREE.Matrix4(), cM2 = new THREE.Matrix4(), cS = new THREE.Vector3(), cR = new THREE.Color(), cE = new THREE.Euler();
const mod_ = (a, n) => ((a % n) + n) % n, ara01 = (v, a, b) => { const u = Math.min(1, Math.max(0, (v - a) / (b - a))); return u * u * (3 - 2 * u); };

/* ---------- Kar örtüsü ve ıslaklık: yukarı bakan yüzeyler ---------- */
const havaU = { uKar:{ value:0 }, uIslak:{ value:0 }, uPar:{ value:1 } };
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
    s.fragmentShader = 'uniform float uKar,uIslak,uPar;float karOrt = 0.;varying vec3 vKN;varying vec3 vKP;\n' + s.fragmentShader
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += karOrt * uPar * vec3(.10, .115, .14);')
      .replace('#include <color_fragment>', `#include <color_fragment>
        float yk = smoothstep(.35, .75, normalize(vKN).y), yol = step(-.05, vKP.y) * step(vKP.y, -.005);
        float leke = .5 + .25 * sin(vKP.x * .83 + sin(vKP.z * .57) * 1.7) + .25 * sin(vKP.z * 1.13 + vKP.x * .31);
        float ort = yk * smoothstep(leke * .55, leke * .55 + .45, uKar) * (1. - yol * (.12 + .3 * leke));
        float isil = fract(sin(dot(floor(vKP.xz * 26.), vec2(12.9898, 78.233))) * 43758.5453); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.95, .97, 1.) + step(.992, isil) * .5, ort); karOrt = ort;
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
const YAGAN = { kar:yagis(9000, [90, 46, 90], 2.6, [1.1, .5], false, .17, 1), yagmur:yagis(5200, [70, 40, 70], 26, [2.4, 1], true, .75, 2), firtina:yagis(11000, [64, 38, 64], 32, [11, 3.4], true, 1.05, 2), sonbahar:yagis(420, [90, 30, 90], 1.5, [1.8, .7], false, .42, 3) };

/* Sonbaharda yerdeki yapraklar */
const yerYaprak = new THREE.InstancedMesh(new THREE.CircleGeometry(.17, 5).rotateX(-Math.PI / 2).scale(1.4, 1, .8), new THREE.MeshStandardMaterial({ roughness:1, side:THREE.DoubleSide }), 1500);
for (let i = 0; i < 1500; i++) { const y = i % 3; let x, z;                              // ağaç dipleri, bahçe, kaldırım
  if (!y) { const a = rnd() * 6.28, r = rnd() * 5; x = 43.4 + Math.cos(a) * r; z = Math.min(20.7, 18.5 + Math.sin(a) * r); if (x > 49.7) x = 49.7 - rnd() * 6; } else if (y === 1) { x = -35 + rnd() * 84; z = 13 + rnd() * 7.6; } else { x = -40 + rnd() * 94; z = rnd() < .5 ? 21.6 + rnd() * 2 : 34.6 + rnd() * 1.5; }
  yerYaprak.setMatrixAt(i, cM.compose(cVec.set(x, .075 + rnd() * .02, z), cQ.setFromEuler(cE.set((rnd() - .5) * .4, rnd() * 6, (rnd() - .5) * .4)), cS.setScalar(.7 + rnd() * .7))); yerYaprak.setColorAt(i, cR.set(sec(['#c4611f','#d99a2b','#a8431c','#e0b03a','#8f5a22']))); }
yerYaprak.visible = false; yerYaprak.receiveShadow = true; sahne.add(yerYaprak);
const yazYaprak = []; for (let i = 0; i < yapraklar.count; i++) { yapraklar.getColorAt(i, cR); yazYaprak.push('#' + cR.getHexString()); }
function havaKur() {
  const h = S.hava; for (const k in YAGAN) YAGAN[k].visible = k === h; yerYaprak.visible = h === 'sonbahar'; yagU.renk.value.set(YAGMURLU(h) ? '#c9d9e6' : '#ffffff');
  yazYaprak.forEach((r, i) => yapraklar.setColorAt(i, cR.set(h === 'sonbahar' ? ['#c8641e','#d9962a','#b0481c','#dfb23c'][i % 4] : KARLI(h) ? ['#6b7a62','#5f6f58'][i % 2] : r))); yapraklar.instanceColor.needsUpdate = true;
}
const KARLI = h => h === 'kar' || h === 'karli', YAGMURLU = h => h === 'yagmur' || h === 'firtina';
/* Gökyüzü ve ışık üzerindeki etkisi: [üst renk, ufuk rengi, karışım, güneş çarpanı, gök çarpanı, sis yakın, sis uzak] */
const HAVA = { acik:{ ad:'Açık' }, yagmur:{ ad:'Yağmur', e:['#5f6d79','#9aa7b0',.88,.22,1.1,55,280] }, firtina:{ ad:'Fırtına', e:['#343e49','#707d87',.95,.1,.86,45,240] }, kar:{ ad:'Kar yağıyor', e:['#93a7b9','#e4ebf1',.85,.5,1.4,70,300] }, karli:{ ad:'Karlı ve güneşli', e:['#5b9ad4','#e6eff7',.35,.95,1.12,140,420] }, sonbahar:{ ad:'Sonbahar', e:['#7f9fc0','#efdcc0',.5,.85,1,130,400] } };

/* İnsanlar ogrenci.js içinde */
const insanG = new THREE.Group(); sahne.add(insanG);
const golgeMal = new THREE.MeshBasicMaterial({ color:'#0c1420', transparent:true, opacity:.28, depthWrite:false });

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
const aGolge = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), golgeMal, araclar.length); aGolge.frustumCulled = false; aracG.add(aracI, aGolge);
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
  if (gun && typeof insanlariKoy === 'function') insanlariKoy(ct); salonHal.tik(ct);
  araclariKoy(ct);
  const u = Math.max(0, ct - S.havaBas), dis = S.mod === 'xray' ? 0 : 1; havaU.uKar.value = (KARLI(S.hava) ? Math.max(S.erime || 0, ara01(u, .5, 15)) : (S.erime || 0) * (1 - ara01(u, .5, 9))) * dis; havaU.uIslak.value = YAGMURLU(S.hava) ? ara01(u, .3, 4) * dis : (S.erime || 0) * (1 - ara01(u, 6, 26)) * (KARLI(S.hava) ? 0 : 1) * dis; havaU.uPar.value = S.zaman === 'gece' ? .12 : S.zaman === 'aksam' ? .5 : 1; mevsimKoy(ct);
  yagU.t.value = mod_(ct, 3600); yagU.guc.value = ara01(u, 0, 2.5) * dis;
}
function yagisMerkez() { const e = kamera.getWorldDirection(cVec); yagU.merkez.value.set(kamera.position.x + e.x * 34, Math.max(20, kamera.position.y + e.y * 26), kamera.position.z + e.z * 34); yagU.olcek.value = cizer.domElement.height / (2 * Math.tan(kamera.fov * Math.PI / 360)); }
/* havaOnce ve erime: önceki hava; kar birden yok olmaz, erir */
const havaSec = h => h !== S.hava && degis({ hava:h, havaBas:sayi.ct, havaOnce:S.hava, erime:+havaU.uKar.value.toFixed(2) });
/* Zil: ilk basışta teneffüs, ikincide ders */
const teneffuste = () => S.tenBas != null && S.tenBit == null;
function zilCal() { teneffuste() ? degis({ tenBit:sayi.ct }) : degis({ tenBas:sayi.ct, tenBit:null }); zilYaz(); ortam.zil(); }
function zilYaz() { document.querySelector('#zilBtn').textContent = teneffuste() ? 'Ders zili' : 'Teneffüs zili'; }
