# CLAUDE.md — BSM447 Mobil Uygulama Geliştirme · Dönem Ödevi

Bu dosya, Claude Code'un bu projede uyacağı **tek doğru kaynaktır**. Kaynak: `docs/BSM447_Donem_Odevi.pdf` (depoya girmez — içinde tüm sınıfın numaraları var; 2026–2027 Güz, Öğr. Gör. Dr. Ahmet Şanslı). Belgedeki her kural aşağıya işlenmiştir; bir şeyden emin değilsen buraya bak, burada yoksa **kullanıcıya sor, uydurma**.

---

## Ortam ve sık komutlar

- **Windows 11, PowerShell 5.1** (Claude'un kabuğu). `&&` / `||` yok → `;` ya da `if ($?) { ... }`. PowerShell'de `grep`, `awk`, `wc`, `unzip`, `zip` **yok**: dosya aramak için Grep aracı; kabukta `Select-String`, `Sort-Object -Unique`, `Measure-Object`; ZIP için Windows'un kendi `tar.exe`'si (bkz. `/apk-ve-teslim`). Skill'lerdeki komutlar PowerShell'e göre yazılıdır.
- Node 24 + npm 12 + **Git for Windows** (`C:\Program Files\Git\cmd\git.exe`, `user.name`/`user.email` ayarlı) kurulu. Kabuk `git`'i bulamazsa PATH eski kalmıştır: Claude uygulamasını yeniden başlat ya da `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')`.
- Git for Windows ile **Git Bash** de geldi (Claude'un Bash aracı), ama skill'lerdeki komutlar PowerShell'e göre yazılı; onları PowerShell'de çalıştır.
- **`gh` yok.** GitHub deposu kullanıcı tarafından **web'den açıldı**: `https://github.com/ilkemrt/bsm447-odev-b231210085` (public, 4 Ara). Yerel depoda `origin` olarak ekli. **GitHub Desktop'ta "Publish repository" kullanma** (aynı adla ikinci depo açmaya çalışır); gönderme `git push` ile. İlk push'ta Git Credential Manager tarayıcıda giriş ister — girişi kullanıcı yapar. `eas` kurulu olduğunu varsayma — `Get-Command eas` ile bak.
- Proje yolunda Türkçe karakter var (`C:\Users\İLKE\Desktop\...`). `npx expo start` / Metro bu yüzden hata verirse projeyi ASCII bir yola (ör. `C:\projeler\`) taşımayı kullanıcıya öner.
- **Test ve lint aracı yok, eklenmez** (§6.1 "başka paket ekleme"). Doğrulama = `npx expo-doctor` + telefonda elle deneme: "ankara"/"ANKARA" araması, detay, kaydet, uygulamayı kapat-aç, Vazgeç'li ve Çıkar'lı silme.

```powershell
npx expo start                 # telefonla QR ya da w ile tarayıcı; önbellek: -c, farklı ağ: --tunnel
npx expo-doctor                # SDK/paket uyumu — her paket ekledikten sonra
npx expo install <paket>       # paket ekleme (React Navigation hariç → §6.1)
eas build -p android --profile preview   # APK (bulutta)
(git log --since=2026-11-05 --until="2026-12-15 23:59" --format=%cd --date=short | Sort-Object -Unique | Measure-Object).Count   # farklı commit günü (≥ 10)
```

---

## 0. Kim, ne, neden

- **Öğrenci:** İlke Mert · **No:** `B231210085` (1. öğretim) · Bilgisayar Mühendisliği son sınıf.
- Öğrenci **C++ biliyor, JavaScript/React Native bilgisi zayıf**. Kodu Claude Code yazıyor, ama kontrol günü öğrenci:
  - **kodun her satırını açıklayabilmek** zorunda,
  - seçilen bir commit'i kodda gösterip anlatmak zorunda,
  - kurayla çekilen bir değişikliği **hiçbir destek almadan, 2,5 dakikada** VS Code'da yapmak zorunda.
- Bu yüzden: **basit, okunur, Türkçe yorumlu kod** > akıllıca/kısa kod. Her yeni kavramı (hook, prop, async/await…) ilk kullandığın yerde bir satırlık yorumla açıkla; mümkünse C++ benzetmesi ver.

## 1. Atama kartı (Ek 1'den — değişmez)

| Alan | Değer |
|---|---|
| Konu | **K12 · Hava Durumu · Open-Meteo (geocoding + forecast)** |
| Varyant | **b · Yağış** |
| Ek kural | **4 · Silerken onay** |
| Teslim | **15 Aralık 2026 Salı, 23.59**, OBİS |
| Kontrol | No'nun son hanesi **5 (tek)** → **17 Aralık 2026 Perşembe**, kendi ders saatinde, kişi başı **5 dk**. Saat OBİS'te yayımlanacak randevu listesinde. |
| Kopya/konu dışı | Atanan konu ve varyant dışında yapılan uygulama **değerlendirilmez**. |

## 2. Mutlak kurallar (ihlali = 0 ya da değerlendirilmeme)

1. **Expo projesi** (`npx create-expo-app@latest`), **JavaScript** (TypeScript kullanmıyoruz — açıklaması daha kolay).
2. Projenin **SDK'sı öğrencinin telefonundaki Expo Go ile uyumlu** olmalı. Kontrolden önce `npx expo-doctor` hatasız geçmeli.
3. **Veri uygulama çalışırken API'den çekilir.** JSON'u projeye kopyalamak, örnek veri gömmek, "mock" kullanmak **yasak**.
4. Liste **`FlatList`** ile; her satırın anahtarı var (**`keyExtractor`**). Arama **büyük/küçük harfe duyarsız**.
5. Navigasyon **React Navigation** ile: **Bottom Tab + Stack**. **Detay, kaydı navigasyon parametresiyle alır (`route.params`)** — global değişken, modül düzeyinde değişken, Context ile kayıt taşıma **yok**.
6. Konuya özel beklenti (§4.4) ve ek kural 4 (§4.5) **çalışır**.
7. Uygulamanın **adı ve simgesi öğrenciye ait** (`app.json`: `name`, `icon`). Hazır ikon: `assets/` (bu kitle geldi, özgün çizim).
8. **APK üretilir** (`eas build -p android --profile preview`) ve telefona ya da emülatöre kurulur.
9. **Kopya:** kodu başka öğrencininkiyle aynı olan ödevlerin hepsi 0 alır → aynı konunun diğer varyantlarını alan öğrenciler de muhtemelen yapay zekâ kullanıyor. **Kendine özgü** isimlendirme, tasarım ve yapı kullan (bkz. §7, §8). İnternetten/örneklerden blok kopyalama.
10. **Kodunuz sizin:** her kaynaktan yararlanılabilir ama her satır açıklanabilmeli.
11. Kontrole gelmeyen: 0 (belgelenmiş mazerette yeni randevu). OBİS'e yüklemeyen kontrole alınmaz, ödev notu 0.

## 3. Uygulama: "Damla" — haftalık yağış tahmini

> Ad önerisi "Damla"dır; kullanıcı değiştirmek isterse `app.json` `name`/`slug`, README ve başlıklar birlikte güncellenir.

### 3.1 Ekranlar

| Ekran | Ne yapar | Kullanılacaklar |
|---|---|---|
| **Liste** (sekme: "Şehirler") | Arama kutusuna yazılan şehri **geocoding API**'de arar, sonuçları listeler. Satıra dokununca Detay açılır. | `fetch` + `useEffect`, `FlatList`, `TextInput` |
| **Detay** (Stack) | Seçilen şehrin `latitude`/`longitude` değeriyle **forecast** isteği; **7 günlük yağış tablosu**. **"Kaydet" / "Kaydedilenlerden çıkar"** düğmesi burada. | React Navigation Stack, `route.params` |
| **Kaydedilenler** (sekme) | Kaydedilen şehirler; uygulama kapatılıp açılınca **yerinde durur**. Satırdaki çöp kutusu düğmesi kaydı çıkarır (**onaylı**). Satıra dokununca Detay açılır. | **AsyncStorage** |
| **Saatlik** (Stack, Detay'ın üstünde) | **Kullanıcı isteğiyle eklendi (11 Ara, belgede yok):** Detay'da bir güne dokununca o günün **24 saatlik yağışı** (saat, emoji, mm, olasılık çubuğu) ve o saatin sıcaklığı; üstte günün Y/D sıcaklık hapı. Ayrı bir istekle çekilir (§4.2a). | `route.params` (`{ sehir, tarih }`) |

### 3.2 Navigasyon düzeni (belgeden: "Liste ve Kaydedilenler alt sekmelerde; Detay, Stack ile bunların üstünde açılır")

```
SafeAreaProvider (react-native-safe-area-context)
└── NavigationContainer
    └── Kök Stack (createNativeStackNavigator)
        ├── "Sekmeler"  (headerShown: false) → Bottom Tab (createBottomTabNavigator)
        │     ├── "Liste"          tabBarLabel "Şehirler",      Ionicons search / search-outline
        │     └── "Kaydedilenler"  tabBarLabel "Kaydedilenler", Ionicons bookmark / bookmark-outline
        ├── "Detay"     (Stack başlığı GÖRÜNÜR, sabit başlık: "Yağış Tahmini")
        └── "Saatlik"   (Stack başlığı GÖRÜNÜR, sabit başlık: "Saatlik Yağış") — Detay'daki güne dokununca
```
- Tüm navigasyon tanımı **`App.js`** içinde dursun (canlı görev 25–26 için tek yerden değiştirilebilsin).
- Detay'a geçiş: `navigation.navigate('Detay', { sehir: item })` — `sehir` nesnesi §5.1'deki biçimde.

## 4. API'ler ve veri (K12 konu kartı — birebir)

### 4.1 Liste: şehir araması (geocoding)
```
https://geocoding-api.open-meteo.com/v1/search?count=10&language=tr&name={arama}
```
- Listede gösterilecekler: **`name`, `admin1`, `country`** (başlık: `name`; alt satır: `admin1 · country`, `admin1` yoksa sadece `country`).
- **Anahtar: şehir `id`** → `keyExtractor={(item) => String(item.id)}`.
- `{arama}` → `encodeURIComponent(arama.trim())`.
- Doğrulanmış API davranışı (open-meteo.com/en/docs/geocoding-api):
  - Arama **büyük/küçük harfe ve aksanlara duyarsız** (ör. "ANKARA" = "ankara"). Kontrolde bunu göster.
  - 1 karakter → sonuç yok; 2 karakter → yalnızca tam eşleşme; 3+ → önek eşleşmesi. → **En az 2 karakterden** sonra istek at.
  - Boş alanlar cevaptan **çıkarılır** (`admin1` gelmeyebilir). Sonuç yoksa `results` alanı **hiç gelmeyebilir** → `veri.results ?? []`.
- Her tuşta istek atma: `useEffect` + `setTimeout` (~400 ms) ile bekle, cleanup'ta `clearTimeout`. Geç gelen eski cevabın yeni sonucu ezmemesi için cleanup'ta `iptal = true` bayrağı kullan.
- Arama kutusu boşken: liste boş; hero alanında kısa ipucu yazısı ("Yağış tahmini için bir şehir ara"). (Bu bir "Sonuç bulunamadı" mesajı **değildir** — o, canlı görev 17'dir.)

### 4.2 Detay: yağış tahmini (forecast) — **varyant b adresi, değiştirme**
```
https://api.open-meteo.com/v1/forecast?latitude={enlem}&longitude={boylam}&timezone=Europe%2FIstanbul&daily=precipitation_sum,precipitation_probability_max,weather_code
```
- `{enlem}`/`{boylam}` = `route.params.sehir.latitude` / `.longitude`.
- Cevap: `daily.time[]`, `daily.precipitation_sum[]` (mm), `daily.precipitation_probability_max[]` (%), `daily.weather_code[]`; birimler `daily_units` içinde. Varsayılan 7 gün.
- Tabloda yalnızca **varyant b alanları** (rüzgâr, UV **yok** — onlar c/d varyantları). **İstisna — sıcaklık (14 Ara, kullanıcı kararı):** varyant a alanı olduğu ve "varyant dışı" sayılma riski kullanıcıya söylendi; kullanıcı "küçük detay, ekleyelim" dedi. Bu adres **değişmedi**; sıcaklık ayrı adresle gelir (§4.2b).
- `precipitation_probability_max` bazı günlerde `null` olabilir → "–" yaz.

### 4.2a Saatlik yağış (kullanıcı isteği, belgede yok)
```
https://api.open-meteo.com/v1/forecast?timezone=Europe%2FIstanbul&hourly=precipitation,precipitation_probability,weather_code,temperature_2m&latitude={enlem}&longitude={boylam}&start_date={tarih}&end_date={tarih}
```
- **Ayrı bir adres (`SAATLIK_URL`)**: 7 günlük tablonun varyant b adresi (§4.2) **değişmedi**. Yalnızca seçilen günün 24 saati istenir.
- Cevap paralel diziler: `hourly.time[]` ("2026-12-12T14:00"), `hourly.precipitation[]`, `hourly.precipitation_probability[]` (null olabilir), `hourly.weather_code[]` → `saatleriBirlestir` ile `{ saat, yagisMm, yagisOlasiligi, havaKodu }`. `keyExtractor`: `item.saat`.
- Yağış alanları + **`temperature_2m`** (14 Ara, kullanıcı isteği; §4.2b kararıyla aynı): saatin sıcaklığı satırda emojinin hemen yanında, başlıkta 24 saatten `Math.max`/`Math.min` ile hesaplanan "En yüksek 6° · En düşük 1°" hapı. Birleştirilen nesneye `sicaklik` alanı eklendi.

### 4.2b Sıcaklık (kullanıcı kararı, 14 Ara — belgede yok, varyant a alanı)
```
https://api.open-meteo.com/v1/forecast?timezone=Europe%2FIstanbul&current=temperature_2m&daily=temperature_2m_max,temperature_2m_min&latitude={enlem}&longitude={boylam}
```
- **Ayrı adres (`SICAKLIK_URL`)**, `sicaklikGetir` → `{ simdi, enYuksekler, enDusukler }` (°C; diziler 7 gün, yağış günleriyle aynı sıra). Detay'ın üstündeki hapta ([0] = bugün) `Math.round` ile ("Şu an 7° · En yüksek 8° · En düşük 1°" — kısaltma yok, okunur). ve her gün satırında emojinin yanında ↑en yüksek / ↓en düşük (`renderItem`'ın `index`'iyle dizilerden alınır, `GunSatiri`'ya `enYuksek`/`enDusuk` prop'u olarak gider). Saatlik ekranda da var (§4.2a); büyük rakam yağış olarak kalır.
- Detay'da ayrı `try` içinde çekilir: başarısız olursa yağış yine görünür, hap çıkmaz.
- Kontrolde sorulursa: "kullanıcı isteğiyle eklenen ek bilgi; varyant b'nin istediği her şey aynen duruyor, varyant adresi değişmedi."

### 4.3 URL'ler tek yerde
- Dört adres de (`GEOCODING_URL`, `FORECAST_URL`, `SAATLIK_URL`, `SICAKLIK_URL`) `src/api/openMeteo.js` içinde, **tüm parametreler okunur şekilde** (template string) dursun. Canlı görev 19 ("parametreyi hocanın söylediği değerle değiştir": `count`, `language`, `forecast_days`, `timezone`…) bu dosyada 10 saniyede yapılabilmeli.

### 4.4 Konuya özel beklenti (zorunlu — değerlendirilir)
1. **Paralel dizileri birleştir:** tahmin cevabındaki paralel diziler (`daily.time`, `daily.…`) **tek bir nesne dizisinde** birleştirilip **`FlatList` ile** gösterilecek:
   ```js
   // Paralel dizileri tek dizide topluyoruz (C++'taki struct dizisi gibi)
   const gunler = veri.daily.time.map((tarih, i) => ({
     tarih,
     yagisMm: veri.daily.precipitation_sum[i],
     yagisOlasiligi: veri.daily.precipitation_probability_max[i],
     havaKodu: veri.daily.weather_code[i],
   }));
   ```
   Detay `FlatList`'inin `keyExtractor`'ı: `item.tarih`.
2. **`weather_code` → emoji** (belgedeki tablo birebir):
   | Kod | 0 | 1–3 | 45–48 | 51–67 | 71–77 | 95–99 |
   |---|---|---|---|---|---|---|
   | Emoji | ☀️ | ⛅ | 🌫️ | 🌧️ | ❄️ | ⛈️ |
   - **Belgede olmayan kodlar** da API'den gelir: 80–82 (sağanak) → 🌧️, 85–86 (kar sağanağı) → ❄️, diğerleri → ❔. Bu eklemeyi kodda yorumla belirt ("belgede yok, API'de var").
   - Fonksiyon `src/yardimcilar/havaKodu.js` içinde, `if` zinciriyle (switch/obje haritası değil — en kolay açıklanan hâli).
   - **Kullanıcı isteğiyle (14 Ara):** aynı dosyada `havaDurumu(kod)` → Türkçe açıklama ("Hafif yağmur", "Sağanak", "Kapalı"…), Open-Meteo belgesindeki WMO tablosunun 29 kodundan birebir çeviri (97 dahil), bilinmeyende "Bilinmiyor". Detay üstünde, gün satırlarında ve saatlik satırlarda `mm · durum` olarak gösterilir. Yeni API alanı değil, `weather_code`'dan türetilir.
3. **İki farklı API adresi** kullanılır: liste için geocoding, detay için forecast (belgedeki "Dikkat" notu).

### 4.5 Ek kural 4 · Silerken onay
- **Kaydedilenlerden çıkarırken "Emin misiniz?" sorulur; "Vazgeç"te kayıt kalır.**
- **Her çıkarma noktasında** uygulanır: (a) Detay'daki "Kaydedilenlerden çıkar" düğmesi, (b) Kaydedilenler ekranındaki satır silme düğmesi.
- `Alert.alert('Emin misiniz?', \`${sehir.name} kaydedilenlerden çıkarılacak.\`, [{ text: 'Vazgeç', style: 'cancel' }, { text: 'Çıkar', style: 'destructive', onPress: ... }])`
- Metinler **tam olarak** "Emin misiniz?" ve "Vazgeç". Vazgeç'te (ve Android'de dışarı dokununca) hiçbir şey silinmez. **Kaydetme** işleminde onay sorulmaz.

## 5. Veri modelleri

### 5.1 `sehir` nesnesi (Liste → Detay parametresi ve AsyncStorage kaydı **aynı biçim**)
```js
{ id, name, admin1, country, latitude, longitude }
```
- Kaydedilenler'den Detay'a geçiş (canlı görev 24 — uygulamada var) aynı nesneyle çalışsın diye kayıtta da bu biçim kullanılır.

### 5.2 Kalıcı veri — AsyncStorage
- Paket: `@react-native-async-storage/async-storage`.
- Anahtar: `'@damla/kaydedilenler'` → değer: `sehir` nesnelerinin JSON dizisi. **Yeni kayıt dizinin sonuna eklenir** (sıralama yok; canlı görev 30 için).
- `src/depolama/kaydedilenler.js` içinde yalnızca şu fonksiyonlar: `kaydedilenleriGetir()`, `sehirKaydet(sehir)`, `sehirCikar(id)`, `kayitliMi(id)`. Hepsi `async`, `try/catch`'li.
- Ekranlar arası paylaşım **Context/Redux ile değil**: Detay açılışta `kayitliMi`'yi sorar; Kaydedilenler ekranı `useFocusEffect` ile her odaklanmada depodan yeniden okur. (Basit ve açıklaması kolay.)
- Kontrolde: **uygulama kapatılıp açılır, kayıt durmalı.** Bunu her gün test et.

## 6. Teknik yığın ve kurulum

### 6.1 Sürüm kuralları (önemli!)
- Expo Go mağaza sürümü **yalnızca tek bir SDK'yı** destekler. Projeyi kurmadan önce kullanıcıya **telefonundaki Expo Go'nun desteklediği SDK'yı** sor (Expo Go → Ayarlar / proje açılış ekranında yazar). Proje o SDK ile kurulur:
  `npx create-expo-app@latest app-gecici --template blank@sdk-<NN>`
  (`--template blank` → Expo Router **gelmez**; JavaScript, `App.js` tabanlı. Varsayılan şablon Expo Router getirir — **kullanma**, çünkü ödev React Navigation + `route.params` istiyor.)
- **React Navigation 7 kullan.** React Navigation 8, Expo Go'yu **desteklemiyor** (development build ister). Bu yüzden:
  ```
  npm install @react-navigation/native@^7 @react-navigation/bottom-tabs@^7 @react-navigation/native-stack@^7
  npx expo install react-native-screens react-native-safe-area-context
  ```
  (`npx expo install @react-navigation/...` **kullanma** — en son sürüm olan 8'i kurabilir.)
- Diğer paketler **her zaman `npx expo install`** ile (SDK'ya uygun sürüm seçer):
  `npx expo install @react-native-async-storage/async-storage expo-linear-gradient @expo/vector-icons`
- **Kurulu ek paketler:** `expo-font` (Gün 2 — `@expo/vector-icons`'un zorunlu eşi; expo-doctor istiyor), `expo-splash-screen` (Gün 1) ve **web desteği** `react-dom` + `react-native-web` + `@expo/metro-runtime` (Gün 2 — kullanıcı hızlı deneme için tarayıcıda açmak istedi; `npx expo start` → `w`).
- **Web'in sınırları:** web yalnızca hızlı görsel deneme içindir; ödev telefonda değerlendirilir. `Alert.alert` web'de **çalışmaz** (react-native-web'de boş) → ek kural 4 onay penceresi ve "uygulamayı kapat-aç" testi **mutlaka telefonda** yapılır. Web'e özel kod (`Platform.OS === 'web'` dalları, `window.confirm`) **yazma**. SDK 58'de üst düzey `splash` anahtarı kaldırıldı; açılış ekranı `app.json` → `plugins` → `["expo-splash-screen", { image, imageWidth, resizeMode, backgroundColor }]` ile ayarlanıyor. Expo Go açılışta splash yerine simgeyi gösterir; splash yalnızca APK'da görünür. (Ödev belgesi paket kısıtı koymuyor; kullanıcı onayladı.)
- **Başka paket ekleme** (UI kütüphanesi, state kütüphanesi, axios, lodash, moment, expo-router, NativeWind…). Gerekirse önce kullanıcıya sor, gerekçesini söyle.
- Her paket ekledikten sonra `npx expo-doctor`.

### 6.2 İlk kurulum (Gün 1 — 4 Ara'da SDK 58 ile yapıldı; adım 6'daki commit/yayımlama hariç)
> Not: SDK 58 `blank` şablonu kendi `.claude/settings.json`'ı (Expo eklentisi), `AGENTS.md`'si (Expo Router + TypeScript önerir — bu projeyle çelişir) ve `LICENSE`'ı ile geliyor; bunlar bilerek **alınmadı**. Şablonun `android-icon-*.png` ikonları da alınmadı.

0. **Araç kontrolü:** `git --version` çalışıyor mu bak (Git for Windows kurulu; bkz. "Ortam").
1. Kullanıcıdan Expo Go SDK sürümünü öğren.
2. `npx create-expo-app@latest app-gecici --template blank@sdk-<NN>` → içeriği (gizli dosyalar dahil: `.gitignore`) **kök klasöre taşı**, `app-gecici`'yi sil. Kittaki `assets/*.png` dosyalarının ve `README.md`'nin **üzerine yazma** (şablonun ikonları gitmeli, bizimkiler kalmalı).
3. `app.json`: `name: "Damla"`, `slug: "damla-b231210085"`, `version: "1.0.0"`, `icon: "./assets/icon.png"`, `userInterfaceStyle: "light"`, splash → `./assets/splash-icon.png` (arka plan `#EFF6FF`), Android adaptive icon → `foregroundImage: "./assets/adaptive-icon.png"`, `backgroundColor: "#1E40AF"`, `android.package: "com.b231210085.damla"`. (Şablonun app.json anahtar adları farklıysa şablondakini koru, değerleri bunlarla doldur.)
4. `.gitignore`: şablondakine ek olarak `*.apk`, `*.aab`, `*.zip`, `.claude/settings.local.json`, `.claude/prova-gecmisi.md`. `node_modules/` ve `.expo/` **mutlaka** içinde olmalı — kontrol et.
5. **Karar verildi (4 Ara):** `CLAUDE.md` ve `.claude/` (skill'ler) **depoya girer**. Yalnızca `.claude/settings.local.json` ve `.claude/prova-gecmisi.md` `.gitignore`'da.
6. `git init -b main` ✓, `origin` → `https://github.com/ilkemrt/bsm447-odev-b231210085.git` ✓ (depo web'den public açıldı, boş). Kalan: ilk commit (`/gunluk-commit`) ve `git push -u origin main`.
7. `README.md` iskeletini kittekinden doldur (bkz. §11).

### 6.3 Çalıştırma
- `npx expo start` → telefonla QR. Telefon ve bilgisayar **aynı ağda** olmalı; olmazsa `npx expo start --tunnel` (ilk seferde `@expo/ngrok` kurmayı sorar — **kontrol gününden önce bir kez dene**).
- Önbellek sorunlarında: `npx expo start -c`.

## 7. Arayüz ("modern" görünüm) — ayrıntı: `/arayuz-tasarimi` skill'i

- **Tema: "gece gökyüzü"** (14 Ara, kullanıcı isteği — telefonların hava durumu uygulamalarındaki koyu gece havası; birebir kopya değil). Her ekranın zemini `LinearGradient` `gokyuzu` = `#061538` → `#0F2D6B` → `#1C4A94` (koyu mavi gökyüzü); **tüm kartlar gökyüzüne gömülü** (şehir kartı, gün satırı, saatlik satır: kenar çizgisi yok, zemin `gomulu` = %30 koyu lacivert, gölge yok; sekme çubuğunun üst çizgisi de yok); köşeler `yaricap` = s 8 / m 10 / l 12 (köşeli ama hafif yuvarlak); yazılar beyaz, ikincil yazı `#A5B1CF`; vurgu `#38BDF8`, birincil (Kaydet) `#2563EB`, tehlike `#F87171`. Sekme çubuğu `gokyuzu[2]`, Stack başlıkları `gokyuzu[0]`. Ayrıntı: `src/tema.js` ve `/arayuz-tasarimi`.
- **Liste ekranı:** gökyüzü üstünde büyük başlık "Damla", alt başlık "Haftalık yağış tahmini"; yarı saydam arama kutusu + Ionicons arama simgesi. Altta sonuç kartları: **gömülü** (`gomulu` yarı saydam koyu zemin, kenar çizgisi yok), `borderRadius: 12` (köşeli ama hafif yuvarlak, 14 Ara), dikey iç boşluk 24, solda `location-outline` simgesi, sağda `chevron-forward`.
- **Detay ekranı:** tek `FlatList` (iç içe ScrollView **yok**); `ListHeaderComponent` = ortalanmış şehir adı ve `admin1 · country`; emoji ile bugünün yağışı **yan yana** büyük ince rakam ("14,7 mm"), altında `havaDurumu`; gömülü **sıcaklık hapı** (termometre, "Şu an 7° · En yüksek 8° · En düşük 1°" — kısaltma yok, okunur); gömülü **özet kartı** (şemsiye "Bugün yağış olasılığı %70", damla "Bu hafta toplam 12,4 mm yağış" — simgeli cümleler, etiket↔değer sütunu **değil**, canlı görev 5 ile karışmasın); **hap şeklinde yarı saydam Kaydet düğmesi** (`dugmeZemin`); "7 GÜNLÜK YAĞIŞ" başlığı. Her gün satırı: gün adı + tarih, emoji, ↑8° / ↓1° sıcaklık sütunu, sağ blokta `x,x mm` (kalın), altında kendi satırında durum, şemsiye + "%60" + olasılık çubuğu (yüzde çubuğun solunda, şemsiye ne olduğunu anlatır).
- **Kaydedilenler:** büyük başlık, kart satırlar (şehir adı + alt satır), sağda kırmızı `trash-outline` düğmesi.
- Dokunulabilir her şey `Pressable` + basılıyken hafif opaklık.
- Türkçe sayı biçimi: `toFixed(1).replace('.', ',')`.
- Tarih: `"2026-12-05"` → `split('-')` ile `new Date(yıl, ay - 1, gün)`; gün/ay adlarını **kendi dizilerimizden** al (`['Paz','Pzt','Sal','Çar','Per','Cum','Cmt']`, `['Oca','Şub',…]`). `new Date("2026-12-05")` UTC olarak okur — kullanma.
- **Tek, sabit tema** (gece gökyüzü). Sisteme göre açık/koyu geçiş (`useColorScheme`, karanlık tema desteği) **yok** — o başka öğrencinin ek kuralı; uğraşma.

## 8. Kod yazma kuralları

- **Dosya yapısı (aşağıdaki gibi, fazlası değil):**
  ```
  bsm447-odev-B231210085/
  ├── CLAUDE.md                     # bu dosya
  ├── .claude/skills/               # proje skill'leri
  ├── App.js                        # NavigationContainer + kök Stack + Bottom Tab (tüm navigasyon)
  ├── index.js                      # şablondan, dokunma
  ├── app.json                      # ad, slug, ikon, android.package
  ├── eas.json                      # preview profili → APK
  ├── package.json
  ├── .gitignore
  ├── README.md
  ├── assets/
  │   ├── icon.png                  # 1024×1024, özgün damla ikonu
  │   ├── adaptive-icon.png         # Android ön plan (şeffaf)
  │   ├── splash-icon.png
  │   └── favicon.png
  ├── docs/
  │   └── ekran-goruntuleri/        # liste.png, detay.png, kaydedilenler.png (README için)
  └── src/
      ├── tema.js                   # renkler, boşluklar, yarıçaplar
      ├── api/
      │   └── openMeteo.js          # GEOCODING_URL, FORECAST_URL, sehirAra(), tahminGetir(), gunleriBirlestir()
      ├── depolama/
      │   └── kaydedilenler.js      # AsyncStorage yardımcıları
      ├── yardimcilar/
      │   ├── havaKodu.js           # weather_code → emoji
      │   └── tarih.js              # gün adı, "5 Ara" biçimi
      ├── bilesenler/
      │   ├── SehirKarti.js         # Liste & Kaydedilenler satırı
      │   └── GunSatiri.js          # Detay'daki bir gün satırı
      └── ekranlar/
          ├── ListeEkrani.js
          ├── DetayEkrani.js
          ├── KaydedilenlerEkrani.js
          └── SaatlikEkrani.js          # kullanıcı isteğiyle (11 Ara): bir günün 24 saati
  ```
- **İsimlendirme Türkçe** (ASCII: `sehirAra`, `gunler`, `yukleniyor`). API alan adları (`latitude`, `precipitation_sum`) olduğu gibi kalır.
- **Fonksiyon bileşen + hook** (`useState`, `useEffect`, `useFocusEffect`). Sınıf bileşeni yok. Özel hook yazma.
- `async/await` + `try/catch`; hata olursa **uygulama çökmesin** (şimdilik `console.log` yeterli — hata ekranı canlı görev 21'dir).
- **Stiller her dosyanın altında `StyleSheet.create`** ile; renkler `tema.js`'den. Inline stil yalnızca dinamik değer için (ör. olasılık çubuğunun genişliği).
- Her dosya kısa (~150 satırı geçmesin). Her dosyanın başına 2–3 satır Türkçe "bu dosya ne yapar" yorumu.
- Optimizasyon oyunları yok (`useMemo`, `useCallback`, `React.memo` gereksizse kullanma). `useFocusEffect` için `useCallback` zorunlu — orada yorumla açıkla.
- Kod tekrarı kabul edilebilir, gizli soyutlama değil. Öğrenci dosyayı açınca ne olduğunu görebilmeli.
- Yeni bir kavram kullandıysan kullanıcıya bir cümleyle söyle; öğrenci isterse `/kod-anlat` ile satır satır açıklarsın.

## 9. Ek 3 canlı görevleri — önceden YAPILMAYACAKLAR

Kontrol günü 1–30 arasından bir görev kurayla çekilir; **2,5 dakikada, desteksiz** yapılır. "Görevler herkesin uygulamasına uyar"; çekilen görev ek kuralla aynı işe denk gelirse yeniden çekilir. Görev zaten uygulamada varsa yapılacak iş kalmaz → **bu görevleri temel uygulamaya ekleme**, ama kodu bunların kolay yapılacağı şekilde kur:

| # | Görev | Temel uygulamada durum |
|---|---|---|
| 1 | Zebra satırlar | Satırlar tek renk (beyaz). |
| 2 | Başlık boyutu/rengi + altına ikinci alan | Başlık + `admin1 · country` var; **üçüncü alan yok** (ör. `population`, `elevation` hocaya bırakılır). |
| 3 | Yuvarlak görsel ve gölge | Satırda daire/avatar **yok**, kartlarda **gölge yok** (yalnız ince kenarlık). |
| 4 | Uzun başlığı kısalt | `numberOfLines` **verme**. |
| 5 | İki sütunlu "Etiket ↔ değer" (detay) | Detayda böyle bir blok **yok**. |
| 6 | Boş Kaydedilenler | Boşken simge/"Henüz kayıt yok" **yok**. |
| 7 | ♥ beğeni sayacı | Yok. |
| 8 | Liste / ızgara | Tek sütun, `numColumns` yok. |
| 9 | Aramayı temizle ✕ | Yok (`clearButtonMode` da verme). |
| 10 | Görselleri gizle (Switch) | Yok. |
| 11 | Devamını göster | Detayda uzun metin yok. |
| 12 | Kaydet düğmesinin durumu | Düğme yalnızca metin değiştirir: **"Kaydet" ↔ "Kaydedilenlerden çıkar"**, renk **aynı**, "Kaydedildi ✓" **yok**. |
| 13 | Ters sıra | Yok. |
| 14 | Sıra numarası | Yok. |
| 15 | "Toplam N kayıt" | Yok. |
| 16 | Ayraç çizgisi | `ItemSeparatorComponent` yok (kartlar arası boşluk `marginBottom` ile). |
| 17 | "Sonuç bulunamadı" | Yok. |
| 18 | A→Z sıralama | Yok (API sırası). |
| 19 | API parametresi değiştir | URL'ler `openMeteo.js`'de okunur hâlde. |
| 20 | Yükleniyor göstergesi | `ActivityIndicator` / "Yükleniyor…" **yok**. |
| 21 | Hata mesajı + Tekrar dene | Sadece `try/catch` + `console.log`; ekranda mesaj **yok**. |
| 22 | Yeni alan (hoca seçer) | Varyant b alanları + Detay'da bugünün sıcaklığı (kullanıcı isteği, §4.2b). Hoca başka bir alan seçer. |
| 23 | Başlıkta kaydın adı | Detay başlığı **sabit** "Yağış Tahmini". Şehir adı gövdedeki kartta. |
| 24 | Kaydedilenlerden detaya | **Uygulamada VAR** (11 Ara, kullanıcı isteğiyle): Kaydedilenler satırına dokununca Detay açılır. Kurada çıkarsa yapılacak iş yok. |
| 25 | Hakkında ekranı | Yok. |
| 26 | Sekme etiketi ve simgesi | `tabBarLabel` + `tabBarIcon` (Ionicons) açıkça yazılı. |
| 27 | Tümünü sil | Yok. |
| 28 | Kayıt tarihi | Kayıtta tarih **yok**. |
| 29 | Son aramayı hatırla | Yok. |
| 30 | Kaydedilenleri sırala (en yeni üstte) | Yeni kayıt **sona** eklenir. |

> Kullanıcı bu politikayı değiştirmek isterse (ör. "yükleniyor göstergesi olsun") yap, ama ilgili görev numarasını hatırlat.
> Prova için: `/canli-gorev-provasi` skill'i. **Prova değişiklikleri asla commit'lenmez.**

## 10. GitHub ve commit kuralları

- Depo: **`bsm447-odev-B231210085`**, **public**. `node_modules` depoya **girmez** (`.gitignore`).
- **En az 10 commit, en az 10 FARKLI GÜNDE**, 5 Kasım – 15 Aralık 2026 aralığında.
- **Mesaj işi anlatır**, Türkçe: "Liste ekranına şehir araması eklendi" ✅ — "update", "asd", "fix", "değişiklik" ❌.
- **Tarihi değiştirilmiş commit'ler ve 15 Aralık 23.59'dan sonraki commit'ler sayılmaz.** Bu yüzden:
  - `--date`, `GIT_AUTHOR_DATE`, `GIT_COMMITTER_DATE`, `faketime` **ASLA**.
  - Push edilmiş commit'lerde `commit --amend`, `rebase`, `reset --hard`+force-push, `filter-branch` **ASLA** (committer tarihi değişir).
  - Her commit'ten sonra `git push`.
- Kontrolde hoca **bir commit seçip kodda anlattıracak** → commit'ler **küçük ve tek konulu** olsun; bir commit = bir anlaşılır iş.
- Commit atmak için `/gunluk-commit` skill'i.

### 10.1 Günlük plan (4 Aralık Cuma yazıldı; kullanıcı isteğiyle Gün 2 de 4 Ara'da yapıldı → plan bir gün öne kaydı, 15 Ara boş tampon)

Bugünün tarihini her oturumda sistemden al (`Get-Date`) ve aşağıdaki tabloda hangi günde olunduğunu ona göre bul.

**Kural:** O günün işini bitir, commit'le, push'la. **Gelecek günlerin işini bugüne yığma** — hem 10 farklı gün kuralı hem de öğrencinin her parçayı öğrenmesi için. Kullanıcı bir günü kaçırırsa planı kaydır; **15 Aralık'a en az 2 iş bırakma**.

| Gün | Tarih | İş | Örnek commit mesajı |
|---|---|---|---|
| 1 | 4 Ara Cum | Kurulum, app.json (ad+ikon), .gitignore, README iskeleti, public depo | "Expo projesi kuruldu, uygulama adı ve ikonu eklendi" |
| 2 | 4 Ara Cum (öne alındı) | React Navigation 7: kök Stack + Bottom Tab, üç boş ekran | "Alt sekme ve stack navigasyonu kuruldu" |
| 3 | 5 Ara Cmt | `tema.js`, Liste ekranının hero + arama kutusu görünümü | "Liste ekranının başlık ve arama kutusu tasarlandı" |
| 4 | 6 Ara Paz | `openMeteo.js` → `sehirAra`; arama ile FlatList'e sonuç (debounce) | "Geocoding API ile şehir araması çalışıyor" |
| 5 | 7 Ara Pzt | `SehirKarti`, Detay'a `route.params` ile geçiş | "Şehir kartı eklendi, detaya parametreyle geçiliyor" |
| 6 | 8 Ara Sal | `tahminGetir` + paralel dizileri birleştirme + Detay FlatList | "Yağış tahmini çekilip günlere dönüştürüldü" |
| 7 | 9 Ara Çar | `havaKodu.js`, `tarih.js`, `GunSatiri` tasarımı, haftalık toplam | "Hava kodu emojiye çevrildi, gün satırları tasarlandı" |
| 8 | 10 Ara Per | `kaydedilenler.js` + Detay Kaydet/çıkar düğmesi | "Şehir kaydetme AsyncStorage ile kalıcı hale getirildi" |
| 9 | 11 Ara Cum | Kaydedilenler ekranı + **ek kural 4 onay** (iki noktada) | "Kaydedilenlerden çıkarırken onay soruluyor" |
| 10 | 12 Ara Cmt | **Kullanıcının söyleyeceği ilk ekleme** (tek konulu commit) | (eklemeye göre) |
| 11 | 13 Ara Paz | Kullanıcının ikinci eklemesi + README'nin büyük kısmı (bağlantılar hariç) | (eklemeye göre) / "README teslim bilgileriyle dolduruldu" |
| 12 | 14 Ara Pzt | `eas.json` + **APK build sabah** (kuyruk uzun olabilir), ekran görüntüleri, ekran kaydı, README'ye APK/video bağlantısı, `expo-doctor`, `/odev-denetimi`, ZIP, **OBİS yükleme** | "APK yapılandırması ve teslim bilgileri eklendi" |
| — | 15 Ara Sal | **Tampon:** yalnızca küçük düzeltme (23.59'dan önce) | — |

- **11 Ara'da sıra değişti (kullanıcı kararı):** kullanıcı commit'leri tamamlamak için eklemeler yapacak; APK, kodun son hâlini içersin diye **en sona (14 Ara)** alındı. **APK build'e kullanıcı "başla" deyince geçilir.** Ekran görüntüleri ve ekran kaydı da son hâlden alınır. 11 Ara sonunda farklı gün 8/10; 12–14 Ara'da commit atılırsa 11 olur.

- **Commit günü sayımı:** 4 Ara zaten 1 gün sayıldı; Gün 2'nin commit'i aynı güne düşerse yeni gün kazandırmaz. 10 farklı gün için 5–15 Ara arasındaki 11 günün en az 9'unda commit gerekir → planı aksatmadan izlemek şart.
- 15 Aralık sonrası: kod değişmez; **canlı görev provası** (16 Ara) ve kontrol (17 Ara).

## 11. README.md (zorunlu içerik — eksik madde kalmasın)

1. Öğrenci no: **B231210085** (ad soyad: İlke Mert)
2. Konu ve varyant: **K12 Hava Durumu · b Yağış**
3. Ek kural: **4 · Silerken onay**
4. Kalıcı veri yöntemi: **AsyncStorage** (`@react-native-async-storage/async-storage`, anahtar `@damla/kaydedilenler`)
5. **3 ekran görüntüsü** (Liste, Detay, Kaydedilenler) → `docs/ekran-goruntuleri/`
6. **APK bağlantısı** (expo.dev build sayfası ya da indirme linki)
7. **Üç ekranı gösteren, en fazla 1 dakikalık ekran kaydı bağlantısı** (YouTube liste dışı / Google Drive "bağlantıya sahip herkes")
- Ek: kullanılan API adresleri, çalıştırma komutları.
- **API çalışmazsa** değerlendirme bu ekran kaydıyla yapılır → kayıt, uygulama çalışır olur olmaz (Gün 10) çekilmeli.

## 12–13. APK ve teslim — adımlar `/apk-ve-teslim` skill'inde

- APK zorunlu: `eas.json` `preview` profili `"buildType": "apk"`. **`eas login`'i kullanıcı kendisi yapar.**
- OBİS'e **tek dosya `B231210085_BSM447.zip`**; **`node_modules` ve `.expo` hariç** (`.git` kalabilir, APK konmaz). Yüklemeyen kontrole alınmaz, not 0.

## 14. Kontrol günü (17 Aralık) — 5 dakika

1. **Uygulama turu:** uygulama kapatılıp açılır → **kayıt durmalı**.
2. **GitHub:** hocanın seçtiği bir commit'i kodda gösterip anlatma.
3. **Canlı değişiklik:** Ek 3'ten kurayla bir görev → VS Code'da yap, telefonda göster, **2,5 dk**, **destek yok**.
- **Getir:** uygulamanın kurulu olduğu Android telefon (ya da Expo Go'lu iPhone / emülatörlü bilgisayar); projenin **VS Code'da açık** olduğu ve **`npx expo start` ile çalışan** bilgisayar; şarj aleti. Telefon-bilgisayar aynı ağda; olmazsa `--tunnel`.

## 15. Diğer kurallar (belgeden)

- **API çalışmazsa:** README'deki ekran kaydıyla değerlendirilir. Konu/varyant değişmez; API kalıcı olarak çalışmazsa yeni varyant verilir.
- Belgelenmiş mazerette yeni randevu verilir.

## 16. Claude Code için kesin yasaklar

- Expo Router, TypeScript, Redux/Zustand/Context ile kayıt taşıma, UI kütüphaneleri, React Navigation 8.
- Örnek/sabit JSON veri, mock, API cevabını dosyaya kaydedip okumak.
- Commit tarihine dokunan her şey (§10). Kullanıcı istemeden commit/push yapma — `/gunluk-commit` çağrıldığında yap.
- Şifre, token, Expo/GitHub giriş bilgisi girmek.
- §9'daki görevleri kullanıcı istemeden temel uygulamaya eklemek.
- Prova (canlı görev) değişikliklerini commit'lemek.
- Bir sonraki günün işine geçmek (kullanıcı açıkça istemedikçe).

## 17. Skill'ler (`.claude/skills/`)

| Skill | Ne zaman |
|---|---|
| `/gunluk-commit` | Günün işi bitince: diff'i gözden geçir, Türkçe anlamlı mesaj, commit + push, farklı gün sayısını raporla. |
| `/odev-denetimi` | Gün sonunda ve teslimden önce: belgedeki her şartı tek tek doğrula. |
| `/kod-anlat` | Öğrenci bir dosyayı/commit'i satır satır anlamak istediğinde (C++ benzetmeli). |
| `/canli-gorev-provasi` | Ek 3 görevlerini kontrol günü gibi prova etmek için (kod yazılmaz, sonra geri alınır). |
| `/arayuz-tasarimi` | Bir ekranı tasarlarken/güzelleştirirken. |
| `/apk-ve-teslim` | APK, README tamamlama, ekran görüntüleri, ZIP, OBİS. |
