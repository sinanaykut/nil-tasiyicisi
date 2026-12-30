# Nil Kervancısı — Performans Ölçümleri ve Denetim Raporu (PERFORMANCE)

> **Ölçüm ortamı:** Headless Chromium (`--enable-webgl --use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`), 1280×720 (`deviceScaleFactor: 1`), yerel HTTP sunucusu (`dist/site/`).
> **Tarih / Sürüm:** 2026-12-18 · `main` (`5aec9d6`, PR #35 sonrası).
> **Önemli not:** SwiftShader yazılımsal WebGL kullanır; mutlak FPS ve milisaniye değerleri gerçek cihazdan (M1 MacBook, Samsung Galaxy S26) daha yavaş görünür. Bu rapor **göreli dar boğazları, dosya boyutlarını, üçgen/draw call sayılarını ve bellek eğilimini** saptamak için baz (baseline) ölçümdür.

## 1. Performans Hedefleri

| Ölçüm | Hedef |
|---|---|
| Şehir sahneleri | Kararlı 30 FPS (≤ 33,3 ms) |
| Aktif mini oyunlar | 60 FPS hedefi (≤ 16,7 ms) |
| Bellek (JS Heap) | Uzun oyunlarda sürekli artış olmaması |
| Dosya boyutu | Mevcut boyuta minimum ek yük |

---

## 2. Dosya Boyutu Analizi (Güncel / PR #37 + Paket 2)

| Dosya / Klasör | Baz (PR #35) | Güncel | Kazanç |
|---|---|---|---|
| `site/` (toplam) | **8,6 MB** | **4,7 MB** | **−3,9 MB (−%45)** |
| `site/art/faces/` (28 `.webp`) | **7,0 MB** | **3,0 MB** | **−4,0 MB (−%57)** |
| — 8 ana karakter portresi (`4×3`, `1280×960`, `q=84`) | **4,48 MB** | **~1,71 MB** | **−%61** |
| — 20 NPC/meyhane portresi (`3×1`, `1080×360`, `q=80`) | **~2,6 MB** | **~1,13 MB** | **−%56** |
| `site/three.min.js` | **592 KB** | **592 KB** | — |
| `site/art/scenes/` (2 `.webp`) | **400 KB** | **400 KB** | — |
| `site/art/models/` (7 `.glb`) | **72 KB** | **72 KB** | — |
| `dist/nil-kervanci.html` | **3,5 MB** | **3,5 MB** | — |
| `dist/nil-kervancisi-site.zip` | **9,4 MB** | **5,3 MB** | **−4,1 MB (−%44)** |
| `src/` (toplam) | **3,7 MB** | **3,7 MB** | — |

> **PR #32 kazanımı:** Başlık ekranında portreler topluca indirilmediği için ilk açılışta 7,0 MB yerine yalnızca **300 KB** `.webp` indirildi.

---

## 3. Headless Chromium Baz Ölçümleri (PR #35 Sonrası)

### 3.1 İlk Açılış (`title`)

| Metrik | Ölçülen Değer | Not |
|---|---|---|
| İlk `DOMContentLoaded` | **1.917 ms** | 3,5 MB tek HTML ayrıştırması dahil |
| İlk transfer (açılış) | **3.937 KB** (~3,85 MB) | `.html`: 3,71 MB, `.webp`: 300 KB, `.glb`: 20 KB, manifest: 585 B |
| HTTP istek sayısı | **9** | Düşük istek sayısı iyi |
| DOM düğümü / SVG | **1.152** / **37** | Başlık ekranı için normal-orta düzey |
| JS Heap (`used` / `total`) | **49,30 MB** / **109,76 MB** | Başlangıç noktası |

### 3.2 Şehir Sahneleri (`1280×720`, `dpr=1`)

| Sahne | `avgRafMs` (SwiftShader) | JS Heap (`usedMB`) | DOM Düğümü | SVG |
|---|---|---|---|---|
| Mennefer (ilk 3B şehir) | **138,1 ms** | **211,79 MB** | 1.321 | 41 |
| Vaset | **47,6 ms** | **302,25 MB** | 1.349 | 41 |
| Siwa (vaha) | **38,1 ms** | **385,90 MB** | 1.295 | 40 |

**Mennefer `window.__nil.fn.t3().stats()` (PR #37 sonrası ölçüm):**
- `calls`: **26** draw call · `geos`: **16** · `tex`: **2** · `cached`: **1**
- `tris` (statik şehir): **44.149** · `edges`: **12.174** (kontur quadları: 24.348 üçgen)
- `frameTris` (toplam tek kare): **140.934** (statik `toon` + `ink` = 88.298, `lines` = 24.348, kalan ~28K dinamik/tekne/yürüyen/GLB)
- `build`: **377 ms** (`kit:70 bake:85 lines:90 ground:377`) · `firstMs`: **5.991 ms** (SwiftShader)

### 3.3 3B Harita Masası (`tvMap.stats()`)

| Metrik | Ölçülen Değer | Değerlendirme |
|---|---|---|
| `tris` (üçgen) | **294.493** | **Çok yüksek** (küçük bir izometrik harita penceresi için) |
| `calls` (draw call) | **67** | Orta-yüksek (instancing/batching fırsatı var) |
| `geos` / `tex` / `progs` | **89** / **40** / **28** | 28 ayrı shader programı derleme maliyeti yaratıyor |
| `buildMs` | **5.855 ms** | Harita kurulumu yavaş |
| `firstMs` | **1.499 ms** | İlk kare gecikmesi |
| En uzun tek dilim | **3.384 ms** (`p0>undefined`) | Tek seferde ağır derleme / ana iş parçacığı bloklaması |
| Diğer ağır dilimler | `upd>comp0`: **1.244 ms**, `comp0>comp1`: **816 ms** | Shader derleme takılmaları |
| Boyut (`W×H`, `pr`) | `664×461`, `pr=1` | |

---

## 4. Önem Sırasına Göre Tespit Edilen Performans Sorunları

1. **P0 — Şehir geçişlerinde yüksek JS Heap artışı (`49 → 212 → 302 → 386 MB`)**
   - Her şehir geçişinde `+80–160 MB` artış gözlemlendi. Prosedürel müzik sentez tamponları, `town3` önbelleği (`CACHE`) veya dispose edilmeyen nesnelerden kaynaklanıp kaynaklanmadığı GC zorlanarak doğrulanmalıdır.
   - **Beklenen fayda:** Uzun mobil oturumlarda sekme çökmesi (OOM) ve GC kaynaklı takılma riskinin ortadan kalkması.

2. **P0 — `site/art/faces/` portre boyutları (7,0 MB / `site/` toplamının %81'i)**
   - 8 ana karakter portresi tek başına **4,48 MB** (dosya başı 471–630 KB). Telefon ekranında küçük/orta çerçevede gösterilen görseller için gereksiz yüksek boyut.
   - **Beklenen fayda:** Yaklaşık **%55–75** boyut düşüşü (~3–5 MB tasarruf); PWA önbellek ve mobil ağ yükünün ciddi azalması.

3. **P1 — 3B Harita Masası üçgen sayısı ve ilk açılış takılması (`294.493 tris`, `buildMs: 5.855 ms`)**
   - 89 geometri, 28 program ve ~295 bin üçgen; `p0` diliminde **3.384 ms** bloklama.
   - **Beklenen fayda:** LOD/sadeleştirme ve paylaşımlı materyal ile üçgen sayısının <80.000 seviyesine ve harita açılış gecikmesinin belirgin biçimde altına inmesi.

4. **P1 — Tek HTML derlemesinin ilk yükleme boyutu (3,5 MB, `DOMContentLoaded: 1.917 ms`)**
   - Gömülü `src/chars33.dat` (652 KB) ve kaynak birleşimi ilk ayrıştırmayı büyütüyor.
   - **Beklenen fayda:** İlk açılış süresinde ve bellek tepe değerinde düşüş.

5. **P2 — `town29.txt` / `desert49.txt` gerçek cihaz FPS ve `T3.stats()` baz ölçümü**
   - PR #35'te `desert49.txt` için eklenen uyarlanabilir piksel bütçesi (`190k` / `360k`, `slowFrames >= 8`) gerçek Samsung Galaxy S26 (412×915, 120 Hz) ve M1 MacBook cihazlarında doğrulanmalı; `T3.stats()` `calls`/`tris`/`geos` sayıları eksiksiz kaydedilmeli.

6. **P2 — Çöl/mezar sahnesinden ana menüye dönüşte kaynak temizliği**
   - Mevcut statik incelemede `src/ui/14-input.txt` (`toTitle`, `importSaves`) ve `src/ui/04-feedback-sheets.txt` (`doLoadSlot`) yollarında `dzStopScene()` çağrısının eksik olabileceği görülmüştür. Optimizasyon/hata düzeltme fazında doğrulanıp giderilmelidir.

---

## 5. Mevcut İyi Uygulamalar (Korunmalı)

- Tek paylaşımlı WebGL renderer (`V3` `GLS` claim/release).
- `town29.txt` içinde halk, hareketli öğeler ve `.glb` modeller için `InstancedMesh` kullanımı.
- `desert49.txt` içinde uyarlanabilir piksel bütçesi ve `slowFrames` düşüşü (PR #35).
- `chars3d.txt` içinde portrelerin başlıkta toplu indirilmemesi (PR #32).
- `site/art/models/` altında 7 `.glb` modelin toplam yalnızca **72 KB** olması.
- `tools/qa/ozet.sh` ile düşük günlük maliyetli derleme + 13 Node regresyon testi.
