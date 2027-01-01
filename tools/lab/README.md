# Nil grafik laboratuvarı

Bu deney oyundan bağımsız çalışır. Depo kökünde Mac için şu komutları çalıştırın.

```sh
python3 tools/lab/build.py
open dist/lab/index.html
```

Tek HTML dosyası Three.js ve kodla üretilen iki karakteri içerir. Güncel, WebGL destekli bir tarayıcı kullanın. Dosya erişimi engelleniyorsa `python3 -m http.server 3214 --bind 127.0.0.1 --directory dist/lab` ile başlatıp http://127.0.0.1:3214/ adresini açın.

Hapu veya Paneb görünümünde yüz oranlarını ve ifadeyi değiştirin. Sahneyi sürükleyerek kamerayı döndürün. Kaydet düğmesi ayarları bu tarayıcıda saklar. Seçtiğiniz görünümü paylaşmak için JSON dosyasını indirin. Oyunun kayıtları değişmez.

Derlemeden sonra Playwright ve Chromium kuruluysa `node tools/lab/check.cjs` ile kontrol edin. Sistem Chromium yolunu gerekirse CHROMIUM ortam değişkeninde belirtin.

[Sanat ölçütleri](../../ART_DIRECTION.md) · [Geliştirme sırası](../../ROADMAP.md) · [Görevler](../../TASKS.md)
