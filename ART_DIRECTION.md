# Nil Kervancısı — Sanat ve Grafik Standartları (ART_DIRECTION)

Bu belge tüm 3B, 2B/SVG, arayüz ve mini oyun ekranlarının paylaşacağı ortak görsel dili tanımlar.

## Hedef Sanat Dili

Özgün, stilize, izometrik ve üç boyutlu bir Antik Mısır dünyası. Sıcak el çizimi/papirüs estetiği ile temiz düşük poligonlu geometrik modellerin birleşimi.

## Renk Paleti

| Rol | Kullanım | Referans |
|---|---|---|
| Sıcak kum / kerpiç | Binalar, yollar, kumullar, zemin | Sıcak sarı-okre, terrakota ve kerpiç tonları |
| Nil suları | Nehir, vaha kuyuları, kıyı | Turkuaz sığlar, lacivert derinlikler, açık köpük |
| Altın | Taç, mücevher, önemli düğmeler, vurgu | Sıcak güneş sarısı ve bronz/altın |
| Lapis lazuli | Tapınak süsleri, kutsal eşyalar, kontrast | Koyu mavi ve turkuaz-lapis detayları |
| Mürekkep konturu | Çizgi ve okunabilirlik | `#2B1D14` koyu kahverengi-siyah |

## Atmosfer ve Işıklandırma

- **Gündüz:** Parlak, sıcak güneş ışığı; mavi-turkuaz gökyüzü ve yumuşak kum yansıması.
- **Gün batımı / alacakaranlık:** Kehribar ve kiremit tonları, uzayan gölgeler.
- **Gece:** Derin lacivert gökyüzü, ay ışığı, sıcak meşale ve kamp ateşi vurguları; `data-theme="dark"` Gece Papirüsü temasıyla yüksek kontrast.
- **Gölge:** Yumuşak, düşük maliyetli temas gölgeleri ve tek paylaşımlı `shadowMap` (`PCFSoftShadowMap`).

## Teknik Grafik Kuralları

- **Prosedürel üretim önceliklidir:** SVG, Canvas, GLSL shader, geometrik modelleme ve matematiksel animasyonlar tercih edilir.
- **Düşük dosya boyutu:** Büyük dokular ve ağır 3B modellerden kaçınılır. Portre ve arka plan görselleri gerektiğinde (lazy) yüklenmeli ve WebP boyutları kontrol altında tutulmalıdır.
- **Ortak renderer:** Three.js r128, tek paylaşımlı WebGL renderer (`V3` `GLS` claim/release).
- **Tekrarlanan nesneler:** `InstancedMesh` ve geometry batching tercih edilir (ör. halk, hayvan, taş, çöl tepeleri).
- **2B / 3B uyumu:** 3B kapalıyken (`localStorage['nil-kervanci-3d']='0'`) tüm sahneler 2B/SVG alternatifleriyle aynı okunabilirlikte çalışmalıdır.
- **Ölçek ve anatomi:** Karakter, hayvan, tekne, çadır ve binalar tüm şehir ve yolculuk sahnelerinde tutarlı oranlara sahip olmalıdır.
- **Hareket azaltma:** `prefers-reduced-motion: reduce` tercihi ve sade CSS/SVG animasyonları desteklenmelidir.

## Portre ve Yakın Çekim Standardı

### Nil grafik laboratuvarı

[İlk canlı deneme](https://sinanaykut.github.io/nil-tasiyicisi/lab/) (#40) için seçilen yön, okunaklı siluetler ve yakından görülebilen işçilik. Kumtaşı, keten, koyu mavi ve turkuazı ana yüzeylerde, altını kenar ve takılarda kullan. Tapınak ve yelkende ortak kanat motifi gibi küçük tekrarlarla sahneleri bağla.

- Hapu’nun boncuklu saçları ve mavi giysisi, Paneb’in katlı başlığı ve sakalı uzaktan ayırt edilsin. Yakında göz kapakları, kaşlar ve dudaklar ifadeyi birlikte taşısın.
- Boy çekiminde ayaklar sabit kalsın. Omuz, dirsek ve bilek hareketleri birbirini izlesin. Saç ve kumaş hareketi gövdeyi hafif gecikmeyle takip etsin. Yaka ve takılar cilde gömülmesin.
- Geometriyi ve desenleri mümkün olduğunca kodla üret. Ortak parçaları yeniden kullan. Yeni bir model veya doku eklerken boyut ve kare süresi farkını ölç.
- Aynı kamera ve ışıkla önceki sürümü karşılaştır. Portre, boy ve iskele görünümünü hem dikey telefonda hem masaüstünde incele. Seçilen ayarları JSON olarak sakla.

- Yakın çekim karakterler kodla çizilen SVG (`CH40`, `src/chars40.txt` + `src/chars40.css`) ve gerektiğinde yüklenen portre görselleriyle (`site/art/faces/`) tek bir görüntü yolunu kullanır; çift görüntü (2B+3B üst üste) oluşturulmaz.
- Şehir yürüyenleri ve kalabalık 3B (`src/chars33.txt` + `src/chars33.dat` ve `town29.txt`) olarak kalır.

## Şehir Kimlikleri (Mevcut 8 Şehir)

| Şehir | Özgün Mimari ve Atmosfer |
|---|---|
| Per-Bastet | Delta limanı, sazlıklar, kedi tanrıça tapınağı |
| Mennefer | Piramitler, taş işçiliği, anıtsal meydan, kraliyet tersanesi |
| Abidos | Osiris tapınağı, kutsal yapılar, mezar mimarisi |
| Vaset | Büyük tapınaklar, dikilitaşlar, tören caddeleri, zenginlik |
| Abu | Elefantin adası, koyu granit kayalar, güney iskelesi |
| Siwa | Hurmalıklar, kuyu, kumul çevreli Amun vahası |
| Harga | Hibis tapınağı, hurma bahçeleri, kervansaray |
| Saww | Kızıldeniz limanı, Punt gemileri, tütsü ticareti |
