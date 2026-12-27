# Okulumuz 3 boyutlu

Çavuşoğlu İsmail Yeşilyurt İmam Hatip Ortaokulu'nun etkileşimli 3 boyutlu modeli ve film stüdyosu.
Kurulum gerektirmez: `index.html` çift tıklanınca internetsiz de açılır (yalnız sesli anlatım ilk kullanımda internet ister). En iyi sonuç Chrome ya da Edge ile alınır.

## Bölümler
- **Gez:** döndür, yakınlaş, hazır açılar, gündüz/akşam/gece
- **İçeri gir:** ana kapıdan girip giriş katında yürü, merdivenden 1. kata çık, Fen laboratuvarına, 3. kattaki bilişim sınıfına ve kütüphaneye, sağ yangın merdiveniyle 4. kattaki konferans salonuna ve en alttaki mescide git. Sürükle: bak. Yere dokun, ok tuşları ya da W A S D: yürü. Alttaki düğmeler: durağa git
- **Öğrenci ol:** kız, başörtülü kız ya da erkek öğrenci seç; bahçede ve bütün katlarda onun gözünden ya da arkasından yürü. Çubuk, ok tuşları ya da W A S D: yürü. Sürükle: bak. Oyun parkında kaydıraktan kay, salıncakta sallan; konferans salonunda ve 5-D sınıfında oturmak için düğmeye, koltuğa ya da E tuşuna bas
- **Drone:** elle (çubuklar; W A S D, oklar, E yukarı, Q aşağı) ya da haritada çizilen rotayla uçar, ana kapıdan girip katlara ve bilişim sınıfına çıkar. Üç kamera: drone kamerası, drone'u izle, kumandalı öğrencinin yanı. Uçuş klip olur; “Otomatik montaj” aynı uçuşu üç kameradan kurgular
- **Oryantiring:** okulun içinde 7 zarf, 6 soru, 1 parola; süre, sıralama, düzenlenebilir sorular ve gerçek yarışma için yazdırılabilir zarflar
- **Okul turu:** kata tıkla, sınıfları gör, aradığın yere giriş kapısından yürü
- **Tatbikat:** deprem ve yangın; sınıf, merdiven ve toplanma alanı seçilir, sınıfın yolu kaydedilir
- **Tasarla:** duvar, çatı, pencere boyama; ağaç, bank, güneş paneli ve başka nesneler ekleme
- **Kodla:** blok ya da yazılı komutla 6 görev ve serbest çalışma
- **Canlı bahçe ve hava:** teneffüs zili (öğrenciler bahçeye çıkar), arabalar, servisler, yayalar; kar, yağmur, fırtına (şimşekli), karlı ve güneşli, sonbahar ya da kendiliğinden değişen hava; karda mont, bot, kartopu, buzda kayma, kardan adam, yağmurda şemsiye; rüzgâr değişken, yok, az ya da sert (bayrak, yapraklar, kâğıtlar ve toz ona göre hareket eder); ortam sesleri (Ayarlar düğmesi)
- **Ayarlar ve ses:** saydam ayarlar paneli, 10 tema, üstte ses çubuğu ve sesi kapatma düğmesi (seçimler hatırlanır); tam ekran düğmesi, çıkmak için aynı düğme ya da Esc
- **Film:** hazır videolar (okul tanıtımı, kayıt daveti, etkinlik, bayram, anma, mezuniyet…) ya da kendi filmin; sahne ekle, sil, sırala; 25 yazı tipi, 19 hazır başlık, yazı hareketleri, 11 renk, 18 video efekti, 18 geçiş; cihazdan fotoğraf ve video; Reels, kare ya da yatay MP4
- **Seslendirme:** her sahnenin metni ayrı yazılır ve değiştirilir. Kadın sesi Ahenk, erkek sesi Piper (Fahrettin); kelime kelime parlayan altyazı
- **Sunucu (Film):** 10 kadın, 10 erkek, 10 kız ve 10 erkek öğrenci, ayrıca okul yönetimi. Ağzı okunan metne göre oynar; köşelere konur, sürüklenir, büyütülüp küçültülür
- **Röportaj (Film):** 10 okul muhabiri öğrenciye, öğretmene ya da okul yönetimine soru sorar. Sözler sırayla yazılır, tek ya da iki kameraman seçilir, mikrofondaki ad (Ciho Haber) değiştirilir; 10 hazır röportaj. Muhabir, konuk, arkadaki öğrenciler ve yer seçilebilir ya da rastgele gelir. Her mekânda birkaç nokta vardır; muhabir, konuk ve kamera yukarıdan görünüşte sürüklenir; meraklı öğrenciler sonradan kadraja girip arkada bakar ya da şakalaşır (noktalar `roportaj.js` içinde `ROP_NOKTA`)

- **Etkinlik:** öğrencilerin resim, afiş ve proje fotoğrafları 1. kattaki beş şövalede ve 3. kat koridorunda (35 yer) sergilenir, dokununca büyür, altında adı ve sınıfı yazar. Konferans salonu izleyicilerle dolar, konuşmacı seçilir, perdede kendi fotoğraf ve slaytlarınız görünür

- **Özel Etkinlik:** helikopterle pankart (yazı ve renk seçilir), halatla inip bayrak sallayan askerler, uçaktan atılan güller ve çiçekler, ışıklı drone gösterisi (şekiller ve yazılar). Sesler açılıp kapanır, "Klip çek" ile filme ve sesi videoya girer; hazır çekimler Film bölümündedir

## Admin girişi ve başlıklar
Siteyi açan herkes yalnız işaretli başlıkları görür. **Admin girişi** ile bütün başlıklar açılır ve hangilerinin herkese görüneceği işaretlenir. **Herkes için kaydet** ile inen `basliklar.js` dosyasını `js/basliklar.js` yerine yükleyin. Bu bir perdedir, gerçek güvenlik değildir: dosyaları inceleyen biri kapalı bölümleri açabilir.

## GitHub Pages'te yayınlama
1. Bu klasörün **içindekileri** depoya yükleyin (`index.html` en üstte olmalı).
2. `piper/` klasörü erkek sesidir (30 MB, dört dosya). Bir kez yüklemek yeter; yüklenmezse erkek sesi ilk kullanımda internetten iner (63 MB) ve tarayıcıda saklanır.
3. **Settings → Pages → Deploy from a branch → main / (root)** seçip kaydedin.

## Okulunuza göre ayarlama
1. Kat planı okulun yangın tahliye planından alındı. Planda derslik adı olmadığı için derslikler numaralıdır; **Okul turu → Planı düzenle** ile sınıf adlarını yazın.
2. **Tatbikat** yolları da aynı plandaki oklardır (kırmızı: sol, yeşil: sağ yangın merdiveni). Toplanma alanını siz seçin; gerekirse bir sınıfın yolunu değiştirip kaydedin.
3. **Planı düzenle → plan.js olarak kaydet** ile inen dosyayı `js/plan.js` yerine yükleyin. Böylece bütün öğrenciler sizin planınızı görür.

4. **Sergi ve slaytlar:** Etkinlik bölümünde **sergi-veri.js olarak kaydet** ile inen dosyayı `js/sergi-veri.js` yerine yükleyin. Öğrenci adları herkese açık olur; velinin izni yoksa yalnız adını ya da baş harflerini yazın.

## Dosyalar
`admin.js` admin girişi · `basliklar.js` herkese görünen başlıklar · `ozel.js` helikopter, pankart, askerler, uçak · `isikli.js` drone gösterisi (şekiller `SEKIL` içinde) · `ozelbolum.js` Özel Etkinlik bölümü

`kisi.js` konuşan kişiler ve ağız hareketi (kişi listesi dosyanın başında) · `sunucu.js` videodaki sunucu · `roportaj.js` röportaj sahnesi (hazır metinler `ROP_SABLON` içinde) · `sinif.js` 5-D sınıfı · `mevsim.js` kış ve yağmur: giysiler, şemsiye, kar oyunları, şimşek · `takvim.js` özel gün tarihleri (Ramazan ve karne tarihleri burada) · `gunler.js` özel gün süsleri · `toren.js` bayrak töreni · `dogrudan.js` "İçeri gir"deki Doğrudan git listesi · `pano.js` girişteki elektronik duyuru panosu (`PANO_YAZI`) · `kapi.js` bahçe kapıları, ziyaretçiler ve geri dönüşüm aracı · `atik.js` sıfır atık oyunu · `veli.js` yeni veli turu · `hazir-ses.js` turun ve tören konuşmalarının hazır sesleri · `ruzgar.js` bayrak ve rüzgâr (sırası `RZ_SIRA` içinde)

`etkinlik.js` Etkinlik bölümü ve dolu salon · `sergi.js` sergi çerçeveleri (yerleri dosyanın başında) · `sergi-veri.js` asılan eserler ve slaytlar

`bina.js` bina · `cevre.js` bahçe, dört yollar, mahalle · `plan.js` kat planı · `dunya.js` sahne durumu, bina içi, yollar · `uygulama.js` kamera ve düğmeler · `tur.js` tur ve tatbikat · `tasarla.js` · `kodla.js` · `ses.js` hazır sesler · `film.js` klip, kurgu, video · `sablon.js` hazır videolar (metinler burada) · `yazi.js` yazı tipleri ve hareketleri · `efekt.js` renk, efekt, geçiş · `piper.js` erkek sesi · `three.min.js` (Three.js r160, MIT) · `mp4-muxer.js` (5.2.2, MIT)

`icmekan.js` giriş katının içi ve yürüyüş · `gezgin.js` "Öğrenci ol" bölümü · `odalar.js` kütüphane ve Fen laboratuvarı · `salon.js` konferans salonu · `katlar.js` 3. kat koridoru, sağ yangın merdiveni, toplanma yeri, yürüyüş yolları ve mescit (halı deseni `haliDokusu` içinde) · `ogrenci.js` öğrenciler, nöbetçi öğretmenler ve zil (ders ve teneffüs süreleri `otoZil` içinde) · `bahce.js` oyun parkı, üzüm asması ve gölgelik (yerleri dosyanın başındaki sayılarda) · `doku.js` içerideki panoların fotoğrafları · `drone.js` drone, uçuş, rota ve küçük ekran · `oryantiring.js` zarf oyunu · `ayarlar.js` temalar ve ses düzeyi · `canli.js` öğrenciler, araçlar, hava · `anlatim.js` Ahenk anlatımı ve ortam sesleri · ses modeli depoda durmaz, ilk seslendirmede internetten iner

Ses modeli ve motoru: **Ahenk Cep**, Özgür Güler (https://github.com/ozguradmin/ahenk-turkish-tts), model CC BY 4.0, kod Apache-2.0. Ses yapaydır. Model cihazda çalışır, yazılan metin internete gitmez. Model dosyaları (yaklaşık 26 MB) `hayalettiklerim/defter` deposundan iner; o depoyu silmeyin. Seslendirme internetsiz de çalışsın istenirse o depodaki `ahenk/yerel-motor.js`, `lib/ort/ort-wasm.gz.js` ve `models/m-*.js` dosyaları burada `ahenk/` adlı bir klasöre konur. onnxruntime-web: MIT.

Ölçüler fotoğraflardan göz kararı çıkarılmıştır. Giriş katı ve 1. kat içeriden çekilen fotoğraflara göre yapıldı; arka cephe ve öteki katların içi tahminidir.

Erkek sesi: **Piper** tr_TR-fahrettin-medium (rhasspy/piper-voices, MIT; veri kümesi CC0). Ses yapaydır, cihazda çalışır. Yazı tipleri `fonts/` klasöründedir, Google Fonts'un açık lisanslı (SIL OFL 1.1, Apache 2.0) yazı tipleridir.
