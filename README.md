# 📚 KitapMatik

Kitap arama, mağazalarda karşılaştırma ve kitap blogu içeren web + Android uygulaması.

## Özellikler
- 🔍 Google Books + Open Library ile kitap arama, YKS/LGS test kitapları için hazır katalog
- 🛒 Mağazalarda karşılaştır: Kitapyurdu, D&R, BKM, Trendyol, Hepsiburada, Amazon (tek dokunuş; uygulamada Trendyol/Hepsiburada uygulamasına derin bağlantı)
- 🔥 Trend Rafı, ⭐ Favoriler, 🏅 Rozetler, 🌙 Karanlık mod
- 📖 Blog: kitap incelemeleri ve okuma listeleri (`android/app/src/main/assets/blog`)

## Yapı
```
android/app/src/main/assets/   → Uygulamanın kendisi (index.html) + blog. Vercel de burayı yayınlar.
android/app/src/main/java/...  → MainActivity (WebView + AdMob), NotificationWorker
api/                           → Vercel fonksiyonları (ads.txt, app-ads.txt, robots, sitemap)
```

## Geliştirme
- Web önizleme: `npm run web` (live-server, http://localhost:5500)
- Android: projeyi Android Studio'da `android/` klasöründen açıp derleyin.
  - compileSdk/targetSdk 36, minSdk 23, AGP 8.10.1, Gradle 8.11.1, JDK 17
- Blog yazıları `_silinecek` dışındaki tek kaynak: `android/app/src/main/assets/blog`

## Reklam
- Android: AdMob (banner, geçiş, yerel reklam)
- Web: AdSense Otomatik Reklamlar (yalnızca web'de yüklenir). Manuel reklam birimleri için
  `index.html` içindeki `ADSENSE_MANUAL_ENABLED` değerini, gerçek `data-ad-slot` kimliklerini girdikten sonra `true` yapın.

## Sürüm 2.1.0 (Aralık 2026)
- Çalışmayan proxy tabanlı fiyat kazıma kaldırıldı → mağaza yönlendirme penceresi
- AdSense yayıncı kimliği düzeltildi, uygulamada AdSense yüklenmiyor
- Blog yeniden yazıldı (7 inceleme + 3 liste), sitemap güncellendi
- targetSdk 36 (Google Play Ağustos 2026 şartı), edge-to-edge kenar boşlukları, AdMob SDK 25.4.0
- Eski React/Capacitor build kopyaları temizlendi (APK varlıkları ~5 MB → ~0,4 MB)
