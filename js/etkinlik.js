/* Etkinlik bölümü: öğrenci sergisi ve dolu konferans salonu.
   Salonun durumu S.salon'dadır: n doluluk yüzdesi, kim konuşmacı, yer konuşmacının yeri, slayt perdedeki görüntü, alkis alkışın başladığı an (sayi.ct). Klipler bu yüzden aynısını yeniden çizer. */
const SALON_DOLU = { n:90, kim:4, yer:'kursu', slayt:null, alkis:null }, KONUSAN = { 4:'Öğretmen (erkek)', 5:'Öğretmen (kadın)', 6:'Öğrenci (kız)', 7:'Öğrenci (erkek)' }, KYER = { kursu:['Kürsüde', 15.32, -2.85], on:['Sahnenin önünde', 13.3, 3.5] };

const salonHal = { sl:depo.al('slaytlar', null) || SERGI_VERI?.slaytlar || [], perde:null, son:undefined, m:null,
  KOLTUK:(() => { const l = []; for (let i = 0; i < 16; i++) if (!SALON_BOS.includes(i)) for (const q of SALON_SUTUN) { const x = SALON.CX - 7.475 + i * .955; l.push([x + .05, ICY + salonY(x, SALON.CZ) + .078, SALON.CZ - q, i]); } let t = 77; const r = () => (t = (t * 16807) % 2147483647) / 2147483647; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; })(),
  async sakla() { for (const q of this.sl) if (q.r) { await sesKoy('g-' + q.id, q.r); delete q.r; } depo.koy('slaytlar', this.sl); },
  koy(p) { const s = p && { ...SALON_DOLU, ...S.salon, ...p }; degis({ salon:s }); depo.koy('salon', s && { ...s, alkis:null }); },

  /* ---- perde ---- */
  bosSlayt() { return this._b ??= cizim(1280, 720, (c, w, h) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#f7fbff'); g.addColorStop(1, '#dcebf5'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#1b76aa'; c.fillRect(0, 0, w, 26); c.fillRect(0, h - 26, w, 26); c.textAlign = 'center'; c.fillStyle = '#14304a'; c.font = '800 118px Figtree,Arial,sans-serif'; c.fillText('Hoş geldiniz', w / 2, 330); c.font = '700 44px Figtree,Arial,sans-serif'; c.fillStyle = '#1b76aa'; c.fillText('Çavuşoğlu İsmail Yeşilyurt', w / 2, 440); c.fillText('İmam Hatip Ortaokulu', w / 2, 500); }); },
  yaziSlayt(t) { const c = document.createElement('canvas'), w = c.width = 1280, h = c.height = 720, z = c.getContext('2d'), g = z.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#12364f'); g.addColorStop(1, '#1b76aa'); z.fillStyle = g; z.fillRect(0, 0, w, h); z.fillStyle = '#ffd76a'; z.fillRect(90, h - 92, 150, 10); z.fillStyle = '#fff'; z.textAlign = 'center'; z.textBaseline = 'middle'; let p = 128, s; do { p -= 6; z.font = `800 ${p}px Figtree,Arial,sans-serif`; s = t.split('\n').flatMap(q => { const l = ['']; for (const k of q.split(/\s+/)) { const d = l.at(-1) ? l.at(-1) + ' ' + k : k; if (z.measureText(d).width > w - 180 && l.at(-1)) l.push(k); else l[l.length - 1] = d; } return l; }); } while (p > 34 && (s.length * p * 1.22 > h - 210 || s.some(q => z.measureText(q).width > w - 180))); s.forEach((q, i) => z.fillText(q, w / 2, h / 2 - 20 + (i - (s.length - 1) / 2) * p * 1.22)); return c.toDataURL('image/jpeg', .9); },
  async perdeYaz() {
    const id = S.salon ? S.salon.slayt || 'bos' : 'kapali'; if (!this.perde || id === this.son) return; this.son = id; let t = this.temiz ??= this.perde.material.map; const q = this.sl.find(e => e.id === id);
    if (q) { const r = await gorseller.al(q); if (this.son !== id) return; t = r ? (q.t ??= cizim(1280, 720, (c, w, h) => { c.fillStyle = '#0d1114'; c.fillRect(0, 0, w, h); const o = Math.min(w / r.width, h / r.height); c.drawImage(r, (w - r.width * o) / 2, (h - r.height * o) / 2, r.width * o, r.height * o); })) : this.bosSlayt(); } else if (id !== 'kapali') t = this.bosSlayt();
    const m = this.perde.material; m.map = m.emissiveMap = t; m.emissiveIntensity = id === 'kapali' ? .39 : .85; m.color.set(id === 'kapali' ? '#fff' : '#777'); m.needsUpdate = true; BOLUMLER.film?.boz?.();
  },

  /* ---- izleyiciler: koltuk sayısı kadar kişi ---- */
  kur() {
    const N = this.KOLTUK.length, g = this.g = new THREE.Group(); icG.add(g); const m = (geo, n = N) => { const q = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness:.85 }), n); q.frustumCulled = false; g.add(q); return q; }, ON = Math.PI / 2;
    this.m = { govde:m(iGovde.geometry), bas:m(iBas.geometry), sac:m(iSac.geometry), uzun:m(iUzun.geometry), esarp:m(iEsarp.geometry), yuz:m(iYuz.geometry), goz:m(iGoz.geometry, N * 2), uyluk:m(new THREE.CapsuleGeometry(.085, .3, 3, 8).rotateX(ON).translate(0, 0, .2), N * 2), baldir:m(new THREE.CapsuleGeometry(.07, .3, 3, 8).translate(0, -.2, 0), N * 2), kol:m(iKol.geometry, N * 2), kisa:m(iKisa.geometry, N * 2) };
    let t = 4243; const r = () => (t = (t * 16807) % 2147483647) / 2147483647, s = a => a[Math.floor(r() * a.length)], c = new THREE.Color(), y = (k, i, v) => this.m[k].setColorAt(i, c.set(v));
    this.kisi = this.KOLTUK.map(([, , , sira], i) => {
      const og = sira === 15, kiz = r() < .5, es = kiz && r() < (og ? .75 : .55), ten = s(['#e8b996', '#d9a27c', '#f0c8a8', '#c98f68']), sac = s(['#2a1c14', '#3b281a', '#1c1512', '#5a3c22']), ust = og ? s(['#2f3a4a', '#4a4f55', '#5a4a6b', '#3f5f66', '#7a5a48']) : s(['#7a1a2e', '#7a1a2e', '#6b1527', '#832036']), alt = s(['#26303f', '#2b2f36', '#303b4d']), bez = s(['#6b3f94', '#8558ad', '#e07fa8', '#f0a6c2', '#8f2540']);
      y('govde', i, ust); y('bas', i, ten); y('sac', i, sac); y('uzun', i, sac); y('esarp', i, bez); y('yuz', i, ten); for (const j of [0, 1]) { y('goz', i * 2 + j, '#1b1512'); y('uyluk', i * 2 + j, alt); y('baldir', i * 2 + j, alt); y('kol', i * 2 + j, og || es ? ust : ten); y('kisa', i * 2 + j, ust); }
      return { es, uzun:kiz && !es, b:og ? 1 : .88 + r() * .06, f:r() * 6.28, h:5.4 + r() * 2.4 };
    }); g.visible = false; this.ilk = true;
    for (const q of this.sl) gorseller.al(q); this.perdeYaz();
  },
  A:new THREE.Matrix4(), B:new THREE.Matrix4(), Q:new THREE.Quaternion(), E:new THREE.Euler(), V:new THREE.Vector3(), O:new THREE.Vector3(),
  /* her karede: yalnız kamera 4. kattayken hesaplanır */
  tik(ct) {
    if (!this.g) return; this.perdeYaz(); const h = S.salon, n = h && S.mod === 'ic' && kamera.position.y > ICY + ENUST - .5 ? Math.round(this.KOLTUK.length * h.n / 100) : 0; this.g.visible = n > 0; if (!n) return;
    const M = this.m, { A, B, Q, E, V, O } = this, al = h.alkis == null ? -1 : ct - h.alkis, gen = al > 0 && al < 6 ? Math.min(1, al * 2, (6 - al) * 1.4) : 0; for (const k in M) M[k].count = M[k].instanceMatrix.count > this.KOLTUK.length ? n * 2 : n;
    const kor = (m, i, ex, ez, x, y, z, a) => { m.setMatrixAt(i, B.makeRotationFromEuler(E.set(ex, 0, ez)).setPosition(x, y, z).premultiply(a)); };
    for (let i = 0; i < n; i++) {
      const [x, y, z] = this.KOLTUK[i], k = this.kisi[i], don = Math.sin(ct * .23 + k.f) * .1, g = gen * Math.min(1, .75 + Math.sin(k.f * 5) * .25), v = Math.sin(ct * k.h * 2.4 + k.f);
      A.compose(V.set(x, y + (.9 - k.b) * .63, z), Q.setFromEuler(E.set(0, Math.PI / 2 + don * .4, 0)), O.setScalar(k.b)); M.govde.setMatrixAt(i, A);
      for (const j of [0, 1]) { const s = j ? 1 : -1; kor(M.uyluk, i * 2 + j, 0, 0, s * .1, .7, .02, A); kor(M.baldir, i * 2 + j, .08, 0, s * .1, .66, .42, A); const ex = -.62 - g * .72, ez = s * (.12 - g * (.36 + .12 * v)); kor(M.kol, i * 2 + j, ex, ez, s * .245, 1.24, .02, A); kor(M.kisa, i * 2 + j, ex, ez, s * .245, 1.24, .02, A); }
      A.compose(V, Q.setFromEuler(E.set(0, Math.PI / 2 + don * 2.4, 0)), O); M.bas.setMatrixAt(i, A); M.sac.setMatrixAt(i, k.es ? YOK : A); M.uzun.setMatrixAt(i, k.uzun ? A : YOK); M.esarp.setMatrixAt(i, k.es ? A : YOK); M.yuz.setMatrixAt(i, k.es ? A : YOK); for (const j of [0, 1]) kor(M.goz, i * 2 + j, 0, 0, j ? .062 : -.062, 1.505, .158, A);
    }
    for (const k in M) M[k].instanceMatrix.needsUpdate = true;
  },
  /* konuşmacı: öğrencilerle aynı çizimi kullanır */
  konusan(ct) { const h = S.salon, q = h && S.mod === 'ic' && KONUSAN[h.kim] ? KYER[h.yer] : null; if (!q) return; const og = h.kim < 6, a = Math.max(0, Math.sin(ct * .9) * .5 + Math.sin(ct * 2.3) * .35); insanCiz(OYUN0 + h.kim, q[1], ICY + SALON.sahne, q[2], -Math.PI / 2 + Math.sin(ct * .45) * .32, 0, 0, og ? 1.1 : .98, .35 + a * .75, .05 + a * .15); },

  async ekle(dosyalar) { let ilk = null; for (const d of dosyalar) try { const id = yeniNo(); await gorseller.koy(id, await resimHazirla(d, 1280)); this.sl.push({ id, ad:d.name.replace(/\.[^.]+$/, '') }); ilk ??= id; } catch { mesaj(`${d.name} açılamadı. JPG ya da PNG deneyin.`); } await this.sakla(); if (ilk) this.koy({ slayt:ilk }); },
  async yaziEkle(t) { const id = yeniNo(); await gorseller.koy(id, this.yaziSlayt(t)); this.sl.push({ id, ad:t.split('\n')[0] }); await this.sakla(); this.koy({ slayt:id }); },
  async sil(id) { this.sl.find(q => q.id === id)?.t?.dispose?.(); this.sl = this.sl.filter(q => q.id !== id); gorselSil(id); await this.sakla(); if (S.salon?.slayt === id) this.koy({ slayt:this.sl[0]?.id || null }); },
  gec(y) { if (!this.sl.length || !S.salon) return; const i = this.sl.findIndex(q => q.id === S.salon.slayt); this.koy({ slayt:this.sl[sik(i + y, 0, this.sl.length - 1)].id }); } };
/* film dışa aktarılmadan önce bütün görüntüler yüklenmiş olsun */
const etkinlikHazir = () => Promise.all([...sergi.l, ...salonHal.sl].map(q => gorseller.al(q))).then(() => sergi.as());

/* Salona bakılacak yerler: [ad, x, z, kat yüksekliği, yön, eğim] */
const SBAK = [['Arkadan', -3.3, 5.75, SALON.arka, -70, -8], ['Yandan', 3.4, 5.75, 0, -48, -2], ['Sahneden', 14.6, .75, SALON.sahne, 90, 0], ['Konuşmacı', 12.3, -1.2, ENUST, -62, 11], ['Perde', 12, .75, ENUST, -90, 19]];
BOLUMLER.etkinlik = Object.assign(Object.create(BOLUMLER.ic), { ad:'Etkinlik', sek:'sergi', gordu:true, sonEser:null,
  gir() { icMekanKur(); degis({ mod:'ic', rota:null, vurgu:null, robot:false, engel:[], hedefK:null, isik:null, drone:null, gezgin:null }); sayi.by = 1; Object.assign(this, { kat:-1, yol:null, son:null }); this.ac(this.sek); lens(1); },
  cik() { BOLUMLER.ic.cik.call(this); },
  ac(k) { this.sek = k; if (k === 'salon') { if (!S.salon) salonHal.koy({}); this.bak(SBAK[0]); } else Object.assign(this, { x:-11.4, z:-.5, y:KOT, a:108, e:-3 }); this.yol = this.son = null; this.koy(); this.ciz(); },
  bak(q) { Object.assign(this, { x:q[1], z:q[2], y:q[3] || salonY(q[1], q[2]), a:q[4], e:q[5], yol:null, son:null }); this.koy(); },
  /* eserin karşısına geçer; hemen: yürümeden */
  eser(q, hemen) { if (!SERGI_YER[q.yer]) return; this.sonEser = q.id; const [x, z, Y, a] = sergiBak(q.yer); if (hemen || Math.abs(this.y - Y) > .5 || Math.abs(this.x - x) > 9) { Object.assign(this, { x, z, y:Y, a, e:Y === KOT ? -4 : 4, yol:null, son:null }); this.koy(); } else { this.yol = [[x, z]]; this.son = [a, Y === KOT ? -4 : 4]; } },
  ciz() {
    const p = $('#panel'), s = this.sek; p.innerHTML = `<h2>Etkinlik</h2><div class="sira" role="group" aria-label="Etkinlik"><button data-sek="sergi" aria-pressed="${s === 'sergi'}">Öğrenci sergisi</button><button data-sek="salon" aria-pressed="${s === 'salon'}">Konferans salonu</button></div><div id="etk_" class="etkinlik"></div><h3>Herkes görsün</h3><p class="kucuk">Sergi ve slaytlar şimdi yalnız bu cihazda. Dosyayı kaydedip GitHub’daki js klasörüne yükleyince siteyi açan herkes görür.</p><p class="not">Bu dosyayı yüklerseniz öğrenci adları da internette görünür. Velinin izni yoksa yalnız adını ya da adının baş harfini yazın.</p><button id="etkKaydet">sergi-veri.js olarak kaydet</button>`;
    p.querySelectorAll('[data-sek]').forEach(b => b.onclick = () => this.ac(b.dataset.sek)); $('#etkKaydet').onclick = () => this.kaydet(); s === 'sergi' ? this.sergiCiz() : this.salonCiz_();
  },
  sergiCiz() {
    const k = $('#etk_'), l = sergi.sirali(); k.innerHTML = `<p>İlk beş resim 1. katta, müdür odası ile öğretmenler odası kapılarının yanındaki şövalelere konur. Sonrakiler 3. kat koridoruna asılır. Resme dokununca büyür.</p><button class="ana" id="eYukle">Resim, afiş ya da proje fotoğrafı yükle</button>${l.length ? `<div class="sira"><button id="eOnce">Önceki eser</button><button id="eSonra">Sonraki eser</button></div>` : '<p class="bosSergi">Henüz eser yok. Birden çok resmi aynı anda seçebilirsiniz.</p>'}<div class="eserler">${l.map(q => `<div class="eser" data-id="${q.id}"><button class="resim" data-is="goster" aria-label="Çerçevenin karşısına geç"><img alt=""></button><div><input type="text" data-a="ad" maxlength="40" placeholder="Öğrencinin adı" aria-label="Öğrencinin adı" value="${kac(q.ad)}"><input type="text" data-a="sinif" maxlength="12" placeholder="Sınıfı" aria-label="Sınıfı" value="${kac(q.sinif)}"><input type="text" data-a="baslik" maxlength="50" placeholder="Eserin adı (isteğe bağlı)" aria-label="Eserin adı" value="${kac(q.baslik)}"><div class="sira"><select data-a="yer" aria-label="Çerçeve yeri">${SERGI_YER.map((_, i) => `<option value="${i}"${i === q.yer ? ' selected' : ''}>${sergiYerAd(i)}${sergi.l.some(e => e.yer === i && e !== q) ? ' (dolu)' : ''}</option>`).join('')}</select><button data-is="sil">Sil</button></div></div></div>`).join('')}</div>`;
    k.querySelectorAll('.eser').forEach(async e => { const q = sergi.l.find(o => o.id === e.dataset.id), r = q && await gorseller.al(q); if (r) e.querySelector('img').src = r.src; });
    $('#eYukle').onclick = () => { this.nereye = 'sergi'; $('#etkDosya').click(); }; const gec = y => { const n = sergi.sirali(), i = n.findIndex(q => q.id === this.sonEser); this.eser(n[i < 0 ? 0 : (i + y + n.length) % n.length]); }; if (l.length) { $('#eOnce').onclick = () => gec(-1); $('#eSonra').onclick = () => gec(1); }
    k.onclick = async o => { const b = o.target.closest('[data-is]'), q = b && sergi.l.find(e => e.id === b.closest('.eser').dataset.id); if (!q) return; if (b.dataset.is === 'goster') return this.eser(q); if (b.dataset.emin) { await sergi.sil(q); this.ciz(); } else { b.dataset.emin = 1; b.textContent = 'Silinsin mi?'; setTimeout(() => { delete b.dataset.emin; b.textContent = 'Sil'; }, 3500); } };
    k.oninput = o => { const a = o.target.dataset.a, q = a && sergi.l.find(e => e.id === o.target.closest('.eser').dataset.id); if (!q || a === 'yer') return; q[a] = o.target.value.trim(); clearTimeout(this.bekle); this.bekle = setTimeout(() => { sergi.sakla(); sergi.as(); }, 500); };
    k.onchange = async o => { if (o.target.dataset.a !== 'yer') return; const q = sergi.l.find(e => e.id === o.target.closest('.eser').dataset.id); await sergi.tasi(q, +o.target.value); this.ciz(); this.eser(q); };
  },
  salonCiz_() {
    const k = $('#etk_'), h = S.salon || { n:0, kim:0, yer:'kursu' }, sec = (l, v) => Object.entries(l).map(([a, b]) => `<option value="${a}"${String(v) === a ? ' selected' : ''}>${Array.isArray(b) ? b[0] : b}</option>`).join('');
    k.innerHTML = `<div class="sira" role="group" aria-label="Bakış yeri">${SBAK.map((q, i) => `<button data-bak="${i}">${q[0]}</button>`).join('')}</div>
      <label class="alan"><span>Koltukların doluluğu: <output id="sO">%${h.n}</output></span><input type="range" id="sN" min="0" max="100" step="5" value="${h.n}"></label>
      <div class="ikili"><label class="alan">Konuşmacı<select id="sKim">${sec({ 0:'Yok', ...KONUSAN }, h.kim)}</select></label><label class="alan">Yeri<select id="sYer">${sec(KYER, h.yer)}</select></label></div>
      <div class="sira"><button id="sAlkis" class="ana">Alkışlat</button><button id="sBos">Salonu boşalt</button></div>
      <h3>Perdedeki slaytlar</h3><button id="sYukle">Fotoğraf ya da slayt yükle</button><p class="kucuk">PowerPoint sunusunu “Resim olarak kaydet” ile JPG ya da PNG yapıp hepsini birden seçin.</p>
      <div class="slaytlar">${salonHal.sl.map((q, i) => `<div><button data-sl="${q.id}" aria-pressed="${q.id === h.slayt}" aria-label="${i + 1}. slayt: ${kac(q.ad)}"><img alt=""><b>${i + 1}</b></button><button data-sil="${q.id}" aria-label="${i + 1}. slaytı sil">Sil</button></div>`).join('')}</div>
      ${salonHal.sl.length ? '<div class="sira"><button id="sOnce">Önceki slayt</button><button id="sSonra">Sonraki slayt</button></div><p class="kucuk">Sunum kumandası ya da Page Up, Page Down tuşları da slaytı değiştirir.</p>' : ''}
      <label class="alan">Yazılı slayt<textarea id="sYazi" rows="2" maxlength="220" placeholder="Örneğin: Şiir dinletisine hoş geldiniz"></textarea></label><button id="sYaziEkle">Yazıyı slayt yap</button>`;
    k.oninput = k.onchange = null; k.querySelectorAll('[data-sl]').forEach(async b => { const r = await gorseller.al(salonHal.sl.find(q => q.id === b.dataset.sl)); if (r) b.querySelector('img').src = r.src; });
    $('#sN').oninput = o => { $('#sO').textContent = '%' + o.target.value; salonHal.koy({ n:+o.target.value }); }; $('#sKim').onchange = o => salonHal.koy({ kim:+o.target.value }); $('#sYer').onchange = o => salonHal.koy({ yer:o.target.value });
    $('#sAlkis').onclick = () => { salonHal.koy({ alkis:sayi.ct }); ory.cal('alkis', .7); }; $('#sBos').onclick = () => { salonHal.koy(null); this.salonCiz_(); mesaj('Salon boşaltıldı.'); }; $('#sYukle').onclick = () => { this.nereye = 'slayt'; $('#etkDosya').click(); };
    const gec = y => { salonHal.gec(y); this.salonCiz_(); }; if (salonHal.sl.length) { $('#sOnce').onclick = () => gec(-1); $('#sSonra').onclick = () => gec(1); } $('#sYaziEkle').onclick = async () => { const t = $('#sYazi').value.trim(); if (!t) return $('#sYazi').focus(); await salonHal.yaziEkle(t); this.salonCiz_(); };
    k.onclick = async o => { const b = o.target.closest('button'); if (!b) return; if (b.dataset.bak) this.bak(SBAK[b.dataset.bak]); else if (b.dataset.sl) { salonHal.koy({ slayt:b.dataset.sl }); this.salonCiz_(); } else if (b.dataset.sil) { await salonHal.sil(b.dataset.sil); this.salonCiz_(); } };
  },
  async kaydet() {
    const al = async q => { const { t, ...o } = q, r = await gorseller.al(q); return { ...o, r:r?.src }; }, v = { eserler:(await Promise.all(sergi.l.map(al))).filter(q => q.r), slaytlar:(await Promise.all(salonHal.sl.map(al))).filter(q => q.r), salon:S.salon && { ...S.salon, alkis:null } };
    dosyaVer(new Blob([`/* Öğrenci sergisi ve konferans salonu slaytları (Etkinlik bölümünden kaydedildi) */\nconst SERGI_VERI = ${JSON.stringify(v)};\n`], { type:'text/javascript' }), 'sergi-veri.js');
  } });
$('#etkDosya').addEventListener('change', async o => { const l = [...o.target.files], E = BOLUMLER.etkinlik; o.target.value = ''; if (!l.length) return; mesaj('Resimler hazırlanıyor…'); if (E.nereye === 'slayt') await salonHal.ekle(l); else { const n = await sergi.ekle(l); if (n) mesaj(`${n} eser asıldı. Öğrencinin adını ve sınıfını yazın.`); } if (bolum === 'etkinlik') { E.ciz(); if (E.nereye === 'sergi' && sergi.l.length) E.eser(sergi.l.at(-1), true); } });
addEventListener('keydown', o => { if ((o.key === 'PageDown' || o.key === 'PageUp') && S.salon && (bolum === 'etkinlik' || bolum === 'ic') && !/INPUT|TEXTAREA|SELECT/.test(o.target.tagName)) { o.preventDefault(); salonHal.gec(o.key === 'PageDown' ? 1 : -1); if (bolum === 'etkinlik' && BOLUMLER.etkinlik.sek === 'salon') BOLUMLER.etkinlik.salonCiz_(); } });
if (depo.al('salon', undefined) === undefined && SERGI_VERI?.salon) degis({ salon:SERGI_VERI.salon });
