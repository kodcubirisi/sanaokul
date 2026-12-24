/* Kodla okulu yönet: bloklar ve yazılı komutlar aynı programın iki görünüşüdür */
const KOMUT = {
  isik_yak:{ ad:'ışıkları yak', y:'ışık_yak()', s:'isik' }, isik_sondur:{ ad:'ışıkları söndür', y:'ışık_söndür()', s:'isik' },
  bayrak_cek:{ ad:'bayrağı göndere çek', y:'bayrak_çek()', s:'isik' }, bayrak_indir:{ ad:'bayrağı indir', y:'bayrak_indir()', s:'isik' },
  ileri:{ ad:'ileri git', n:1, birim:'adım', y:'ileri', s:'hareket' }, saga:{ ad:'sağa dön', y:'sağa_dön()', s:'hareket' }, sola:{ ad:'sola dön', y:'sola_dön()', s:'hareket' }, bekle:{ ad:'bekle', n:1, birim:'saniye', y:'bekle', s:'hareket' },
  tekrar:{ ad:'tekrarla', n:4, birim:'kez', s:'dongu', ic:true }, kapiya:{ ad:'kapıya varana kadar', s:'dongu', ic:true }, eger:{ ad:'eğer', s:'kosul', ic:true, sart:'engel' } };
const SART = { engel:'önümde engel var', gece:'hava karanlık', gunduz:'hava aydınlık' }, SARTY = { engel:'engel_var', gece:'gece', gunduz:'gündüz' };
const YON = [[0, 1], [1, 0], [0, -1], [-1, 0]];                    // 0: yola doğru, 1: sağa, 2: arkaya, 3: sola
const GOREV = [
  { ad:'Işıkları yak', y:'Hava karardı. Okulun ışıklarını yak.', zaman:'gece', bas:[30, 16, 3], isik:false, bayrak:1, tamam:d => d.isik === true, en:1, kam:{ a:16, e:16, r:80, h:[2, 8, 0] } },
  { ad:'Bayrak töreni', y:'Hafta başı töreni. Bayrağı göndere çek.', zaman:'gunduz', bas:[28, 14, 3], bayrak:0, tamam:d => d.bayrak === 1, en:1, kam:{ a:24, e:12, r:30, h:[22.6, 5.5, 6.2] } },
  { ad:'Kapıya git', y:'Robotu ana girişin merdivenine götür. Hedef 10 adım ileride.', zaman:'gunduz', bas:[30, 16, 3], hedef:[[10, 16]], bayrak:1, en:1, kam:{ a:14, e:40, r:44, h:[20, 0, 12] } },
  { ad:'Yan bahçeden kapıya', y:'Robot yan bahçede. Kapıya gitmek için bir yerde dönmesi gerek.', zaman:'gunduz', bas:[34, -4, 0], hedef:[[10, 16]], bayrak:1, en:3, kam:{ a:32, e:44, r:58, h:[24, 0, 6] } },
  { ad:'Bahçede kare çiz', y:'Dört yeşil noktanın hepsine uğra. İpucu: aynı şeyi 4 kez yazma, tekrarla.', zaman:'gunduz', bas:[34, -4, 0], hedef:[[34, 4], [42, 4], [42, -4], [34, -4]], hepsi:true, bayrak:1, en:3, kam:{ a:20, e:50, r:44, h:[36, 0, 1] } },
  { ad:'Engelli yol', y:'Yolda koniler var ve yerleri her seferinde değişiyor. Kapıya varana kadar engelleri dolaş.', zaman:'gunduz', bas:[30, 16, 3], hedef:[[10, 16]], rast:true, bayrak:1, en:10, kam:{ a:10, e:46, r:42, h:[20, 0, 13] } },
  { ad:'Serbest', y:'Görev yok. Dene, tören hazırla, klibini çek.', zaman:'gunduz', bas:[30, 16, 3], bayrak:0, en:99, kam:{ a:26, e:26, r:70, h:[14, 5, 6] } } ];
const icinde = (x, z) => x >= 8 && x <= 48 && z >= 12 && z <= 18 || x >= 28 && x <= 48 && z >= -14 && z <= 18;
const SABIT = [[42, 18], [44, 18], [46, 18], [48, 18]];

BOLUMLER.kodla = { ad:'Kodla', g:depo.al('kodGorev', 0), prog:[], kap:null, yazi:false, calis:null, bitti:depo.al('kodBitti', []),
  gir() { this.z0 = S.zaman; this.gorevAc(this.g); }, cik() { this.oku(); this.dur(); this.sakla(); sayi.by = 1; degis({ isik:null, zaman:this.z0 }); },
  sakla() { depo.koy('kod' + this.g, this.prog); depo.koy('kodGorev', this.g); },
  gorevAc(i) { this.dur(); this.g = i; this.prog = depo.al('kod' + i, []); this.kap = this.prog; this.sahneKur(); git(GOREV[i].kam); this.ciz(); },
  sahneKur() {
    const g = GOREV[this.g]; let e = []; if (g.rast) { const x = [26, 22, 18, 14]; x.splice(Math.floor(Math.random() * 4), 1); if (Math.random() < .5) x.splice(Math.floor(Math.random() * 3), 1); e = x.map(q => [q, 16]); }
    this.d = { x:g.bas[0], z:g.bas[1], y:g.bas[2], bayrak:g.bayrak, isik:g.isik ?? null, ugra:[] }; sayi.rx = this.d.x; sayi.rz = this.d.z; sayi.ra = this.d.y * 90; sayi.by = g.bayrak; sayi.tt = 0;
    degis({ mod:'normal', rota:null, vurgu:null, robot:true, zaman:g.zaman, engel:e, hedefK:g.hedef || null, isik:g.isik ?? null });
  },
  engelMi(x, z) { return !icinde(x, z) || [...S.engel, ...SABIT].some(e => e[0] === x && e[1] === z); },
  say(l) { return l.reduce((t, b) => t + 1 + (b.ic ? this.say(b.ic) : 0) + (b.yok ? this.say(b.yok) : 0), 0); },
  ciz() {
    const g = GOREV[this.g]; $('#panel').innerHTML = `<h2>Kodla okulu yönet</h2>
      <label class="alan">Görev<select id="gorev">${GOREV.map((q, i) => `<option value="${i}"${i === this.g ? ' selected' : ''}>${i + 1}. ${q.ad}${this.bitti[i] ? ' (tamam)' : ''}</option>`).join('')}</select></label><p>${g.y}</p>
      <div class="sira" id="gorunus"><button data-y="0" aria-pressed="${!this.yazi}">Bloklar</button><button data-y="1" aria-pressed="${this.yazi}">Yazılı komut</button></div>
      <div id="kodAlan"></div><p id="kodHata" class="hata" role="alert" hidden></p>
      <div class="sira"><button class="ana" id="kBas">Çalıştır</button><button id="kSifir">Baştan</button><button id="kTemiz">Kodu sil</button></div>`;
    $('#gorev').onchange = o => { if (this.oku()) { this.sakla(); this.gorevAc(+o.target.value); } else o.target.value = this.g; };
    $('#gorunus').onclick = o => { const y = o.target.dataset.y; if (y == null || !this.oku()) return; this.yazi = y === '1'; this.ciz(); };
    $('#kBas').onclick = () => { if (this.calis) this.dur(); else if (this.oku()) { this.sakla(); this.baslat(); } dokundu(); }; $('#kSifir').onclick = () => { this.dur(); this.sahneKur(); };
    $('#kTemiz').onclick = () => { this.dur(); this.prog = []; this.kap = this.prog; this.sakla(); this.kodCiz(); }; this.kodCiz();
  },
  hata(y) { const h = $('#kodHata'); if (h) { h.hidden = !y; h.textContent = y || ''; } },
  oku() { if (!this.yazi || !$('#kodYazi')) return true; try { this.prog = this.coz($('#kodYazi').value); this.kap = this.prog; this.hata(''); return true; } catch (h) { this.hata(h.message); return false; } },
  kodCiz() {
    this.hata(''); const a = $('#kodAlan'); if (!a) return;
    if (this.yazi) { a.innerHTML = `<textarea id="kodYazi" spellcheck="false" autocapitalize="off" aria-label="Komutlar"></textarea><p class="kucuk">Komutlar: ışık_yak() ışık_söndür() bayrak_çek() bayrak_indir() ileri(3) sağa_dön() sola_dön() bekle(1)<br>Kalıplar: “tekrar 4:”, “kapıya_varana_kadar:”, “eğer engel_var:”, “değilse:”. İçine girenleri 4 boşluk içeriden yaz.</p>`; $('#kodYazi').value = this.yaz(this.prog); $('#kodYazi').onkeydown = o => { if (o.key === 'Tab') { o.preventDefault(); o.target.setRangeText('    ', o.target.selectionStart, o.target.selectionEnd, 'end'); } }; return; }
    a.innerHTML = `<div class="palet" id="palet">${Object.entries(KOMUT).map(([k, q]) => `<button class="b-${q.s}" data-k="${k}">${q.ad}</button>`).join('')}</div><p class="kucuk" style="margin:10px 0 6px">Bloğa dokununca program sonuna eklenir. Bir kalıbın içine eklemek için önce beyaz kutusuna dokun.</p><div id="program"></div>`;
    $('#palet').onclick = o => { const k = o.target.dataset.k; if (!k) return; const q = KOMUT[k], b = { k }; if (q.n) b.n = q.n; if (q.ic) b.ic = []; if (q.sart) { b.sart = q.sart; b.yok = []; } this.kap.push(b); if (q.ic) this.kap = b.ic; this.sakla(); this.blokCiz(); };
    this.blokCiz();
  },
  blokCiz() {
    const p = $('#program'); if (!p) return; p.innerHTML = '';
    const ikon = d => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
    const liste = (l, kutu, bosYazi) => {
      if (this.kap === l) kutu.classList.add('secili'); if (!l.length) { const b = document.createElement('button'); b.className = 'bos'; b.textContent = bosYazi; kutu.append(b); }
      kutu.onclick = o => { if (o.target === kutu || o.target.classList.contains('bos')) { o.stopPropagation(); this.kap = l; this.blokCiz(); } };
      l.forEach((b, i) => {
        const q = KOMUT[b.k], e = document.createElement('div'); e.className = `blok b-${q.s}`; b.el = e; const bas = document.createElement('div'); bas.className = 'bas';
        bas.innerHTML = `<span>${q.ad}</span>` + (q.n ? `<input type="number" min="1" max="40" value="${b.n}" aria-label="${q.ad}, ${q.birim}">${q.birim}` : '') + (q.sart ? `<select aria-label="Koşul">${Object.entries(SART).map(([k, a]) => `<option value="${k}"${k === b.sart ? ' selected' : ''}>${a}</option>`).join('')}</select>` : '') + `<button data-i="u" aria-label="Yukarı taşı">${ikon('M5 15l7-7 7 7')}</button><button data-i="a" aria-label="Aşağı taşı">${ikon('M5 9l7 7 7-7')}</button><button data-i="s" aria-label="Sil">${ikon('M6 6l12 12M18 6L6 18')}</button>`;
        bas.oninput = o => { if (o.target.tagName === 'SELECT') b.sart = o.target.value; else b.n = sik(Math.round(+o.target.value) || 1, 1, 40); this.sakla(); };
        bas.onclick = o => { const t = o.target.closest('button')?.dataset.i; if (!t) return; if (t === 's') { l.splice(i, 1); this.kap = l; } else { const j = i + (t === 'u' ? -1 : 1); if (j < 0 || j >= l.length) return; [l[i], l[j]] = [l[j], l[i]]; } this.sakla(); this.blokCiz(); };
        e.append(bas); if (b.ic) { const k = document.createElement('div'); k.className = 'govde'; liste(b.ic, k, 'Buraya dokun, sonra blok ekle'); e.append(k); }
        if (b.yok) { e.append('değilse'); const k = document.createElement('div'); k.className = 'govde'; liste(b.yok, k, 'Değilse ne olsun? (boş kalabilir)'); e.append(k); } kutu.append(e);
      });
    };
    liste(this.prog, p, 'Programın boş. Yukarıdan bir blok seç.');
  },
  yaz(l, g = '') { return l.map(b => { const q = KOMUT[b.k], ic = g + '    ', bos = l2 => l2.length ? this.yaz(l2, ic) : ic + 'bekle(1)\n';
    if (b.k === 'tekrar') return `${g}tekrar ${b.n}:\n${bos(b.ic)}`; if (b.k === 'kapiya') return `${g}kapıya_varana_kadar:\n${bos(b.ic)}`; if (b.k === 'eger') return `${g}eğer ${SARTY[b.sart]}:\n${bos(b.ic)}${b.yok.length ? `${g}değilse:\n${this.yaz(b.yok, ic)}` : ''}`; return `${g}${q.n ? `${q.y}(${b.n})` : q.y}\n`; }).join(''); },
  coz(yazi) {
    const duz = s => s.toLocaleLowerCase('tr').replace(/[ışğüöç]/g, c => ({ ı:'i', ş:'s', ğ:'g', ü:'u', ö:'o', ç:'c' })[c]).replace(/i̇/g, 'i'), KISA = { 'isik_yak':'isik_yak', 'isik_sondur':'isik_sondur', 'bayrak_cek':'bayrak_cek', 'bayrak_indir':'bayrak_indir', 'saga_don':'saga', 'sola_don':'sola', 'ileri':'ileri', 'bekle':'bekle' };
    const kok = [], y = [{ g:-1, l:kok }]; let ac = null;
    yazi.split('\n').forEach((ham, i) => {
      const s = duz(ham.replace(/#.*/, '').replace(/\t/g, '    ')), t = s.trim(); if (!t) return; const g = s.length - s.trimStart().length, H = m => { throw Error(`${i + 1}. satır: ${m}`); };
      if (ac) { if (g <= ac.g) H('Üstteki satır “:” ile bitiyor, bu satırı 4 boşluk içeriden başlat.'); y.push({ g:ac.g, l:ac.l, ig:g }); ac = null; } else { while (y.length > 1 && g <= y.at(-1).g) y.pop(); }
      const u = y.at(-1); u.ig ??= g; if (g !== u.ig) H('Satır başındaki boşluklar üstteki satırlarla aynı değil.');
      let m; if (m = /^tekrar(?:la)?\s*\(?\s*(\d+)\s*\)?\s*(:?)$/.exec(t)) { if (!m[2]) H('Sonuna “:” koymalısın.'); const b = { k:'tekrar', n:sik(+m[1], 1, 40), ic:[] }; u.l.push(b); ac = { g, l:b.ic }; }
      else if (m = /^kapiya_varana_kadar\s*(:?)$/.exec(t)) { if (!m[1]) H('Sonuna “:” koymalısın.'); const b = { k:'kapiya', ic:[] }; u.l.push(b); ac = { g, l:b.ic }; }
      else if (m = /^eger\s+(\w+)\s*(?:\(\))?\s*(:?)$/.exec(t)) { const c = { engel_var:'engel', gece:'gece', gunduz:'gunduz' }[m[1]]; if (!c) H(`“${m[1]}” diye bir koşul yok. engel_var, gece ya da gündüz yaz.`); if (!m[2]) H('Sonuna “:” koymalısın.'); const b = { k:'eger', sart:c, ic:[], yok:[] }; u.l.push(b); ac = { g, l:b.ic }; }
      else if (/^degilse\s*:?$/.test(t)) { const b = u.l.at(-1); if (b?.k !== 'eger') H('“değilse” için üstünde aynı hizada bir “eğer” olmalı.'); if (!t.endsWith(':')) H('Sonuna “:” koymalısın.'); ac = { g, l:b.yok }; }
      else if (m = /^(\w+)\s*\(\s*(\d*)\s*\)$/.exec(t)) { const k = KISA[m[1]]; if (!k) H(`“${ham.trim()}” komutunu tanımıyorum.`); const b = { k }; if (KOMUT[k].n) { if (!m[2]) H('Parantez içine bir sayı yaz. Örnek: ileri(3)'); b.n = sik(+m[2], 1, 40); } u.l.push(b); }
      else H(KISA[t] ? 'Komutun sonuna parantez koy.' : `“${ham.trim()}” komutunu tanımıyorum.`);
    }); if (ac) throw Error('Son satır “:” ile bitiyor ama içine bir şey yazılmamış.'); return kok;
  },
  baslat() { if (!this.prog.length) return this.hata('Önce programa bir komut ekle.'); this.hata(''); this.sahneKur(); this.adim = 0; this.calis = this.yurut(this.prog); this.hamle = null; $('#kBas').textContent = 'Durdur'; },
  dur() { this.calis = null; this.hamle = null; document.querySelectorAll('.calisan').forEach(e => e.classList.remove('calisan')); if ($('#kBas')) $('#kBas').textContent = 'Çalıştır'; },
  vardi() { const h = (GOREV[this.g].hedef || [[10, 16]])[0]; return this.d.x === h[0] && this.d.z === h[1]; },
  *yurut(l) {
    const d = this.d; for (const b of l) {
      if (++this.adim > 600) throw Error('Program çok uzun sürdü. Sonsuz döngü olabilir.'); document.querySelectorAll('.calisan').forEach(e => e.classList.remove('calisan')); b.el?.classList?.add('calisan');
      if (b.k === 'tekrar') for (let i = 0; i < b.n; i++) yield* this.yurut(b.ic);
      else if (b.k === 'kapiya') { let n = 0; while (!this.vardi()) { if (++n > 120) throw Error('Robot kapıya varamadı. Döngünün içini kontrol et.'); yield { s:.05 }; yield* this.yurut(b.ic); } }
      else if (b.k === 'eger') { yield { s:.15 }; const [a, c] = YON[d.y], e = this.engelMi(d.x + a * 2, d.z + c * 2); yield* this.yurut({ engel:e, gece:S.zaman === 'gece', gunduz:S.zaman !== 'gece' }[b.sart] ? b.ic : b.yok); }
      else if (b.k === 'ileri') for (let i = 0; i < b.n; i++) { const [a, c] = YON[d.y], x = d.x + a * 2, z = d.z + c * 2; if (this.engelMi(x, z)) throw Error('Robot bir engele çarptı! Yönünü ya da adım sayısını değiştir.'); d.x = x; d.z = z; yield { s:.32, k:{ rx:x, rz:z } }; (GOREV[this.g].hedef || []).forEach((h, j) => { if (h[0] === x && h[1] === z && !d.ugra.includes(j)) d.ugra.push(j); }); if (this.kapida(l) && this.vardi()) return; }
      else if (b.k === 'saga' || b.k === 'sola') { const s = b.k === 'saga' ? -1 : 1; d.y = (d.y + s + 4) % 4; yield { s:.36, k:{ ra:sayi.ra + s * 90 } }; }
      else if (b.k === 'bekle') yield { s:b.n }; else if (b.k.startsWith('isik')) { d.isik = b.k === 'isik_yak'; degis({ isik:d.isik }); yield { s:.8 }; }
      else { d.bayrak = b.k === 'bayrak_cek' ? 1 : 0; yield { s:Math.abs(d.bayrak - sayi.by) * 4 + .2, k:{ by:d.bayrak } }; }
    }
  },
  kapida() { return this.prog.some(function ara(b) { return b.k === 'kapiya' || (b.ic || []).some(ara) || (b.yok || []).some(ara); }); },
  kare(dt) {
    if (!this.calis) return;
    try { if (!this.hamle) { const a = this.calis.next(); if (a.done) return this.son(); this.hamle = { ...a.value, t:0, b:{ ...sayi } }; }
      const h = this.hamle; h.t += dt; const o = Math.min(1, h.t / Math.max(.01, h.s)); for (const k in h.k || {}) sayi[k] = h.b[k] + (h.k[k] - h.b[k]) * o; if (o >= 1) this.hamle = null;
    } catch (h) { this.dur(); this.hata(h.message); }
  },
  son() {
    this.dur(); const g = GOREV[this.g], ok = g.tamam ? g.tamam(this.d) : g.hepsi ? this.d.ugra.length === g.hedef.length : g.hedef ? this.vardi() : null; if (ok === null) return mesaj('Program bitti.');
    if (!ok) return this.hata(g.hepsi ? `${g.hedef.length} noktadan ${this.d.ugra.length} tanesine uğradın.` : 'Program bitti ama görev tamamlanmadı. Bir daha dene.');
    this.bitti[this.g] = true; depo.koy('kodBitti', this.bitti); const n = this.say(this.prog), s = this.g < GOREV.length - 1; const o = $('#gorev').options[this.g]; o.textContent = `${this.g + 1}. ${g.ad} (tamam)`;
    mesaj(n <= g.en ? `Görev tamam, hem de en kısa yoldan: ${n} blok!` : `Görev tamam! ${n} blok kullandın, ${g.en} blokla da olur.`, s ? 'Sonraki görev' : null, () => { this.sakla(); this.gorevAc(this.g + 1); });
  } };
