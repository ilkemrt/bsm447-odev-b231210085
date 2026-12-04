---
name: apk-ve-teslim
description: EAS ile APK üretimi, README'nin teslim bilgileriyle tamamlanması, ekran görüntüleri/kaydı ve OBİS için B231210085_BSM447.zip hazırlığı. Kullanıcı APK ya da teslim dediğinde kullan.
disable-model-invocation: true
---

# APK ve teslim

Teslim: **15 Aralık 2026 Salı 23.59, OBİS**. Hedef: en geç 15 Aralık öğlen yüklenmiş olsun.

## 1. Ön kontrol
- `/odev-denetimi` A–F bölümleri ✅ olmadan APK alma.
- `npx expo-doctor` temiz.

## 2. APK (EAS) — en geç 13 Aralık
1. `eas --version` yoksa: `npm install -g eas-cli`.
2. **Giriş:** kullanıcıya `eas login` komutunu **kendisinin** çalıştırmasını söyle (şifreyi Claude girmez). `eas whoami` ile doğrula.
3. `eas init` (projectId `app.json`'a eklenir) → `eas build:configure` (platform: Android).
4. `eas.json` → `build.preview`:
   ```json
   { "distribution": "internal", "android": { "buildType": "apk" } }
   ```
5. `app.json`'da `android.package` (`com.b231210085.damla`), `name`, `icon`, `version` dolu mu bak.
6. `eas build -p android --profile preview` → keystore sorusunda "Generate new keystore" (Expo yönetsin). Ücretsiz kuyrukta uzun sürebilir; kullanıcıya bağlantıyı ver, bitince expo.dev'deki **build sayfası bağlantısını** al.
7. Kullanıcı APK'yı telefona kurup test eder: açılış, arama ("ankara"/"ANKARA"), detay, kaydet, uygulamayı kapat-aç, onaylı silme (Vazgeç + Çıkar).
8. Kodda değişiklik olursa APK **yeniden** üretilmeli (kurulu APK kontrolde gösterilecek).
9. iPhone'u olan kontrolde Expo Go ile gösterebilir (Expo hesabıyla giriş gerekir) — **APK yine üretilir**, bağlantısı README'de olur.

## 3. Ekran görüntüleri ve kayıt
- Kullanıcıdan telefondan 3 ekran görüntüsü iste: Liste (arama sonuçlarıyla), Detay (7 gün), Kaydedilenler (en az 2 şehir). `docs/ekran-goruntuleri/liste.png`, `detay.png`, `kaydedilenler.png` olarak koy; büyükse genişliği ~400 px'e küçültmeyi öner.
- **Ekran kaydı:** ≤ 1 dakika, **üç ekranı da** gösteren (arama → detay → kaydet → Kaydedilenler → onaylı silme). YouTube "liste dışı" ya da Drive "bağlantıya sahip herkes". API çalışmazsa değerlendirme bu kayıtla yapılır → erken çek.

## 4. README.md tamamla (hepsi zorunlu)
Öğrenci no · konu ve varyant · ek kural · kalıcı veri yöntemi · 3 ekran görüntüsü (`![Liste](docs/ekran-goruntuleri/liste.png)` …) · APK bağlantısı · ekran kaydı bağlantısı. Bağlantıları gizli pencerede açılıyor mu diye kullanıcıya test ettir. → `/gunluk-commit`.

## 5. ZIP (OBİS)
Windows'un kendi `tar.exe`'si ile (`-a` uzantıdan ZIP biçimini seçer; gizli `.git` ve `.gitignore` da girer). Proje klasörünün **bir üstünde** çalıştır:
```powershell
Push-Location -LiteralPath ..
tar -a -c -f B231210085_BSM447.zip --exclude=node_modules --exclude=.expo --exclude=*.apk --exclude=*.aab bsm447-odev-B231210085
$n = (tar -tf B231210085_BSM447.zip | Select-String 'node_modules/|\.expo/' | Measure-Object).Count
if ($n -eq 0) { 'Temiz' } else { "HATA: dışlanması gereken $n öğe var" }
'{0:N1} MB' -f ((Get-Item B231210085_BSM447.zip).Length / 1MB)
Pop-Location
```
- `Compress-Archive` kullanma: PowerShell 5.1'de gizli `.git` klasörünü atlıyor, yolları `\` ile yazıyor ve dışlama seçeneği yok (denendi).
- Dosya adı **tam olarak** `B231210085_BSM447.zip`.
- Kullanıcı OBİS'e kendisi yükler; yüklendiğini teyit ettir. Yüklemeyen kontrole alınmaz → not 0.

## 6. Son
- Son commit push edildi mi (`git status -sb`), farklı gün ≥ 10 mu — rapor et.
- Kullanıcıya hatırlat: kontrol **17 Aralık**, randevu saati OBİS'te; getirilecekler: APK kurulu telefon, VS Code'da açık + `npx expo start` çalışan bilgisayar, şarj aleti; aynı ağ yoksa `--tunnel`.
