/* Ana girişin mavi tabelasının üstündeki elektronik duyuru panosu: siyah zemin, kırmızı ışıklı yazı.
   Üst satırda saat ve tarih, alt satırda günün adı ile kayan duyuru vardır. Duyuru Ayarlar'dan değiştirilir;
   siteyi açan herkesin göreceği yazı aşağıdaki PANO_YAZI'dır. */
const PANO_YAZI = 'ÇAVUŞOĞLU İSMAİL YEŞİLYURT İMAM HATİP ORTAOKULUNA HOŞ GELDİNİZ';
const pano = (() => {
  const N = 168, M = 34, B = 6, kucuk = document.createElement('canvas'), buyuk = document.createElement('canvas'), ortu = document.createElement('canvas'); kucuk.width = N; kucuk.height = M; buyuk.width = ortu.width = N * B; buyuk.height = ortu.height = M * B;
  const k = kucuk.getContext('2d', { willReadFrequently:true }), b = buyuk.getContext('2d'), o = ortu.getContext('2d'); b.imageSmoothingEnabled = false;
  /* ışıkların arasını kapatan delikli örtü */
  o.fillStyle = '#060606'; o.fillRect(0, 0, N * B, M * B); o.globalCompositeOperation = 'destination-out'; for (let y = 0; y < M; y++) for (let x = 0; x < N; x++) { o.beginPath(); o.arc((x + .5) * B, (y + .5) * B, B * .43, 0, 7); o.fill(); }
  const t = new THREE.CanvasTexture(buyuk); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const W = 5.1, H = W * M / N, [x, y, z] = [(GOZ[4][0] + GOZ[4][1]) / 2, 5.72 + (H + .16) / 2, 8.62], g = new THREE.Group(), kasa = new THREE.Mesh(new THREE.BoxGeometry(W + .16, H + .16, .2), new THREE.MeshStandardMaterial({ color:'#0b0c0d', roughness:.45, metalness:.3 })), yuz = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map:t, toneMapped:false }));
  kasa.castShadow = true; yuz.position.z = .104; g.add(kasa, yuz); g.position.set(x, y, z); sahne.add(g); havaMal(kasa.material);
  const F = n => k.font = `800 ${n}px Figtree,Arial,sans-serif`, iki = n => String(n).padStart(2, '0'); let son = '', gen = 0, genY = '';
  return { yazi:depo.al('duyuru', null) || PANO_YAZI,
    kur(y) { this.yazi = y.trim() || PANO_YAZI; depo.koy('duyuru', this.yazi === PANO_YAZI ? null : this.yazi); son = ''; },
    koy(ct) {
      if (S.mod !== 'normal' || kamera.position.distanceTo(g.position) > 160) return; const d = new Date(), adim = Math.floor((sakin && !oynatim && !mesgul ? 0 : ct) * 14), im = adim + '|' + d.getMinutes() + '|' + (S.gun || '') + this.yazi; if (im === son) return; son = im;
      k.clearRect(0, 0, N, M); k.fillStyle = '#fff'; k.textBaseline = 'middle'; F(18); k.textAlign = 'left'; k.fillText(iki(d.getHours()), 3, 10); if (sakin || Math.floor(ct) % 2 === 0) k.fillText(':', 25, 9); k.fillText(iki(d.getMinutes()), 31, 10); F(17); k.textAlign = 'right'; k.fillText(`${iki(d.getDate())}.${iki(d.getMonth() + 1)}.${d.getFullYear()}`, N - 3, 10);
      const m = `${d.toLocaleDateString('tr', { weekday:'long' })}   •   ${S.gun ? PANKART[S.gun][0].join(' ') + '   •   ' : ''}${this.yazi}   •   `.toLocaleUpperCase('tr'); F(13); k.textAlign = 'left'; if (genY !== m) { genY = m; gen = Math.ceil(k.measureText(m).width); } for (let q = -(adim % gen); q < N; q += gen) k.fillText(m, q, 27);
      const r = k.getImageData(0, 0, N, M), a = r.data; for (let i = 0; i < a.length; i += 4) { const v = a[i + 3] > 105; a[i] = v ? 255 : 44; a[i + 1] = v ? 34 : 7; a[i + 2] = v ? 22 : 6; a[i + 3] = 255; } k.putImageData(r, 0, 0); b.drawImage(kucuk, 0, 0, N * B, M * B); b.drawImage(ortu, 0, 0); t.needsUpdate = true;
    } };
})();
{ const e = $('#duyuru'); e.value = pano.yazi; e.addEventListener('change', () => { pano.kur(e.value); e.value = pano.yazi; }); }
