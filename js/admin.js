/* Admin girişi ve başlık seçimi. Şifre burada açık yazmaz, özeti durur (yeni şifre için: tarayıcı konsolunda adminOzet('yenisifre') yazın, çıkan sayıyı ADMIN_OZET'e koyun).
   Bu bir perdedir: sayfa sunucusuz çalıştığı için dosyaları inceleyen biri kapalı bölümleri açabilir. Gizli bilgi koymayın. */
const adminOzet = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (const c of 'okul3b:' + s) { const k = c.codePointAt(); a = Math.imul(a ^ k, 2654435761); b = Math.imul(b ^ k, 1597334677); } a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909); return 4294967296 * (2097151 & b) + (a >>> 0); };
const ADMIN_OZET = 1648199863396496;
const BASLIK_SIRA = ['gez', 'ic', 'gezgin', 'drone', 'ory', 'kodla', 'etkinlik', 'ozel', 'toren', 'tur', 'tatbikat', 'tasarla', 'film'];
const admin = {
  girdi:(() => { try { return sessionStorage.getItem('okul3b-admin') === '1'; } catch { return false; } })(),
  /* bu cihazda işaretlenenler; basliklar.js değişirse dosyadaki liste geçerli olur */
  acik:(() => { const d = depo.al('basliklar', null), t = BASLIK_ACIK.filter(k => BASLIK_SIRA.includes(k)); return d && d.taban === t.join() && Array.isArray(d.acik) && d.acik.length ? d.acik.filter(k => BASLIK_SIRA.includes(k)) : t; })(),
  izinli(k) { return this.girdi || this.acik.includes(k); },
  ilk() { return BASLIK_SIRA.find(k => this.izinli(k)) || 'gez'; },
  menu() { $('#bolumler').innerHTML = BASLIK_SIRA.filter(k => this.izinli(k)).map(k => `<button data-b="${k}"${k === bolum ? ' aria-current="page"' : ''}>${BOLUMLER[k].ad}</button>`).join(''); $('#adminBtn').setAttribute('aria-pressed', this.girdi); $('#adminBtn').setAttribute('aria-label', this.girdi ? 'Admin' : 'Admin girişi'); $('#adminBtn').lastElementChild.textContent = this.girdi ? 'Admin' : 'Admin girişi'; document.body.classList.toggle('adminde', this.girdi); document.body.classList.toggle('filmsiz', !this.izinli('film')); },
  koy(v) { this.girdi = v; try { v ? sessionStorage.setItem('okul3b-admin', '1') : sessionStorage.removeItem('okul3b-admin'); } catch { /* yalnız bu sayfada geçerli olur */ } this.menu(); },
  ac(sonra) {
    const d = $('#adminD'); basili.clear(); if (this.girdi) this.panel(); else {
      d.innerHTML = `<form><h2>Admin girişi</h2><p>${sonra ? `“${BOLUMLER[sonra].ad}” bölümü yalnız admin girişiyle açılır.` : 'Bütün başlıkları görmek için şifreyi yazın.'}</p><label class="alan">Şifre<input type="password" id="adSifre" autocomplete="current-password" autocapitalize="none" spellcheck="false"></label><p id="adHata" role="alert" hidden>Şifre yanlış. Yeniden deneyin.</p><div class="sira"><button class="ana">Giriş yap</button><button type="button" data-kapat="1">Vazgeç</button></div></form>`;
      d.querySelector('form').onsubmit = o => { o.preventDefault(); const e = $('#adSifre'); if (adminOzet(e.value.trim()) !== ADMIN_OZET) { $('#adHata').hidden = false; e.select(); return; } this.koy(true); if (sonra) { d.close(); bolumAc(sonra); } else this.panel(); };
    } if (!d.open) d.showModal(); $('#adSifre')?.focus();
  },
  panel() {
    const d = $('#adminD'); d.innerHTML = `<div class="gitBas"><h2>Başlıklar</h2><button data-kapat="1">Kapat</button></div><p>İşaretli başlıkları herkes görür. İşaretsizler yalnız admin girişiyle açılır.</p><div class="adList">${BASLIK_SIRA.map(k => `<label><input type="checkbox" value="${k}"${this.acik.includes(k) ? ' checked' : ''}> ${BOLUMLER[k].ad}</label>`).join('')}</div><p class="kucuk" id="adDurum" role="status"></p><div class="sira"><button class="ana" id="adKaydet">Herkes için kaydet</button><button id="adCik">Admin çıkışı yap</button></div><p class="kucuk">Seçim bu cihazda hemen geçerli olur. Herkeste değişmesi için “Herkes için kaydet” ile inen <b>basliklar.js</b> dosyasını GitHub’da <b>js</b> klasörüne yükleyin.</p>`;
    d.querySelector('.adList').onchange = o => { const l = [...d.querySelectorAll('.adList input:checked')].map(e => e.value); if (!l.length) { o.target.checked = true; return mesajYaz('En az bir başlık açık kalmalı.'); } this.acik = l; depo.koy('basliklar', { taban:BASLIK_ACIK.filter(k => BASLIK_SIRA.includes(k)).join(), acik:l }); this.menu(); mesajYaz(`${l.length} başlık herkese açık.`); }; const mesajYaz = y => { $('#adDurum').textContent = y; }; mesajYaz(`${this.acik.length} başlık herkese açık.`);
    $('#adKaydet').onclick = () => dosyaVer(new Blob([`/* Siteyi açan herkese görünen başlıklar. Öteki başlıklar yalnız admin girişiyle açılır.\n   Bu dosya Admin bölümündeki "Herkes için kaydet" düğmesiyle yeniden üretilir. */\nconst BASLIK_ACIK = ${JSON.stringify(this.acik)};\n`], { type:'text/javascript' }), 'basliklar.js');
    $('#adCik').onclick = () => { this.koy(false); d.close(); if (!this.izinli(bolum)) bolumAc(this.ilk()); mesaj('Admin çıkışı yapıldı. Şimdi herkesin gördüğünü görüyorsunuz.'); };
  } };
$('#adminBtn').addEventListener('click', () => admin.ac()); $('#adminD').addEventListener('click', o => { if (o.target === $('#adminD') || o.target.dataset?.kapat) $('#adminD').close(); });
