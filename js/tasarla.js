/* Okulunu sen tasarla */
BOLUMLER.tasarla = { ad:'Tasarla', yer:null, secili:-1, gecmis:[], resim:null, ad_:'',
  gir() { degis({ mod:'normal', rota:null, vurgu:null, robot:false, engel:[], hedefK:null, isik:null }); sayi.by = 1; this.yer = null; this.secili = -1; git({ a:20, e:34, r:74, h:[4, 5, 6] }); this.resimler(); this.ciz(); },
  cik() { this.sec(-1); this.yer = null; },
  RENKLER:{ duvar:['Duvarlar', ['#f4f5f5','#f3e3c3','#cfe3ee','#f2cfc4','#d9e6cf']], bant:['Bant', ['#86a083','#2f6fb3','#d9713c','#b5443c','#f2c14e']], taban:['Zemin kat', ['#96594a','#86a083','#3f6d8f','#6a6f73','#c98d3f']], cati:['Çatı', ['#fbfcfc','#b5443c','#4f7fa8','#6f8f63','#4a4f52']], cerceve:['Pencereler', ['#1d2224','#ffffff','#7a4a2b','#1f5a8a','#2f6b45']] },
  resimler() {
    if (this.resim) return; this.resim = {};
    try { const c = new THREE.WebGLRenderer({ alpha:true, antialias:true }); c.setSize(152, 132); const s = new THREE.Scene(), k = new THREE.PerspectiveCamera(30, 152 / 132, .1, 100), l = new THREE.DirectionalLight('#fff', 2.6); l.position.set(4, 8, 6); s.add(l, new THREE.HemisphereLight('#fff', '#998', 1.8));
      for (const t in NESNE) { const g = new THREE.Group(); g.add(...NESNE[t].y()); s.add(g); const b = new THREE.Box3().setFromObject(g), o = b.getCenter(new THREE.Vector3()), r = b.getSize(new THREE.Vector3()).length(); k.position.set(o.x + r * 1.15, o.y + r * .9, o.z + r * 1.5); k.lookAt(o); c.render(s, k); this.resim[t] = c.domElement.toDataURL(); s.remove(g); } c.dispose(); c.forceContextLoss(); } catch { /* resimsiz de çalışır */ }
  },
  ciz() {
    $('#panel').innerHTML = `<h2>Okulunu sen tasarla</h2><h3>Boya</h3><div id="renkler"></div>
      <h3>Bahçeye ekle</h3><p class="kucuk" id="yerNot"></p><div class="nesneler" id="nesneler">${Object.entries(NESNE).map(([k, n]) => `<button data-t="${k}" aria-pressed="false">${this.resim[k] ? `<img alt="" src="${this.resim[k]}">` : ''}${n.ad}</button>`).join('')}</div>
      <div id="secim" hidden><div class="sira"><button data-i="don">Döndür</button><button data-i="buyu">Büyüt</button><button data-i="kucul">Küçült</button><button data-i="sil">Sil</button></div></div>
      <div class="sira"><button id="geri">Geri al</button><button id="temiz">Hepsini kaldır</button></div>
      <h3>Tasarımı sun</h3><label class="alan">Tasarımın adı ve tasarımcısı<input type="text" id="tasAd" maxlength="50" placeholder="Yeşil okul, 6-B"></label>
      <div class="sira"><button class="ana" id="sun">Sunum klibi çek</button><button id="tasKaydet">Tasarımı sakla</button></div>
      <p class="kucuk">Sunum klibi okulun çevresinde döner, adını videoya yazar ve Film bölümüne eklenir.</p><div class="liste" id="tasListe"></div>`;
    $('#tasAd').value = this.ad_; $('#tasAd').oninput = o => this.ad_ = o.target.value;
    $('#renkler').onclick = o => { const b = o.target.closest('button'); if (b) this.boya(b.dataset.k, b.dataset.r); };
    $('#nesneler').onclick = o => { const b = o.target.closest('button'); if (!b) return; this.yer = this.yer === b.dataset.t ? null : b.dataset.t; this.sec(-1); this.yaz(); };
    $('#secim').onclick = o => { const i = o.target.dataset.i, n = S.nesne[this.secili]; if (!i || !n) return; if (i === 'sil') { const s = this.secili; this.sec(-1); return this.koy({ nesne:S.nesne.filter((_, k) => k !== s) }); }
      this.degistir(i === 'don' ? { r:(n.r || 0) + Math.PI / 8 } : { s:sik((n.s || 1) * (i === 'buyu' ? 1.15 : .87), .5, 2.2) }); };
    $('#geri').onclick = () => { const g = this.gecmis.pop(); if (g) { this.sec(-1); degis(JSON.parse(g)); this.sakla(); this.yaz(); } };
    $('#temiz').onclick = () => { this.sec(-1); this.koy({ nesne:[], renk:{} }); };
    $('#tasKaydet').onclick = () => { const l = depo.al('tasarimlar', []), ad = this.ad_.trim() || `Tasarım ${l.length + 1}`, k = l.findIndex(q => q.ad === ad), y = { ad, renk:S.renk, nesne:S.nesne }; k < 0 ? l.push(y) : l[k] = y; mesaj(depo.koy('tasarimlar', l) ? `“${ad}” saklandı.` : 'Tarayıcı kaydetmeye izin vermedi.'); this.listele(); };
    $('#tasListe').onclick = o => { const b = o.target.closest('button'); if (!b) return; const l = depo.al('tasarimlar', []); if (b.dataset.sil) { l.splice(b.dataset.sil, 1); depo.koy('tasarimlar', l); this.listele(); } else { const q = l[b.dataset.ac]; this.sec(-1); this.ad_ = $('#tasAd').value = q.ad; this.koy({ renk:q.renk, nesne:q.nesne }); } };
    $('#sun').onclick = () => { this.sec(-1); this.yer = null; this.yaz(); BOLUMLER.film.hazirCekim('sunum', this.ad_.trim() || 'Okulunu sen tasarla'); };
    this.yaz(); this.listele();
  },
  listele() { $('#tasListe').innerHTML = depo.al('tasarimlar', []).map((q, i) => `<div class="sira"><button data-ac="${i}" style="flex:1">${kac(q.ad)}</button><button data-sil="${i}" style="flex:none" aria-label="${kac(q.ad)} tasarımını sil">Sil</button></div>`).join(''); },
  yaz() {
    if (!$('#renkler')) return; const r = { ...RENK0, ...S.renk };
    $('#renkler').innerHTML = Object.entries(this.RENKLER).map(([k, [ad, l]]) => `<div class="renk"><span>${ad}</span><div>${l.map(c => `<button data-k="${k}" data-r="${c}" style="background:${c}" aria-label="${ad}: ${c}" aria-pressed="${r[k].toLowerCase() === c}"></button>`).join('')}</div><input type="color" id="renk-${k}" aria-label="${ad} için başka renk" value="${r[k]}"></div>`).join('');
    for (const k in this.RENKLER) $('#renk-' + k).onchange = o => this.boya(k, o.target.value);
    document.querySelectorAll('#nesneler button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === this.yer)); document.body.classList.toggle('yerlestir', !!this.yer);
    $('#yerNot').textContent = this.yer ? (NESNE[this.yer].cati ? 'Bahçeye ya da çatıya dokunarak yerleştir.' : 'Bahçede bir yere dokunarak yerleştir.') : this.secili >= 0 ? `${NESNE[S.nesne[this.secili].t].ad} seçili. Sürükleyerek taşıyabilirsin.` : 'Birini seç, sonra bahçeye dokun. Eklediğini seçmek için üstüne dokun.';
    $('#secim').hidden = this.secili < 0; $('#geri').disabled = !this.gecmis.length; boyaDugme();
  },
  hatirla() { this.gecmis.push(JSON.stringify({ renk:S.renk, nesne:S.nesne })); if (this.gecmis.length > 60) this.gecmis.shift(); },
  sakla() { depo.koy('tasarim', { renk:S.renk, nesne:S.nesne }); },
  koy(p) { this.hatirla(); degis(p); this.sakla(); this.yaz(); },
  boya(k, r) { this.koy({ renk:{ ...S.renk, [k]:r } }); },
  degistir(p, sessiz) { const l = S.nesne.map((n, i) => i === this.secili ? { ...n, ...p } : n); if (sessiz) degis({ nesne:l }); else this.koy({ nesne:l }); this.cerceve(); },
  sec(i) { this.secili = i; this.cerceve(); if (bolum === 'tasarla') this.yaz(); },
  cerceve() { if (this.kutu) { sahne.remove(this.kutu); this.kutu.dispose(); this.kutu = null; } if (this.secili >= 0) { this.kutu = new THREE.BoxHelper(nesneG.children[this.secili], '#ffb300'); sahne.add(this.kutu); } },
  isin(o) { const k = tuval.getBoundingClientRect(), r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2((o.clientX - k.left) / k.width * 2 - 1, 1 - (o.clientY - k.top) / k.height * 2), kamera); return r; },
  nokta(o, t) {                                                    // dokunulan yer: çatı, teras ya da bahçe
    const r = this.isin(o), s = [], cb = r.intersectObject(parca.cati)[0]; if (cb) s.push({ d:cb.distance, p:cb.point, n:cb.face.normal, cati:true });
    for (const [x0, x1, z0, z1, y] of [[-27.6, -20.4, -8, 7.8, 16.05], [20.4, 25.6, -9.2, 2, 20.95], [-36, 50, -17, 21, .02]]) { const p = r.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -y), new THREE.Vector3()); if (p && p.x > x0 && p.x < x1 && p.z > z0 && p.z < z1) s.push({ d:p.distanceTo(r.ray.origin), p, cati:y > 1 }); }
    const c = new THREE.Vector3(); GOVDE.forEach(b => { if (r.ray.intersectBox(b, c)) s.push({ d:c.distanceTo(r.ray.origin) + 1.2, duvar:true }); });
    s.sort((a, b) => a.d - b.d); const q = s[0]; if (!q || q.duvar || (q.cati && !NESNE[t].cati)) return null; const e = 1.4; if (!q.cati && q.p.x > -28 - e && q.p.x < 26 + e && q.p.z > -9.6 - e && q.p.z < 8.5 + e) return null;
    const ex = q.cati && q.n ? Math.asin(sik(q.n.z, -.8, .8)) : 0; return { x:+q.p.x.toFixed(2), y:+q.p.y.toFixed(2), z:+q.p.z.toFixed(2), ex:+ex.toFixed(3) };
  },
  dokun(o) {
    const vur = this.isin(o).intersectObjects(nesneG.children, true)[0]; let i = -1; if (vur) { let g = vur.object; while (g.parent !== nesneG) g = g.parent; i = g.userData.i; }
    const x0 = o.clientX, y0 = o.clientY;
    if (i >= 0 && !this.yer) {                                    // nesneyi tut ve taşı
      this.sec(i); let bas = false; tuval.setPointerCapture(o.pointerId);
      const t = m => { if (m.pointerId !== o.pointerId) return; if (!bas && Math.hypot(m.clientX - x0, m.clientY - y0) < 6) return; if (!bas) { this.hatirla(); bas = true; } const p = this.nokta(m, S.nesne[i].t); if (p) this.degistir(p, true); };
      const b = () => { tuval.removeEventListener('pointermove', t); if (bas) { this.sakla(); this.yaz(); } }; tuval.addEventListener('pointermove', t); tuval.addEventListener('pointerup', b, { once:true }); tuval.addEventListener('pointercancel', b, { once:true }); return true;
    }
    tuval.addEventListener('pointerup', m => { if (Math.hypot(m.clientX - x0, m.clientY - y0) > 7 || bolum !== 'tasarla') return; if (!this.yer) return this.sec(-1);
      const p = this.nokta(m, this.yer); if (!p) return mesaj(NESNE[this.yer].cati ? 'Buraya sığmıyor. Bahçeye ya da çatıya dokun.' : 'Buraya konmaz. Bahçede boş bir yere dokun.'); if (S.nesne.length >= 80) return mesaj('En çok 80 nesne eklenebilir.'); this.koy({ nesne:[...S.nesne, { t:this.yer, r:0, s:1, ...p }] }); }, { once:true });
    return false;
  } };
