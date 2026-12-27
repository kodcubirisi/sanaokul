/* Çizim, kamera, düğmeler ve ana döngü */
const $ = s => document.querySelector(s), tuval = $('#sahne'), alan = $('#alan');
const kac = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt()};`);
const cizer = new THREE.WebGLRenderer({ canvas:tuval, antialias:true, powerPreference:'high-performance' });
cizer.setPixelRatio(Math.min(devicePixelRatio, 2)); cizer.localClippingEnabled = true;
cizer.shadowMap.enabled = true; cizer.shadowMap.type = THREE.PCFSoftShadowMap; cizer.shadowMap.autoUpdate = false;
cizer.toneMapping = THREE.ACESFilmicToneMapping;
const kamera = new THREE.PerspectiveCamera(42, 1, .5, 900), { tabela } = parca;
sahne.fog = new THREE.Fog('#cfe2ee', 150, 420);

/* Bölümler (her dosya kendi bölümünü ekler) ve video kadrajı */
const BOLUMLER = { gez:{ ad:'Gez', gir() { degis({ mod:'normal', rota:null, vurgu:null, robot:false, engel:[], hedefK:null, isik:null }); sayi.by = 1; } } };
const SERBEST = () => bolum === 'ic' || bolum === 'etkinlik' || bolum === 'drone' || bolum === 'gezgin' || bolum === 'veli';      // kamerayı kendi yöneten bölümler
let bolum = 'gez', oynatim = null, mesgul = false, kayit = null, bicim = 'reels', yakinlik = 1;
const FORMAT = { reels:{ ad:'Reels (dikey)', w:1080, h:1920 }, kare:{ ad:'Kare', w:1080, h:1080 }, yatay:{ ad:'Yatay (tahta)', w:1920, h:1080 } };
const kadrajAcik = () => !!kayit || bolum === 'film';

/* Işık ve gökyüzü */
const gok = new THREE.HemisphereLight('#fff', '#888', 1), gunes = new THREE.DirectionalLight('#fff', 3);
gunes.castShadow = true; gunes.shadow.mapSize.set(4096, 4096); gunes.shadow.bias = -.0004; gunes.shadow.normalBias = .06;
Object.assign(gunes.shadow.camera, { left:-75, right:75, top:60, bottom:-60, near:10, far:300 });
sahne.add(gok, gunes);
const kubbe = new THREE.Mesh(new THREE.SphereGeometry(700, 24, 16), new THREE.ShaderMaterial({ side:THREE.BackSide, depthWrite:false, fog:false,
  uniforms:{ ust:{ value:new THREE.Color() }, alt:{ value:new THREE.Color() }, cak:{ value:0 } },
  vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform vec3 ust,alt;uniform float cak;varying float h;void main(){gl_FragColor=vec4(mix(mix(alt,ust,pow(clamp(h*1.7,0.,1.),.65)),vec3(.62,.68,.86),cak*.75),1.);\n#include <colorspace_fragment>\n}' }));
kubbe.material.toneMapped = false; kamera.far = 1000; sahne.add(kubbe);
const yg = new THREE.BufferGeometry(), yp = [];
for (let i = 0; i < 700; i++) { const a = rnd() * 6.283, y = .08 + rnd() * .9, r = Math.sqrt(1 - y * y); yp.push(Math.cos(a) * r * 650, y * 650, Math.sin(a) * r * 650); }
yg.setAttribute('position', new THREE.Float32BufferAttribute(yp, 3));
const yildiz = new THREE.Points(yg, new THREE.PointsMaterial({ color:'#fff', size:1.7, sizeAttenuation:false, fog:false })); sahne.add(yildiz);

const ZAMAN = {
  gunduz:{ ust:'#4d93cf', alt:'#d3e6f0', g:['#dcecff','#8f8b7c',1.5], s:['#fff3df',3.1,[45,80,75]], poz:1.12, lamba:0, isik:0 },
  aksam: { ust:'#4a5f96', alt:'#f0c3a0', g:['#b6b7dd','#7c6455',1.15], s:['#ffb988',2.4,[95,34,62]], poz:.95, lamba:14, isik:.7 },
  gece:  { ust:'#060c1f', alt:'#22345a', g:['#5b74ad','#20242e',.75], s:['#94b2ff',.55,[-50,85,60]], poz:1.05, lamba:48, isik:1.5 } };

sonZaman = (ad, acik) => {
  const z = ZAMAN[ad], gece = ad === 'gece', h = HAVA[S.hava].e, K = gece ? .35 : 1;
  kubbe.material.uniforms.ust.value.set(z.ust); kubbe.material.uniforms.alt.value.set(z.alt); sahne.fog.color.set(z.alt);
  gok.color.set(z.g[0]); gok.groundColor.set(z.g[1]); gok.intensity = z.g[2];
  gunes.color.set(z.s[0]); gunes.intensity = z.s[1]; gunes.position.set(...z.s[2]).setLength(140);
  if (h) {                                                      // kar, yağmur, sonbahar göğü ve ışığı değiştirir
    const u = kubbe.material.uniforms, c = new THREE.Color(), q = h[2] * (ad === 'gunduz' ? 1 : gece ? .3 : .55); u.ust.value.lerp(c.set(h[0]).multiplyScalar(K), q); u.alt.value.lerp(c.set(h[1]).multiplyScalar(K), q); sahne.fog.color.copy(u.alt.value); gunes.intensity *= h[3]; gok.intensity *= h[4];
  }
  sahne.fog.near = h ? h[5] : 150; sahne.fog.far = h ? h[6] : 420; document.querySelectorAll('#hava button').forEach(b => b.setAttribute('aria-pressed', b.dataset.h === 'oto' ? otoHava?.acik : b.dataset.h === S.hava));
  const l = acik === null ? z.lamba : acik ? Math.max(20, z.lamba) : 0, e = acik === null ? z.isik : acik ? Math.max(1.1, z.isik) : 0;
  cizer.toneMappingExposure = z.poz; lambalar.forEach(q => { q.intensity = l; q.visible = l > 0; });
  icLamba.forEach(q => { q.intensity = q.userData.g = gece ? 9 : ad === 'aksam' ? 6.5 : 3.6; });
  MAL.isik.emissiveIntensity = e; MAL.cam.emissive.set(acik ? '#ffc46b' : '#000'); MAL.cam.emissiveIntensity = acik ? e : 0; CMAL.isik.emissiveIntensity = z.isik;
  tabela.material[4].emissiveIntensity = gece && acik !== false ? .8 : .12; yildiz.visible = gece && !(S.hava === 'kar' || YAGMURLU(S.hava)); gok.userData.g = gok.intensity;
  document.querySelectorAll('#zaman button').forEach(b => b.setAttribute('aria-pressed', b.dataset.z === ad));
};
golge = () => { cizer.shadowMap.needsUpdate = true; };

/* Kamera: a = yatay açı, e = yükseklik açısı, r = uzaklık (derece ve metre), h = bakılan nokta */
const ACI = {
  genel:  { ad:'Genel görünüm', a:32, e:26, r:86, h:[2,8,0] },
  foto1:  { ad:'1. fotoğraf', a:43, e:33, r:62, h:[5,8.5,2] },
  foto2:  { ad:'2. fotoğraf', a:-37, e:25, r:58, h:[-6,9.5,2] },
  on:     { ad:'Ön', a:0, e:11, r:66, h:[-1,9.5,0] },
  sag:    { ad:'Sağ', a:90, e:14, r:62, h:[8,9,0] },
  arka:   { ad:'Arka', a:180, e:22, r:72, h:[0,9,0] },
  sol:    { ad:'Sol', a:-90, e:20, r:58, h:[-10,9.5,0] },
  ust:    { ad:'Üst', a:0, e:86, r:98, h:[4,0,2] } };
const durum = kopya(ACI.genel);       // şu an görünen
let hedef = kopya(ACI.genel);                                 // gidilen
function kopya(k) { return { a:k.a, e:k.e, r:k.r, h:[...k.h] }; }
const sik = (v, a, b) => Math.min(b, Math.max(a, v));
const darPay = () => sik(1.35 / (kadrajAcik() ? Math.min(kamera.aspect, FORMAT[bicim].w / FORMAT[bicim].h) : kamera.aspect), 1, 1.9);       // dikey telefonda bina sığsın
function git(k) {
  hedef = kopya(k); hedef.r = Math.min(150, hedef.r * (k.sabit ? 1 : darPay()));
  durum.a = ((durum.a - hedef.a + 180) % 360 + 360) % 360 - 180 + hedef.a;   // kısa yoldan dön
  if (sakin) Object.assign(durum, kopya(hedef));
}
function sinirla() {
  hedef.r = sik(hedef.r, 9, 150); hedef.e = sik(hedef.e, bolum === 'ozel' ? -30 : 3, 88);
  hedef.h[0] = sik(hedef.h[0], -34, 48); hedef.h[1] = sik(hedef.h[1], 0, bolum === 'ozel' ? 60 : 22); hedef.h[2] = sik(hedef.h[2], -16, 24);
}

const sakin = matchMedia('(prefers-reduced-motion:reduce)').matches, R = Math.PI / 180;

function kamerayiKoy() {
  const { a, e, r, h } = durum, x = h[0] + r * Math.sin(a * R) * Math.cos(e * R), z = h[2] + r * Math.cos(a * R) * Math.cos(e * R);
  let y = h[1] + r * Math.sin(e * R); kamera.near = YAKIN();
  const tasma = Math.max(-53 - x, x - 66, DIS.z0 - z, z - 36, 0);     // arsanın dışında evlerin üstünde kal
  if (S.mod !== 'ic') y = Math.max(y, .8 + sik(tasma / 7, 0, 1) * 17);
  kamera.position.set(x, y, z); kamera.lookAt(h[0], h[1], h[2]); if (S.mod === 'ic') icIsikYeri(x, y, z);
  if (S.rota?.tur === 'deprem' && sayi.tt > .1 && sayi.tt < 7 && !sakin) { const g = r * .0035 * Math.min(1, (7 - sayi.tt) / 2); kamera.position.x += Math.sin(sayi.tt * 41) * g; kamera.position.y += Math.sin(sayi.tt * 53) * g; } kubbe.position.copy(kamera.position); yildiz.position.copy(kamera.position); yagisMerkez();
}

/* Fare, dokunma, tekerlek */
const parmak = new Map(); let onceki = null, sonHareket = 0;
const dokundu = () => { sonHareket = performance.now(); $('#ipucu').classList.add('git'); };
tuval.addEventListener('pointerdown', o => { if (oynatim) return BOLUMLER.film.dokun(o); if (BOLUMLER[bolum].dokun?.(o)) return; tuval.setPointerCapture(o.pointerId); parmak.set(o.pointerId, o); onceki = null; dokundu(); });
for (const t of ['pointerup', 'pointercancel']) tuval.addEventListener(t, o => { parmak.delete(o.pointerId); onceki = null; });
function kaydir(dx, dy) {
  const k = durum.r * .0012, a = durum.a * R;
  hedef.h[0] -= Math.cos(a) * dx * k; hedef.h[2] += Math.sin(a) * dx * k;
  if (durum.e > 50) { hedef.h[0] -= Math.sin(a) * dy * k; hedef.h[2] -= Math.cos(a) * dy * k; } else hedef.h[1] += dy * k;
}
tuval.addEventListener('pointermove', o => {
  if (!parmak.has(o.pointerId)) return;
  const e = parmak.get(o.pointerId), dx = o.clientX - e.clientX, dy = o.clientY - e.clientY; parmak.set(o.pointerId, o);
  if (parmak.size === 1) {
    if (o.buttons === 2 || o.shiftKey) kaydir(dx, dy); else { hedef.a -= dx * .32; hedef.e += dy * .25; }
  } else if (parmak.size === 2) {
    const [p, q] = [...parmak.values()], d = Math.hypot(p.clientX - q.clientX, p.clientY - q.clientY), mx = (p.clientX + q.clientX) / 2, my = (p.clientY + q.clientY) / 2;
    if (onceki) { hedef.r *= onceki.d / Math.max(d, 1); kaydir(mx - onceki.mx, my - onceki.my); }
    onceki = { d, mx, my };
  }
  sinirla(); dokundu();
});
tuval.addEventListener('wheel', o => { o.preventDefault(); if (SERBEST()) return isYap(o.deltaY < 0 ? 'yakin' : 'uzak', .12); hedef.r *= Math.exp(sik(o.deltaY * (o.deltaMode ? 30 : 1), -120, 120) * .0016); sinirla(); dokundu(); }, { passive:false });
tuval.addEventListener('contextmenu', o => o.preventDefault());


/* Düğmeler ve klavye: basılı tutunca sürer */
const basili = new Set(), IS = {
  sol:t => hedef.a -= 60 * t, sag:t => hedef.a += 60 * t, yukari:t => hedef.e += 38 * t, asagi:t => hedef.e -= 38 * t,
  yakin:t => hedef.r *= Math.exp(-1.1 * t), uzak:t => hedef.r *= Math.exp(1.1 * t) };
const isYap = (k, t) => { if (BOLUMLER[bolum].tus) BOLUMLER[bolum].tus(k, t); else if (IS[k]) { IS[k](t); sinirla(); } };      // içerideyken aynı düğmeler yürütür
document.querySelectorAll('#kumanda button').forEach(b => {
  const k = b.dataset.k;
  b.addEventListener('pointerdown', () => { isYap(k, .16); basili.add(k); dokundu(); });
  for (const t of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(t, () => basili.delete(k));
  b.addEventListener('click', o => { if (o.detail === 0) { isYap(k, .25); dokundu(); } });
  b.addEventListener('contextmenu', o => o.preventDefault());
});
const TUS = { ArrowLeft:'sol', ArrowRight:'sag', ArrowUp:'yukari', ArrowDown:'asagi', '+':'yakin', '=':'yakin', '-':'uzak', w:'yukari', W:'yukari', s:'asagi', S:'asagi', a:'yanSol', A:'yanSol', d:'yanSag', D:'yanSag', e:'yuksel', E:'yuksel', q:'alcal', Q:'alcal' };
addEventListener('keydown', o => { if (TUS[o.key] && !o.ctrlKey && !o.metaKey && !/INPUT|TEXTAREA|SELECT/.test(o.target.tagName)) { basili.add(TUS[o.key]); o.preventDefault(); dokundu(); } });
addEventListener('keyup', o => TUS[o.key] && basili.delete(TUS[o.key])); addEventListener('blur', () => basili.clear());


$('#acilar').innerHTML = Object.entries(ACI).map(([k, v]) => `<button data-a="${k}">${v.ad}</button>`).join('');
$('#acilar').addEventListener('click', o => { const k = o.target.dataset.a; if (k) { $('#bilgi').hidden = true; git(ACI[k]); dokundu(); } });
$('#ayarBtn').addEventListener('click', () => { const g = $('#ayarlar').hidden; $('#ayarlar').hidden = !g; $('#ayarBtn').setAttribute('aria-expanded', g); });
$('#zaman').addEventListener('click', o => o.target.dataset.z && degis({ zaman:o.target.dataset.z }));
$('#hava').addEventListener('click', o => { const h = o.target.dataset.h; if (!h) return; if (h === 'oto') return otoHava.ayar(!otoHava.acik); otoHava.ayar(false); havaSec(h); }); $('#zilBtn').addEventListener('click', () => zilCal());
$('#arac').addEventListener('change', o => degis({ arac:o.target.checked })); $('#ortam').addEventListener('change', o => { ortam.acik = o.target.checked; depo.koy('ortam', ortam.acik); ortam.tik(); });
const boyaDugme = () => document.querySelectorAll('#boya button').forEach(q => q.setAttribute('aria-pressed', q.dataset.b === (S.renk.taban || RENK.taban)));
$('#boya').addEventListener('click', o => { const b = o.target.dataset.b; if (b) { degis({ renk:{ ...S.renk, taban:b } }); boyaDugme(); } });

/* Bölüm adları: n = hangi yönden bakınca görünsün */
const BOLUM = [
  { ad:'Ana giriş', p:[10.2,6.6,9], n:[0,1], k:{ a:18, e:12, r:21, h:[11,3.4,9] }, y:'Geniş merdiven, engelli rampası ve üstünde mavi okul tabelası ile saati, tarihi ve duyuruları gösteren elektronik pano.' },
  { ad:'Ana sınıfı girişi', p:[-6.5,5.6,9], n:[0,1], k:{ a:-16, e:12, r:17, h:[-6.5,3,9] }, y:'Ön cephenin ortasındaki küçük merdivenli kapı, ana sınıflarına açılır.' },
  { ad:'Kemerli çatı', p:[0,24,0], k:{ a:-50, e:24, r:40, h:[-6,19,0] }, y:'Beyaz metal kaplama. Sol ucunda, kemerin altında büyük bir pencere var.' },
  { ad:'Merdiven kulesi', p:[25.5,22.8,-3], k:{ a:58, e:14, r:38, h:[23,11,-2] }, y:'Dışarı çıkan kule: önünde küçük kare pencereler, yanında boydan boya cam, tepesinde su depoları.' },
  { ad:'Yan kanat', p:[-26,17.6,3], k:{ a:-50, e:16, r:38, h:[-24,9,2] }, y:'Ana binadan alçak, düz çatılı bölüm. Renkli camları yandan görülür.' },
  { ad:'Basket potası', n:[1,0], p:[27.2,4.2,-5], k:{ a:72, e:12, r:15, h:[27,2.8,-4.4] }, y:'Merdiven kulesinin yan duvarına monte edilmiş tek pota.' },
  { ad:'Bayrak', p:[21.2,9,3.7], k:{ a:36, e:8, r:20, h:[22.8,4.6,6.6] }, y:'Kule ile ana binanın birleştiği iç köşedeki bayrak direği.' },
  { ad:'Atatürk büstü', yak:48, p:[23.5,3.8,7], k:{ a:50, e:9, r:9.5, h:[23.5,1.9,7] }, y:'Bayrak direği ile bekçi kulübesinin arasında.' },
  { ad:'Bekçi kulübesi', yak:48, p:[23.3,4.5,11.4], k:{ a:22, e:4, r:7.4, h:[23.3,2,11.4] }, y:'Yola bakan beyaz güvenlik kulübesi, içinde bekçi durur. Boyu bayrak direğinin yarısı kadar.' },
  { ad:'Park çıkış kapısı', yak:75, p:[-14.1,3.2,-9], n:[0,-1], k:{ a:166, e:14, r:18, h:[-13.5,1.4,-9] }, y:'Oyun parkının yanına, bahçeyle aynı düzeyde açılan kapı. Sağ yangın merdiveninden inenler buradan çıkar.' },
  { ad:'Oyun parkı', yak:75, p:[-20.5,3.8,-13], k:{ a:-150, e:30, r:19, h:[-20.5,1,-13] }, y:'Anasınıfı çocukları için küçük park: kaydırak, salıncak, tahterevalli ve kum havuzu.' },
  { ad:'Üzüm asması', yak:75, p:[-32.6,3.1,-9], k:{ a:-62, e:24, r:17, h:[-32.6,1.2,-9] }, y:'Küçük ağaçların arasında, çardağa sarılmış üzüm asması.' },
  { ad:'Siyah örtü', yak:60, p:[-32.7,2.7,1.7], k:{ a:-58, e:12, r:13, h:[-32.7,1.1,1.7] }, y:'Yan bahçede, altında oturulan gölgelik.' },
  { ad:'Geri dönüşüm konteyneri', yak:60, p:[47,2.5,19.2], k:{ a:195, e:18, r:14, h:[45.4,1.7,19] }, y:'Bahçenin sağ ön köşesinde, ağacın yanında. Belediyenin geri dönüşüm aracı arada bir gelip boşaltır.' } ];

const kap = $('#etiketler'), bilgi = $('#bilgi'), v = new THREE.Vector3();
bilgi.querySelector('.kapat').addEventListener('click', () => bilgi.hidden = true); $('#iceri').addEventListener('click', () => bolumAc('ic'));
/* Binanın arkasında kalan adları gizlemek için kaba gövdeler */
const GOVDE = [[-20,0,-8.5,20,22,8.5],[-28,0,-8.5,-20,16,8],[20,0,-9.6,26,21.5,2.4]].map(k => new THREE.Box3(new THREE.Vector3(k[0],k[1],k[2]), new THREE.Vector3(k[3],k[4],k[5])));
const isin = new THREE.Ray(), carp = new THREE.Vector3();
function arkada(p) {
  const uz = kamera.position.distanceTo(p); isin.origin.copy(kamera.position); isin.direction.copy(p).sub(kamera.position).normalize();
  return GOVDE.some(b => isin.intersectBox(b, carp) && carp.distanceTo(kamera.position) < uz - .5);
}

/* O anda gösterilecek adlar: gezerken bölümler, kat açıkken odalar */
function etiketler() {
  if (S.mod === 'kat') return [...Object.entries({ sag:22.8, orta:9.8, sol:-17.3 }).filter(([t]) => t === 'sag' ? S.kat < 5 : t === 'orta' ? S.kat !== 4 : S.kat).map(([t, x]) => ({ anahtar:'m-' + t, ad:MERDIVEN_AD[t], p:[x, KATY[S.kat] + 1, -5], merdiven:true })), ...ODALAR.filter(o => o.kat === S.kat && !/^(Merdivenler|Yürüyüş yolu) $/.test(o.ad)).sort((a, b) => (b.id === S.vurgu) - (a.id === S.vurgu)).map(o => ({ anahtar:o.id, ad:o.ad, p:[(o.x0 + o.x1) / 2, KATY[o.kat] + 1, (o.z0 + o.z1) / 2], vurgu:o.id === S.vurgu, oda:o }))];
  if (S.mod === 'normal' && bolum === 'gez' && $('#etk').checked) return BOLUM.map(b => ({ ...b, anahtar:b.ad, direk:true }));
  return [];
}
const dugmeler = new Map();
function etiketTik(e) {
  if (e.merdiven) return; if (e.oda) return BOLUMLER.tur.odaSec(e.oda);
  git({ ...e.k, sabit:true }); bilgi.querySelector('strong').textContent = e.ad; bilgi.querySelector('span').textContent = e.y; $('#iceri').hidden = e.ad !== 'Ana giriş' || !admin.izinli('ic'); bilgi.hidden = false; dokundu();
}
function etiketle() {
  const l = etiketler(), dolu = [], var_ = new Set();
  for (const b of l) {
    var_.add(b.anahtar); let el = dugmeler.get(b.anahtar);
    if (!el) {
      el = document.createElement('button'); el.append(document.createElement('span')); kap.append(el); dugmeler.set(b.anahtar, el);
      el.addEventListener('click', o => { if (o.detail === 0) etiketTik(el.veri); });
      el.addEventListener('pointerdown', o => {                                   // adın üstünden de sürüklenebilsin
        tuval.setPointerCapture(o.pointerId); parmak.set(o.pointerId, o); onceki = null; dokundu();
        tuval.addEventListener('pointerup', u => { if (Math.hypot(u.clientX - o.clientX, u.clientY - o.clientY) < 7) etiketTik(el.veri); }, { once:true });
      });
    }
    el.veri = b; if (el.firstChild.textContent !== b.ad) el.firstChild.textContent = b.ad; el.className = (b.direk ? 'direk' : '') + (b.vurgu ? ' vurgu' : '');
    v.set(...b.p); const yon = !(b.yak && kamera.position.distanceTo(v) > b.yak) && (!b.n || (kamera.position.x - v.x) * b.n[0] + (kamera.position.z - v.z) * b.n[1] > 2), kapali = b.direk && arkada(v);
    v.project(kamera); const x = (v.x + 1) / 2 * en, y = (1 - v.y) / 2 * boy - (b.direk ? 40 : 0), g = b.ad.length * 7.4 + 20;
    const gor = yon && !kapali && v.z < 1 && x > g / 2 && x < en - g / 2 && y > 78 && y < boy - 74 && !(x < 130 + g / 2 && y < 128) && !(x > en - 112 - g / 2 && y > boy - 250) && !dolu.some(d => Math.abs(d[0] - x) < (d[2] + g) / 2 && Math.abs(d[1] - y) < 30);
    el.hidden = !gor; if (gor) { dolu.push([x, y, g]); el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; }
  }
  for (const [k, el] of dugmeler) if (!var_.has(k)) { el.remove(); dugmeler.delete(k); }
}

/* Boyut ve kadraj */
let en = 1, boy = 1, kadrajQ = 1;
const ust = $('#ust');
function boyutla() {
  if (mesgul) return; en = Math.max(1, alan.clientWidth); boy = Math.max(1, alan.clientHeight); cizer.setPixelRatio(Math.min(devicePixelRatio, 2)); cizer.setSize(en, boy, false); kamera.aspect = en / boy; kadrajla();
}
function kadrajla() {
  const f = FORMAT[bicim], o = f.w / f.h, k = $('#kadraj'), fh = Math.min(boy, en / o), fw = fh * o; kadrajQ = fh / boy; k.hidden = !kadrajAcik();
  Object.assign(k.style, { width:fw + 'px', height:fh + 'px', left:(en - fw) / 2 + 'px', top:(boy - fh) / 2 + 'px' }); ust.width = f.w / 2; ust.height = f.h / 2; lens(1); BOLUMLER.film?.boz();
}
const FOV = () => S.rop ? 2 * Math.atan(S.rop.C.tv) / R : S.drone ? { kam:66, takip:58, ogrenci:50 }[S.drone.bak] : S.gezgin ? (S.gezgin.bak === 'goz' ? 68 : 58) : S.mod === 'ic' ? 66 : 42, YAKIN = () => S.mod === 'ic' ? .06 : S.drone || S.gezgin ? .12 : .5, lens = (q) => { kamera.near = YAKIN(); kamera.fov = 2 * Math.atan(Math.tan(FOV() * R / 2) * q) / R; kamera.updateProjectionMatrix(); };
new ResizeObserver(boyutla).observe(alan);

/* Bölüm değiştirme */
function bolumAc(ad) {
  if (!admin.izinli(ad)) return admin.ac(ad);
  if (kayit) BOLUMLER.film.kayitBitir(); if (oynatim) BOLUMLER.film.durdur();
  BOLUMLER[bolum].cik?.(); bolum = ad; document.body.dataset.bolum = ad; document.body.classList.remove('yerlestir'); bilgi.hidden = true; $('#mesaj').hidden = true; if (ad !== 'gez') $('#ipucu').classList.add('git');
  document.querySelectorAll('#bolumler button').forEach(b => b.dataset.b === ad ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  $('#panel').innerHTML = ''; $('#panel').scrollTop = 0; $('#kayitBtn').hidden = ad === 'film'; $('#zilBtn').hidden = !['gez', 'ic', 'etkinlik', 'drone', 'gezgin', 'tasarla', 'film', 'ozel'].includes(ad); boyutla(); BOLUMLER[ad].gir(); kadrajla();
}
let mesajSaat; function mesaj(y, dugme, is) {
  const m = $('#mesaj'); m.innerHTML = ''; m.append(Object.assign(document.createElement('span'), { textContent:y })); if (dugme) { const b = document.createElement('button'); b.textContent = dugme; b.onclick = () => { m.hidden = true; is(); }; m.append(b); }
  m.hidden = false; clearTimeout(mesajSaat); mesajSaat = setTimeout(() => m.hidden = true, dugme ? 8000 : 4500);
}

let son = performance.now();
function kare(t) {
  if (mesgul) return; const dt = Math.min(.05, Math.max(0, (t - son) / 1000)); son = t;
  if (oynatim) return BOLUMLER.film.oynatKare();
  {
    basili.forEach(k => isYap(k, dt));
    if ($('#oto').checked && !SERBEST() && !parmak.size && t - sonHareket > 1200) hedef.a += 9 * dt;
    BOLUMLER[bolum].kare?.(dt); if (!SERBEST()) sinirla(); const s = SERBEST() ? 1 : 1 - Math.exp(-dt * 7);
    for (const k of ['a', 'e', 'r']) durum[k] += (hedef[k] - durum[k]) * s;
    for (let i = 0; i < 3; i++) durum.h[i] += (hedef.h[i] - durum.h[i]) * s;
    const y = evre(S.rota, sayi.tt); $('#yonerge').hidden = !y; if (y && $('#yonerge').textContent !== y) $('#yonerge').textContent = y;
  }
  if (!oynatim) { sayi.ct += dt; otoZil.tik(); otoHava.tik(); } hareketliler(); kamerayiKoy(); sahneCiz(); if (!oynatim) etiketle();
  if (kayit) BOLUMLER.film.kayitKare(dt);
}
