/* OKUL PLANI: okulun "yangın tahliye planı" Excel dosyasından alındı.
   Excel'deki planın SOLU, binaya önden bakınca SAĞ taraftır; aşağıdaki x sayıları soldan (-28) sağa (+20) gider.
   x: [sol, sağ], z: [arka, ön], yol: planda oku olan yerlerin merdiveni ('sag' = sol yangın merdiveni, kule; 'sol' = sağ yangın merdiveni).
   acik: duvarsız geçiş yeri. Planda derslik adı yazmadığı için dersliklere sıra numarası verildi; "Planı düzenle" ile değiştirin. */
const PLAN_ORNEK = (() => {
  const ON = [1.4, 8.1], ARKA = [-8.1, -1.4], KANAT = [-8.1, -1.6], o = (ad, x0, x1, z, ek = {}) => ({ ad, x:[x0, x1], z, ...ek }), sag = { yol:'sag' }, sol = { yol:'sol' }, acik = { acik:true };
  return { surum:2, yollar:{}, katlar:[
    { ad:'Zemin kat', odalar:[o('Kantin', 12.6, 19.6, ON), o('Ana giriş', 4.9, 12.6, ON, acik), o('Derslik 1', -1, 4.9, ON), o('Ana sınıfı 1', -5.3, -1, ON), o('Ana sınıfı girişi', -7.7, -5.3, ON, acik), o('Ana sınıfı 2', -13.6, -7.7, ON), o('Ana sınıfı 3', -27.6, -13.6, ON),
      o('Soyunma odası', 13.2, 19.6, ARKA), o('Derslik 2', -6, 6.9, ARKA), o('Ana sınıfı mutfağı', -13.2, -6, ARKA), o('Park çıkış kapısı', -15, -13.2, ARKA, acik), o('Ana sınıfı 4', -27.6, -20.1, KANAT)] },
    { ad:'1. kat', odalar:[o('Derslik 3', 12.9, 19.6, ON, sag), o('Fen sınıfı', 5.95, 12.9, ON), o('Derslik 4', -1.1, 5.95, ON, sag), o('Derslik 5', -6.4, -1.1, ON, sol), o('Müdür odası', -9.6, -6.4, ON), o('Öğretmenler odası', -27.6, -9.6, ON),
      o('Memur odası', 13.2, 19.6, ARKA), o('Derslik 6', -4.3, 6.9, ARKA, sag), o('Derslik 7', -15, -4.3, ARKA, sol), o('Çay ocağı', -27.6, -22.4, [-1.4, 1.2]), o('Kadın mescit', -27.6, -20.1, KANAT)] },
    { ad:'2. kat', odalar:[o('Derslik 8', 12.9, 19.6, ON, sag), o('Fen sınıfı 2', 5.95, 12.9, ON), o('Derslik 9', -1.1, 5.95, ON, sag), o('Derslik 10', -6.4, -1.1, ON, sag), o('Derslik 11', -13.5, -6.4, ON, sol), o('Derslik 12', -27.6, -13.5, ON, sol),
      o('Müdür yardımcısı odası', 13.2, 19.6, ARKA), o('Derslik 13', -4.3, 6.9, ARKA, sag), o('Derslik 14', -15, -4.3, ARKA, sol)] },
    { ad:'3. kat', odalar:[o('Derslik 15', 12.9, 19.6, ON, sag), o('Müzik sınıfı', 5.95, 12.9, ON), o('Derslik 16', -1.1, 5.95, ON, sag), o('Derslik 17', -6.4, -1.1, ON, sag), o('Derslik 18', -15.6, -6.4, ON, sol), o('Bilişim sınıfı', -27.6, -15.6, ON, sol),
      o('Müdür yardımcısı odası', 13.2, 19.6, ARKA), o('Derslik 19', -4.3, 6.9, ARKA, sag), o('Derslik 20', -15, -4.3, ARKA, sol), o('Kütüphane', -27.6, -20.1, KANAT)] },
    { ad:'4. kat', odalar:[o('Sahne arkası', 17.4, 19.6, [-4.9, 6.4], { ...acik, ara:[[18.5, -5.6], [19.9, -.5]] }), o('Sahne', 13.6, 17.3, [-4.9, 6.4], { ...acik, ara:[[15.4, -6.4], [18.8, -6.4], [19.9, -.5]] }), o('Konferans salonu', -3.8, 12.4, [-3.7, 5.2], { ...acik, ara:[[3.4, -6.4], [-9, -6.4], [-10.5, -.5]] }),
      o('Merdivenler', -3.8, 12.4, [5.3, 6.4], acik), o('Merdivenler ', -3.8, 12.4, [-4.9, -3.8], acik), o('Yürüyüş yolu', -5.6, 19.6, [6.6, 8.1], acik), o('Yürüyüş yolu ', -5.6, 19.6, [-8.1, -5.1], acik), o('Toplanma yeri', -14.8, -4, [-8.1, 6.4], { ...acik, ara:[[-10.5, -.5]] }), o('Üstü açık alan', -27.6, -20.3, [-8.1, 7.8], acik)] },
    { ad:'Eksi 1. kat', odalar:[o('Malzeme odası', -12.8, 19.6, ON), o('Elektrik odası', -19.6, -12.8, ON), o('Soyunma odası', 13.2, 19.6, ARKA), o('Mescit', -15, 6.9, ARKA), o('Yaşam alanı', -27.6, -20.1, KANAT)] }
  ] };
})();
const MERDIVEN_AD = { sag:'Sol yangın merdiveni', orta:'Orta merdiven', sol:'Sağ yangın merdiveni' }, YOL_RENK = { sag:'#e02424', sol:'#3f9a2f', orta:'#1f7fe0' };
