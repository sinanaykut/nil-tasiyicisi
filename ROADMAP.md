# Nil Kervancısı — Uzun Vadeli Geliştirme Planı (ROADMAP)

Bu belge, Nil Kervancısı'nın öncelik sırasına göre geliştirme yol haritasını tutar. Güncel görev durumları için [`TASKS.md`](TASKS.md), sürüm geçmişi için [`CHANGELOG.md`](CHANGELOG.md), performans ölçümleri için [`PERFORMANCE.md`](PERFORMANCE.md), görsel standartlar için [`ART_DIRECTION.md`](ART_DIRECTION.md), ajan kuralları için [`AGENTS.md`](AGENTS.md) dosyalarına bakın.

## Temel Tasarım Öncelikleri

1. Akıcı performans (hedef: Samsung Galaxy S26 412×915 dikey ve M1 MacBook)
2. Kolay anlaşılır oynanış ("annemin bile rahat oynayabileceği kadar sade")
3. Tutarlı ve kaliteli stilize 3B/izometrik sanat tasarımı
4. Eğlenceli ve tekrar oynanabilir mekanikler
5. Düşük dosya boyutu
6. Tarihsel Antik Mısır atmosferi

---

## Aşama 0 — Proje Yönetimi ve Kalıcı Hafıza
- **Öncelik:** Çok yüksek
- **Kapsam:** `ROADMAP.md`, `TASKS.md`, `CHANGELOG.md`, `AGENTS.md`, `PERFORMANCE.md`, `ART_DIRECTION.md` belge yapısının kurulması ve her geliştirmeden sonra güncel tutulması.

## Aşama 1 — Genel Performans Optimizasyonu
- **Öncelik:** Kritik
- **Önce ölçüm, sonra optimizasyon:**
  - FPS ve kare süreleri (şehir: kararlı 30 FPS / 33,3 ms; aktif mini oyunlar: 60 FPS / 16,7 ms hedefi)
  - CPU/GPU kullanımı ve WebGL draw call / poligon / program sayıları
  - Bellek tüketimi ve uzun oyunlarda sızıntı kontrolü
  - Gereksiz DOM güncellemeleri ve SVG animasyon maliyetleri
  - Sahne geçişlerindeki takılmalar, ilk açılış süresi, toplam indirilen boyut
- Gerçek cihaz (Samsung Galaxy S26, M1 MacBook) ölçümleri ile headless referans ölçümlerinin karşılaştırılması.

## Aşama 2 — Kervan Seyahatinin Geliştirilmesi
- **Öncelik:** Kritik
- **Grafik:** Hayvan anatomisi, doğal bacak/yürüyüş animasyonları, yük salınımı, ayak izi ve kum tozu, çeşitli kumullar, kaya/vaha iyileştirmeleri, atmosferik kum fırtınası, gece gökyüzü, kamp ateşi/çadır detayları, kamera ve perspektif tutarlılığı.
- **Oynanış:** Anlamlı rota seçimleri, su ve yorgunluk yönetimi, dinamik hava koşulları, risk/ödül dengesi, rastgele karşılaşmalar, mini oyun çeşitliliği.
- **Kalite kapısı:** 2B–3B arası ani geçişler ve performans düşüşleri giderilecek.

## Aşama 3 — Genel Grafik ve Sanat Bütünlüğü

### Grafik laboratuvarında geliştirme sırası

Bu sıra, 3–6. aşamalardaki grafik çalışmalarının [laboratuvarda](tools/lab/README.md) nasıl deneneceğini gösterir. [Görsel ölçütler](ART_DIRECTION.md) ve [güncel görevler](TASKS.md) birlikte izlenir.

1. **Karakterler.** Hapu ve Paneb ile yüz, saç, anatomi, kumaş kıvrımları ve hareketleri önden ve yandan sınayalım. Önce bekleme ve konuşma, ardından yürüyüş.
2. **Şehirler.** Sekiz şehrin mevcut kimliklerini mimari, tezgâhlar ve yüklerle ayıralım. İnsanlar ve hayvanlar birbirinin içinden geçmeden dolaşsın.
3. **Doğa.** Nil üzerinde yansıma, rüzgârla uyumlu yelken ve palmiye hareketi, gün batımı ve gece ışığı deneyelim.
4. **Geçişler.** Limana yaklaşma, kervan yolculuğu ve şehir girişleri için kısa, atlanabilir kamera hareketleri hazırlayalım.
5. **Performans.** Her adımda dosya boyutunu ve kare sürelerini kaydedelim. Galaxy S26 ve M1 MacBook ölçümlerine göre çözünürlük, gölge ve kalabalık ayrıntısını otomatik ayarlayalım. Elle seçim korunsun.
6. **Ana oyuna aktarım.** Beğenilen görünümleri ekran ekran taşıyalım. Her aktarımda eski kayıtları, çevrimdışı açılışı, ilk karede çift portre oluşmadığını ve önceki görünüme dönüşü sınayalım.
- **Öncelik:** Çok yüksek
- Ortak renk paleti, ışıklandırma, gölge sistemi, materyal tasarımı, ölçek standardı, animasyon ilkeleri, tutarlı ikon/arayüz dili ve prosedürel doku üretimi.
- Her görsel değişikliğin dosya boyutu ve performansa etkisi düzenli ölçülecek.

## Aşama 4 — Şehirlerin Özgünleştirilmesi
- **Öncelik:** Yüksek
- **Mevcut oyun verisindeki 8 şehir** (`src/core.txt` `CITIES`):
  1. **Per-Bastet** — Delta limanı, kedi tanrıçanın şehri *(not: planda anılan "İunu" mevcut oyunda yer almamaktadır; yeni şehir eklenecekse ayrı kapsam olarak değerlendirilecektir)*
  2. **Mennefer** — Piramitler, taş işçiliği, anıtsal mimari, kraliyet tersanesi ve Hapu'nun evi
  3. **Abidos** — Osiris tapınağı, kutsal yapılar ve mezar mimarisi
  4. **Vaset** — Teb, büyük tapınaklar, zenginlik ve törenler
  5. **Abu** — Elefantin adası, granit kayalar ve güney geçidi
  6. **Siwa** — Amun kâhininin vahası, hurmalıklar ve kuyu
  7. **Harga** (`kharga`) — Hibis tapınağı ve hurma bahçeleri
  8. **Saww** — Kızıldeniz limanı ve Punt gemileri
- **Şehir yaşamı:** Pazarda hareket eden tüccarlar, yük taşıyan işçiler, etkileşimli halk, kıyafet/meslek çeşitliliği, kediler/köpekler/eşekler/kuşlar, rüzgârda kumaşlar, atölye ve iskele yükleme animasyonları.

## Aşama 5 — Nil Nehri ve Gemi Seyahati
- **Öncelik:** Yüksek
- Prosedürel su dalgaları, hafif yansımalar, gemi izi, kürek-su etkileşimi, rüzgârda yelken, kıyı çeşitliliği, sazlık/papirüs, balık/timsah/su kuşu, diğer ticaret gemileri, gün doğumu/batımı, fırtına/yağmur efektleri, gemi hasarının görselleştirilmesi.
- Her efektin düşük performanslı cihaz / 2B alternatifi korunacak.

## Aşama 6 — Karakter ve Hayvan Tasarımları
- **Öncelik:** Orta-yüksek
- Ana karakter görsel kalitesi, portre ile 3B/oyun içi model uyumu, yüz ifadeleri/duygular, döneme uygun kıyafetler, mesleklere göre çeşitlilik, doğal yürüme/koşma/çalışma ve hayvan hareketleri, çevre etkileşimi.

## Aşama 7 — Mini Oyunların Geliştirilmesi
- **Öncelik:** Yüksek
- **Pazarlık:** Tüccar kişilikleri, sabır/güven, arz-talep etkisi, farklı ikna yöntemleri, riskli teklifler, tekrar azaltma.
- **Kaya mezarı:** Prosedürel oda düzenleri, hiyeroglif bulmacaları, tuzaklar, gizli geçitler, meşale ışığı, risk/ödül artışı.
- **Silahlı mücadele:** Zamanlamalı saldırı/savunma, düşman davranışları, dayanıklılık, karşı saldırı, silah çeşitliliği, etkileyici animasyonlar.
- **Kürek yarışı:** Ritim/zamanlama, dayanıklılık, rakip stratejileri, akıntı etkisi, su sıçramaları, dinamik kamera.
- **Batık keşfi:** Oksijen yönetimi, akıntılar, su altı ışığı, farklı batık düzenleri, nadir hazineler, riskli bölgeler.
- **Diğer mini oyunlar:** Tapınak bulmacaları ve meyhane oyunlarının (Senet, Mehen, Tazı ve Çakal, kısa oyunlar) tekrar oynanabilirlik, kontrol kolaylığı ve görsel tutarlılık değerlendirmesi.

## Aşama 8 — Ekonomi ve Oyun Dengesi
- **Öncelik:** Orta
- Dinamik arz-talep, şehre özel üretim, mevsimsel fiyat değişimleri, kıtlık/bolluk, rakip tüccarlar (Sethi), ticari itibar, borç/finansman dengesi, ticaret sözleşmeleri, kaçakçılık riskleri ve alternatif kazanma stratejileri. Tek rotayla kolay kazanmayı önleme.

## Aşama 9 — Hikâye ve Tekrar Oynanabilirlik
- **Öncelik:** Orta
- Karakterlere özel hikâyeler, zincirleme görevler, ahlaki seçimler, uzun vadeli sonuçlar, rastgele dünya olayları, farklı oyun sonları, başarımlar, yeni başlangıç senaryoları.

## Aşama 10 — Ses ve Atmosfer
- **Öncelik:** Orta
- Şehre özgü ortam sesleri, Nil nehri, pazar kalabalığı, hayvan sesleri, rüzgâr/kum fırtınası, tapınak atmosferi, dinamik müzik geçişleri. Dosya boyutunu düşük tutmak için Web Audio API tabanlı prosedürel ses üretimi öncelikli.

## Aşama 11 — Kullanıcı Deneyimi ve Erişilebilirlik
- **Öncelik:** Sürekli / yüksek
- Tek elle mobil kullanım, büyük dokunma alanları, gereksiz metinlerin azaltılması, anlaşılır öğretici, renk körlüğüne uygun göstergeler, hareket azaltma seçeneği, oyun içi yardım, kayıt/devam güvenilirliği, yatay ve dikey ekran uyumluluğu.
