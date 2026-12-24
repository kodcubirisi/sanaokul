/* OKUL PLANI: buradaki yerler ÖRNEKTİR. Uygulamadaki "Planı düzenle" ile değiştirip
   "plan.js olarak kaydet" derseniz bu dosyanın yenisini alırsınız.
   on: ön cephe, arka: arka cephe, kanat: soldaki alçak bölüm. Sıra, binaya önden bakınca soldan sağa. */
const PLAN_ORNEK = {
  ornek: true,
  katlar: [
    { ad:'Zemin kat', on:['Rehberlik','Arşiv','İkinci giriş','Öğretmenler odası','Ana giriş','Kantin'], arka:['Müdür yardımcısı','Mescit','Kütüphane','5-D','Merdiven','Revir'], kanat:['6-D','Tuvalet'] },
    { ad:'1. kat', on:['5-A','5-B','5-C','5-E','Fen laboratuvarı','8-C'], arka:['6-A','Destek odası','Bilişim sınıfı','8-B','Merdiven','Memur odası'], kanat:['Müdür odası','Tuvalet'] },
    { ad:'2. kat', on:['7-A','7-B','7-C','7-D','Zümre odası','7-E'], arka:['Kur’an sınıfı','6-E','Arapça sınıfı','Matematik sınıfı','Merdiven','Zekâ oyunları'], kanat:['Akıl oyunları','Tuvalet'] },
    { ad:'3. kat', on:['8-A','6-B','5-F','8-D','Etüt odası','8-E'], arka:['İngilizce sınıfı','Hafızlık sınıfı','Etüt sınıfı','Proje sınıfı','Merdiven','Depo'], kanat:['Okuma salonu','Tuvalet'] },
    { ad:'Çatı katı', on:['Konferans salonu','Spor salonu'], arka:['Görsel sanatlar','Müzik sınıfı'], kanat:[] }
  ],
  yollar: {}            // resmî tahliye planından girilen yollar: { '5-A': { merdiven:'sag', alan:'saha' } }
};
