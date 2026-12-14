# Damla — Haftalık Yağış Tahmini

BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi (2026–2027 Güz)

| | |
|---|---|
| **Öğrenci no** | B231210085 |
| **Ad Soyad** | İlke Mert |
| **Konu ve varyant** | K12 Hava Durumu · b) Yağış |
| **Ek kural** | 4 · Silerken onay ("Emin misiniz?" / "Vazgeç") |
| **Kalıcı veri yöntemi** | AsyncStorage (`@react-native-async-storage/async-storage`, anahtar `@damla/kaydedilenler`) |
| **APK** | [Damla APK'sını indir](https://expo.dev/artifacts/eas/-LROhcMreZHn4MPLshglet6arnRa6BinIpNiY6L06rA.apk) (EAS Build, `preview` profili) |
| **Ekran kaydı** | [Google Drive'da izle](https://drive.google.com/file/d/1Mva3ttZymRaakFcaipEU5BpFvukx3qLa/view?usp=sharing) |

## Ekran görüntüleri

| Liste | Detay | Kaydedilenler |
|---|---|---|
| ![Liste](docs/ekran-goruntuleri/liste.png) | ![Detay](docs/ekran-goruntuleri/detay.png) | ![Kaydedilenler](docs/ekran-goruntuleri/kaydedilenler.png) |

Ek ekran — Saatlik yağış (bir güne dokununca açılır):

![Saatlik](docs/ekran-goruntuleri/saatlik.png)

## Ekranlar

- **Liste (Şehirler):** Arama kutusuna yazılan şehir Open-Meteo Geocoding API'de aranır, sonuçlar `FlatList` ile listelenir (`name`, `admin1`, `country`). Arama büyük/küçük harfe duyarsızdır.
- **Detay:** Seçilen şehir `route.params` ile gelir; enlem/boylam ile 7 günlük yağış tahmini çekilir. Paralel diziler tek nesne dizisinde birleştirilip `FlatList` ile gösterilir; `weather_code` emojiye ve Türkçe hava durumu yazısına ("Hafif yağmur", "Kapalı"…) çevrilir. "Kaydet / Kaydedilenlerden çıkar" düğmesi buradadır.
- **Saatlik (ek):** Detay'da bir güne dokununca o günün 24 saatlik yağışı (mm, yağış olasılığı, hava durumu) açılır; şehir ve tarih yine `route.params` ile gelir.
- **Kaydedilenler:** Kaydedilen şehirler AsyncStorage'da tutulur; uygulama kapatılıp açılınca yerinde durur. Satıra dokununca Detay açılır. Çıkarırken onay sorulur.

> **Ek bilgi — sıcaklık:** Varyant b'nin yağış alanlarına ek olarak, kullanıcı isteğiyle Detay ve Saatlik ekranlarında sıcaklık (şu an, en yüksek, en düşük) da gösterilir. Bu bilgi **ayrı bir istekle** çekilir; varyant b'nin tahmin adresi değiştirilmemiştir.

## Kullanılan API'ler

- Liste: `https://geocoding-api.open-meteo.com/v1/search?count=10&language=tr&name={arama}`
- Detay (varyant b): `https://api.open-meteo.com/v1/forecast?latitude={enlem}&longitude={boylam}&timezone=Europe%2FIstanbul&daily=precipitation_sum,precipitation_probability_max,weather_code`
- Saatlik: `https://api.open-meteo.com/v1/forecast?latitude={enlem}&longitude={boylam}&timezone=Europe%2FIstanbul&hourly=precipitation,precipitation_probability,weather_code,temperature_2m&start_date={tarih}&end_date={tarih}`
- Sıcaklık: `https://api.open-meteo.com/v1/forecast?latitude={enlem}&longitude={boylam}&timezone=Europe%2FIstanbul&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min`

## Çalıştırma

```bash
npm install
npx expo start            # aynı ağda değilse: npx expo start --tunnel
```

APK: `eas build -p android --profile preview`
