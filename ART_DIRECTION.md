# Nil Kervancısı — Sanat ve Grafik Standartları (ART_DIRECTION)

Bu belge tüm 3B, 2B/SVG, arayüz ve mini oyun ekranlarının paylaşacağı ortak görsel dili tanımlar.

## Grok Build için tasarım görevi

Oyunun sanat yönetimini ve tüm grafik tasarımını Grok Build üstlenir. Codex teknik entegrasyonu, performansı ve testleri denetler. Görsel seçim ve canlı yayın kararı proje sahibine aittir.

| Alan | Grok’un tasarım kapsamı |
|---|---|
| Karakterler | Blender portreleri, ifadeler, 2B çizimler, şehirdeki insanlar ve hayvanlar, hareketler |
| Dünya | Şehir mimarisi, harita, Nil, gemiler, kervan, çöl, ışık, gölge ve hava efektleri |
| Arayüz | Açılış ekranı, menüler, ticaret ekranları, tipografi, ikonlar ve bildirimler |
| Mini oyunlar | Pazarlık, mezar, mücadele, kürek yarışı, batık ve diğer karşılaşmaların sahneleri ve görsel geri bildirimleri |

### İlk teslim ve devamı

1. [Dört karakterin önizlemesi](docs/GROK_BLENDER.md) ile başla. #39’daki eski Blender denemelerini onaylanmış tasarım sayma.
2. Aynı görsel dili Mennefer, Nil seyahati ve kervan için birer örnek ekranda göster. Her birinde arayüzü de göster. Kervanda 2B ve 3B yol, engel ve karakter konumlarını yan yana karşılaştır.
3. Önizlemeleri oyun paketinin dışında tut. Stil seçilince her alanı ayrı bir dalda uygula. Oyun kurallarını ve kayıt biçimini koru.
4. Her teslimde telefon ve masaüstü için önceki ve yeni görünümü, dosya boyutu farkını, dalı ve commit kimliğini paylaş. Codex aynı sahnelerde kare sürelerini, dokunma alanlarını ve 2B uyumluluğunu kontrol eder. Büyük model ve doku dosyalarını web paketine ekleme.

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
