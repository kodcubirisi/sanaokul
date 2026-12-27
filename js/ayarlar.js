/* Ses düzeyi, 10 tema ve tam ekran */
const TEMALAR = {
  okul:{ ad:'Okul yeşili', v:'#2f6b45', y:'#fff', k:'#ffffff', z:'#edf2ee', i:'#17231c' }, gece:{ ad:'Gece', v:'#7fd1a4', y:'#0d1a13', k:'#16211b', z:'#25342c', i:'#eaf3ed', koyu:true },
  deniz:{ ad:'Deniz', v:'#0f5f8a', y:'#fff', k:'#ffffff', z:'#e4f0f6', i:'#10242f' }, gunbatimi:{ ad:'Gün batımı', v:'#b5431c', y:'#fff', k:'#fffaf5', z:'#fbe6d7', i:'#33190e' },
  lavanta:{ ad:'Lavanta', v:'#5b4a9e', y:'#fff', k:'#ffffff', z:'#ece8f8', i:'#231c3d' }, kiraz:{ ad:'Kiraz', v:'#a3214f', y:'#fff', k:'#ffffff', z:'#fbe7ee', i:'#33101d' },
  kakao:{ ad:'Kakao', v:'#6b4326', y:'#fff', k:'#fffdf9', z:'#f1e6da', i:'#2c1b0f' }, uzay:{ ad:'Uzay', v:'#8fb4ff', y:'#0a1230', k:'#121a33', z:'#212d52', i:'#e8eeff', koyu:true },
  limon:{ ad:'Limon', v:'#f2c21a', y:'#2a2200', k:'#fffef6', z:'#fbf2cc', i:'#2a2408', o:'#735600' }, karsit:{ ad:'Yüksek karşıtlık', v:'#000000', y:'#fff', k:'#ffffff', z:'#e4e4e4', i:'#000000' } };
function temaSec(ad) {
  const t = TEMALAR[ad] || TEMALAR.okul, s = document.documentElement.style; s.colorScheme = t.koyu ? 'dark' : 'light';
  for (const [k, v] of [['vurgu', t.v], ['vy', t.y], ['kagit', t.k], ['zemin', t.z], ['ink', t.i], ['vk', t.o || t.v]]) s.setProperty('--' + k, v); depo.koy('tema', ad);
  document.querySelectorAll('#temalar button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === ad));
}
$('#temalar').innerHTML = Object.entries(TEMALAR).map(([k, t]) => `<button data-t="${k}" title="${t.ad}"><i style="background:linear-gradient(135deg,${t.v} 50%,${t.z} 50%)"></i>${t.ad}</button>`).join('');
$('#temalar').addEventListener('click', o => { const b = o.target.closest('button'); if (b) temaSec(b.dataset.t); }); temaSec(depo.al('tema', 'okul'));
const sesDuzey = { v:depo.al('ses', .8), kis:depo.al('kis', false) };
function sesUygula() { const v = sesDuzey.kis ? 0 : sesDuzey.v; if (sesC) anaSes().gain.setTargetAtTime(v * v, sesC.currentTime, .03); $('#sesAc').setAttribute('aria-pressed', v === 0); $('#sesAc').setAttribute('aria-label', v ? 'Sesi kapat' : 'Sesi aç'); $('#sesAc').innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="${v === 0 ? 'M17 9l5 6M22 9l-5 6' : v < .45 ? 'M17 9.5a4 4 0 010 5' : 'M17 9.5a4 4 0 010 5M19.5 7a8 8 0 010 10'}"/></svg>`; $('#sesCubuk').value = v * 100; depo.koy('ses', sesDuzey.v); depo.koy('kis', sesDuzey.kis); }
$('#sesCubuk').addEventListener('input', o => { const v = o.target.value / 100; sesDuzey.kis = v === 0; if (v) sesDuzey.v = v; sesUygula(); }); $('#sesAc').addEventListener('click', () => { sesDuzey.kis = !sesDuzey.kis; if (!sesDuzey.kis && !sesDuzey.v) sesDuzey.v = .8; sesUygula(); });
sesUygula();

/* Tam ekran: üst menü ve panel gizlenir, tarayıcı izin veriyorsa ekranın tamamı kullanılır (iPhone'da yalnız sayfa kaplanır) */
const tamEkran = {
  acik:false, eleman:() => document.fullscreenElement || document.webkitFullscreenElement,
  yaz() { const b = $('#tamBtn'); document.body.classList.toggle('tam', this.acik); if (!this.acik) this.arac(false); b.setAttribute('aria-pressed', this.acik); b.setAttribute('aria-label', this.acik ? 'Tam ekrandan çık' : 'Tam ekran'); b.querySelector('span').innerHTML = this.acik ? '<i>Tam ekrandan çık</i><em>Çık</em>' : '<i>Tam ekran</i>'; b.querySelector('path').setAttribute('d', this.acik ? 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5' : 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5'); },
  arac(v) { document.body.classList.toggle('arac', v); $('#panelBtn').setAttribute('aria-pressed', v); $('#panelBtn').textContent = v ? 'Araçları kapat' : 'Araçları aç'; },
  gir() { this.acik = true; this.yaz(); const e = document.documentElement; try { (e.requestFullscreen || e.webkitRequestFullscreen)?.call(e)?.catch?.(() => {}); } catch { /* izin yoksa sayfa içinde kaplar */ } },
  cik() { this.acik = false; this.yaz(); if (this.eleman()) try { (document.exitFullscreen || document.webkitExitFullscreen).call(document)?.catch?.(() => {}); } catch { /* zaten kapalı */ } } };
$('#tamBtn').addEventListener('click', () => tamEkran.acik ? tamEkran.cik() : tamEkran.gir()); $('#panelBtn').addEventListener('click', () => tamEkran.arac(!document.body.classList.contains('arac')));
for (const o of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(o, () => { const v = !!tamEkran.eleman(); if (v !== tamEkran.acik) { tamEkran.acik = v; tamEkran.yaz(); } });
addEventListener('keydown', o => { if (o.key === 'Escape' && tamEkran.acik && !tamEkran.eleman() && !document.querySelector('dialog[open]')) tamEkran.cik(); }); tamEkran.yaz();
