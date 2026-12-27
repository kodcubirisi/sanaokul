/* Sesli anlatım: Ahenk Cep Türkçe ses modeli (Özgür Güler, CC BY 4.0). Cihazın içinde çalışır, yazı internete gönderilmez.
   Model önce ahenk/ klasöründe aranır; klasör yoksa hayalettiklerim/defter deposunun sabit bir sürümünden indirilir (jsDelivr).
   integrity özeti, inen dosyanın değişmemiş olduğunu denetler. */
const AHENK_UZAK = 'https://cdn.jsdelivr.net/gh/hayalettiklerim/defter@31b0490fc544c51a00d09e1a12581bd3a92482f6/', AHENK_DOSYA = {
  "yerel-motor.js": [
    "ahenk/yerel-motor.js",
    "sha384-wubxrd9kslqL7zWHBMFhRAZ0rH+mTPn9cLuHHMXsUOPHTFNdgrYk0Kcnu7WzjTfM"
  ],
  "ort-wasm.gz.js": [
    "lib/ort/ort-wasm.gz.js",
    "sha384-OUfNBfXRX7VT/U6YAu4aCpXKVksfHwYxqZ5L6ZhIkN6hhR9sjj2aiCrX/v17ONG1"
  ],
  "m-manifest.js": [
    "models/m-manifest.js",
    "sha384-/k6/Hl88Do5t1iaygeeGpp3yj33n+aYsEoNSGEqG3BhukyYNZutehMJClSFXxanz"
  ],
  "m-text.js": [
    "models/m-text.js",
    "sha384-Ot0r3i1Xgpq4MTolWLSfysT/eGwJo6VInEQ/SVVTOiPNFZCNd9CEYFTMpCshHbA5"
  ],
  "m-cond.js": [
    "models/m-cond.js",
    "sha384-aTBM/7A/wiiRIFpXli0zo2MKgC86uuj2tpmC9bYYngRRMAtyoaUG3SYAHib8aySk"
  ],
  "m-step-1.js": [
    "models/m-step-1.js",
    "sha384-DODSqu0xGR9SB35WKp+UIHB8LSEuqSw7m+UMfCI/rmrPVTqqev03jeJVg4lVXIKN"
  ],
  "m-step-2.js": [
    "models/m-step-2.js",
    "sha384-F53wfIw01LO6TQImkV4GzqF4RHULuGDiGf9v2XGMqYyaFum4qm5V8gSGRCo6rQDG"
  ],
  "m-step-3.js": [
    "models/m-step-3.js",
    "sha384-o44IzNoi68qWbKV5ThfslxAX6xjabfC9i5D1Q2qkhMmtS5sGsgTU95l61JsCKanP"
  ],
  "m-decoder-1.js": [
    "models/m-decoder-1.js",
    "sha384-APnY3i3YO6+8heRaal5R85RlbBVRCYf30dvy4kbTSUkhyEr0xbgmWqoY/sFerruB"
  ],
  "m-decoder-2.js": [
    "models/m-decoder-2.js",
    "sha384-mK5pn1TY1FOKbg/moIl1gb683CcKyVMfacQhQXmn5BDwoOkKG/8PnOM/9iyLZTiT"
  ]
};
const ahenk = {
  durum:'bos', yazi:'', hazir:null, is:new Map(), no:1, kuyruk:Promise.resolve(), dinle:() => {},
  de(y) { this.yazi = y; this.dinle(y); },
  /* yalnız ses motoru: Piper de bunu kullanır */
  async motor() { if (!this.wasmAc) this.yukle(true); if (!window.AHENK_WORKER_SRC) await this.dosya('yerel-motor.js'); return this.wasmAc(); },
  yukle(yalnizMotor) {
    if (this.hazir) return this.hazir; if (!yalnizMotor) this.durum = 'yukleniyor';
    const al = (adres, ozet) => new Promise((ok, no) => { const e = document.createElement('script'); if (ozet) { e.crossOrigin = 'anonymous'; e.integrity = ozet; } e.src = adres; e.onload = () => { e.remove(); ok(); }; e.onerror = () => { e.remove(); no(Error('ses modeli indirilemedi. İnternet bağlantısını denetleyip yeniden dene.')); }; document.head.append(e); });
    const uzak = s => al(AHENK_UZAK + AHENK_DOSYA[s][0], AHENK_DOSYA[s][1]), dosya = async s => { if (this.uzak) return uzak(s); try { await al('ahenk/' + s); } catch { this.uzak = true; await uzak(s); } };
    const b64 = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }, ac = u => new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    this.dosya = dosya; this.wasmAc = async () => { if (!window.AHENK_WASM_GZ) await dosya('ort-wasm.gz.js'); const w = await ac(b64(window.AHENK_WASM_GZ)); delete window.AHENK_WASM_GZ; return w; }; if (yalnizMotor) return;
    this.hazir = (async () => {
      if (!('DecompressionStream' in window) || !window.Worker) throw Error('Bu tarayıcı çok eski. Chrome ya da Edge kullanın.');
      this.de('Ahenk ses modeli yükleniyor… %5'); await dosya('yerel-motor.js'); await dosya('ort-wasm.gz.js'); this.de('Ahenk ses modeli yükleniyor… %25'); await dosya('m-manifest.js'); const M = window.AHENK_MANIFEST, modeller = {}; let y = 25;
      for (const g of ['text', 'cond', 'step', 'decoder']) { const { file, jsParts:n = 1 } = M.files[g].f16; let s = ''; if (n === 1) { await dosya(`m-${g}.js`); s = window.AHENK_PARTS[file]; } else for (let k = 1; k <= n; k++) { await dosya(`m-${g}-${k}.js`); s += window.AHENK_PARTS[`${file}#${k}`]; } modeller[file] = await ac(b64(s)); this.de(`Ahenk ses modeli yükleniyor… %${y += 16}`); }
      const wasm = await this.wasmAc(), w = this.w = new Worker(URL.createObjectURL(new Blob([window.AHENK_WORKER_SRC], { type:'text/javascript' }))); delete window.AHENK_PARTS; this.de('Ahenk açılıyor…');
      await new Promise((ok, no) => { w.onerror = e => no(Error(e.message || 'ses motoru açılmadı')); w.onmessage = ({ data:d }) => { if (d.type === 'ready') ok(); else if (d.type === 'audio') { this.is.get(d.id)?.ok(d); this.is.delete(d.id); } else if (d.type === 'error') { if (d.stage === 'init') no(Error(d.message)); else { this.is.get(d.id)?.no(Error(d.message)); this.is.delete(d.id); } } }; w.postMessage({ type:'init', manifest:M, models:modeller, wasm }, [wasm, ...Object.values(modeller)]); });
      this.durum = 'hazir'; this.de('Ahenk hazır.');
    })(); this.hazir.catch(h => { this.durum = 'hata'; this.hazir = null; this.de('Ahenk açılamadı: ' + h.message); }); return this.hazir;
  },
  soyle(text, style, speed) { const f = async () => { await this.yukle(); const id = this.no++; return new Promise((ok, no) => { this.is.set(id, { ok, no }); this.w.postMessage({ type:'say', id, text, style, speed, steps:16, seed:0 }); }); }; const p = this.kuyruk.then(f, f); this.kuyruk = p.catch(() => {}); return p; }
};
const cumleler = m => m.replace(/\s+/g, ' ').trim().replace(/(\d)\.(?= ?(\d|\p{Ll}|Sınıf|Kat|Dönem|Hafta))|\b(Dr|Hz|vb|vs)\./gu, (q) => q.replace('.', '\u0001')).match(/[^.!?…]+[.!?…]*["”’)]*\s*/g)?.map(s => s.replace(/\u0001/g, '.').trim()).filter(Boolean) || [];
function wavYap(d, hz) { const b = new ArrayBuffer(44 + d.length * 2), v = new DataView(b), y = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt())); y(0, 'RIFF'); v.setUint32(4, 36 + d.length * 2, true); y(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, hz, true); v.setUint32(28, hz * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); y(36, 'data'); v.setUint32(40, d.length * 2, true); for (let i = 0; i < d.length; i++) v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, d[i])) * 32767, true); return new Blob([b], { type:'audio/wav' }); }
/* Metni cümle cümle seslendirir; altyazı için her cümlenin süresini de döndürür */
const SESLER = { ahenk:'Kadın sesi (Ahenk)', piper:'Erkek sesi (Piper)', tok:'Erkek sesi, tok (Piper)', genc:'Erkek sesi, genç (Piper)', kiz:'Kız öğrenci sesi (Ahenk)', oglan:'Erkek öğrenci sesi (Piper)' }, SES_TOK = { ahenk:1, piper:1, tok:.9, genc:1.1, kiz:1.13, oglan:1.34 }, ahenkMi = s => s === 'ahenk' || s === 'kiz';
/* sesi hızını bozmadan inceltir: önce yavaş okutulur, sonra daha yüksek örnekleme hızıyla çalınır */
const ahenkSoyle = async (y, tarz, hiz, tok) => { const d = await ahenk.soyle(y, tarz, hiz / tok); return { audio:d.audio, sampleRate:Math.round(d.sampleRate * tok) }; };
async function anlat(metin, tarz, hiz, ilerle, ses = 'ahenk', ton = 1) {
  const l = cumleler(metin), p = [], alt = []; let t = 0, hz = 48000; if (!l.length) throw Error('Önce bir metin yaz.');
  for (let i = 0; i < l.length; i++) { ilerle(`${ahenkMi(ses) ? 'Ahenk' : 'Piper'} okuyor: ${i + 1} / ${l.length} cümle`); const d = ahenkMi(ses) ? await ahenkSoyle(l[i], tarz, hiz, SES_TOK[ses] * ton) : await piper.soyle(l[i], hiz, (SES_TOK[ses] || 1) * ton); hz = d.sampleRate; const n = d.audio.length / hz; alt.push([+t.toFixed(2), +(t + n).toFixed(2), l[i]]); const bos = new Float32Array(Math.round(hz * .28)); p.push(d.audio, bos); t += n + .28; }
  const s = new Float32Array(p.reduce((a, b) => a + b.length, 0)); let o = 0; for (const a of p) { s.set(a, o); o += a.length; } return { wav:wavYap(s, hz), sure:+t.toFixed(2), alt };
}
const TARZ = { neutral:'Doğal', cheerful:'Neşeli', calm:'Sakin', empathetic:'İçten', sad:'Hüzünlü' };
const METIN = {
  tanitim:['Okul tanıtımı', 'cheerful', 'Merhaba! Okulumuza hoş geldiniz. Burası Çavuşoğlu İsmail Yeşilyurt İmam Hatip Ortaokulu. Sınıflarımızda öğreniyor, bahçemizde oynuyor, birlikte büyüyoruz. Sizi de aramızda görmekten mutluluk duyarız.'],
  kis:['Karlı gün', 'calm', 'Bu sabah okulumuz bembeyaz uyandı. Çatımız, bahçemiz, yollarımız kar altında. Kalın giyin, atkını unutma. Okulda görüşürüz.'],
  karne:['Karne ve tatil', 'cheerful', 'Bir dönemi daha birlikte tamamladık. Emek veren bütün öğrencilerimizi kutluyoruz. İyi tatiller, bol kitaplar, bol oyunlar!'],
  yirmiucnisan:['23 Nisan', 'cheerful', 'Bugün 23 Nisan. Bugün bizim bayramımız. Ulusal Egemenlik ve Çocuk Bayramımız kutlu olsun!'],
  onkasim:['10 Kasım', 'sad', 'Cumhuriyetimizin kurucusu Gazi Mustafa Kemal Atatürk’ü saygı, sevgi ve özlemle anıyoruz.'],
  deprem:['Deprem tatbikatı', 'neutral', 'Deprem anında çök, kapan, tutun. Sarsıntı bitince öğretmenini dinle. Tek sıra hâlinde, koşmadan merdivenlerden in. Toplanma alanında sınıfınla birlikte bekle.'] };

/* Uygulama açıkken duyulan ortam: kuş, trafik, teneffüs uğultusu, yağmur, rüzgâr, zil */
const ortam = { acik:depo.al('ortam', true), izin:false, kanal:{},
  async cal(k, ses) { const c = sesBaglam(); let q = this.kanal[k]; if (!q) { if (!ses) return; q = this.kanal[k] = { g:c.createGain(), v:0 }; q.g.gain.value = 0; q.g.connect(anaSes()); const b = await tampon('hazir:' + k); if (!b) return; const s = c.createBufferSource(); s.buffer = b; s.loop = true; s.connect(q.g); s.start(); } if (q.v !== ses) { q.v = ses; q.g.gain.setTargetAtTime(ses, c.currentTime, .8); } },
  tik() { if (!this.izin) return; const a = this.acik && !oynatim && !document.hidden && (S.mod === 'normal' || S.mod === 'ic') && !S.rota, ic_ = S.mod === 'ic' ? .3 : 1, k = S.hava, t = teneffuste() && sayi.ct - S.tenBas > 3 && !S.robot; this.cal('kus', a && (k === 'acik' || k === 'sonbahar' || k === 'karli') && S.zaman !== 'gece' ? .16 * ic_ : 0); this.cal('trafik', a && S.arac ? .1 * ic_ : 0); this.cal('cocuk', a && t ? .16 * ic_ : 0); this.cal('yagmur', a && YAGMURLU(k) ? (k === 'firtina' ? .5 : .3) * ic_ : 0); if (a && k === 'firtina') { const s = simsekSira(sayi.ct), t = s.t + s.gec; if (sayi.ct >= t && sayi.ct < t + 1.2 && this.gokN !== s.n) { this.gokN = s.n; this.vur('gok', .75 * ic_); } } this.cal('ruzgar', a ? Math.round(Math.max(k === 'kar' ? .22 : 0, .42 * Math.max(0, ruzgar.g - .35)) * ic_ * 40) / 40 : 0); const g = !oynatim && !document.hidden && S.mod === 'normal' && S.goster ? ozelSes(S.goster, sayi.ct) : {}; this.cal('drone', g.drone ?? (a && S.drone ? droneSes(S, sayi.dx, sayi.dy, sayi.dz) : 0)); this.cal('helikopter', g.helikopter || 0); this.cal('ucak', g.ucak || 0); },
  zil() { this.vur('zil', .45); },
  async vur(ad, ses) { if (!this.acik) return; const c = sesBaglam(); c.resume(); const b = await tampon('hazir:' + ad); const s = c.createBufferSource(), g = c.createGain(); g.gain.value = ses; s.buffer = b; s.connect(g).connect(anaSes()); s.start(); } };
addEventListener('pointerdown', () => { if (!ortam.izin) { ortam.izin = true; sesBaglam().resume(); } }); setInterval(() => ortam.tik(), 500);
const droneSes = (s, x, y, z) => s.drone.bak === 'kam' ? .07 : s.drone.bak === 'takip' ? .13 : .16 / (1 + Math.hypot(x - 16, y - 1.5, z - 17) / 14);
/* Filmdeki kliplere göre aynı ortam sesleri videoya da girer */
function ortamSesleri(klipler, sureK) {
  const l = []; let b = 0;
  for (const k of klipler) { const son = b + sureK(k), ol = k.olay.map(([t, s], i) => [b + (t - k.bas) / k.hiz, { ...S0(), ...s }, k.olay[i + 1] ? b + (k.olay[i + 1][0] - k.bas) / k.hiz : son]).map(([t, s, e]) => [Math.max(b, t), s, Math.min(son, e), t]);
    let once = null; for (const [t, s, e, ham] of ol) { if (e <= b) { once = s; continue; } if (t >= son) break; const ek = (x, ses) => l.push({ kaynak:'hazir:' + x, bas:t, bit:e, ses:s.mod === 'ic' ? ses * .3 : ses, dongu:true, ortam:true });
      if ((s.mod === 'normal' || s.mod === 'ic') && !s.rota) { if (YAGMURLU(s.hava)) { ek('yagmur', s.hava === 'firtina' ? .5 : .32); if (s.hava === 'firtina') for (let c0 = (s.havaBas || 0) + 60, q = Math.floor(c0 / SIMSEK); q <= Math.floor((c0 + e - t) / SIMSEK); q++) { const v = simsekSira((q + .5) * SIMSEK), a = t + v.t + v.gec - c0; if (a > t && a < e - .5) l.push({ kaynak:'hazir:gok', bas:a, ses:.75 * (s.mod === 'ic' ? .3 : 1), ortam:true }); } } else if (s.hava === 'kar') ek('ruzgar', .24); else if (s.zaman !== 'gece') ek('kus', .2); if (s.hava !== 'kar') { let g = 0; for (let i = 0; i < 6; i++) g += ruzgar.bak(s, (s.havaBas || 0) + 60 + (e - t) * i / 5).g / 6; if (g > .42) ek('ruzgar', .4 * (g - .3)); } if (s.arac) ek('trafik', .1); if (s.tenBas != null && s.tenBit == null && !s.robot) ek('cocuk', .16); }
      if (s.toren && k.ornek?.length) { const z = k.bas + (t - b) * k.hiz, o = k.ornek.reduce((a, q) => Math.abs(q[0] - z) < Math.abs(a[0] - z) ? q : a), c = 8 + SAYAC.indexOf('ct'); l.push(...torenSesleri(s, t, e, o[c] + z - o[0])); }
      if (s.goster && s.mod === 'normal' && k.ornek?.length) { const z = k.bas + (t - b) * k.hiz, i = Math.max(1, k.ornek.findIndex(q => q[0] >= z)), o = k.ornek[i] || k.ornek.at(-1), c = 8 + SAYAC.indexOf('ct'); l.push(...ozelSesleri(s, t, e, o[c] + z - o[0], k.hiz)); }
      if (s.drone) l.push({ kaynak:'hazir:drone', bas:t, bit:e, ses:droneSes(s, 16, 9, 5), dongu:true, ortam:true });
      if (once && ham >= b && (s.tenBas !== once.tenBas || s.tenBit !== once.tenBit)) l.push({ kaynak:'hazir:zil', bas:t, ses:.5, ortam:true }); if (s.rota?.tur === 'yangin' && !once) l.push({ kaynak:'hazir:siren', bas:t, ses:.3, ortam:true }); if (s.rota?.tur === 'deprem' && !once) l.push({ kaynak:'hazir:sarsinti', bas:t, ses:.4, ortam:true }); once = s; } b = son; }
  return l;
}
