/* Okul turu ve tatbikat bölümleri */
const yolDizi = p => p.map(q => [+q.x.toFixed(2), +q.y.toFixed(2), +q.z.toFixed(2)]);
const planNotu = () => '<p class="kucuk">Yerler okulun yangın tahliye planından alındı. Planda derslik adı yazmıyor; “Planı düzenle” ile sınıf adlarını (5-A gibi) yazın.</p>';
const katSira = () => [4, 3, 2, 1, 0, 5];
const KAT_ACI = { a:10, e:60, r:62, h:[-1, 9, 0] };
const katAci = k => ({ ...KAT_ACI, h:[-1, KATY[k], 0] });
const kucult = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/[’'\s-]/g, '');

BOLUMLER.tur = { ad:'Okul turu', aranan:'', yuru:false, duzen:false,
  gir() { this.duzen = false; degis({ mod:'kat', kat:S.kat, rota:null, vurgu:null, robot:false, engel:[], hedefK:null, isik:null }); sayi.by = 1; this.ciz(); git(katAci(S.kat)); },
  cik() { this.yuru = false; },
  ciz() {
    const p = $('#panel'); if (this.duzen) return this.duzenCiz(p);
    p.innerHTML = `<h2>Okul turu</h2><button class="ana" id="veliAc">Yeni veli turunu aç</button><p class="kucuk">Velileri okulun önünden 5. sınıfa kadar sesle gezdirir.</p>${planNotu()}
      <label class="alan">Nereye gitmek istiyorsun?<input type="text" id="ara" placeholder="Sınıf, kantin, müdür odası…" autocomplete="off"></label>
      <div class="liste" id="bulunan"></div>
      <h3>Katlar</h3><div class="liste" id="katlar"></div><label><input type="checkbox" id="okGoster"${S.ok ? ' checked' : ''}> Tahliye oklarını göster</label><p class="kucuk" id="okNot"></p><div class="liste" id="odaListe"></div>
      <button id="planDuzen">Planı düzenle</button>`;
    $('#ara').value = this.aranan;
    $('#ara').addEventListener('input', o => { this.aranan = o.target.value; this.bul(); });
    $('#katlar').addEventListener('click', o => { const b = o.target.closest('button'); if (b) this.katSec(+b.dataset.k); });
    for (const q of ['#bulunan', '#odaListe']) $(q).addEventListener('click', o => { const b = o.target.closest('button'); if (b) this.odaSec(ODALAR.find(x => x.id === b.dataset.o)); });
    $('#veliAc').addEventListener('click', () => bolumAc('veli')); $('#planDuzen').addEventListener('click', () => { this.duzen = true; this.ciz(); });
    $('#okGoster').addEventListener('change', o => { degis({ ok:o.target.checked }); this.katCiz(); dokundu(); });
    this.bul(); this.katCiz();
  },
  satir:o => `<button data-o="${o.id}" aria-pressed="${o.id === S.vurgu}"><i style="background:${ODA_RENK(o.ad)}"></i>${kac(o.ad)}<small>${kac(plan.katlar[o.kat].ad)}</small></button>`,
  bul() { const a = kucult(this.aranan); $('#bulunan').innerHTML = a ? ODALAR.filter(o => kucult(o.ad).includes(a)).slice(0, 6).map(this.satir).join('') || '<p class="kucuk">Bu adda bir yer yok.</p>' : ''; },
  katCiz() {
    $('#katlar').innerHTML = katSira().map(i => [plan.katlar[i], i]).map(([k, i]) => `<button data-k="${i}" aria-pressed="${i === S.kat && S.mod === 'kat'}">${kac(k.ad)}<small>${ODALAR.filter(o => o.kat === i).length} yer</small></button>`).join('');
    $('#okNot').innerHTML = !S.ok ? '' : ODALAR.some(o => o.kat === S.kat && o.yol) ? '<b style="color:#e02424">Kırmızı</b>: sol yangın merdiveni. <b style="color:#2f7d22">Yeşil</b>: sağ yangın merdiveni.' : 'Tahliye planında bu kat için ok çizilmemiş.';
    $('#odaListe').innerHTML = '<p class="kucuk">Bu kattaki yerler. Birine dokununca giriş kapısından oraya yürünür.</p>' + ODALAR.filter(o => o.kat === S.kat).map(this.satir).join('');
  },
  katSec(k) { this.yuru = false; degis({ mod:'kat', kat:k, rota:null, vurgu:null }); this.katCiz(); git(katAci(k)); dokundu(); },
  odaSec(o) {
    if (bolum !== 'tur') return; const y = yolBul(o, { kapi:'ana', merdiven:o.kat === 4 ? 'oto' : 'orta', alan:null }).reverse();
    sayi.tt = 0; degis({ mod:'xray', kat:o.kat, vurgu:o.id, rota:{ tur:'tur', ad:`${o.ad}: ${plan.katlar[o.kat].ad}`, gruplar:[{ yol:yolDizi(y) }] } });
    this.oda = o; this.yuru = true; this.katCiz(); this.bul(); git({ a:30, e:24, r:74, h:[4, 8, 0] }); dokundu();
  },
  kare(dt) {
    if (!this.yuru) return; sayi.tt += dt * 1.15;
    if (sayi.tt >= hesap.sure - 2.4) { this.yuru = false; degis({ mod:'kat' }); const o = this.oda; git({ a:18, e:50, r:34, h:[(o.x0 + o.x1) / 2, KATY[o.kat], 1], sabit:true }); }
  },
  duzenCiz(p) {
    p.innerHTML = `<h2>Planı düzenle</h2><p class="kucuk">Sınıf adlarını yazın. Sıra, tahliye planındaki gibidir: önce ön cephe, sonra arka cephe. Yazdıklarınız bu tarayıcıda saklanır.</p>
      <div class="sira"><button class="ana" id="planTamam">Bitti</button><button id="planKaydet">plan.js olarak kaydet</button></div>
      ${katSira().map(i => `<fieldset class="kat"><h3>${kac(plan.katlar[i].ad)}</h3><div class="ikili">${plan.katlar[i].odalar.map((o, n) => o.acik ? '' : `<input type="text" id="p-${i}-${n}" aria-label="${kac(plan.katlar[i].ad)} ${n + 1}. yer" value="${kac(o.ad)}" maxlength="28">`).join('')}</div></fieldset>`).join('')}
      <p class="kucuk">Öğrencilerin de bu adları görmesi için indirdiğiniz plan.js dosyasını GitHub’daki js klasörüne yükleyin.</p><button id="planSifir">Tahliye planındaki adlara dön</button>`;
    p.oninput = o => { const m = /^p-(\d)-(\d+)$/.exec(o.target.id); if (!m) return; plan.katlar[m[1]].odalar[m[2]].ad = o.target.value; depo.koy('plan', plan); };
    $('#planTamam').onclick = () => { p.oninput = null; this.duzen = false; icYenile(); this.ciz(); };
    $('#planKaydet').onclick = () => dosyaVer(new Blob([`/* Okul planı */\nconst PLAN_ORNEK = ${JSON.stringify(plan, null, 1)};\nconst MERDIVEN_AD = ${JSON.stringify(MERDIVEN_AD)}, YOL_RENK = ${JSON.stringify(YOL_RENK)};\n`], { type:'text/javascript' }), 'plan.js');
    let emin = false; $('#planSifir').onclick = o => { if (!emin) { emin = true; o.target.textContent = 'Yazdıklarınız silinecek. Emin misiniz?'; return; } plan = structuredClone(PLAN_ORNEK); depo.koy('plan', plan); icYenile(); this.duzenCiz(p); };
  } };

BOLUMLER.tatbikat = { ad:'Tatbikat', olay:'deprem', kim:'hepsi', merdiven:'oto', kapali:'', alan:'saha', oynuyor:false,
  gir() { degis({ mod:'xray', rota:null, vurgu:null, robot:false, engel:[], hedefK:null, isik:null }); sayi.by = 1; git({ a:36, e:28, r:88, h:[8, 6, 2] }); this.ciz(); this.kur(); },
  cik() { this.oynuyor = false; },
  siniflar:() => ODALAR.filter(o => DERSLIK(o.ad)),
  ciz() {
    const s = (id, l, d) => `<select id="${id}">${l.map(([k, a]) => `<option value="${kac(k)}"${k === d ? ' selected' : ''}>${kac(a)}</option>`).join('')}</select>`;
    $('#panel').innerHTML = `<h2>Deprem ve yangın tatbikatı</h2>
      <p class="not">Yollar okulun yangın tahliye planından alındı. <b style="color:#c01818">Kırmızı</b> yol sol, <b style="color:#2f7d22">yeşil</b> yol sağ yangın merdivenine gider. Planda oku olmayan yerler en yakın yangın merdivenine yönlendirildi. Toplanma alanı planda yazmıyor, aşağıdan seçin.</p>
      <div class="sira" id="olay"><button data-o="deprem">Deprem</button><button data-o="yangin">Yangın</button></div>
      <label class="alan">Kim çıkıyor?${s('kim', [['hepsi', 'Bütün okul'], ...this.siniflar().map(o => [o.id, `${o.ad} (${plan.katlar[o.kat].ad})`])], this.kim)}</label>
      <div class="ikili"><label class="alan">Merdiven${s('mrd', [['oto', 'Plandaki yol'], ['sag', 'Sol yangın merdiveni'], ['sol', 'Sağ yangın merdiveni'], ['orta', 'Orta merdiven']], this.merdiven)}</label>
      <label class="alan">Toplanma alanı${s('top', Object.entries(ALAN).map(([k, a]) => [k, a.ad]), this.alan)}</label></div>
      <label class="alan" id="kapaliAlan">Dumanlı merdiven${s('kpl', [['', 'Yok'], ['sag', 'Sol yangın merdiveni'], ['sol', 'Sağ yangın merdiveni'], ['orta', 'Orta merdiven']], this.kapali)}</label>
      <div class="sira"><button class="ana" id="tBas">Başlat</button><button id="tBastan">Baştan</button></div>
      <label class="alan">Tatbikatın akışı<input type="range" id="tSure" min="0" max="100" step="0.1" value="0"></label>
      <ol class="evre" id="evreler"></ol>
      <button id="tCek">Tatbikat klibini otomatik çek</button><button id="yolKaydet">Bu yolu sınıfın yolu olarak kaydet</button><p class="kucuk">Canlandırma hızlandırılmıştır, gerçek tahliye süresini göstermez.</p>`;
    $('#olay').onclick = o => { if (o.target.dataset.o) { this.olay = o.target.dataset.o; this.kur(); } };
    $('#kim').onchange = o => { this.kim = o.target.value; const y = this.kayitli(); if (y) { this.merdiven = $('#mrd').value = y.merdiven; this.alan = $('#top').value = y.alan; } this.kur(); };
    $('#mrd').onchange = o => { this.merdiven = o.target.value; this.kur(); }; $('#top').onchange = o => { this.alan = o.target.value; this.kur(); }; $('#kpl').onchange = o => { this.kapali = o.target.value; this.kur(); };
    $('#tBas').onclick = () => { if (sayi.tt >= hesap.sure) sayi.tt = 0; this.oynuyor = !this.oynuyor; this.durumYaz(); dokundu(); };
    $('#tBastan').onclick = () => { sayi.tt = 0; this.oynuyor = true; this.durumYaz(); };
    $('#tSure').oninput = o => { this.oynuyor = false; sayi.tt = o.target.value / 100 * hesap.sure; this.durumYaz(); };
    $('#tCek').onclick = () => { this.oynuyor = false; this.durumYaz(); BOLUMLER.film.hazirCekim('tatbikat', this.olay === 'yangin' ? 'Yangın tatbikatı' : 'Deprem tatbikatı'); };
    $('#yolKaydet').onclick = () => { const o = ODALAR.find(q => q.id === this.kim); plan.yollar[o.id] = { merdiven:this.merdiven, alan:this.alan }; mesaj(depo.koy('plan', plan) ? `${o.ad} için yol kaydedildi. “Bütün okul” seçilince de kullanılır.` : 'Tarayıcı kaydetmeye izin vermedi.'); };
  },
  kayitli() { const o = ODALAR.find(q => q.id === this.kim); return o && plan.yollar[o.id]; },
  kur() {
    const y = this.olay === 'yangin', kapali = y && this.kapali || null, hepsi = this.kim === 'hepsi'; let l = hepsi ? this.siniflar() : ODALAR.filter(o => o.id === this.kim); if (!l.length) l = ODALAR.slice(6, 7);
    this.oynuyor = false; sayi.tt = 0; const sira = {};
    const gr = l.map(o => { const q = hepsi && plan.yollar[o.id] || { merdiven:this.merdiven, alan:this.alan }, t = o.kat ? (q.merdiven === 'oto' ? yakinMerdiven(o) : q.merdiven) : 'zemin'; sira[t] = (sira[t] ?? -1) + 1; return { yol:yolDizi(yolBul(o, { ...q, kapali })), renk:kapali === t ? YOL_RENK.orta : YOL_RENK[t] || '#7a4fa3', gec:hepsi ? sira[t] * 1.9 : 0 }; });
    degis({ rota:{ tur:this.olay, alan:this.alan, kapali, gruplar:gr }, vurgu:hepsi ? null : l[0].id, kat:l[0].kat });
    document.querySelectorAll('#olay button').forEach(b => b.setAttribute('aria-pressed', b.dataset.o === this.olay)); $('#kapaliAlan').hidden = !y; $('#yolKaydet').hidden = hepsi;
    $('#evreler').innerHTML = (y ? ['Alarm çalınca sakin ol, sıraya gir', 'Merdivenden in, asansöre binme, dumana girme', 'Toplanma alanında yoklamayı bekle'] : ['Çök, kapan, tutun', 'Sarsıntı bitince anonsu bekle', 'Tek sıra hâlinde öğretmenini izle', 'Toplanma alanında yoklamayı bekle']).map(q => `<li>${q}</li>`).join(''); this.durumYaz();
  },
  durumYaz() { const e = $('#evreler'); if (!e) return; $('#tBas').textContent = this.oynuyor ? 'Durdur' : sayi.tt > 0 && sayi.tt < hesap.sure ? 'Devam et' : 'Başlat'; if (document.activeElement !== $('#tSure') || this.oynuyor) $('#tSure').value = sayi.tt / hesap.sure * 100;
    const m = evre(S.rota, sayi.tt), son = m.startsWith('Toplanma'), i = this.olay === 'yangin' ? (sayi.tt < 3.5 ? 0 : son ? 2 : 1) : sayi.tt < 7.5 ? 0 : sayi.tt < 9.5 ? 1 : son ? 3 : 2; [...e.children].forEach((q, k) => q.classList.toggle('simdi', k === i)); },
  kare(dt) { if (!this.oynuyor) return; sayi.tt = Math.min(hesap.sure, sayi.tt + dt); if (sayi.tt >= hesap.sure) this.oynuyor = false; this.durumYaz(); } };

/* Dosyayı cihaza verme: Claude içinde izinli kaydetme, GitHub'da normal indirme */
async function dosyaVer(blob, ad) {
  if (window.claude?.use) {
    const d = await window.claude.use('downloads'); if (!d) { mesaj('Bu görünümde dosya kaydedilemiyor. Sayfayı bilgisayarda ya da GitHub’dan açın.'); return false; }
    try { await d.save({ filename:/\.js$/.test(ad) ? ad.replace('.js', '.js.txt') : ad, data:blob }); mesaj(`${ad} kaydedildi.${/\.js$/.test(ad) ? ' Yüklemeden önce adını ${ad} yapın.' : ''}`); return true; }
    catch (h) { mesaj(h.code === 'declined' ? 'Kaydetmekten vazgeçildi.' : h.code === 'rate_limited' ? 'Biraz bekleyip yeniden deneyin.' : 'Dosya burada kaydedilemedi. Sayfayı GitHub’dan açıp deneyin.'); return false; }
  }
  const a = Object.assign(document.createElement('a'), { href:URL.createObjectURL(blob), download:ad }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); mesaj(`${ad} indirildi.`); return true;
}
