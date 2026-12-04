---
name: odev-denetimi
description: Ödevin tüm şartlarını (BSM447 dönem ödevi, K12-b, ek kural 4) tek tek doğrular. Gün sonunda, APK'dan önce ve OBİS teslimi öncesinde kullan.
---

# Ödev denetimi

Kabuk **PowerShell 5.1** (`grep`/`awk`/`unzip` yok): kod araması için Grep aracını, kabukta aşağıdaki PowerShell komutlarını kullan.

Her maddeyi **gerçekten kontrol et** (dosyayı oku, komut çalıştır); tahminle "tamam" deme. Sonunda tablo ver: ✅ / ❌ / ⏳ (henüz o güne gelinmedi) + ❌ olanların nasıl düzeleceği. Kod değiştirmeden önce kullanıcıya sor.

## A. Proje ve sürüm
- [ ] `package.json` içinde `expo` var; Expo Router (`expo-router`) **yok**; `main` → `index.js`.
- [ ] TypeScript dosyası yok (`*.ts`, `*.tsx`), ya da kullanıcı TS'i seçtiyse tutarlı.
- [ ] `@react-navigation/native`, `bottom-tabs`, `native-stack` sürümleri **7.x** (8 Expo Go'da çalışmaz).
- [ ] `npx expo-doctor` → hata yok.
- [ ] Expo SDK sürümü, kullanıcının telefonundaki Expo Go ile aynı (kullanıcıya teyit ettir).
- [ ] Onaylanmamış ekstra paket yok (CLAUDE.md §6.1 listesi dışında).

## B. Ekranlar ve navigasyon
- [ ] `App.js`: `NavigationContainer` → kök **Stack** → "Sekmeler" (**Bottom Tab**: Liste, Kaydedilenler) + "Detay".
- [ ] Detay, şehri **`route.params.sehir`** ile alıyor. Grep aracıyla `src` ve `App.js` içinde `global\.|window\.` → sonuç yok; modül düzeyinde `let seciliSehir` gibi değişken yok; Context ile kayıt taşınmıyor.
- [ ] Liste ve Kaydedilenler alt sekmede, Detay onların üstünde Stack ile açılıyor.

## C. Liste ekranı
- [ ] Veri **uygulama çalışırken** geocoding adresinden çekiliyor: `https://geocoding-api.open-meteo.com/v1/search?count=10&language=tr&name=...`. Projede gömülü JSON / mock yok (Grep aracı, büyük/küçük harfe duyarsız, `src` içinde `mock|sample|ornekVeri` → sonuç yok; `*.json` sadece app/eas/package).
- [ ] `fetch` + `useEffect`, `FlatList`, `TextInput` kullanılıyor.
- [ ] `keyExtractor` var (`item.id`).
- [ ] Satırda `name`, `admin1`, `country`.
- [ ] Arama büyük/küçük harfe duyarsız (manuel test: "ANKARA" ve "ankara" aynı sonuç).
- [ ] `results` gelmediğinde çökmüyor (`?? []`).

## D. Detay ekranı
- [ ] Tahmin isteği **varyant b adresiyle birebir**: `daily=precipitation_sum,precipitation_probability_max,weather_code`, `timezone=Europe%2FIstanbul`, `latitude`/`longitude` parametreden.
- [ ] Paralel diziler **tek nesne dizisinde birleştiriliyor** ve **FlatList** ile gösteriliyor (`keyExtractor` var).
- [ ] `weather_code` → emoji: 0 ☀️, 1–3 ⛅, 45–48 🌫️, 51–67 🌧️, 71–77 ❄️, 95–99 ⛈️ (birebir); bilinmeyen kodda çökmüyor.
- [ ] 7 günlük tablo görünüyor; `null` olasılık "–".
- [ ] "Kaydet" / "Kaydedilenlerden çıkar" düğmesi Detay'da.
- [ ] Sıcaklık/rüzgâr/UV gibi başka varyant alanları yok.

## E. Kalıcı veri + Ek kural 4
- [ ] AsyncStorage ile kayıt; **uygulamayı tamamen kapatıp aç** → kayıtlar duruyor (kullanıcıya test ettir).
- [ ] Çıkarırken **"Emin misiniz?"** soruluyor; **"Vazgeç"** → kayıt kalıyor. Hem Detay'da hem Kaydedilenler'de.
- [ ] Kaydederken onay sorulmuyor.

## F. Ek 3 politikası (CLAUDE.md §9)
- [ ] Temel uygulamada §9 tablosundaki görevlerden hiçbiri yok (kullanıcı aksini istemediyse). Özellikle: `ActivityIndicator`, "Sonuç bulunamadı", `numberOfLines`, `ItemSeparatorComponent`, "Kaydedildi ✓", Detay başlığında şehir adı, gölge (`elevation`/`shadow*` satır kartlarında).

## G. app.json / APK
- [ ] `name` "Damla" (ya da kullanıcının seçtiği öz ad), `icon` `./assets/icon.png` (Expo varsayılan ikonu değil), `android.package` dolu.
- [ ] `eas.json` → `preview` profili `"buildType": "apk"`.
- [ ] APK üretildi, bağlantısı var, telefonda kurulu (kullanıcıya teyit).

## H. GitHub
- [ ] Depo adı `bsm447-odev-B231210085`, **public** (`git remote -v` ile adres; public olduğunu kullanıcıya gizli pencerede depo sayfasını açtırarak teyit ettir — `gh` kurulu değil).
- [ ] `node_modules` ve `.expo` depoda yok: `(git ls-files | Select-String 'node_modules/|\.expo/' | Measure-Object).Count` → 0.
- [ ] Farklı gün sayısı ≥ 10 ve toplam commit (`git rev-list --count HEAD`) ≥ 10:
  `(git log --since=2026-11-05 --until="2026-12-15 23:59" --format=%cd --date=short | Sort-Object -Unique | Measure-Object).Count`
- [ ] Anlamsız mesaj yok: `git log --format=%s | Select-String '^(update|fix|asd|wip|test|deneme)$'` boş (Select-String zaten harfe duyarsız).
- [ ] Author date ≠ committer date olan commit yok (tarih oynanmamış): `git log --format='%h|%ad|%cd' --date=iso | Where-Object { $p = $_ -split '\|'; $p[1] -ne $p[2] }` boş.
- [ ] Son commit push edilmiş: `git status -sb` → `ahead` yok.

## I. README.md
- [ ] Öğrenci no B231210085 · Konu K12 Hava Durumu · Varyant b Yağış · Ek kural 4 Silerken onay · Kalıcı veri: AsyncStorage
- [ ] 3 ekran görüntüsü (dosyalar gerçekten var ve README'de görünüyor)
- [ ] APK bağlantısı · ≤ 1 dk, üç ekranı gösteren ekran kaydı bağlantısı (bağlantılar herkese açık)

## J. Teslim
- [ ] `B231210085_BSM447.zip` içinde `node_modules` ve `.expo` yok: `(tar -tf B231210085_BSM447.zip | Select-String 'node_modules/|\.expo/' | Measure-Object).Count` → 0.
- [ ] OBİS'e 15 Aralık 23.59'dan önce yüklendi (kullanıcıya teyit).

## K. Kontrol günü hazırlığı
- [ ] Öğrenci `/kod-anlat` ile tüm dosyaları en az bir kez geçti.
- [ ] `/canli-gorev-provasi` ile 30 görevin hepsi en az bir kez denendi; 2,5 dk'yı aşanlar tekrar edildi.
- [ ] `npx expo start --tunnel` bir kez denendi (ngrok kurulu).
