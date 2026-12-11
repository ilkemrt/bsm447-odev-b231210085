# Ek 3 · Canlı değişiklik görevleri — Damla uygulamasına göre

Her görevde: **İstenen** (belgedeki metin) → **Nerede** → **İpucu** (yalnız öğrenci isterse) → **Çözüm notu** (değerlendirmeden sonra göster).
Dosya adları CLAUDE.md §8'deki yapıya göredir. Kod değiştiyse bu notları güncelle.

---

## Görünüm

### 1 · Zebra satırlar
- **İstenen:** Liste satırları sırayla iki farklı arka plan rengi alsın.
- **Nerede:** `ListeEkrani.js` → `renderItem`, `SehirKarti.js`.
- **İpucu:** `renderItem` ikinci parametre olarak `index` verir.
- **Çözüm notu:** `renderItem={({ item, index }) => <SehirKarti ... zebra={index % 2 === 1} />}`; kartta `style={[stiller.kart, zebra && { backgroundColor: '#E0F2FE' }]}`.

### 2 · Başlık ve alt satır
- **İstenen:** Satırdaki başlığın boyutunu ve rengini değiştir; altına API'den gelen ikinci bir alanı küçük, gri yazıyla ekle.
- **Nerede:** `SehirKarti.js`.
- **İpucu:** Geocoding cevabında `population`, `elevation`, `timezone`, `country_code` da var. Liste→Detay nesnesine sadece seçili alanlar kopyalanıyorsa alan kaybolmuş olabilir — Liste'de `item`'ın tamamı kartta mevcut.
- **Çözüm notu:** başlık stilinde `fontSize`/`color`; altına `<Text style={{ fontSize: 12, color: 'gray' }}>Nüfus: {item.population ?? '–'}</Text>`.

### 3 · Yuvarlak görsel ve gölge
- **İstenen:** Satırın solundaki görseli daire yap (görsel yoksa adın baş harfini gösteren bir daire koy) ve karta gölge ver.
- **Nerede:** `SehirKarti.js` (sol simgenin yerine).
- **İpucu:** Bizde görsel yok → baş harf dairesi: genişlik=yükseklik, `borderRadius` yarısı. Gölge: Android `elevation`, iOS `shadow*`.
- **Çözüm notu:** `<View style={{ width: 40, height: 40, borderRadius: 20, backgroundColor: renkler.birincil, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#fff', fontWeight: '700' }}>{sehir.name[0]}</Text></View>`; karta `elevation: 4, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }`.

### 4 · Uzun başlığı kısalt
- **İstenen:** Tek satıra sığmayan başlık "…" ile bitsin.
- **Nerede:** `SehirKarti.js` başlık `Text`.
- **Çözüm notu:** `numberOfLines={1}` (ellipsizeMode varsayılan "tail"). Metnin bulunduğu View'da `flex: 1` olmalı yoksa kısalmaz. Uzun ad örneği: "Afyonkarahisar".

### 5 · İki sütunlu bilgi
- **İstenen:** Detay ekranında en az üç bilgiyi "Etiket ↔ değer" biçiminde iki sütunlu satırlarla göster.
- **Nerede:** `DetayEkrani.js` → `ListHeaderComponent`.
- **İpucu:** `flexDirection: 'row', justifyContent: 'space-between'`.
- **Çözüm notu:** Enlem/`sehir.latitude`, Boylam/`sehir.longitude`, Ülke/`sehir.country`, Bölge/`sehir.admin1` → her biri `<View style={{flexDirection:'row', justifyContent:'space-between'}}><Text>Enlem</Text><Text>{sehir.latitude}</Text></View>`.

### 6 · Boş Kaydedilenler
- **İstenen:** Kaydedilenler boşken ortada bir simge ve "Henüz kayıt yok" yazısı görünsün.
- **Nerede:** `KaydedilenlerEkrani.js` FlatList.
- **Çözüm notu:** `ListEmptyComponent={<View style={{ alignItems: 'center', marginTop: 80 }}><Ionicons name="bookmark-outline" size={48} color="gray" /><Text>Henüz kayıt yok</Text></View>}`. Ortalamak için gerekirse `contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}`.

## State

### 7 · Beğeni sayacı
- **İstenen:** Detay ekranına ♥ düğmesi ekle; her basışta yanındaki sayı 1 artsın.
- **Çözüm notu:** `const [begeni, setBegeni] = useState(0);` → `<Pressable onPress={() => setBegeni(begeni + 1)}><Text>♥ {begeni}</Text></Pressable>` (ListHeaderComponent içinde).

### 8 · Liste / ızgara
- **İstenen:** Bir düğmeyle liste tek sütun ile iki sütun arasında geçsin.
- **Nerede:** `ListeEkrani.js`.
- **İpucu:** `numColumns` değişince FlatList'in yeniden oluşturulması gerekir → `key`.
- **Çözüm notu:** `const [izgara, setIzgara] = useState(false);` FlatList'e `numColumns={izgara ? 2 : 1}` ve `key={izgara ? 'iki' : 'tek'}`; kart stiline ızgarada `flex: 1, margin: 4`. Düğme: `<Pressable onPress={() => setIzgara(!izgara)}><Text>{izgara ? 'Liste' : 'Izgara'}</Text></Pressable>`.

### 9 · Aramayı temizle
- **İstenen:** Arama kutusunun yanına ✕ düğmesi koy; basınca kutu boşalsın, listenin tamamı görünsün.
- **Nerede:** `ListeEkrani.js` arama kutusu.
- **Not:** Bizde arama boşken liste boş (konu gereği liste = arama sonucu). Hocaya bunu söyle: "Listem şehir araması; kutu boşalınca başlangıç durumuna döner."
- **Çözüm notu:** `{arama.length > 0 && <Pressable onPress={() => setArama('')}><Text>✕</Text></Pressable>}`; boşalınca sonuçları da temizle (`useEffect` zaten 2 karakter altında `setSonuclar([])` yapıyorsa otomatik).

### 10 · Görselleri gizle
- **İstenen:** Bir Switch listedeki görselleri gizlesin / göstersin (görsel yoksa alt satırı).
- **Nerede:** `ListeEkrani.js` + `SehirKarti.js`.
- **Not:** Bizde görsel yok → alt satırı (`admin1 · country`) gizle (simgeyi de gizleyebilirsin).
- **Çözüm notu:** `const [altGoster, setAltGoster] = useState(true);` `<Switch value={altGoster} onValueChange={setAltGoster} />`; karta `altGoster` prop'u, alt satır `{altGoster && <Text>...</Text>}`.

### 11 · Devamını göster
- **İstenen:** Detaydaki uzun metin önce 3 satır görünsün; "Devamını göster / Gizle" ile açılıp kapansın.
- **Not:** Bizde uzun metin yok → bir açıklama metni ekle (ör. haftanın yağış özeti cümlesi, birkaç cümle).
- **Çözüm notu:** `const [acik, setAcik] = useState(false);` `<Text numberOfLines={acik ? undefined : 3}>{uzunMetin}</Text>` + `<Pressable onPress={() => setAcik(!acik)}><Text>{acik ? 'Gizle' : 'Devamını göster'}</Text></Pressable>`.

### 12 · Kaydet düğmesinin durumu
- **İstenen:** Kayıt zaten kaydedilmişse düğmede "Kaydedildi ✓" yazsın ve rengi değişsin; tekrar basınca kayıttan çıksın.
- **Nerede:** `DetayEkrani.js` Kaydet düğmesi.
- **Dikkat:** Tekrar basınca çıkarırken **ek kural 4 onayı** yine çalışmalı.
- **Çözüm notu:** metin `kayitli ? 'Kaydedildi ✓' : 'Kaydet'`; stil `[stiller.dugme, kayitli && { backgroundColor: '#16A34A' }]`.

## Liste

### 13 · Ters sıra
- **İstenen:** Listeyi ters çeviren bir düğme ekle; asıl veri bozulmasın.
- **Dikkat:** `sonuclar.reverse()` asıl diziyi değiştirir ❌.
- **Çözüm notu:** `const [ters, setTers] = useState(false);` `data={ters ? [...sonuclar].reverse() : sonuclar}` + düğme.

### 14 · Sıra numarası
- **İstenen:** Her satırın başında 1., 2., 3. … yazsın.
- **Çözüm notu:** `renderItem={({ item, index }) => ...}` → karta `sira={index + 1}` ve `<Text>{sira}.</Text>`.

### 15 · Başlıkta toplam
- **İstenen:** Listenin üstünde "Toplam N kayıt" yazsın; arama yapınca N güncellensin.
- **Çözüm notu:** FlatList'in üstüne `<Text>Toplam {sonuclar.length} kayıt</Text>` (ya da `ListHeaderComponent`).

### 16 · Ayraç çizgisi
- **İstenen:** Satırların arasına ince gri bir çizgi koy.
- **Çözüm notu:** `ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: '#CBD5E1' }} />}`.

### 17 · Sonuç bulunamadı
- **İstenen:** Arama hiçbir sonuç vermezse "Sonuç bulunamadı" yazsın.
- **Dikkat:** Arama boşken (henüz aranmamışken) yazmasın.
- **Çözüm notu:** `ListEmptyComponent={arama.trim().length >= 2 ? <Text>Sonuç bulunamadı</Text> : null}`. Deneme: "qwxz".

### 18 · A→Z sıralama
- **İstenen:** Bir düğmeyle liste ada göre A→Z sıralansın.
- **Çözüm notu:** `const [sirali, setSirali] = useState(false);` `data={sirali ? [...sonuclar].sort((a, b) => a.name.localeCompare(b.name, 'tr')) : sonuclar}`.

## API

### 19 · Parametre değiştir
- **İstenen:** API adresindeki parametreyi (kategori, sayfa, arama terimi, ülke …) hocanın söylediği değerle değiştir; yeni veri listede görünsün.
- **Nerede:** `src/api/openMeteo.js`.
- **Olası istekler:** geocoding `count=10` → `count=5`/`20`; `language=tr` → `en`; `&countryCode=TR` ekle (yalnız Türkiye şehirleri); forecast'a `&forecast_days=14` ya da `=3`; `timezone`.
- **Çözüm notu:** URL'de değeri değiştir, kaydet → Expo yeniler; Liste'de yeniden ara / Detay'ı yeniden aç.

### 20 · Yükleniyor göstergesi
- **İstenen:** Veri gelene kadar ortada dönen bir gösterge ve "Yükleniyor…" yazısı görünsün.
- **Nerede:** En kolayı `DetayEkrani.js` (tahmin isteği).
- **Çözüm notu:** `const [yukleniyor, setYukleniyor] = useState(true);` istekten önce `true`, `finally`'de `false`; `if (yukleniyor) return (<View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}><ActivityIndicator size="large" /><Text>Yükleniyor…</Text></View>);` (`ActivityIndicator` import'unu unutma).

### 21 · Hata mesajı
- **İstenen:** İnternet kapalıyken uygulama çökmesin; "Bağlantı yok" mesajı ve "Tekrar dene" düğmesi çıksın.
- **Nerede:** `DetayEkrani.js` (ya da Liste).
- **İpucu:** isteği bir fonksiyona al ki düğme onu yeniden çağırabilsin.
- **Çözüm notu:** `const [hata, setHata] = useState(false);` `catch` içinde `setHata(true)`; `if (hata) return (<View ...><Text>Bağlantı yok</Text><Pressable onPress={() => { setHata(false); yukle(); }}><Text>Tekrar dene</Text></Pressable></View>);`. Deneme: telefonda uçak modu.

### 22 · Yeni alan
- **İstenen:** Detay ekranına API'den gelen ve henüz göstermediğin bir alanı ekle (alanı hoca seçer).
- **Olası alanlar:** forecast cevabından `elevation`, `timezone`, `daily_units.precipitation_sum`; `daily=` listesine eklenerek `rain_sum`, `showers_sum`, `snowfall_sum`, `precipitation_hours`; geocoding'den `population`, `country_code` (Liste→Detay nesnesine eklenmesi gerekir).
- **Çözüm notu:** URL'nin `daily=` kısmına alanı ekle → `gunleriBirlestir`'e `yeniAlan: veri.daily.rain_sum[i]` → `GunSatiri`'nda göster. Tek değerlik alanlar (elevation) için: `tahmin.elevation` state'e alınıp header'da gösterilir.

## Navigasyon

### 23 · Başlıkta kaydın adı
- **İstenen:** Detay ekranının üst başlığı seçilen kaydın adı olsun.
- **Nerede:** `App.js` (Detay `Stack.Screen`).
- **Çözüm notu:** `options={({ route }) => ({ title: route.params.sehir.name })}`. Alternatif: Detay'da `useLayoutEffect(() => navigation.setOptions({ title: sehir.name }), [])`.

### 24 · Kaydedilenlerden detaya
- **Durum:** 11 Ara'da kullanıcı isteğiyle uygulamaya eklendi; kurada çıkarsa "zaten var" denir, gösterilir. Provada çekme.
- **İstenen:** Kaydedilenler'deki bir kayda dokununca aynı Detay ekranı o kayıtla açılsın.
- **Nerede:** `KaydedilenlerEkrani.js`.
- **Çözüm notu:** kayıtlı nesne Liste'dekiyle aynı biçimde olduğu için: `onPress={() => navigation.navigate('Detay', { sehir: item })}`. (Tab içindeki ekrandan kök Stack'teki Detay'a `navigate` çalışır.)

### 25 · Hakkında ekranı
- **İstenen:** Adınızı, numaranızı ve uygulama sürümünü gösteren yeni bir "Hakkında" ekranı ekleyip menüden ya da sekmeden açın.
- **Nerede:** yeni `src/ekranlar/HakkindaEkrani.js` + `App.js`'de yeni `Tab.Screen` (en hızlısı).
- **Çözüm notu:** `export default function HakkindaEkrani() { return (<View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}><Text>İlke Mert</Text><Text>B231210085</Text><Text>Sürüm 1.0.0</Text></View>); }` → `<Tab.Screen name="Hakkinda" component={HakkindaEkrani} options={{ tabBarLabel: 'Hakkında', tabBarIcon: ({ color, size }) => <Ionicons name="information-circle-outline" color={color} size={size} /> }} />`. Sürümü `app.json`'dan da gösterebilirsin ama sabit yazmak 2,5 dk için yeterli.

### 26 · Sekme etiketi ve simgesi
- **İstenen:** Bir sekmenin etiketini ve simgesini değiştir.
- **Nerede:** `App.js` → `Tab.Screen` `options`.
- **Çözüm notu:** `tabBarLabel: 'Ara'`, `Ionicons name="location"`. Ionicons adları: `home`, `star`, `heart`, `location`, `cloud`, `rainy`, `umbrella` (+ `-outline`).

## Kalıcı veri

### 27 · Tümünü sil
- **İstenen:** Kaydedilenler'e "Tümünü sil" düğmesi ekle; onaydan sonra silsin, uygulama kapatılıp açılınca da boş kalsın.
- **Nerede:** `KaydedilenlerEkrani.js` + `depolama/kaydedilenler.js`.
- **Çözüm notu:** `Alert.alert('Emin misiniz?', 'Tüm kayıtlar silinecek.', [{ text: 'Vazgeç', style: 'cancel' }, { text: 'Sil', style: 'destructive', onPress: async () => { await AsyncStorage.removeItem('@damla/kaydedilenler'); setKayitlar([]); } }])`.

### 28 · Kayıt tarihi
- **İstenen:** Kaydederken tarihi de sakla; Kaydedilenler'de "31.10.2026 14:05" gibi göster.
- **Nerede:** `kaydedilenler.js` → `sehirKaydet`; `KaydedilenlerEkrani.js`.
- **Çözüm notu:** kaydederken `{ ...sehir, kayitTarihi: Date.now() }`; gösterirken
  `const t = new Date(item.kayitTarihi); const iki = (n) => String(n).padStart(2, '0');` → `` `${iki(t.getDate())}.${iki(t.getMonth() + 1)}.${t.getFullYear()} ${iki(t.getHours())}:${iki(t.getMinutes())}` ``. Eski kayıtlarda alan yok → `item.kayitTarihi ? ... : ''`.

### 29 · Son aramayı hatırla
- **İstenen:** Son arama metni saklansın; uygulama açılınca kutuda hazır gelsin.
- **Nerede:** `ListeEkrani.js`.
- **Çözüm notu:** açılışta `useEffect(() => { AsyncStorage.getItem('@damla/sonArama').then((m) => { if (m) setArama(m); }); }, []);` ve arama değişince (mevcut arama `useEffect`'inin içinde) `AsyncStorage.setItem('@damla/sonArama', arama)`.

### 30 · Kaydedilenleri sırala
- **İstenen:** Kaydedilenler en son kaydedilen en üstte olacak şekilde sıralansın.
- **Nerede:** `kaydedilenler.js` → `sehirKaydet` ya da ekranda.
- **Çözüm notu:** en kolayı kaydederken başa eklemek: `[sehir, ...liste]` (eski `[...liste, sehir]` yerine). Ya da ekranda `data={[...kayitlar].reverse()}`. Hoca "mevcut kayıtlar da doğru sıralansın" derse ekrandaki `reverse` yöntemi her ikisini de çözer.
