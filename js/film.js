/* Film stüdyosu. Klip = görüntü değil, sahnenin hareket kaydı; video çıkarken tam boyda yeniden çizilir, bu yüzden her bilgisayarda aynı kalitede olur. */
const SAYAC = ['rx', 'rz', 'ra', 'by', 'ct', 'dx', 'dy', 'dz', 'da', 'dg', 'dr', 'dp'], ornekAl = t => [t, durum.a, durum.e, durum.r, ...durum.h, sayi.tt, ...SAYAC.map(k => sayi[k])].map(x => Math.round(x * 1000) / 1000);
const OZEL = [
  ['Şablon seç', '', '', '', '', '#2f6b45'],
  ['29 Ekim', '29 Ekim Cumhuriyet Bayramı', 'Kutlu olsun', 'Nice yıllara', 'toren', '#b3161d'],
  ['10 Kasım', '10 Kasım Atatürk’ü Anma', 'Saygı ve özlemle anıyoruz', '1881 – 1938', 'agir', '#1d2224'],
  ['24 Kasım', '24 Kasım Öğretmenler Günü', 'Öğretmenlerimize teşekkür ederiz', 'İyi ki varsınız', 'sakin', '#1b5e8c'],
  ['18 Mart', '18 Mart Çanakkale Zaferi', 'Şehitlerimizi saygıyla anıyoruz', 'Çanakkale geçilmez', 'agir', '#6e1a1a'],
  ['23 Nisan', '23 Nisan Ulusal Egemenlik ve Çocuk Bayramı', 'Kutlu olsun', 'Bugün bizim bayramımız', 'neseli', '#c4262d'],
  ['19 Mayıs', '19 Mayıs Atatürk’ü Anma, Gençlik ve Spor Bayramı', 'Kutlu olsun', 'Gençlik burada', 'coskulu', '#c4262d'],
  ['Deprem haftası', 'Depreme hazırız', 'Çök, kapan, tutun', 'Hazırlıklı ol, güvende kal', 'merak', '#a34a12'],
  ['Hoş geldiniz', 'Okulumuza hoş geldiniz', 'Yeni eğitim yılı başlıyor', 'Sizi bekliyoruz', 'neseli', '#2f6b45'],
  ['Karne günü', 'Karne günü', 'Emeklerinize sağlık', 'İyi tatiller', 'neseli', '#1b62a8'],
  ['Mezuniyet', 'Mezuniyet', '8. sınıflarımıza başarılar dileriz', 'Yolunuz açık olsun', 'coskulu', '#4b2f86'] ];
const CEKIM = {
  zoomust:{ ad:'Yukarıdan okula zoom', s:9, f:u => ({ a:24 - 10 * u, e:64 - 46 * u, r:178 - 112 * u, h:[2 + 5 * u, 4 + 4 * u, 0] }) },
  solsag:{ ad:'Soldan sağa uzak çekim', s:12, f:u => ({ a:-9 + 18 * u, e:15, r:112, h:[-34 + 66 * u, 8, 0] }) },
  sagsol:{ ad:'Sağdan sola uzak çekim', s:12, f:u => ({ a:9 - 18 * u, e:15, r:112, h:[32 - 66 * u, 8, 0] }) },
  tur360:{ ad:'Okulun etrafında tam tur', s:20, f:u => ({ a:20 + 360 * u, e:23, r:126, h:[0, 7, 0] }) },
  don:{ ad:'Çevresinde dön', s:10, f:u => ({ a:-62 + 124 * u, e:20 + 8 * Math.sin(u * 3.14), r:128, h:[0, 8, 0] }) },
  yaklas:{ ad:'Kapıya yaklaş', s:7, f:u => ({ a:42 - 30 * u, e:26 - 15 * u, r:130 - 104 * u, h:[1 + 9 * u, 9 - 5 * u, 7 * u] }) },
  uzaklas:{ ad:'Tabeladan uzaklaş', s:7, f:u => ({ a:8 + 30 * u, e:6 + 20 * u, r:17 + 113 * u, h:[10.2 - 9 * u, 4.6 + 4 * u, 8.5 - 8 * u] }) },
  kus:{ ad:'Tepeden süzül', s:8, f:u => ({ a:-10 + 45 * u, e:84 - 64 * u, r:140 - 30 * u, h:[3, 2 + 6 * u, 1] }) },
  cephe:{ ad:'Cephe boyunca', s:8, f:u => ({ a:-14 + 26 * u, e:9, r:44, h:[-23 + 44 * u, 8, 6] }) },
  bayrak:{ ad:'Bayrağa yüksel', s:7, f:u => ({ a:55 - 40 * u, e:4 + 6 * u, r:21, h:[22.6, 2.5 + 6 * u, 6.4] }) } };
Object.assign(CEKIM, { ic1:{ ad:'Kapıdan içeri gir', s:9, mod:'ic', f:u => icYol([[9.9, 7.6], [9.8, 3], [9.4, -.2], [8.4, -2.6]], u) }, ic2:{ ad:'Kantine yürü', s:10, mod:'ic', f:u => icYol([[9.7, 1.6], [10.6, .3], [13.6, .2], [15.8, .3], [15.7, 2.9]], u) }, ic3:{ ad:'5-D koridoru', s:8, mod:'ic', f:u => icYol([[8.6, .3], [4.6, .1], [-3.6, 0]], u) }, ic4:{ ad:'1. kata çık', s:12, mod:'ic', f:u => icYol([[8.6, -1.2], [8.25, -3.2, 0], [8.25, -6.6, SAHAN], [9.8, -7.4, SAHAN], [11.4, -6.6, SAHAN], [11.4, -3.3, KOT], [10.6, -1.4, KOT]], u) }, ic5:{ ad:'1. kat koridoru', s:12, mod:'ic', f:u => icYol([[9.6, -.6, KOT], [5, 0, KOT], [-12.5, 0, KOT]], u) }, ic6:{ ad:'Bilişim sınıfı', s:11, mod:'ic', f:u => icYol([[-1.5, .3, KOT], [-4.6, .1, KOT], [-5.95, -1.2, KOT], [-5.9, -2.8, KOT], [-4.9, -4.8, KOT], [-3.6, -5.4, KOT]], u) } });
/* İçeride verilen noktalardan yumuşakça geçen kamera */
function icYol(p, u) { const e = icYol.c ??= new Map(), k = JSON.stringify(p); if (!e.has(k)) e.set(k, new THREE.CatmullRomCurve3(p.map(q => new THREE.Vector3(q[0], q[2] || 0, q[1])), false, 'centripetal')); const c = e.get(k), q = c.getPointAt(Math.min(1, u)), t = c.getTangentAt(Math.min(1, u)), a = Math.atan2(-t.x, -t.z), y = 1.8 + 1.56 + q.y; return { a:a / R, e:0, r:1, h:[q.x - Math.sin(a), y, q.z - Math.cos(a)] }; }
const yumusak = u => u * u * (3 - 2 * u);

BOLUMLER.film = { ad:'Film',
  f:{ klipler:[], sesler:[], baslik:'', alt:'', kapanis:'', renk:'#2f6b45', okul:true, gecis:true, ortam:true, altyazi:true, ...depo.al('film', {}) },
  gir() { bicim = this.f.bicim || 'reels'; degis({ mod:'normal', rota:null, vurgu:null, robot:false, engel:[], hedefK:null, isik:null }); sayi.by = 1; git(ACI.genel); this.ciz(); },
  cik() { this.sakla(); },
  sakla() { if (!depo.koy('film', { ...this.f, bicim })) mesaj('Tarayıcının saklama alanı doldu. Klipleri dosyaya kaydedip bazılarını silin.'); },

  /* ---- çekim ---- */
  kayitBas() { kayit = { t:0, son:-1, ornek:[], olay:[], S:null }; bicim = this.f.bicim || 'reels'; kadrajla(); document.body.classList.add('cekimde'); $('#kayitBtn').setAttribute('aria-pressed', true); },
  kayitKare(dt) {
    const k = kayit; k.t += k.ornek.length ? dt : 0; if (k.S !== S) { if (k.ornek.length && k.S?.drone?.bak !== S.drone?.bak) { const o = [...k.ornek.at(-1)]; o[0] = +(k.t - .002).toFixed(3); if (o[0] > k.ornek.at(-1)[0]) k.ornek.push(o); k.son = -1; } k.olay.push([+k.t.toFixed(3), S]); k.S = S; }      // kamera değişince arada kaymadan kes
    if (k.t - k.son >= .049 || k.son < 0) { const o = ornekAl(k.t), p = k.ornek.at(-1); if (p) o[1] += Math.round((p[1] - o[1]) / 360) * 360; k.ornek.push(o); k.son = k.t; }
    $('#kayitBtn span').textContent = `Bitir ${Math.floor(k.t)} sn`; if (k.t >= 90) this.kayitBitir();
  },
  kayitBitir() {
    const k = kayit; kayit = null; document.body.classList.remove('cekimde'); $('#kayitBtn').setAttribute('aria-pressed', false); $('#kayitBtn span').textContent = 'Klip çek'; const q = kadrajQ; kadrajla();
    if (!k || k.t < .6) return mesaj('Klip çok kısa oldu, saklanmadı.'); this.ekle({ ad:BOLUMLER[bolum].ad, ornek:k.ornek, olay:k.olay, sure:k.t, q });
  },
  hazirCekim(tip, yazi) {
    let c = CEKIM[tip], son = u => u; const yatay = FORMAT[this.f.bicim || 'reels'].w > 1080 ? .62 : 1, ornek = [];
    if (tip === 'sunum') c = CEKIM.don; if (tip === 'tatbikat') { c = { s:hesap.sure, f:u => ({ a:48 - 34 * u, e:27 + 9 * u, r:128 - 14 * u, h:[3 + 17 * u, 7 - 4 * u, 3] }) }; } else son = yumusak;
    for (let t = 0, n = Math.ceil(c.s / .1); t <= n; t++) { const s = c.s * t / n, k = c.f(son(t / n)); ornek.push([s, k.a, k.e, k.r > 60 ? k.r * yatay : k.r, ...k.h, tip === 'tatbikat' ? s : sayi.tt, ...SAYAC.map(q => q === 'ct' ? sayi.ct + s : sayi[q])].map(x => Math.round(x * 1000) / 1000)); }
    for (let i = 1; i < ornek.length; i++) ornek[i][1] += Math.round((ornek[i - 1][1] - ornek[i][1]) / 360) * 360;
    if (c.mod === 'ic') icMekanKur();
    this.ekle({ ad:tip === 'sunum' ? 'Tasarım' : tip === 'tatbikat' ? 'Tatbikat' : c.ad, yazi:yazi || '', ornek, olay:[[0, c.mod ? { ...S, mod:c.mod } : S]], sure:c.s, q:1 });
  },
  ekle(k) {
    k = { id:Date.now().toString(36) + Math.floor(Math.random() * 99), yazi:'', acik:true, hiz:1, bas:0, son:+k.sure.toFixed(2), ...k }; k.kucuk = this.kucukResim(k); this.f.klipler.push(k); this.sakla();
    if (bolum === 'film') { this.klipCiz(); mesaj(`“${k.ad}” klibi filmin sonuna eklendi.`); } else mesaj(`${Math.round(k.sure)} saniyelik klip filme eklendi.`, 'Filme git', () => bolumAc('film'));
  },
  sakli() { return { S, sayi:{ ...sayi }, d:kopya(durum) }; }, geriAl(y) { S = y.S; Object.assign(sayi, y.sayi); Object.assign(durum, kopya(y.d)); uygula(); lens(1); hareketliler(); },
  kucukResim(k) { const y = this.sakli(); try { this.kurAn(k, (k.bas + k.son) / 2); hareketliler(); kamerayiKoy(); sahneCiz(); const c = document.createElement('canvas'), h = boy * kadrajQ, w = Math.min(en, h * 9 / 16); c.width = 90; c.height = 160; c.getContext('2d').drawImage(tuval, (en - w) / 2 / en * tuval.width, (boy - h) / 2 / boy * tuval.height, w / en * tuval.width, h / boy * tuval.height, 0, 0, 90, 160); return c.toDataURL('image/jpeg', .7); } finally { this.geriAl(y); } },

  /* ---- zaman çizgisi ---- */
  acikKlipler() { return this.f.klipler.filter(k => k.acik); }, sureK:k => Math.max(.2, (k.son - k.bas) / k.hiz), sure() { return this.acikKlipler().reduce((t, k) => t + this.sureK(k), 0); },
  bul(T) { const l = this.acikKlipler(); let b = 0; for (const k of l) { const s = this.sureK(k); if (T < b + s || k === l.at(-1)) return { k, u:Math.min(T - b, s), s, i:l.indexOf(k), n:l.length }; b += s; } },
  kurAn(k, t, tamKare) {
    const o = k.ornek; let i = 1, j = o.length - 1; while (i < j) { const m = (i + j) >> 1; o[m][0] < t ? i = m + 1 : j = m; } const a = o[Math.max(0, i - 1)], b = o[i] || a, u = b[0] > a[0] ? sik((t - a[0]) / (b[0] - a[0]), 0, 1) : 0, v = q => a[q] + (b[q] - a[q]) * u;
    const e = k.olay.filter(q => q[0] <= t + .001).at(-1) || k.olay[0]; if (S !== e[1]) { S = { ...S0(), ...e[1] }; e[1] = S; uygula(); }
    durum.a = v(1); durum.e = v(2); durum.r = v(3); durum.h = [v(4), v(5), v(6)]; sayi.tt = a[7] > b[7] ? a[7] : v(7); SAYAC.forEach((s, n) => { if (a.length > 8 + n) sayi[s] = v(8 + n); else if (s === 'ct') sayi.ct = t; }); lens(k.q / (tamKare ? 1 : kadrajQ)); this.q = k.q;
  },
  an(T, tamKare) { const b = this.bul(T); this.kurAn(b.k, b.k.bas + b.u * b.k.hiz, tamKare); return b; },

  /* ---- yazılar ve geçişler: önizlemede de videoda da aynı çizim ---- */
  yaziCiz(c, W, H, T, sure, b) {
    const m = Math.min(W, H) / 1080, font = (n, k = 800) => c.font = `${k} ${Math.round(n * m)}px Figtree,Arial,sans-serif`, sar = (y, w) => { const l = []; let s = ''; for (const k of y.split(/\s+/)) { if (s && c.measureText(s + ' ' + k).width > w) { l.push(s); s = k; } else s = s ? s + ' ' + k : k; } if (s) l.push(s); return l; };
    const kutu = (y, cy, n, zemin, renk = '#fff') => { font(n); const l = sar(y, W * .8), h = n * m * 1.22, g = Math.max(...l.map(q => c.measureText(q).width)) + 56 * m, t = l.length * h + 34 * m; c.fillStyle = zemin; c.beginPath(); c.roundRect(W / 2 - g / 2, cy - t / 2, g, t, 22 * m); c.fill(); c.fillStyle = renk; l.forEach((q, i) => c.fillText(q, W / 2, cy + (i - (l.length - 1) / 2) * h + 2 * m)); };
    c.textAlign = 'center'; c.textBaseline = 'middle'; const f = this.f, dik = H > W;
    if (S.mod === 'kat') { const tc = Math.tan(kamera.fov * R / 2), tf = Math.tan(FOV() * R / 2) * this.q, dolu = []; font(27, 700); for (const e of etiketler()) { v.set(...e.p).project(kamera); const x = W / 2 + v.x * kamera.aspect * tc / tf * H / 2, y = H / 2 - v.y * tc / tf * H / 2, g = c.measureText(e.ad).width + 24 * m; if (x < g / 2 || x > W - g / 2 || dolu.some(d => Math.abs(d[0] - x) < (d[2] + g) / 2 && Math.abs(d[1] - y) < 46 * m)) continue; dolu.push([x, y, g]); c.fillStyle = e.vurgu ? '#c2410c' : '#14251bdd'; c.beginPath(); c.roundRect(x - g / 2, y - 21 * m, g, 42 * m, 9 * m); c.fill(); c.fillStyle = '#fff'; c.fillText(e.ad, x, y + m); } }
    if (S.drone?.hud && S.drone.bak === 'kam') { droneYazi(c, W, H); c.textAlign = 'center'; c.textBaseline = 'middle'; }
    const BS = Math.min(3.4, sure * .45), acilis = f.baslik && T < BS, kap = f.kapanis && T > sure - Math.min(3, sure * .4), ev = evre(S.rota, sayi.tt);
    if (acilis || kap) {
      const t = acilis ? T : T - (sure - Math.min(3, sure * .4)), al = acilis ? Math.min(1, (BS - T) / .5) : Math.min(1, t / .5); c.globalAlpha = al * .7; c.fillStyle = f.renk; c.fillRect(0, 0, W, H); c.globalAlpha = al; c.fillStyle = '#fff';
      font(dik ? 104 : 96); let l = sar(acilis ? f.baslik : f.kapanis, W * .84), n = dik ? 104 : 96; if (l.length > 4) { n = 78; font(n); l = sar(acilis ? f.baslik : f.kapanis, W * .84); } const h = n * m * 1.1, y0 = H * (dik ? .42 : .45) - (l.length - 1) * h / 2; l.forEach((q, i) => c.fillText(q, W / 2, y0 + i * h));
      if (acilis && f.alt) { font(48, 700); sar(f.alt, W * .8).forEach((q, i) => c.fillText(q, W / 2, y0 + l.length * h + 24 * m + i * 58 * m)); } if (f.okul) { font(34, 700); sar('Çavuşoğlu İsmail Yeşilyurt İmam Hatip Ortaokulu', W * .8).forEach((q, i) => c.fillText(q, W / 2, H * (dik ? .72 : .84) + i * 42 * m)); } c.globalAlpha = 1;
    } else { if (ev) kutu(ev, H * (dik ? .17 : .12), 46, '#2f6b45f0'); const altY = f.altyazi && f.sesler.filter(s => s.anlatim).flatMap(s => s.alt.map(q => [s.bas + q[0], s.bas + q[1] + .2, q[2]])).find(q => T >= q[0] && T < q[1]); if (altY) kutu(altY[2], H * (dik ? .72 : .86), 44, '#101a14e6'); else if (b.k.yazi) kutu(b.k.yazi, H * (dik ? .72 : .86), 52, '#101a14d9'); }
    if (f.gecis) { const d = .3, a = Math.max(T < d && !acilis ? 1 - T / d : 0, b.i > 0 ? 1 - b.u / d : 0, b.i < b.n - 1 ? 1 - (b.s - b.u) / d : 0, sure - T < .5 ? 1 - (sure - T) / .5 : 0); if (a > 0) { c.globalAlpha = Math.min(1, a); c.fillStyle = '#000'; c.fillRect(0, 0, W, H); c.globalAlpha = 1; } }
  },

  /* ---- izleme ---- */
  tumSesler() { return [...this.f.sesler, ...(this.f.ortam ? ortamSesleri(this.acikKlipler(), this.sureK) : [])]; },
  async izle(T0 = 0) {
    if (oynatim) return this.durdur(); if (!this.acikKlipler().length) return mesaj('Önce bir klip ekle.'); const sure = this.sure(), b = $('#izle'); b.disabled = true; sesBaglam().resume?.();
    const tam = await karistir(this.tumSesler(), sure).catch(() => null); b.disabled = false; if (bolum !== 'film') return; const y = this.sakli(); let s = null; if (tam) { s = sesBaglam().createBufferSource(); s.buffer = tam; s.connect(anaSes()); s.start(0, T0); }
    oynatim = { t0:performance.now() - T0 * 1000, sure, y, s }; document.body.classList.add('oynatim'); b.textContent = 'Durdur';
  },
  oynatKare() { const o = oynatim, T = (performance.now() - o.t0) / 1000; if (T >= o.sure) return this.durdur(); const b = this.an(T), c = ust.getContext('2d'); c.clearRect(0, 0, ust.width, ust.height); this.yaziCiz(c, ust.width, ust.height, T, o.sure, b); if (o.k !== b.k.id) { o.k = b.k.id; document.querySelectorAll('.klip').forEach(q => q.classList.toggle('oynuyor', q.dataset.id === o.k)); } const z = $('#izSure'); if (z) z.value = T / o.sure * 100; },
  durdur() { const o = oynatim; if (!o) return; oynatim = null; try { o.s?.stop(); } catch { } this.geriAl(o.y); ust.getContext('2d').clearRect(0, 0, ust.width, ust.height); document.body.classList.remove('oynatim'); document.querySelectorAll('.oynuyor').forEach(q => q.classList.remove('oynuyor')); if ($('#izle')) { $('#izle').textContent = 'Filmi izle'; $('#izSure').value = 0; } },

  /* ---- video üretimi ---- */
  async videoYap() {
    if (oynatim) this.durdur(); if (!this.acikKlipler().length) return mesaj('Önce bir klip ekle.'); const { w:W, h:H } = FORMAT[bicim], sure = this.sure(), FPS = 30, N = Math.round(sure * FPS), dl = $('#cikti'), yaz = (t, o) => { $('#cikYazi').textContent = t; $('#cikBar').value = o; }; let vaz = false;
    $('#cikAd').textContent = 'Video hazırlanıyor'; $('#cikBar').hidden = false; $('#cikVideo').hidden = $('#cikKaydet').hidden = $('#cikPaylas').hidden = true; $('#cikKapat').textContent = 'Vazgeç'; $('#cikKapat').onclick = () => { vaz = true; dl.close(); }; dl.oncancel = () => { vaz = true; }; yaz('Sesler hazırlanıyor…', 0); dl.showModal();
    const y = this.sakli(), k = document.createElement('canvas'); k.width = W; k.height = H; const c = k.getContext('2d', { alpha:false }); let blob = null, not = '';
    const cizKare = T => { const b = this.an(T, true); dalga(T); hareketliler(); kamerayiKoy(); sahneCiz(); c.drawImage(tuval, 0, 0, W, H); this.yaziCiz(c, W, H, T, sure, b); };
    try {
      await document.fonts?.ready; const tam = await karistir(this.tumSesler(), sure); mesgul = true; cizer.setPixelRatio(1); cizer.setSize(W, H, false); kamera.aspect = W / H;
      const vc = window.VideoEncoder && await this.kodlayici(W, H, FPS);
      if (vc) {
        const ac = tam && window.AudioEncoder ? await this.sesKodlayici() : null; if (tam && !ac) not = 'Bu tarayıcı ses ekleyemedi, video sessiz oldu. Chrome ya da Edge ile deneyin.'; else if (ac?.ad === 'opus') not = 'Bu tarayıcı AAC ses üretemediği için ses Opus oldu. Instagram’da ses çıkmazsa Windows’ta Chrome ya da Edge ile kaydedin.'; if (vc.ad === 'vp9') not += ' Görüntü VP9 biçiminde; Instagram kabul etmezse Chrome ya da Edge ile kaydedin.';
        const mux = new Mp4Muxer.Muxer({ target:new Mp4Muxer.ArrayBufferTarget(), fastStart:'in-memory', firstTimestampBehavior:'offset', video:{ codec:vc.ad, width:W, height:H, frameRate:FPS }, ...(ac ? { audio:{ codec:ac.ad, numberOfChannels:2, sampleRate:HZ } } : {}) }); let hata = null;
        const ve = new VideoEncoder({ output:(p, m) => mux.addVideoChunk(p, m), error:h => hata = h }); ve.configure(vc.ayar);
        if (ac) { const ae = new AudioEncoder({ output:(p, m) => mux.addAudioChunk(p, m), error:h => hata = h }); ae.configure(ac.ayar); const n = 4800, L = tam.getChannelData(0), Rr = tam.getChannelData(1); for (let i = 0; i < tam.length; i += n) { const u = Math.min(n, tam.length - i), d = new Float32Array(u * 2); d.set(L.subarray(i, i + u), 0); d.set(Rr.subarray(i, i + u), u); const a = new AudioData({ format:'f32-planar', sampleRate:HZ, numberOfFrames:u, numberOfChannels:2, timestamp:Math.round(i / HZ * 1e6), data:d }); ae.encode(a); a.close(); } await ae.flush(); ae.close(); }
        const bas = performance.now();
        for (let i = 0; i < N && !vaz && !hata; i++) { cizKare(i / FPS); const vf = new VideoFrame(k, { timestamp:Math.round(i / FPS * 1e6), duration:Math.round(1e6 / FPS) }); ve.encode(vf, { keyFrame:i % 60 === 0 }); vf.close(); while (ve.encodeQueueSize > 6 && !hata) await new Promise(r => setTimeout(r, 4)); if (i % 3 === 0) { const kalan = (performance.now() - bas) / (i + 1) * (N - i - 1) / 1000; yaz(`${i + 1} / ${N} kare${i > 15 ? `, yaklaşık ${Math.ceil(kalan)} saniye kaldı` : ''}`, (i + 1) / N); await new Promise(r => setTimeout(r)); } }
        if (hata) throw hata; if (vaz) { ve.close(); return; } await ve.flush(); ve.close(); mux.finalize(); blob = new Blob([mux.target.buffer], { type:'video/mp4' });
      } else blob = await this.gercekZaman(k, tam, sure, cizKare, yaz, () => vaz);
      if (vaz || !blob) return;
      this.video = blob; const uz = blob.type.includes('mp4') ? 'mp4' : 'webm', ad = `okul-filmi-${bicim}.${uz}`; $('#cikVideo').src = URL.createObjectURL(blob); $('#cikVideo').hidden = false; $('#cikBar').hidden = true; $('#cikAd').textContent = 'Video hazır'; $('#cikYazi').textContent = `${W}×${H}, ${sure.toFixed(1)} saniye, ${(blob.size / 1e6).toFixed(1)} MB. ${uz === 'webm' ? 'Bu tarayıcı yalnız WebM üretebildi; Instagram için Chrome ya da Edge kullanın. ' : ''}${not}`;
      $('#cikKaydet').hidden = false; $('#cikKaydet').onclick = async () => { const b = $('#cikKaydet'); b.disabled = true; const ok = await dosyaVer(blob, ad); b.disabled = false; b.textContent = ok ? 'Yeniden kaydet' : 'Cihaza kaydet'; if (!ok) $('#cikYazi').textContent = 'Video kaydedilmedi. Yeniden deneyebilir ya da sayfayı GitHub adresinden açabilirsiniz.'; };
      const d = new File([blob], ad, { type:blob.type }); if (!window.claude?.use && navigator.canShare?.({ files:[d] })) { $('#cikPaylas').hidden = false; $('#cikPaylas').onclick = () => navigator.share({ files:[d] }).catch(() => {}); }
      $('#cikKapat').textContent = 'Kapat'; $('#cikKapat').onclick = () => dl.close();
    } catch (h) { console.error(h); $('#cikAd').textContent = 'Video hazırlanamadı'; $('#cikYazi').textContent = `Tarayıcı videoyu üretemedi (${h.message}). Chrome ya da Edge ile, daha kısa bir filmle deneyin.`; $('#cikKapat').textContent = 'Kapat'; }
    finally { mesgul = false; this.geriAl(y); boyutla(); }
  },
  async kodlayici(W, H, FPS) { for (const [ad, codec] of [['avc', 'avc1.640028'], ['avc', 'avc1.4d0028'], ['avc', 'avc1.420028'], ['vp9', 'vp09.00.40.08']]) { const ayar = { codec, width:W, height:H, bitrate:9e6, framerate:FPS, latencyMode:'quality', ...(ad === 'avc' ? { avc:{ format:'avc' } } : {}) }; try { if ((await VideoEncoder.isConfigSupported(ayar)).supported) return { ad, ayar }; } catch { } } return null; },
  async sesKodlayici() { for (const [ad, codec] of [['aac', 'mp4a.40.2'], ['opus', 'opus']]) { const ayar = { codec, sampleRate:HZ, numberOfChannels:2, bitrate:160000 }; try { if ((await AudioEncoder.isConfigSupported(ayar)).supported) return { ad, ayar }; } catch { } } return null; },
  gercekZaman(k, tam, sure, cizKare, yaz, vaz) {                    // eski tarayıcılar için: gerçek sürede kayıt
    return new Promise((ok, no) => { if (!window.MediaRecorder) return no(Error('kayıt desteği yok')); const a = k.captureStream(30); let s; if (tam) { const c = sesBaglam(), d = c.createMediaStreamDestination(); s = c.createBufferSource(); s.buffer = tam; s.connect(d); d.stream.getAudioTracks().forEach(t => a.addTrack(t)); }
      const tip = ['video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)), r = new MediaRecorder(a, { mimeType:tip, videoBitsPerSecond:9e6 }), p = []; r.ondataavailable = e => p.push(e.data); r.onstop = () => ok(vaz() ? null : new Blob(p, { type:tip.split(';')[0] })); r.onerror = e => no(e.error);
      cizKare(0); r.start(500); s?.start(); const t0 = performance.now(), d = () => { const T = (performance.now() - t0) / 1000; if (T >= sure || vaz()) return r.stop(); cizKare(T); yaz('Video gerçek sürede kaydediliyor, bu sekmeyi açık tutun.', T / sure); requestAnimationFrame(d); }; d(); });
  },

  /* ---- panel ---- */
  ciz() {
    const f = this.f; $('#panel').innerHTML = `<h2>Film stüdyosu</h2>
      <div class="sira"><button id="izle">Filmi izle</button><button class="ana" id="video">Videoyu hazırla</button></div><input type="range" id="izSure" min="0" max="100" step=".1" value="0" aria-label="Filmdeki yer">
      <label class="alan">Boyut<select id="bicim">${Object.entries(FORMAT).map(([k, q]) => `<option value="${k}"${k === bicim ? ' selected' : ''}>${q.ad}, ${q.w}×${q.h}</option>`).join('')}</select></label><p class="kucuk" id="filmBilgi"></p>
      <h3>Klipler</h3><div id="klipler" class="liste"></div>
      <p class="kucuk">Hazır çekim ekle:</p><div class="ikili" id="cekimler">${Object.entries(CEKIM).map(([k, c]) => `<button data-c="${k}">${c.ad}</button>`).join('')}</div>
      <p class="kucuk">Kendin çekmek için başka bir bölüme (örneğin Drone’a) geç, sahnenin sol üstündeki “Klip çek”e bas ve kamerayı gezdir.</p>
      <h3>Yazılar</h3><label class="alan">Özel gün<select id="ozel">${OZEL.map((o, i) => `<option value="${i}">${o[0]}</option>`).join('')}</select></label>
      <label class="alan">Açılış başlığı<input type="text" id="fBaslik" maxlength="80"></label><label class="alan">Alt yazı<input type="text" id="fAlt" maxlength="80"></label><label class="alan">Kapanış yazısı<input type="text" id="fKapanis" maxlength="80"></label>
      <label class="kontrol"><input type="color" id="fRenk" style="width:52px;height:40px;padding:2px;border:1.5px solid #9fb0a4;border-radius:8px"> Başlık rengi</label><label class="kontrol"><input type="checkbox" id="fOkul"> Okulun adı görünsün</label><label class="kontrol"><input type="checkbox" id="fGecis"> Klipler arasında yumuşak geçiş</label>
      <h3>Sesli anlatım</h3><p class="kucuk">Metni yaz, Ahenk Türkçe sesiyle okusun. Konuşma sürerken müzik kendiliğinden kısılır.</p>
      <label class="alan">Hazır metin<select id="anHazir"><option value="">Kendim yazacağım</option>${Object.entries(METIN).map(([k, m]) => `<option value="${k}">${m[0]}</option>`).join('')}</select></label>
      <label class="alan">Okunacak metin<textarea id="anMetin" rows="5" maxlength="1500" placeholder="Merhaba! Okulumuza hoş geldiniz."></textarea></label>
      <div class="ikili"><label class="alan">Konuşma tarzı<select id="anTarz">${Object.entries(TARZ).map(([k, a]) => `<option value="${k}">${a}</option>`).join('')}</select></label><label class="alan">Hız<select id="anHiz"><option value="0.88">Yavaş</option><option value="1" selected>Normal</option><option value="1.12">Hızlı</option></select></label></div>
      <button class="ana" id="anYap">Seslendir ve filme ekle</button><button id="anKlip">Klip yazılarını sırayla okut</button><p class="kucuk" id="anDurum" role="status">İlk seslendirmede ses modeli yüklenir (yaklaşık 21 MB), biraz bekletebilir.</p><p class="kucuk">Ses yapaydır: Ahenk Cep, Özgür Güler, CC BY 4.0, github.com/ozguradmin/ahenk-turkish-tts</p><div id="anlatimlar" class="liste"></div>
      <label class="kontrol"><input type="checkbox" id="fAltyazi"> Anlatımı altyazı olarak da göster</label>
      <h3>Müzik ve efektler</h3><label class="kontrol"><input type="checkbox" id="fOrtam"> Kuş, trafik, zil, yağmur gibi ortam sesleri olsun</label><div id="sesler" class="liste"></div>
      <label class="alan">Hazır ses ekle<select id="sesSec"><option value="">Seç…</option><optgroup label="Müzik">${Object.entries(HAZIR).filter(q => q[1].muzik).map(([k, q]) => `<option value="${k}">${q.ad}</option>`).join('')}</optgroup><optgroup label="Efekt">${Object.entries(HAZIR).filter(q => !q[1].muzik).map(([k, q]) => `<option value="${k}">${q.ad}</option>`).join('')}</optgroup></select></label>
      <button id="sesYukle">Cihazdan ses yükle (MP3, WAV, M4A, OGG)</button>
      <h3>Klipleri taşı</h3><p class="kucuk">Öğrencilerin kliplerini tek filmde birleştirmek için her biri kendi dosyasını kaydeder, siz hepsini burada açarsınız.</p><div class="sira"><button id="paketKaydet">Dosyaya kaydet</button><button id="paketAc">Dosyadan ekle</button></div>`;
    for (const [id, k] of [['#fBaslik', 'baslik'], ['#fAlt', 'alt'], ['#fKapanis', 'kapanis'], ['#fRenk', 'renk']]) { $(id).value = f[k]; $(id).oninput = o => { f[k] = o.target.value; this.sakla(); }; } for (const [id, k] of [['#fOkul', 'okul'], ['#fGecis', 'gecis'], ['#fOrtam', 'ortam'], ['#fAltyazi', 'altyazi']]) { $(id).checked = f[k]; $(id).onchange = o => { f[k] = o.target.checked; this.sakla(); }; }
    $('#izle').onclick = () => this.izle(); $('#video').onclick = () => this.videoYap(); $('#izSure').onchange = o => { const T = o.target.value / 100 * this.sure(); if (oynatim) this.durdur(); this.izle(T); };
    $('#bicim').onchange = o => { this.durdur(); bicim = f.bicim = o.target.value; kadrajla(); this.sakla(); }; $('#cekimler').onclick = o => { if (o.target.dataset.c) { this.durdur(); this.hazirCekim(o.target.dataset.c); } };
    $('#ozel').onchange = o => { const q = OZEL[o.target.value]; if (!+o.target.value) return; [f.baslik, f.alt, f.kapanis] = [q[1], q[2], q[3]]; f.renk = q[5]; $('#fBaslik').value = q[1]; $('#fAlt').value = q[2]; $('#fKapanis').value = q[3]; $('#fRenk').value = q[5]; f.sesler = f.sesler.filter(s => !HAZIR[s.kaynak.split(':')[1]]?.muzik); this.sesEkle('hazir:' + q[4], HAZIR[q[4]].ad, true); };
    $('#sesSec').onchange = o => { const k = o.target.value; if (k) this.sesEkle('hazir:' + k, HAZIR[k].ad, !!HAZIR[k].muzik); o.target.value = ''; }; $('#sesYukle').onclick = () => $('#sesDosya').click();
    $('#paketKaydet').onclick = () => f.klipler.length ? dosyaVer(new Blob([JSON.stringify({ tur:'okul3b-klip', klipler:f.klipler })], { type:'application/json' }), 'klipler.json') : mesaj('Kaydedilecek klip yok.'); $('#paketAc').onclick = () => $('#paketDosya').click(); this.klipCiz(); this.sesCiz(); this.anlatimKur();
  },
  /* ---- Ahenk anlatımı ---- */
  anlatimKur() {
    const M = $('#anMetin'); M.value = this.taslak || ''; M.oninput = () => this.taslak = M.value; $('#anHazir').onchange = o => { const m = METIN[o.target.value]; if (m) { M.value = this.taslak = m[2]; $('#anTarz').value = m[1]; } }; ahenk.dinle = y => { const d = $('#anDurum'); if (d) d.textContent = y; }; if (ahenk.yazi) ahenk.dinle(ahenk.yazi); this.anKilit(!!this.anMesgul);
    $('#anYap').onclick = () => this.seslendir([{ metin:M.value, bas:this.anlatimSonu() }]);
    $('#anKlip').onclick = () => { let b = 0; const l = []; for (const k of this.acikKlipler()) { if (k.yazi.trim()) l.push({ metin:k.yazi, bas:+(b + .4).toFixed(1) }); b += this.sureK(k); } l.length ? this.seslendir(l) : mesaj('Kliplerin yazısı boş. Önce klip kartındaki kutuya yazı yaz.'); };
  },
  anlatimSonu() { return this.f.sesler.filter(s => s.anlatim).reduce((t, s) => Math.max(t, +(s.bas + s.sure + .4).toFixed(1)), .5); },
  anKilit(k) { this.anMesgul = k; for (const q of ['#anYap', '#anKlip']) if ($(q)) $(q).disabled = k; },
  async seslendir(l) {
    if (this.anMesgul) return; const tarz = $('#anTarz').value, hiz = +$('#anHiz').value; this.sesDur(); this.anKilit(true); let bas = 0;
    try { for (const q of l) { const a = await anlat(q.metin, tarz, hiz, y => ahenk.durum === 'hazir' ? ahenk.de(y) : 0), k = Date.now().toString(36) + Math.floor(Math.random() * 999); tamponlar.set('dosya:' + k, coz(a.wav)); await sesKoy(k, a.wav); bas = Math.max(q.bas, bas); this.f.sesler.push({ kaynak:'dosya:' + k, ad:q.metin.trim().slice(0, 60), anlatim:true, metin:q.metin, bas, ses:1, sure:a.sure, alt:a.alt, dongu:false }); bas = +(bas + a.sure + .3).toFixed(1); }
      this.sakla(); if (bolum === 'film') this.sesCiz(); const son = this.anlatimSonu() - .4, s = this.sure(); ahenk.de(s && son > s + .2 ? `Anlatım ${son.toFixed(0)}, film ${s.toFixed(0)} saniye. Sonu kesilmesin diye bir klip daha ekle ya da klip hızını düşür.` : 'Anlatım eklendi. “Dinle” ya da “Filmi izle” ile dinleyebilirsin.'); }
    catch (h) { console.error(h); ahenk.de('Seslendirilemedi: ' + h.message); } finally { this.anKilit(false); }
  },
  bilgiYaz() { const n = this.acikKlipler().length; $('#filmBilgi').textContent = n ? `${n} klip, toplam ${this.sure().toFixed(1)} saniye.` : 'Henüz klip yok. Aşağıdan bir hazır çekim ekleyerek başla.'; },
  klipCiz() {
    const f = this.f, i_ = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
    $('#klipler').innerHTML = f.klipler.map((k, i) => `<div class="klip${k.acik ? '' : ' kapali'}" data-id="${kac(k.id)}"><img alt="" src="${/^data:image\/jpeg;base64,[\w+/=]+$/.test(k.kucuk) ? k.kucuk : ''}"><div><label><input type="checkbox" data-a="acik" id="ka-${i}"${k.acik ? ' checked' : ''}><b>${i + 1}. ${kac(k.ad)}</b></label><input type="text" data-a="yazi" id="ky-${i}" value="${kac(k.yazi)}" placeholder="Videoda görünecek yazı" maxlength="90" aria-label="Klip yazısı">
      <label>Baş<input type="range" data-a="bas" id="kb-${i}" min="0" max="${+k.sure}" step="0.1" value="${+k.bas}"><output>${(+k.bas).toFixed(1)}</output></label><label>Son<input type="range" data-a="son" id="ks-${i}" min="0" max="${+k.sure}" step="0.1" value="${+k.son}"><output>${(+k.son).toFixed(1)}</output></label>
      <div class="ust"><select data-a="hiz" id="kh-${i}" aria-label="Hız">${[.5, 1, 1.5, 2, 3].map(h => `<option value="${h}"${h === k.hiz ? ' selected' : ''}>${h}×</option>`).join('')}</select><button data-i="u" aria-label="Öne al">${i_('M5 15l7-7 7 7')}</button><button data-i="d" aria-label="Arkaya al">${i_('M5 9l7 7 7-7')}</button><button data-i="k" aria-label="Kopyala">${i_('M9 9h11v11H9zM5 15H4V4h11v1')}</button><button data-i="s" aria-label="Sil">${i_('M6 6l12 12M18 6L6 18')}</button></div></div></div>`).join(''); this.bilgiYaz();
    const bul = o => f.klipler.findIndex(k => k.id === o.target.closest('.klip')?.dataset.id);
    $('#klipler').oninput = o => { const k = f.klipler[bul(o)], a = o.target.dataset.a; if (!k || !a) return; if (oynatim) this.durdur(); if (a === 'acik') { k.acik = o.target.checked; o.target.closest('.klip').classList.toggle('kapali', !k.acik); } else if (a === 'yazi') k.yazi = o.target.value; else { k[a] = +o.target.value; if (a === 'bas') k.bas = Math.min(k.bas, k.son - .3); if (a === 'son') k.son = Math.max(k.son, k.bas + .3); if (o.target.nextElementSibling?.tagName === 'OUTPUT') { o.target.value = k[a]; o.target.nextElementSibling.textContent = k[a].toFixed(1); } } this.bilgiYaz(); clearTimeout(this.saat); this.saat = setTimeout(() => this.sakla(), 400); };
    $('#klipler').onclick = o => { const t = o.target.closest('button')?.dataset.i, i = bul(o); if (!t || i < 0) return; this.durdur(); const l = f.klipler; if (t === 's') { const [k] = l.splice(i, 1); mesaj(`“${k.ad}” silindi.`, 'Geri al', () => { l.splice(i, 0, k); this.sakla(); if (bolum === 'film') this.klipCiz(); }); } else if (t === 'k') l.splice(i + 1, 0, { ...l[i], olay:l[i].olay.map(e => [...e]), id:l[i].id + 'k' + l.length }); else { const j = i + (t === 'u' ? -1 : 1); if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; } this.sakla(); this.klipCiz(); };
  },
  sesEkle(kaynak, ad, dongu) { this.f.sesler.push({ kaynak, ad, bas:0, ses:dongu ? .6 : .9, dongu }); this.sakla(); if (bolum === 'film') this.sesCiz(); },
  sesCiz() {
    const f = this.f, kart = (s, i) => `<div class="ses" data-n="${i}"><div class="ust"><span>${kac(s.ad)}</span><button data-i="d">Dinle</button>${s.anlatim ? '<button data-i="m">Metin</button>' : ''}<button data-i="s">Sil</button></div><label><span>Ses</span><input type="range" id="ss-${i}" data-a="ses" min="0" max="1.4" step=".05" value="${+s.ses}"></label><label><span>Başlangıç</span><input type="number" id="sb-${i}" data-a="bas" min="0" max="600" step=".5" value="${+s.bas}"> saniye${s.sure ? `, ${(+s.sure).toFixed(1)} sn sürer` : ''}</label>${s.anlatim ? '' : `<label><input type="checkbox" id="sd-${i}" data-a="dongu"${s.dongu ? ' checked' : ''}> Film bitene kadar tekrarlasın</label>`}</div>`;
    const l = f.sesler.map((s, i) => [s, i]); $('#anlatimlar').innerHTML = l.filter(q => q[0].anlatim).map(q => kart(...q)).join(''); $('#sesler').innerHTML = l.filter(q => !q[0].anlatim).map(q => kart(...q)).join('') || '<p class="kucuk">Henüz müzik ya da efekt yok.</p>';
    const n = o => +o.target.closest('.ses').dataset.n;
    for (const kutu of ['#anlatimlar', '#sesler']) {
      $(kutu).oninput = o => { const a = o.target.dataset.a; if (!a) return; f.sesler[n(o)][a] = a === 'dongu' ? o.target.checked : Math.max(0, +o.target.value || 0); this.sakla(); };
      $(kutu).onclick = async o => { const t = o.target.dataset.i; if (!t) return; const i = n(o), s = f.sesler[i];
        if (t === 's') { f.sesler.splice(i, 1); this.sakla(); this.sesDur(); return this.sesCiz(); }
        if (t === 'm') { this.taslak = $('#anMetin').value = s.metin; $('#anMetin').focus(); $('#anMetin').scrollIntoView({ block:'center' }); return mesaj('Metni düzelt, yeniden seslendir, sonra eskisini sil.'); }
        const ayni = this.dinlenen === o.target; this.sesDur(); if (ayni) return; const c = sesBaglam(); c.resume(); this.dinlenen = o.target; o.target.textContent = 'Dur'; const b = await tampon(s.kaynak); if (!b) { this.sesDur(); return mesaj('Bu ses dosyası bulunamadı. Silip yeniden ekleyin.'); } if (this.dinlenen !== o.target) return;
        const q = c.createBufferSource(), g = c.createGain(); g.gain.value = s.ses; q.buffer = b; q.connect(g).connect(anaSes()); q.start(); q.onended = () => this.calan === q && this.sesDur(); this.calan = q; };
    }
  },
  sesDur() { const q = this.calan; this.calan = null; try { q?.stop(); } catch { } if (this.dinlenen) this.dinlenen.textContent = 'Dinle'; this.dinlenen = null; }
};
$('#kayitBtn').addEventListener('click', () => kayit ? BOLUMLER.film.kayitBitir() : BOLUMLER.film.kayitBas());
$('#sesDosya').addEventListener('change', async o => { for (const d of o.target.files) { try { const b = await coz(d), k = Date.now().toString(36) + Math.floor(Math.random() * 999); tamponlar.set('dosya:' + k, Promise.resolve(b)); await sesKoy(k, d); BOLUMLER.film.sesEkle('dosya:' + k, d.name, b.duration > 20); } catch { mesaj(`${d.name} açılamadı. MP3, WAV ya da M4A deneyin.`); } } o.target.value = ''; });
$('#paketDosya').addEventListener('change', async o => { let n = 0; for (const d of o.target.files) { try { const p = JSON.parse(await d.text()); if (p.tur !== 'okul3b-klip') throw 0; for (const k of p.klipler) { if (!Array.isArray(k.ornek) || !k.ornek.length || !k.ornek.every(q => (q.length === 12 || q.length === 13) && q.every(Number.isFinite)) || !Array.isArray(k.olay) || !k.olay.length) throw 0; for (const s of ['sure', 'bas', 'son', 'hiz', 'q']) if (!Number.isFinite(k[s])) throw 0; k.olay.forEach(e => { e[1].nesne = (e[1].nesne || []).filter(q => NESNE[q.t]); }); BOLUMLER.film.f.klipler.push({ ...k, id:k.id + '-' + n++ + Math.floor(Math.random() * 999) }); } } catch { mesaj(`${d.name} bir klip dosyası değil.`); } } o.target.value = ''; if (n) { BOLUMLER.film.sakla(); if (bolum === 'film') BOLUMLER.film.klipCiz(); mesaj(`${n} klip eklendi.`); } });
