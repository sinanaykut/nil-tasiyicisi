# Nil Kervancısı — Sürüm Geçmişi (CHANGELOG)

Önemli geliştirme ve düzeltmeler git geçmişi üzerinden ters kronolojik sırayla kaydedilir.

## Yayınlanmamış (Aşama 1 — Paket 2)
- 20 NPC/meyhane portresi (`3×1`, `1440×480` → `1080×360`, `cwebp -q 80 -m 6 -sharp_yuv`) optimize edildi; `site/art/faces/` toplam **7,0 MB → 3,0 MB (−%57)**, `site/` **8,6 MB → 4,7 MB**, `dist/nil-kervancisi-site.zip` **9,4 MB → 5,3 MB (−%44)**.
- Mennefer `T3.stats()` gerçek ölçümü (`calls: 26`, `tris: 44.149`, `edges: 12.174`, `frameTris: 140.934`, `geos: 16`, `tex: 2`) `PERFORMANCE.md` ve `TASKS.md`ye işlendi.

## PR #37 — Aşama 1 Performans Paketi 1 (`b7c784b`)
- 8 ana karakter portresi (`4×3`, `1920×1440` → `1280×960`, `q=84`) optimize edildi (`site/art/faces/` 7,0 MB → 4,7 MB).
- 3B harita masası arazi ızgarası `MGN` `256` → `128` indirildi (131.072 → 32.768 üçgen).
- `toTitle` ve `doLoadSlot` yollarına `dzStopScene()` temizliği eklendi.

## PR #36 — Aşama 0 Kalıcı Belgeler ve Aşama 1 Baz Denetimi (`b3d20f8`)
- Kalıcı proje belgeleri oluşturuldu ve güncellendi: `ROADMAP.md`, `TASKS.md`, `CHANGELOG.md`, `PERFORMANCE.md`, `ART_DIRECTION.md`, `AGENTS.md`.
- İlk performans ve dosya boyutu denetimi (`PERFORMANCE.md`) kaydedildi. Oyun mekaniklerinde ve grafiklerde değişiklik yapılmadı.

## PR #35 — Kervan akıcılığı ve uyarlanabilir çözünürlük (`5aec9d6`)
- Kervan sahnelerinde çizim ve dokunma alanları eşleştirildi.
- Yavaş karelerde (`slowFrames >= 8`) piksel bütçesini düşüren uyarlanabilir çözünürlük eklendi (`src/desert49.txt`).

## PR #34 — Oyun akışı, mini oyunlar ve şehir yaşamı (`9600b6e`)
- Karakter portrelerinin çift görünmesi engellendi ve batık dalışından önce ambar kapasitesi kontrolü eklendi (`test-dive-entry.cjs`).
- Şehirdeki yayalar detaylandırıldı ve hayvanların adımları canlandırıldı.
- Ticaret koşullarına göre pazarlık gerekçeleri çeşitlendirildi.
- Kaya mezarında duvar ipuçları ve tavan dayanımı eklendi.
- Karşılaşma sırası ve seri geri bildirimi çeşitlendirildi.
- Kürek yarışında davul ritmi ve güçlü çekişler görselleştirildi (`test-rowing.cjs`).
- Uzun sefer botu (`t153_28.js`) dalış ve yarışa uyarlandı.

## PR #33 — Mennefer taş işçiliği ve etiket yerleşimi (`8c040d8`)
- Mennefer'de piramit taşları, çatılar, gölgeler ve etiket yerleşimi geliştirildi (`src/town29.txt`).

## PR #32 — Mennefer pilot yenilemesi ve portre lazy-load (`722597d`)
- Karakter portrelerinin başlıkta topluca indirilmesi kaldırılarak gerektiğinde yüklenmeye geçildi (`src/chars3d.txt`).
- Mennefer Nil yüzeyi, tapınak kapısı ve meydanı yenilendi; tapınak bordür ve güneş diskleri eğimli kule yüzeylerine hizalandı.

## PR #31 — Ekonomik ajan kuralları (`4d14b6d`)
- `AGENTS.md` içine ekonomik ajan kullanımı ve son denetim ilkeleri eklendi.
- `tools/qa/ozet.sh` ile derleme ve Node regresyon testleri için kısa günlük özeti aracı eklendi.

## PR #30 — Gece teması kontrastı ve etiketler (`6a2e929`)
- Gece temasındaki kontrast ve şehir etiketlerinin yerleşimi düzeltildi.

## PR #29 — Yedek doğrulama ve yarım kalan yolculuk (`f9c5baf`)
- Yedekler yüklenmeden önce doğrulandı; yarım kalan yolculuk geri getirme akışı güçlendirildi.

## PR #28 — Görsel denetim düzeltmeleri (`5b629ca`, `nil-v69`)
- Çöl ufuk tepesi, gökyüzü kadrajı, kamp ateşi açıklığı, Abu kaya kesişmesi ve Harga çadır ölçeği düzeltildi.

## PR #27 — Ses, bellek ve çöl performansı (`4712d3a`, `nil-v68`)
- Çöl/mezar müzik kimlikleri ve rüzgâr ambiyansı düzeltildi.
- `CH3D.stage` RAF sızıntısı giderildi; çöl ufuk tepelerinde `InstancedMesh` kullanıldı.

## PR #26 — NPC ve meyhane portreleri (`1796d41`, `nil-v67`)
- 10 NPC ve meyhane portresi eklendi (`28/29` illüstrasyonlu kadro; eksik: `tv7`).

## PR #25 — Sanat ve ses bütünlüğü (`d8bee9d`, `nil-v66`)
- 3B/2B çakışan nesneler temizlendi; Merenre portresi ve çöl/mezar/pazar müzik modları eklendi.

## PR #24 — CC0 3B modeller (`1afe453`, `nil-v65`)
- `gltfpack` ile küçültülmüş 7 adet CC0 `.glb` modeli (`site/art/models/`, toplam ~72 KB) eklendi.

## PR #23 — PBR ışıklandırma ve su detayları (`15419fb`, `nil-v64`)
- Su kostikleri, kerpiç/kumtaşı rölyef detayları ve çöl atmosfer iyileştirmeleri eklendi.
