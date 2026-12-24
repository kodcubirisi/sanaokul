# Okulumuz 3 boyutlu

Çavuşoğlu İsmail Yeşilyurt İmam Hatip Ortaokulu'nun etkileşimli 3 boyutlu modeli ve film stüdyosu.
Kurulum gerektirmez: `index.html` çift tıklanınca internetsiz de açılır (yalnız sesli anlatım ilk kullanımda internet ister). En iyi sonuç Chrome ya da Edge ile alınır.

## Bölümler
- **Gez:** döndür, yakınlaş, hazır açılar, gündüz/akşam/gece
- **İçeri gir:** ana kapıdan girip giriş katında yürü, merdivenden 1. kata çık, bilişim sınıfına gir. Sürükle: bak. Yere dokun, ok tuşları ya da W A S D: yürü. Alttaki düğmeler: durağa git
- **Drone:** elle (çubuklar; W A S D, oklar, E yukarı, Q aşağı) ya da haritada çizilen rotayla uçar, ana kapıdan girip katlara ve bilişim sınıfına çıkar. Üç kamera: drone kamerası, drone'u izle, kumandalı öğrencinin yanı. Uçuş klip olur; “Otomatik montaj” aynı uçuşu üç kameradan kurgular
- **Oryantiring:** okulun içinde 7 zarf, 6 soru, 1 parola; süre, sıralama, düzenlenebilir sorular ve gerçek yarışma için yazdırılabilir zarflar
- **Okul turu:** kata tıkla, sınıfları gör, aradığın yere giriş kapısından yürü
- **Tatbikat:** deprem ve yangın; sınıf, merdiven ve toplanma alanı seçilir, sınıfın yolu kaydedilir
- **Tasarla:** duvar, çatı, pencere boyama; ağaç, bank, güneş paneli ve başka nesneler ekleme
- **Kodla:** blok ya da yazılı komutla 6 görev ve serbest çalışma
- **Canlı bahçe ve hava:** teneffüs zili (öğrenciler bahçeye çıkar), arabalar, servisler, yayalar; kar, yağmur, sonbahar; ortam sesleri (Ayarlar düğmesi)
- **Ayarlar ve ses:** saydam ayarlar paneli, 10 tema, üstte ses çubuğu ve sesi kapatma düğmesi (seçimler hatırlanır)
- **Sesli anlatım:** Film bölümünde metin yazılır, Ahenk Türkçe ses modeli okur; altyazı isteğe bağlı
- **Film:** klipleri sırala, kırp, yazı ve ses ekle, 1080×1920 Reels (ya da kare, yatay) MP4 olarak kaydet

## GitHub Pages'te yayınlama
1. Bu klasörün **içindekileri** depoya yükleyin (`index.html` en üstte olmalı).
2. Klasör yaklaşık 2 MB'tır, hepsi tek seferde sürüklenip yüklenebilir.
3. **Settings → Pages → Deploy from a branch → main / (root)** seçip kaydedin.

## Okulunuza göre ayarlama
1. **Okul turu → Planı düzenle** ile yer adlarını yazın. Hazır gelen adlar örnektir.
2. **Tatbikat** bölümünde her sınıfın yolunu resmî tahliye planına göre seçip kaydedin.
3. **Planı düzenle → plan.js olarak kaydet** ile inen dosyayı `js/plan.js` yerine yükleyin. Böylece bütün öğrenciler sizin planınızı görür.

## Dosyalar
`bina.js` bina · `cevre.js` bahçe, dört yollar, mahalle · `plan.js` kat planı · `dunya.js` sahne durumu, bina içi, yollar · `uygulama.js` kamera ve düğmeler · `tur.js` tur ve tatbikat · `tasarla.js` · `kodla.js` · `ses.js` hazır sesler · `film.js` klip, kurgu, video · `three.min.js` (Three.js r160, MIT) · `mp4-muxer.js` (5.2.2, MIT)

`icmekan.js` giriş katının içi ve yürüyüş · `doku.js` içerideki panoların fotoğrafları · `drone.js` drone, uçuş, rota ve küçük ekran · `oryantiring.js` zarf oyunu · `ayarlar.js` temalar ve ses düzeyi · `canli.js` öğrenciler, araçlar, hava · `anlatim.js` Ahenk anlatımı ve ortam sesleri · ses modeli depoda durmaz, ilk seslendirmede internetten iner

Ses modeli ve motoru: **Ahenk Cep**, Özgür Güler (https://github.com/ozguradmin/ahenk-turkish-tts), model CC BY 4.0, kod Apache-2.0. Ses yapaydır. Model cihazda çalışır, yazılan metin internete gitmez. Model dosyaları (yaklaşık 26 MB) `hayalettiklerim/defter` deposundan iner; o depoyu silmeyin. Seslendirme internetsiz de çalışsın istenirse o depodaki `ahenk/yerel-motor.js`, `lib/ort/ort-wasm.gz.js` ve `models/m-*.js` dosyaları burada `ahenk/` adlı bir klasöre konur. onnxruntime-web: MIT.

Ölçüler fotoğraflardan göz kararı çıkarılmıştır. Giriş katı ve 1. kat içeriden çekilen fotoğraflara göre yapıldı; arka cephe ve öteki katların içi tahminidir.
