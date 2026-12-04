# Damla — Haftalık Yağış Tahmini

BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi (2026–2027 Güz)

| | |
|---|---|
| **Öğrenci no** | B231210085 |
| **Ad Soyad** | İlke Mert |
| **Konu ve varyant** | K12 Hava Durumu · b) Yağış |
| **Ek kural** | 4 · Silerken onay ("Emin misiniz?" / "Vazgeç") |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`, anahtar `@damla/kaydedilenler`) |
| **APK** | _(EAS build bağlantısı buraya)_ |
| **Ekran kaydı (≤ 1 dk)** | _(YouTube / Drive bağlantısı buraya)_ |

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](docs/ekran-goruntuleri/liste.png) | ![Detay](docs/ekran-goruntuleri/detay.png) | ![Kaydedilenler](docs/ekran-goruntuleri/kaydedilenler.png) |

## Ekranlar

- **Liste (Şehirler):** Arama kutusuna yazılan şehir Open-Meteo Geocoding API'de aranır, sonuçlar `FlatList` ile listelenir (`name`, `admin1`, `country`). Arama büyük/küçük harfe duyarsızdır.
- **Detay:** Seçilen şehir `route.params` ile gelir; enlem/boylam ile 7 günlük yağış tahmini çekilir. Paralel diziler tek nesne dizisinde birleştirilip `FlatList` ile gösterilir; `weather_code` emojiye çevrilir. "Kaydet / Kaydedilenlerden çıkar" düğmesi buradadır.
- **Kaydedilenler:** Kaydedilen şehirler AsyncStorage'da tutulur; uygulama kapatılıp açılınca yerinde durur. Çıkarırken onay sorulur.

## Kullanılan API'ler

- Liste: `https://geocoding-api.open-meteo.com/v1/search?count=10&language=tr&name={arama}`
- Detay: `https://api.open-meteo.com/v1/forecast?latitude={enlem}&longitude={boylam}&timezone=Europe%2FIstanbul&daily=precipitation_sum,precipitation_probability_max,weather_code`

## Çalıştırma

```bash
npm install
npx expo start            # aynı ağda değilse: npx expo start --tunnel
```

APK: `eas build -p android --profile preview`
