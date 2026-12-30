# Nil Kervancısı — Güncel Görev Listesi (TASKS)

Bu dosya aktif, bekleyen ve tamamlanmış görevleri tek yerde izler. Uzun vadeli aşamalar için [`ROADMAP.md`](ROADMAP.md), ölçümler için [`PERFORMANCE.md`](PERFORMANCE.md) dosyasına bakın.

## Tamamlanan Çalışmalar (PR #23 – PR #35)

- [x] Karakter portrelerindeki çift görüntü sorununun giderilmesi (PR #34)
- [x] Şehirdeki yayaların detaylandırılması ve hayvan adımlarının canlandırılması (PR #34)
- [x] Ticaret koşullarına göre pazarlık gerekçelerinin çeşitlendirilmesi (PR #34)
- [x] Kaya mezarında duvar ipuçları ve tavan dayanımı eklenmesi (PR #34)
- [x] Silahlı mücadelede karşılaşma sırası ve seri geri bildiriminin çeşitlendirilmesi (PR #34)
- [x] Kürek yarışında davul ritmi ve güçlü çekiş görselleştirmesi (PR #34)
- [x] Batık dalışından önce ambar kapasitesi kontrolü ve dalışta öğretici uyarının kaldırılması (PR #34)
- [x] Uzun sefer botunun (`t153_28.js`) dalış ve yarışa uyarlanması, `test-dive-entry.cjs` ve `test-rowing.cjs` testleri (PR #34)
- [x] Mennefer Nil yüzeyi, tapınak kapısı, meydan, piramit taşları, gölgeler ve etiket yerleşimi (PR #32, PR #33)
- [x] Karakter portrelerinin başlıkta toplu indirilmesi yerine gerektiğinde (lazy) yüklenmesi (PR #32)
- [x] Kervan sahnelerinde çizim/dokunma eşleştirmesi ve yavaş karelerde uyarlanabilir çözünürlük (PR #35)
- [x] Ekonomik ajan kuralları ve `tools/qa/ozet.sh` kısa özet aracı (PR #31)
- [x] Gece teması kontrastı ve yedek doğrulama / yarım kalan yolculuk iyileştirmeleri (PR #29, PR #30)
- [x] Çöl/mezar/pazar müzik modları, `CH3D.stage` RAF sızıntısı düzeltmesi, `InstancedMesh` çöl tepeleri ve 7 CC0 `.glb` model (PR #24–#28)
- [x] Aşama 0: Kalıcı proje belgeleri (`ROADMAP.md`, `TASKS.md`, `CHANGELOG.md`, `PERFORMANCE.md`, `ART_DIRECTION.md`, `AGENTS.md`)
- [x] Aşama 1 (ilk faz): Dosya boyutu, açılış ve headless performans baz ölçümlerinin çıkarılması

## Devam Eden / Sıradaki Görevler

### Aşama 1 — Performans Optimizasyonu
- [x] **P0 — `site/art/faces/` boyutu optimizasyonu:** 8 ana karakter portresi (`1280×960`, `q=84`) ve 20 NPC/meyhane portresi (`1080×360`, `q=80`) sıkıştırıldı; `site/art/faces/` **7,0 MB → 3,0 MB (−%57)**, `dist/nil-kervancisi-site.zip` **9,4 MB → 5,3 MB (−%44)** (PR #37 + mevcut PR)
- [x] **P1 — 3B harita masası arazi üçgen azaltımı:** `MGN` `256` → `128` (131.072 → 32.768 üçgen, PR #37)
- [x] **P2 — Mennefer `T3.stats()` ölçümü ve çöl sahne temizliği:** `calls: 26`, `tris: 44.149`, `edges: 12.174`, `frameTris: 140.934`, `geos: 16`, `tex: 2`; `toTitle`/`doLoadSlot` için `dzStopScene()` eklendi (PR #37)
- [ ] **P0 — JS Heap artışı incelemesi:** Şehir geçişlerinde `usedJSHeapSize` artışının GC zorlanarak gerçek sızıntı mı yoksa `snd-syn` / `town3` önbellek davranışı mı olduğunu ayır
- [ ] **P1 — Tek HTML / açılış boyutu (3,5 MB):** `src/chars33.dat` (652 KB) ve kaynak birleşiminin ilk yükleme maliyetini azaltma seçeneklerini değerlendir
- [ ] **P1 — Gerçek cihaz ölçümleri:** Samsung Galaxy S26 (412×915, 120 Hz) ve M1 MacBook üzerinde FPS/kare süresi/ısı ölçümlerini `PERFORMANCE.md`ye ekle

### Aşama 2 — Kervan Seyahati
- [ ] Gerçek cihazda PR #35 sonrası kervan performansı ve 2B–3B geçiş değerlendirmesi
- [ ] Hayvan anatomisi, doğal yürüyüş, yük salınımı, ayak izi/kum tozu iyileştirmeleri
- [ ] Kumul, kaya, vaha, kum fırtınası, gece gökyüzü, kamp ateşi/çadır detayları
- [ ] Rota seçimleri, su/yorgunluk yönetimi, dinamik hava ve karşılaşma çeşitliliği

### Aşama 3–11 — Orta ve Uzun Vadeli
- [ ] Aşama 3: Ortak görsel sistem (palet, ışık, gölge, materyal, ölçek, prosedürel doku)
- [ ] Aşama 4: Kalan şehirlerin (`Per-Bastet`, `Abidos`, `Vaset`, `Abu`, `Siwa`, `Harga`, `Saww`) özgünleştirilmesi ve şehir yaşamı *(not: "İunu" mevcut veride yok)*
- [ ] Aşama 5: Nil Nehri ve gemi seyahati efektleri + düşük performanslı alternatifleri
- [ ] Aşama 6: Karakter/hayvan tasarımları ve eksik son portre (`tv7` — Kaptan Weni)
- [ ] Aşama 7: Mini oyun derinleştirmeleri (pazarlık, kaya mezarı, silahlı mücadele, kürek yarışı, batık, meyhane, tapınak)
- [ ] Aşama 8: Ekonomi ve rota dengesi
- [ ] Aşama 9: Hikâye, zincirleme görevler ve tekrar oynanabilirlik
- [ ] Aşama 10: Prosedürel ortam sesleri ve dinamik müzik geçişleri
- [ ] Aşama 11: Mobil UX, erişilebilirlik ve yatay/dikey uyumluluk
