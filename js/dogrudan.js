/* "İçeri gir" bölümündeki Doğrudan git: listeden seçilen yere yürümeden gidilir.
   Her satır: [ad, x, z, giriş katına göre yükseklik, bakış yönü, bakış yüksekliği]. Yön: 0 arka, 90 sol, 180 ön, -90 sağ */
const DGIT = [
  ['Zemin kat', [['Ana giriş', 9.9, 7.5, 0, 0, 2], ['Veli görüşme yeri', 8.05, 6.45, 0, 80, -6], ['Atatürk köşesi', 6.9, 3.7, 0, 90, 4], ['5-D sınıfı', 5.3, -5.2, 0, 78, -10], ['Kantin', 15.5, 3, 0, 180, 4]]],
  ['1. kat', [['Fen laboratuvarı', 10.9, 2.75, KOT, 150, -5], ['Müdür odasının önü', YMK, -.5, KOT, 180, 0], ['Resim sergisi', -11.4, -.5, KOT, 108, -3], ['Öğretmenler odasının önü', -20.45, -.7, KOT, 180, 0], ['Çay ocağı', -20.2, -.3, KOT, 90, -3], ['Kadın mescidi', -19.95, -.5, KOT, 32, -2]]],
  ['2. kat', [['Merdiven başı', 8.25, -2.12, 2 * KOT, 0, 0]]],
  ['3. kat', [['Koridor', 4, 0, 3 * KOT, 90, 0], ['Müzik sınıfının kapısı', 11.3, -.6, 3 * KOT, 180, -5], ['Bilişim sınıfı', -16.725, 3.4, 3 * KOT, 158, -4], ['Kütüphane', -26.3, -3.1, 3 * KOT, -28, -4]]],
  ['4. kat', [['Toplanma yeri', -11.6, .2, ENUST, -90, 8], ['Konferans salonu', -2.9, 5.75, SALON.arka, -76, -9], ['Salonun orta yolu', 4, 5.6, salonY(4, 5.6), 0, -8], ['Sahne', 14, .75, SALON.sahne, 90, 6], ['Sigorta kutusu', 14.35, -5.5, ENUST, -146, -4], ['Sağ yürüyüş yolu', 2, 7.3, ENUST, -90, 0], ['Sol yürüyüş yolu', -5.6, -6.5, ENUST, -90, 0], ['Sahne arkası', 18.5, 0, ENUST, -90, 0]]],
  ['En alt kat', [['Mescit', 5.2, .1, -KOT, 60, -2], ['Mihrap', 1.3, -4.9, -KOT, 0, 2]]],
  ['Yangın merdivenleri', [['Sağ, 1. kat', -16.6, -.4, KOT, 0, 2], ['Sağ, 3. kat', -16.6, -.4, 3 * KOT, 0, 2], ['Sol, 3. kat', 18.3, 0, 3 * KOT, -90, 0]]]];
const dogrudan = {
  ac() { const d = $('#gitD'); d.innerHTML = `<div class="gitBas"><h2>Doğrudan git</h2><button data-kapat="1">Kapat</button></div>${DGIT.map(([k, l], i) => `<h3>${k}</h3><div class="dyer">${l.map((q, j) => `<button data-yer="${i},${j}">${q[0]}</button>`).join('')}</div>`).join('')}`; basili.clear(); d.showModal(); d.scrollTop = 0; },
  git(q) { const [ad, x, z, y, a, e] = q; Object.assign(BOLUMLER.ic, { x, z, y, a, e, yol:null, son:null }); BOLUMLER.ic.koy(); acilarCiz(); $('#acilar').scrollLeft = 0; dokundu(); mesaj(ad); } };
$('#gitBtn').addEventListener('click', () => dogrudan.ac());
$('#gitD').addEventListener('click', o => { const b = o.target.closest('button'), d = $('#gitD'); if (o.target === d || b?.dataset.kapat) return d.close(); if (!b?.dataset.yer) return; const [i, j] = b.dataset.yer.split(','); d.close(); dogrudan.git(DGIT[i][1][j]); });
