---
name: arayuz-tasarimi
description: Damla uygulamasının modern arayüz kuralları (renk, tipografi, kart, gradyan hero, gün satırı). Bir ekranı tasarlarken veya güzelleştirirken kullan; Ek 3 canlı görevleriyle çakışmayı önler.
---

# Arayüz tasarımı — "Damla"

Hedef: **gece gökyüzü** temalı (14 Ara, kullanıcı isteği: telefonların hava durumu uygulamalarındaki koyu, yıldızlı-gece havası — birebir kopya değil), sade, modern bir görünüm — **açıklaması kolay kodla**. Yalnızca React Native çekirdek bileşenleri + `expo-linear-gradient` + `@expo/vector-icons` (Ionicons) + `react-native-safe-area-context`.

## Tasarım belirteçleri (`src/tema.js`)
```js
export const renkler = {
  arkaPlan: '#0F2D6B', gomulu: 'rgba(2,8,30,0.30)', // kart zemini: gökyüzüne gömülü, çizgisiz
  aramaZemin: 'rgba(255,255,255,0.14)', dugmeZemin: 'rgba(56,189,248,0.22)', vurgu: '#38BDF8',
  vurguAcik: 'rgba(255,255,255,0.15)', metin: '#FFFFFF', metinIkincil: '#A5B1CF',
  beyaz: '#FFFFFF', tehlike: '#F87171',
};
export const bosluk = { xs: 4, s: 8, m: 12, l: 16, xl: 24 };
export const yaricap = { s: 8, m: 10, l: 12, tam: 999 }; // köşeli ama hafif yuvarlak (14 Ara)
export const yazi = { dev: 32, buyuk: 22, orta: 17, normal: 15, kucuk: 13 };
export const gokyuzu = ['#061538', '#0F2D6B', '#1C4A94']; // ekran zemini: koyu mavi gökyüzü, yukarıdan aşağı
```
Tüm renkler buradan gelir; dosyalarda çıplak hex yazma (öğrenci canlı görevde rengi tek yerden bulsun diye, istisna: görev sırasında).

## Ekranlar
Her ekranın kökü `<LinearGradient colors={gokyuzu} style={{ flex: 1 }}>`; içindeki `FlatList`'in kendi zemini yok (saydam). Durum çubuğu `<StatusBar style="light" />` (App.js).

### Liste
- Başlık alanı hero kartı **değil**, doğrudan gökyüzü üstünde: üst boşluk `useSafeAreaInsets().top + bosluk.xl`. Başlık "Damla" (36, kalın, `metin`), alt başlık "Haftalık yağış tahmini" (`metinIkincil`).
- **Arama kutusu:** yarı saydam (`aramaZemin`), `yaricap.s`, yükseklik 44, solda `search` Ionicons (`metinIkincil`), `placeholder="Şehir ara…"`, `autoCorrect={false}`. ✕ temizleme düğmesi **koyma** (canlı görev 9).
- Arama boşken ipucu: 🌧️ + "Yağış tahmini için bir şehir ara" (ikincil metin).
- **Sonuç kartı (`SehirKarti`):** tek `Pressable` (basılı opaklık), **gömülü** (`backgroundColor: renkler.gomulu`, kenar çizgisi yok), `yaricap.l`, `paddingVertical: bosluk.xl`, **gölge yok**; solda `location-outline` (`vurgu`), ortada başlık (`yazi.orta`, 600) + alt satır `admin1 · country` (`yazi.kucuk`, `metinIkincil`), sağda `chevron-forward`. Kartlar arası `marginBottom: bosluk.m`. `numberOfLines` **verme**.

### Detay
- Tek `FlatList`; `ListHeaderComponent` içinde:
  - **Ortalanmış şehir bilgisi (kart yok):** şehir adı (34, 500), `admin1 · country` (`metinIkincil`); emoji (56) ve bugünün yağışı **yan yana** (`fontSize: 72`, `fontWeight: '200'`, küçük " mm"); altında `havaDurumu`; **sıcaklık hapı** (`gomulu` zemin, `yaricap.tam`, `thermometer-outline` + "Şu an 7° · En yüksek 8° · En düşük 1°" — kısaltma yok, okunur). Ardından **özet kartı** (`gomulu`, `yaricap.l`): `umbrella-outline` + "Bugün yağış olasılığı %70", `water-outline` + "Bu hafta toplam 12,4 mm yağış" (cümle, etiket↔değer sütunu değil — görev 5).
  - **Kaydet düğmesi:** tam genişlik **hap** (`yaricap.tam`), `dugmeZemin` (yarı saydam açık mavi), beyaz yazı, `bookmark-outline` (`vurgu`); metin `kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'`. **Renk iki durumda da aynı** (canlı görev 12).
  - Bölüm başlığı: `calendar-outline` + "7 GÜNLÜK YAĞIŞ" (küçük, büyük harf, `metinIkincil`).
- **`GunSatiri`:** `SehirKarti` ile aynı gömülü kart yapısı (tek `Pressable`, `gomulu` zemin, çizgi yok) (`yaricap.l`, `paddingVertical: bosluk.l`), yatay: sol sütun gün ("Bugün"/"Cmt", kalın) + tarih ("5 Ara", küçük gri); emoji (fontSize 28); yanında sıcaklık sütunu (genişlik 48): `arrow-up` + en yüksek (600) üstte, `arrow-down` + en düşük (küçük, `metinIkincil`) altta; sağ blok: `x,x mm` (kalın), altında kendi satırında `havaDurumu` (küçük, `metinIkincil` — uzun yazı mm'yi bölmesin) ve altında sırayla: `umbrella-outline` (13, `vurgu`) + "%60" ya da "–" (genişlik 38) + olasılık çubuğu: dış `View` (yükseklik 6, `vurguAcik`, `yaricap.tam`), iç `View` genişliği `${olasilik ?? 0}%` (`vurgu`). Saatlik satır da aynı düzende.

### Saatlik
- Detay gibi ortalanmış başlık (şehir adı, "Bugün · 14 Ara", "Gün boyu toplam X mm", gömülü sıcaklık hapı "En yüksek 6° · En düşük 1°"); satır: saat, emoji ve hemen yanında saatin sıcaklığı ("5°", `yazi.orta`, 600, genişlik 40) yan yana; satırlar gömülü kart (`gomulu` zemin, çizgi yok): saat, emoji, sağ blokta `x,x mm · durum` ve altında olasılık çubuğu + yüzde.

### Kaydedilenler
- Gökyüzü üstünde büyük başlık "Kaydedilenler" (36, kalın; şerit/kart yok).
- Satır: `SehirKarti`; dokununca Detay açılır (canlı görev 24 — kullanıcı isteğiyle uygulamada var), sağda `trash-outline` (`tehlike`) `Pressable` → onaylı silme (ek kural 4).
- Boşken özel ekran **yok** (canlı görev 6).

### Sekmeler ve Stack başlıkları
- `tabBarActiveTintColor: renkler.beyaz`, `tabBarInactiveTintColor: renkler.metinIkincil`, `tabBarStyle: { backgroundColor: gokyuzu[2], borderTopWidth: 0 }`; Ionicons dolu/boş varyantları `focused`'a göre. `tabBarLabel` ve `tabBarIcon` her ekranda açıkça yazılı (canlı görev 26).
- Detay/Saatlik başlığı: `headerStyle: { backgroundColor: gokyuzu[0] }`, `headerShadowVisible: false`, `headerTintColor: renkler.beyaz`.

## Etkileşim
- `Pressable` + `style={({ pressed }) => [stiller.kart, pressed && { opacity: 0.7 }]}`.
- Animasyon kütüphanesi yok.

## Yapma
- Gölge (`elevation`, `shadow*`) liste kartlarında (görev 3) · zebra (1) · ayraç (16) · `numberOfLines` (4) · loading/hata ekranları (20, 21) · boş durum ekranları (6, 17).
- Sisteme göre açık/koyu tema geçişi (`useColorScheme`, karanlık tema desteği) — başka öğrencinin ek kuralı. Bizim tek, sabit bir "gece gökyüzü" görünümümüz var.
- Özel font yükleme (expo-font) — sistem fontu + ağırlıklar yeterli.
