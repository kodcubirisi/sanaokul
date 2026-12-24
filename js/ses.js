/* Sesler: hazır müzik ve efektler burada hesaplanarak üretilir (telif sorunu yoktur), cihazdan yüklenenler tarayıcıda saklanır */
const HZ = 48000, HAZIR = {
  neseli:{ ad:'Neşeli', muzik:true }, sakin:{ ad:'Sakin piyano', muzik:true }, coskulu:{ ad:'Coşkulu', muzik:true }, toren:{ ad:'Tören yürüyüşü', muzik:true }, merak:{ ad:'Merak', muzik:true }, agir:{ ad:'Ağırbaşlı (anma)', muzik:true },
  zil:{ ad:'Okul zili' }, siren:{ ad:'Siren' }, alkis:{ ad:'Alkış' }, sarsinti:{ ad:'Deprem uğultusu' }, kus:{ ad:'Kuş sesleri' }, cocuk:{ ad:'Bahçe uğultusu' }, davul:{ ad:'Davul geçişi' }, parilti:{ ad:'Parıltı' }, robot:{ ad:'Robot' }, yagmur:{ ad:'Yağmur' }, ruzgar:{ ad:'Rüzgâr' }, trafik:{ ad:'Trafik' }, drone:{ ad:'Drone pervanesi' } };
const tamponlar = new Map();
const nota = m => 440 * 2 ** ((m - 69) / 12);
function cal(c, cikis, f, t, sure, { tur = 'triangle', g = .2, atak = .008, kes } = {}) {
  const o = c.createOscillator(), k = c.createGain(); o.type = tur; o.frequency.setValueAtTime(f, t); if (kes) o.frequency.exponentialRampToValueAtTime(kes, t + sure);
  k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(g, t + atak); k.gain.exponentialRampToValueAtTime(.0008, t + sure); o.connect(k).connect(cikis); o.start(t); o.stop(t + sure + .02);
}
function hisirti(c, cikis, t, sure, { g = .2, f = 4000, q = .7, tip = 'bandpass', atak = .002 } = {}) {
  const b = c.createBuffer(1, Math.ceil(HZ * sure), HZ), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(), k = c.createGain(), w = c.createBiquadFilter(); s.buffer = b; w.type = tip; w.frequency.value = f; w.Q.value = q; k.gain.setValueAtTime(0, t); k.gain.linearRampToValueAtTime(g, t + atak); k.gain.exponentialRampToValueAtTime(.0008, t + sure); s.connect(w).connect(k).connect(cikis); s.start(t);
}
/* Başı sonu belli olmayan sürekli hışırtı (yağmur, rüzgâr); f listesi verilirse tını dalgalanır */
function surek(c, cikis, sure, f, q, g, l) {
  const b = c.createBuffer(1, HZ * sure, HZ), d = b.getChannelData(0), n = HZ * .5; for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; for (let i = 0; i < n; i++) { const u = i / n; d[i] = d[i] * Math.sqrt(u) + (Math.random() * 2 - 1) * Math.sqrt(1 - u); }
  const s = c.createBufferSource(), w = c.createBiquadFilter(), k = c.createGain(); s.buffer = b; w.type = 'bandpass'; w.frequency.value = f; w.Q.value = q; if (l) l.forEach((x, i) => i ? w.frequency.linearRampToValueAtTime(x, sure * i / (l.length - 1)) : w.frequency.setValueAtTime(x, 0)); k.gain.value = g; s.connect(w).connect(k).connect(cikis); s.start();
}
const trampet = (c, o, t, g = .22) => { hisirti(c, o, t, .13, { g, f:2600 }); cal(c, o, 190, t, .08, { g:g * .6 }); }, bas_ = (c, o, t, g = .5) => cal(c, o, 130, t, .22, { tur:'sine', g, kes:42 });
async function hazirSes(ad) {
  const yap = async (sure, f) => { const c = new OfflineAudioContext(2, HZ * sure, HZ), s = c.createDynamicsCompressor(), g = c.createGain(); g.gain.value = .85; s.connect(g).connect(c.destination); f(c, s); const b = await c.startRendering(); let m = .001; for (let k = 0; k < 2; k++) for (const x of b.getChannelData(k)) m = Math.max(m, Math.abs(x)); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] *= .6 / m; } return b; };
  const akor = (c, o, t, l, sure, a) => l.forEach(n => cal(c, o, nota(n), t, sure, a));
  switch (ad) {
    case 'neseli': return yap(16, (c, o) => { const A = [[60,64,67],[65,69,72],[57,60,64],[67,71,74]], M = [72,76,79,76, 77,81,79,77, 76,72,76,79, 79,83,81,79]; for (let v = 0; v < 32; v++) { const t = v * .5, a = A[Math.floor(v / 4) % 4]; cal(c, o, nota(a[0] - 12), t, .3, { g:.3 }); akor(c, o, t + .25, a, .18, { g:.1 }); if (v % 2) hisirti(c, o, t, .09, { g:.2, f:1800 }); hisirti(c, o, t + .25, .04, { g:.06, f:8000 }); if (v < 16 || v % 4 !== 3) cal(c, o, nota(M[v % 16] + (v >= 16 && v % 3 === 0 ? 2 : 0) * 0), t, .42, { tur:'sine', g:.2 }); if (v % 4 === 3) cal(c, o, nota(M[(v + 1) % 16]), t + .25, .22, { tur:'sine', g:.14 }); } });
    case 'sakin': return yap(24, (c, o) => { const A = [[48,55,64,67],[45,52,60,64],[41,48,57,60],[43,50,59,62]], M = [76,74,72,67, 72,71,69,64, 69,67,65,60, 67,69,71,74]; for (let b = 0; b < 8; b++) { const t = b * 3, a = A[b % 4]; [0,1,2,3,2,1].forEach((k, i) => cal(c, o, nota(a[k]), t + i * .5, 2.2, { g:.13 })); for (let i = 0; i < 4; i++) if (b > 0 || i > 1) cal(c, o, nota(M[(b % 4) * 4 + i]), t + i * .75, 1.8, { tur:'sine', g:.17, atak:.02 }); } });
    case 'coskulu': return yap(16, (c, o) => { const A = [57,53,48,55], M = [69,72,76,72,69,72,74,76]; for (let v = 0; v < 64; v++) { const t = v * .25, k = A[Math.floor(v / 16) % 4]; if (v % 4 === 0) bas_(c, o, t); if (v % 8 === 4) trampet(c, o, t); hisirti(c, o, t, .035, { g:.07, f:9000 }); cal(c, o, nota(k - 12 + (v % 2 ? 12 : 0)), t, .2, { tur:'sawtooth', g:.09 }); if (v % 16 === 0) akor(c, o, t, [k, k + 7, k + 12, k + (k === 57 ? 15 : 16)], 3.6, { tur:'sawtooth', g:.035, atak:.1 }); if (v % 2 === 0) cal(c, o, nota(M[(v / 2) % 8] + (v >= 32 ? 0 : -12)), t, .3, { tur:'square', g:.045 }); } });
    case 'toren': return yap(16, (c, o) => { const A = [[55,59,62],[60,64,67],[62,66,69],[55,59,62]], M = [67,67,71,74, 72,72,76,79, 78,76,74,72, 71,69,67,67]; for (let v = 0; v < 32; v++) { const t = v * .5; if (v % 2 === 0) bas_(c, o, t, .4); trampet(c, o, t, v % 2 ? .2 : .1); if (v % 4 === 3) for (let i = 1; i < 4; i++) trampet(c, o, t + i * .125, .11); if (v % 2 === 0) { const a = A[Math.floor(v / 8) % 4]; akor(c, o, t, a, .7, { tur:'sawtooth', g:.05, atak:.03 }); cal(c, o, nota(a[0] - 12), t, .5, { g:.26 }); } cal(c, o, nota(M[(v >> 1) % 16]), t, v % 2 ? .2 : .46, { tur:'sawtooth', g:.085, atak:.025 }); } });
    case 'merak': return yap(16, (c, o) => { const M = [64,67,71,70,67,64,62,59]; for (let v = 0; v < 32; v++) { const t = v * .5; cal(c, o, nota(M[v % 8] + (v % 16 > 7 ? 3 : 0)), t, .34, { g:.2 }); if (v % 4 === 0) cal(c, o, nota([40,43,38,40][Math.floor(v / 8) % 4]), t, 1.3, { g:.32 }); if (v % 2) hisirti(c, o, t, .05, { g:.07, f:6000 }); if (v % 8 === 6) cal(c, o, nota(83), t + .25, .5, { tur:'sine', g:.09 }); } });
    case 'agir': return yap(24, (c, o) => { [[45,52,57,60],[41,48,57,60],[43,50,55,59],[40,47,56,59]].forEach((a, i) => { for (const n of a) cal(c, o, nota(n), i * 6, 6.6, { tur:'sine', g:.16, atak:1.3 }); [[69,72],[69,65],[67,62],[64,68]][i].forEach((n, k) => cal(c, o, nota(n), i * 6 + 1 + k * 2.4, 2.6, { tur:'triangle', g:.13, atak:.25 })); }); });
    case 'zil': return yap(3.2, (c, o) => { for (let i = 0; i < 44; i++) for (const [f, g] of [[2100, .13],[2750, .08],[3900, .04]]) cal(c, o, f, i * .06, .16, { tur:'sine', g, atak:.001 }); });
    case 'siren': return yap(8, (c, o) => { const s = c.createOscillator(), g = c.createGain(); s.type = 'triangle'; for (let i = 0; i < 4; i++) { s.frequency.setValueAtTime(420, i * 2); s.frequency.linearRampToValueAtTime(880, i * 2 + 1); s.frequency.linearRampToValueAtTime(420, i * 2 + 2); } g.gain.setValueAtTime(0, 0); g.gain.linearRampToValueAtTime(.3, .4); g.gain.setValueAtTime(.3, 7.3); g.gain.linearRampToValueAtTime(0, 8); s.connect(g).connect(o); s.start(); });
    case 'alkis': return yap(5, (c, o) => { for (let i = 0; i < 420; i++) { const t = Math.random() * 4.6; hisirti(c, o, t, .035, { g:.11 * Math.min(1, t * 2) * Math.min(1, (5 - t) / 1.6), f:1000 + Math.random() * 1700, q:1.2 }); } });
    case 'sarsinti': return yap(7.5, (c, o) => { hisirti(c, o, 0, 7.4, { g:1.6, f:90, tip:'lowpass', atak:.5 }); for (let i = 0; i < 40; i++) { cal(c, o, 38 + Math.random() * 25, i * .17, .3, { tur:'sine', g:.32 }); if (i % 2) hisirti(c, o, i * .17, .06, { g:.09, f:900 + Math.random() * 1500 }); } });
    case 'kus': return yap(10, (c, o) => { for (let i = 0; i < 15; i++) { const t = Math.random() * 8.8, f = 2300 + Math.random() * 1700, n = 2 + Math.floor(Math.random() * 4); for (let k = 0; k < n; k++) cal(c, o, f, t + k * .13, .1, { tur:'sine', g:.085, kes:f * (k % 2 ? 1.35 : .8) }); } });
    case 'cocuk': return yap(10, (c, o) => { for (let i = 0; i < 210; i++) { const t = Math.random() * 9.3, f = 330 + Math.random() * 480; cal(c, o, f, t, .16 + Math.random() * .3, { tur:'sawtooth', g:.011, atak:.05, kes:f * (.75 + Math.random() * .5) }); } hisirti(c, o, 0, 9.9, { g:.05, f:700, atak:1 }); });
    case 'yagmur': return yap(8, (c, o) => { surek(c, o, 8, 1900, .5, .5); surek(c, o, 8, 6500, .4, .28); for (let i = 0; i < 260; i++) hisirti(c, o, Math.random() * 7.8, .03, { g:.12, f:1500 + Math.random() * 4500, q:3 }); });
    case 'ruzgar': return yap(12, (c, o) => { surek(c, o, 12, 380, 1.6, .7, [250, 620, 300, 520, 250]); surek(c, o, 12, 900, 5, .22, [700, 1250, 800, 1100, 700]); });
    case 'trafik': return yap(12, (c, o) => { surek(c, o, 12, 160, .5, .7); for (const t of [1, 4.4, 7.6]) hisirti(c, o, t, 3.2, { g:.3, f:420, q:.8, atak:1.4 }); cal(c, o, 392, 9.6, .16, { tur:'square', g:.012 }); });
    case 'drone': return yap(4, (c, o) => { const g = c.createGain(), w = c.createBiquadFilter(); w.type = 'lowpass'; w.frequency.value = 1500; g.gain.value = .1; for (const f of [172, 181, 189, 198, 366, 548]) { const s = c.createOscillator(); s.type = 'sawtooth'; s.frequency.value = Math.round(f * 4) / 4; const k = c.createGain(); k.gain.value = f > 300 ? .35 : 1; s.connect(k).connect(g); s.start(); } const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 6; lg.gain.value = .025; l.connect(lg).connect(g.gain); l.start(); g.connect(w).connect(o); surek(c, o, 4, 2600, .6, .1); });
    case 'davul': return yap(2.4, (c, o) => { for (let i = 0; i < 26; i++) trampet(c, o, i * .07, .05 + i * .008); bas_(c, o, 1.86, .7); hisirti(c, o, 1.86, .5, { g:.26, f:6000 }); });
    case 'parilti': return yap(2.2, (c, o) => [84,88,91,96,100,103].forEach((n, i) => cal(c, o, nota(n), i * .08, 1.2, { tur:'sine', g:.12 })));
    case 'robot': return yap(1.6, (c, o) => [660,880,520,990,740].forEach((f, i) => cal(c, o, f, i * .16, .13, { tur:'square', g:.08, kes:f * 1.2 })));
  }
}
const sesDepo = () => new Promise((ok, no) => { const r = indexedDB.open('okul3b', 1); r.onupgradeneeded = () => r.result.createObjectStore('ses'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
async function sesKoy(k, b) { try { const d = await sesDepo(); await new Promise((ok, no) => { const t = d.transaction('ses', 'readwrite'); t.objectStore('ses').put(b, k); t.oncomplete = ok; t.onerror = no; }); } catch { /* yalnız bu oturumda kalır */ } }
async function sesAl(k) { try { const d = await sesDepo(); return await new Promise((ok, no) => { const r = d.transaction('ses').objectStore('ses').get(k); r.onsuccess = () => ok(r.result); r.onerror = no; }); } catch { return null; } }
let sesC; const sesBaglam = () => sesC ??= new (window.AudioContext || webkitAudioContext)();
let sesAna; function anaSes() { if (!sesAna) { sesAna = sesBaglam().createGain(); sesAna.connect(sesC.destination); const v = depo.al('kis', false) ? 0 : depo.al('ses', .8); sesAna.gain.value = v * v; } return sesAna; }      // bütün sesler buradan geçer: ses çubuğu bunu ayarlar
const coz = async b => new OfflineAudioContext(2, 1, HZ).decodeAudioData(await b.arrayBuffer());
async function tampon(kaynak) {
  if (!tamponlar.has(kaynak)) { const [t, k] = kaynak.split(':'); tamponlar.set(kaynak, t === 'hazir' ? hazirSes(k) : sesAl(k).then(b => b ? coz(b) : null)); }
  try { return await tamponlar.get(kaynak); } catch { return null; }
}
/* Filmin bütün seslerini tek parçada karıştırır; anlatım sürerken öbür sesler kısılır */
async function karistir(sesler, sure) {
  if (!sesler.length) return null; const c = new OfflineAudioContext(2, Math.ceil(sure * HZ), HZ), son = c.createDynamicsCompressor(), arka = c.createGain(); son.connect(c.destination); arka.connect(son); let var_ = false;
  const konusma = sesler.filter(s => s.anlatim).map(s => [s.bas, s.bas + s.sure]).sort((a, b) => a[0] - b[0]), birlesik = []; for (const [a, b] of konusma) { const p = birlesik.at(-1); if (p && a < p[1] + 1.2) p[1] = Math.max(p[1], b); else birlesik.push([a, b]); }
  for (const [a, b] of birlesik) { if (a >= sure) continue; const x = Math.max(0, a - .35); arka.gain.setValueAtTime(1, x); arka.gain.linearRampToValueAtTime(.3, Math.max(x + .05, a)); arka.gain.setValueAtTime(.3, Math.max(b, a + .1)); arka.gain.linearRampToValueAtTime(1, b + .7); }
  for (const s of sesler) {
    const b = await tampon(s.kaynak); if (!b || s.bas >= sure) continue; var_ = true; const q = c.createBufferSource(), g = c.createGain(), bas = Math.max(0, s.bas); q.buffer = b; q.loop = !!s.dongu; g.gain.setValueAtTime(s.ses, 0);
    const bit = Math.min(sure, s.bit ?? (s.dongu ? sure : bas + b.duration)); if (s.bit != null) { g.gain.setValueAtTime(0, bas); g.gain.linearRampToValueAtTime(s.ses, bas + .25); g.gain.setValueAtTime(s.ses, Math.max(bas + .25, bit - .3)); g.gain.linearRampToValueAtTime(0, Math.max(bas + .3, bit)); }
    else if (bit >= sure - .01 && !s.anlatim) { g.gain.setValueAtTime(s.ses, Math.max(bas, sure - 1.5)); g.gain.linearRampToValueAtTime(0, sure); }
    q.connect(g).connect(s.anlatim ? son : arka); q.start(bas); q.stop(Math.max(bit, bas + .01));
  }
  return var_ ? c.startRendering() : null;
}
