---
name: arayuz-tasarimi
description: Damla uygulamasının modern arayüz kuralları (renk, tipografi, kart, gradyan hero, gün satırı). Bir ekranı tasarlarken veya güzelleştirirken kullan; Ek 3 canlı görevleriyle çakışmayı önler.
---

# Arayüz tasarımı — "Damla"

Hedef: sade, ferah, yağmur temalı, modern bir görünüm — **açıklaması kolay kodla**. Yalnızca React Native çekirdek bileşenleri + `expo-linear-gradient` + `@expo/vector-icons` (Ionicons) + `react-native-safe-area-context`.

## Tasarım belirteçleri (`src/tema.js`)
```js
export const renkler = {
  arkaPlan: '#DBEAFE', kart: '#FFFFFF', kenar: '#FFFFFF',
  birincil: '#2563EB', birincilKoyu: '#1E3A8A', vurgu: '#0EA5E9', vurguAcik: '#E0F2FE',
  metin: '#0F172A', metinIkincil: '#64748B', beyaz: '#FFFFFF', tehlike: '#DC2626',
};
export const bosluk = { xs: 4, s: 8, m: 12, l: 16, xl: 24 };
export const yaricap = { s: 10, m: 16, l: 24, tam: 999 };
export const yazi = { dev: 32, buyuk: 22, orta: 17, normal: 15, kucuk: 13 };
export const gradyan = ['#1E3A8A', '#2563EB', '#0EA5E9'];
export const kartGradyan = ['#FFFFFF', '#EFF6FF']; // kart zemini: beyaz → çok açık mavi (12 Ara)
```
Tüm renkler buradan gelir; dosyalarda çıplak hex yazma (öğrenci canlı görevde rengi tek yerden bulsun diye, istisna: görev sırasında).

## Ekranlar
### Liste
- Hero'nun üst boşluğu `useSafeAreaInsets().top` ile (çentik/durum çubuğu altına taşmasın). Bunun için `App.js`'de her şey `SafeAreaProvider` içinde olmalı. Durum çubuğu: Liste'de `<StatusBar style="light" />` (expo-status-bar).
- **Hero:** `LinearGradient` (`gradyan`), alt köşeler `yaricap.l`, iç boşluk `bosluk.xl`. Başlık "Damla" (`yazi.dev`, kalın, beyaz), alt başlık "Haftalık yağış tahmini" (beyaz, %80 opak).
- **Arama kutusu:** hero içinde beyaz pill (`yaricap.tam`), solda `search` Ionicons (`metinIkincil`), `placeholder="Şehir ara…"`, `autoCorrect={false}`. ✕ temizleme düğmesi **koyma** (canlı görev 9).
- Arama boşken listede değil, hero altında ipucu: 🌧️ + "Yağış tahmini için bir şehir ara" (ikincil metin).
- **Sonuç kartı (`SehirKarti`):** `Pressable` (dışta, `marginBottom` + basılı opaklık) içinde `LinearGradient` (`kartGradyan`, start `{x:0,y:0}` → end `{x:1,y:1}`), `yaricap.l`, `borderWidth: 1` + `kenar`, `paddingVertical: bosluk.xl`, **gölge yok**; solda `location-outline` (birincil), ortada başlık (`yazi.orta`, 600) + alt satır `admin1 · country` (`yazi.kucuk`, `metinIkincil`), sağda `chevron-forward`. Kartlar arası `marginBottom: bosluk.m`. `numberOfLines` **verme**.

### Detay
- Tek `FlatList`; `ListHeaderComponent` içinde:
  - **Şehir kartı:** `LinearGradient`, `yaricap.l`, şehir adı (beyaz, `yazi.buyuk`), `admin1 · country`, sağda bugünün emojisi (fontSize ~56), altında "Bu hafta toplam **12,4 mm**".
  - **Kaydet düğmesi:** tam genişlik, `birincil` zemin, beyaz yazı, `bookmark-outline` simgesi; metin `kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'`. **Renk iki durumda da aynı** (canlı görev 12).
  - Bölüm başlığı "7 Günlük Yağış".
- **`GunSatiri`:** `SehirKarti` ile aynı gradyanlı kart yapısı (`yaricap.l`, `paddingVertical: bosluk.xl`), yatay: sol sütun gün ("Bugün"/"Cmt", kalın) + tarih ("5 Ara", küçük gri); orta emoji (fontSize 28); sağ blok: `x,x mm` (kalın) ve altında olasılık çubuğu: dış `View` (yükseklik 6, `vurguAcik`, `yaricap.tam`), iç `View` genişliği `${olasilik ?? 0}%` (`vurgu`) + yanında "%60" ya da "–".

### Kaydedilenler
- Üstte sade büyük başlık "Kaydedilenler" (hero yok ya da ince gradyan şerit — Liste ile tutarlı ol).
- Satır: `SehirKarti`; dokununca Detay açılır (canlı görev 24 — kullanıcı isteğiyle uygulamada var), sağda `trash-outline` (`tehlike`) `Pressable` → onaylı silme (ek kural 4).
- Boşken özel ekran **yok** (canlı görev 6).

### Sekmeler
- `tabBarActiveTintColor: renkler.birincil`, `tabBarInactiveTintColor: renkler.metinIkincil`, Ionicons dolu/boş varyantları `focused`'a göre. `tabBarLabel` ve `tabBarIcon` her ekranda açıkça yazılı (canlı görev 26).

## Etkileşim
- `Pressable` + `style={({ pressed }) => [stiller.kart, pressed && { opacity: 0.7 }]}`.
- Animasyon kütüphanesi yok.

## Yapma
- Gölge (`elevation`, `shadow*`) liste kartlarında (görev 3) · zebra (1) · ayraç (16) · `numberOfLines` (4) · loading/hata ekranları (20, 21) · boş durum ekranları (6, 17) · karanlık tema.
- Özel font yükleme (expo-font) — sistem fontu + ağırlıklar yeterli.
