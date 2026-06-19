# Meal Recipe App

Bu proje, modern mobil uygulama geliştirme standartlarına uygun olarak tasarlanmış, **React Native** ve **Expo** altyapısıyla geliştirilen, aynı zamanda stil yönetimi için en güncel yaklaşım olan **NativeWind v5 (Tailwind CSS v4)** teknolojisini kullanan bir mobil uygulamadır.

## 🎯 Projenin Amacı

Bu projenin temel amacı, Expo (SDK 56) ve NativeWind v5 kullanarak temiz, yönetilebilir ve modern bir stil mimarisine sahip mobil uygulamalar (iOS ve Android) geliştirebilmek için sağlam bir temel oluşturmaktır. Proje, klasik Tailwind yapılandırma dosyasına (`tailwind.config.js`) ihtiyaç duymadan "CSS-first" bir yaklaşımla, React Native uygulamalarında Tailwind CSS sınıflarını kullanmayı mümkün kılar.

Ek olarak proje, navigasyon, veri çekme, video oynatma ve özel liste gösterimleri gibi gelişmiş özellikleri entegre ederek, gerçek dünya uygulamalarında karşılaşılan zorluklara çözüm sunmayı amaçlar.

## 🚀 Kullanılan Teknolojiler

Proje, güncel ve performanslı kütüphaneler etrafında şekillenmiştir:

- **Çatı (Framework):** React Native (0.85.3) & Expo (SDK 56)
- **Stil Yönetimi:** NativeWind v5.0.0-preview & Tailwind CSS v4.3.1 (CSS-first yaklaşımı)
- **Yönlendirme (Navigation):** React Navigation 7 (`@react-navigation/native`, `@react-navigation/stack`)
- **HTTP İstemcisi:** Axios (API istekleri ve veri çekme işlemleri için)
- **Animasyon & Jestler:** React Native Reanimated (4.3) & React Native Gesture Handler
- **Arayüz Elemanları:**
  - `@react-native-seoul/masonry-list`: Pinterest tarzı karmaşık grid listelemeleri için.
  - `react-native-youtube-iframe`: Uygulama içi YouTube videoları oynatmak için.
  - `react-native-heroicons`: Modern ve temiz ikon setleri için.

## 🧠 Kullanılan Yöntemler ve Teknikler

- **CSS-First Stil Mimarisi:** Geleneksel `tailwind.config.js` dosyası yerine Tailwind v4 ile gelen `@theme` ve CSS direktifleri kullanılmıştır. Stil konfigürasyonu doğrudan `global.css` dosyası üzerinden yönetilir.
- **Babel Eklentisi Olmadan Tailwind:** NativeWind v5 mimarisi kullanıldığı için Babel plugin'lerine ihtiyaç duyulmaz; stil dönüştürmeleri doğrudan Metro bundler ve PostCSS üzerinden yapılır.
- **Sayfa Navigasyon Mimarisi:** Projenin başlangıç noktası `index.js` ve `App.js` dosyaları üzerinden sağlanıp, navigasyon mantığı `src/navigation` dizini altında izole edilmiştir.
- **Asenkron Veri Depolama:** Kullanıcı tercihleri ve lokal verileri saklamak için `@react-native-async-storage/async-storage` entegre edilmiştir.
- **Güvenli Alan Yönetimi (Safe Area):** Farklı cihaz çentikleri ve ekran boyutlarıyla uyumlu bir deneyim için `react-native-safe-area-context` uygulanmıştır.

## 📂 Klasör Yapısı

```text
nativewind-app/
├── assets/             # Görseller, ikonlar ve fontlar
├── src/
│   └── navigation/     # Sayfa yönlendirme (React Navigation) ayarları
├── App.js              # Uygulamanın kök bileşeni (Stil importu burada yapılır)
├── index.js            # Expo giriş noktası
├── global.css          # Tailwind CSS v4 direktifleri ve NativeWind teması
├── metro.config.js     # NativeWind'i destekleyen Metro bundler ayarları
├── postcss.config.mjs  # Tailwind v4 için PostCSS konfigürasyonu
└── babel.config.js     # Standart Expo Babel ayarları
```

## 📂 Ekran Görüntüsü

![](./assets/images/ekran.jpg)

## 📂 Video

![](./assets/images/gifvideo.gif)
