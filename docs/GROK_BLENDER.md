# Grok Build için Blender portre görevi

Bu görev [oyunun genel grafik tasarımı](../ART_DIRECTION.md) kapsamındaki ilk teslimdir.

Paneb, Hapu, muhafız ve kâtibin sanat yönetimini ve Blender tasarımını üstlen. Önce AGENTS.md ve ART_DIRECTION.md dosyalarını oku. #39 dalından ayrı bir dal oluştur. Yerel değişiklikleri koru.

## Görsel hedef

Oyuncu #39 Blender denemesini beğenmedi. docs/portre39/karsilastirma.webp içindeki sol sütun canlı oyunu gösteriyor. Diğer iki sütun önceki denemeler. Onları hedef stil olarak alma. site/art/faces/ içindeki özgün çizimlerden karakterlerin yaşını, siluetini, bakışını ve kıyafet ayrıntılarını incele. Özellikle Hapu'nun yaşını ve Paneb'in gençliğini küçük ekranda ayırt edilebilir kıl. Muhafız ve kâtibin yüzleri başlıkları olmadan da ayırt edilebilsin.

Biçim, ışık, malzeme ve modelleme kararları sana ait. tools/blender-portre/char31.py üretim altyapısını değiştirebilir veya yeni bir Blender betiği yazabilirsin. Eski devir notlarındaki sayısal oranlar bağlayıcı değil.

## Teslim

1. Dört karakterin nötr portresini Blender'da üret. Her birini canlı çizimle yan yana hem büyük hem 96 piksel boyutta incele. Gerekli düzeltmeleri uygula.
2. Yeni betikleri ve karşılaştırmayı docs/grok-portre/ altında belgele. Üretim komutunu ve Blender sürümünü yaz. Büyük çalışma dosyalarını oyun paketine ekleme.
3. İlk incelemeye yalnızca bu dört tasarımı sun. Stil onayından sonra src/chars3d.txt kare sırasına göre Paneb ve Hapu için 4×3, muhafız ve kâtip için 3×1 şeffaf WebP üret. tools/blender-portre/sheets39.py teknik referanstır.
4. site/ ve src/ içeriğini değiştirme. Değişiklikleri ayrı bir dalda incelemeye sun. Birleştirme ve yayın yapma. Codex denetimi için karşılaştırma yolunu, dalı ve commit kimliğini bildir.
