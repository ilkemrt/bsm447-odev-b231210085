// Detay ekranı (Stack ile sekmelerin üstünde açılır, başlığı "Yağış Tahmini").
// Seçilen şehri navigasyon parametresinden (route.params) alır, o şehrin
// enlem/boylamıyla 7 günlük yağış tahminini (ve bugünün sıcaklığını) çekip günleri FlatList ile gösterir.

import { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { renkler, bosluk, yaricap, yazi, gokyuzu } from '../tema';
import { tahminGetir, sicaklikGetir } from '../api/openMeteo';
import { kayitliMi, sehirKaydet, sehirCikar } from '../depolama/kaydedilenler';
import { havaEmojisi, havaDurumu } from '../yardimcilar/havaKodu';
import GunSatiri from '../bilesenler/GunSatiri';

// { route }: React Navigation'ın verdiği nesne; route.params, navigate('Detay', { sehir })
// çağrısında gönderilen değerleri taşır. Global değişken yok: şehir yalnızca buradan gelir.
// { navigation }: güne dokununca Saatlik ekranına geçmek için.
export default function DetayEkrani({ route, navigation }) {
  const { sehir } = route.params; // route.params.sehir'i "sehir" adlı değişkene al
  const [gunler, setGunler] = useState([]); // { tarih, yagisMm, yagisOlasiligi, havaKodu } dizisi
  const [sicaklik, setSicaklik] = useState(null); // { simdi, enYuksekler, enDusukler }; gelene kadar null
  const [kayitli, setKayitli] = useState(false); // bu şehir Kaydedilenler'de mi?

  // Ekran açılınca bu şehrin daha önce kaydedilip kaydedilmediğini depodan sor.
  useEffect(() => {
    async function durumuOku() {
      const sonuc = await kayitliMi(sehir.id);
      setKayitli(sonuc);
    }
    durumuOku();
  }, [sehir]);

  // Düğmeye basılınca: kayıtlıysa çıkar, değilse kaydet; sonra düğme yazısını güncelle.
  async function kaydetVeyaCikar() {
    if (kayitli) {
      // Ek kural 4: çıkarmadan önce onay sor. "Vazgeç"te hiçbir şey yapılmaz, kayıt kalır.
      Alert.alert('Emin misiniz?', `${sehir.name} kaydedilenlerden çıkarılacak.`, [
        { text: 'Vazgeç', style: 'cancel' },
        {
          text: 'Çıkar',
          style: 'destructive',
          onPress: async () => {
            await sehirCikar(sehir.id);
            setKayitli(false);
          },
        },
      ]);
    } else {
      // Kaydederken onay sorulmaz.
      await sehirKaydet(sehir);
      setKayitli(true);
    }
  }

  // Ekran açılınca bir kez tahmini ve sıcaklığı çek ([sehir] → şehir değişirse yeniden çek).
  useEffect(() => {
    let iptal = false; // ekran kapandıysa geç gelen cevabı yok saymak için

    // useEffect'in kendisi async olamaz; bu yüzden içeride async bir fonksiyon tanımlayıp çağırıyoruz.
    async function yukle() {
      try {
        const gelenGunler = await tahminGetir(sehir.latitude, sehir.longitude);
        if (!iptal) {
          setGunler(gelenGunler);
        }
      } catch (hata) {
        console.log('Yağış tahmini alınamadı:', hata); // uygulama çökmesin, yalnızca kayda yaz
      }

      // Sıcaklık ayrı try içinde: o istek başarısız olsa bile yağış tablosu yine görünür.
      try {
        const gelenSicaklik = await sicaklikGetir(sehir.latitude, sehir.longitude);
        if (!iptal) {
          setSicaklik(gelenSicaklik);
        }
      } catch (hata) {
        console.log('Sıcaklık alınamadı:', hata);
      }
    }
    yukle();

    // Temizlik: ekrandan çıkılınca çalışır.
    return () => {
      iptal = true;
    };
  }, [sehir]);

  const altSatir = sehir.admin1 ? `${sehir.admin1} · ${sehir.country}` : sehir.country;

  // Haftalık toplam yağış: tüm günlerin mm değerlerini topla (C++'taki range-for döngüsü gibi).
  let haftalikToplam = 0;
  for (const gun of gunler) {
    haftalikToplam += gun.yagisMm;
  }

  const bugun = gunler[0]; // API'nin ilk günü bugündür (tahmin gelmeden undefined)

  return (
    // Zemin: gece gökyüzü renk geçişi; FlatList bunun içinde, kendi zemini yok (saydam).
    <LinearGradient colors={gokyuzu} style={stiller.ekran}>
      {/* Tek bir FlatList: şehir bilgisi listenin başlığında (ListHeaderComponent), günler satırlarda.
          Böylece iç içe kaydırma alanı (ScrollView içinde FlatList) olmaz. */}
      <FlatList
        contentContainerStyle={stiller.listeIci}
        data={gunler}
        keyExtractor={(item) => item.tarih} // her gün tek tarih → benzersiz anahtar
        ListHeaderComponent={
          <View>
            {/* Ortalanmış şehir bilgisi. */}
            <View style={stiller.ust}>
              <Text style={stiller.ad}>{sehir.name}</Text>
              <Text style={stiller.alt}>{altSatir}</Text>

              {gunler.length > 0 && (
                <View style={stiller.bugun}>
                  {/* Emoji ve bugünün yağışı yan yana, büyük. */}
                  <View style={stiller.bugunSatiri}>
                    <Text style={stiller.bugunEmoji}>{havaEmojisi(bugun.havaKodu)}</Text>
                    <Text style={stiller.bugunMm}>
                      {bugun.yagisMm.toFixed(1).replace('.', ',')}
                      <Text style={stiller.birim}> mm</Text>
                    </Text>
                  </View>
                  <Text style={stiller.durum}>{havaDurumu(bugun.havaKodu)}</Text>
                </View>
              )}

              {/* Sıcaklık hapı: gelince görünür. Math.round → tam sayıya yuvarla (7,4 → 7). */}
              {sicaklik !== null && (
                <View style={stiller.hap}>
                  <Ionicons name="thermometer-outline" size={16} color={renkler.vurgu} />
                  <Text style={stiller.hapYazi}>
                    Şu an {Math.round(sicaklik.simdi)}°  ·  En yüksek {Math.round(sicaklik.enYuksekler[0])}°  ·  En düşük{' '}
                    {Math.round(sicaklik.enDusukler[0])}°
                  </Text>
                </View>
              )}
            </View>

            {/* Özet kartı: bugünün yağış olasılığı ve haftalık toplam, simgeli iki cümle. */}
            {gunler.length > 0 && (
              <View style={stiller.ozetKarti}>
                <View style={stiller.ozetSatiri}>
                  <Ionicons name="umbrella-outline" size={18} color={renkler.vurgu} />
                  <Text style={stiller.ozetYazi}>
                    Bugün yağış olasılığı {bugun.yagisOlasiligi === null ? '–' : `%${bugun.yagisOlasiligi}`}
                  </Text>
                </View>
                <View style={stiller.ozetSatiri}>
                  <Ionicons name="water-outline" size={18} color={renkler.vurgu} />
                  <Text style={stiller.ozetYazi}>
                    Bu hafta toplam {haftalikToplam.toFixed(1).replace('.', ',')} mm yağış
                  </Text>
                </View>
              </View>
            )}

            {/* Düğmenin rengi iki durumda da aynı; yalnızca yazısı değişir. */}
            <Pressable
              onPress={kaydetVeyaCikar}
              style={({ pressed }) => [stiller.dugme, pressed && { opacity: 0.7 }]}
            >
              <Ionicons name="bookmark-outline" size={18} color={renkler.vurgu} />
              <Text style={stiller.dugmeYazi}>{kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}</Text>
            </Pressable>

            <View style={stiller.bolum}>
              <Ionicons name="calendar-outline" size={14} color={renkler.metinIkincil} />
              <Text style={stiller.bolumBaslik}>7 GÜNLÜK YAĞIŞ</Text>
            </View>
          </View>
        }
        // Güne dokununca o günün saatlik yağışı açılır; şehir ve tarih route.params ile gider.
        // index: satırın sırası (0 = bugün). Sıcaklık dizileri de aynı sırada olduğu için o günün
        // en yüksek/en düşüğünü index ile alıyoruz; sıcaklık henüz gelmediyse null gider (satırda görünmez).
        renderItem={({ item, index }) => (
          <GunSatiri
            gun={item}
            enYuksek={sicaklik === null ? null : sicaklik.enYuksekler[index]}
            enDusuk={sicaklik === null ? null : sicaklik.enDusukler[index]}
            onPress={() => navigation.navigate('Saatlik', { sehir, tarih: item.tarih })}
          />
        )}
      />
    </LinearGradient>
  );
}

const stiller = StyleSheet.create({
  ekran: { flex: 1 },
  listeIci: { padding: bosluk.l },
  ust: {
    alignItems: 'center', // her şey yatayda ortada
    paddingTop: bosluk.s,
    paddingBottom: bosluk.l,
  },
  ad: { fontSize: 34, fontWeight: '500', color: renkler.metin },
  alt: { fontSize: yazi.normal, color: renkler.metinIkincil, marginTop: bosluk.xs },
  bugun: { alignItems: 'center', marginTop: bosluk.m },
  bugunSatiri: {
    flexDirection: 'row', // emoji ve büyük rakam yan yana
    alignItems: 'center',
  },
  bugunEmoji: { fontSize: 56, marginRight: bosluk.m },
  bugunMm: {
    fontSize: 72,
    fontWeight: '200', // ince yazı: büyük rakam zarif dursun
    color: renkler.metin,
  },
  birim: { fontSize: yazi.buyuk, color: renkler.metinIkincil },
  durum: { fontSize: yazi.orta, color: renkler.metin, marginTop: -bosluk.xs },
  hap: {
    flexDirection: 'row', // simge ve yazı yan yana
    alignItems: 'center',
    backgroundColor: renkler.gomulu, // kartlarla aynı gömülü zemin
    borderRadius: yaricap.tam, // hap şekli
    paddingVertical: bosluk.xs + 2,
    paddingHorizontal: bosluk.m,
    marginTop: bosluk.m,
  },
  hapYazi: { fontSize: yazi.normal, color: renkler.metin, marginLeft: bosluk.xs },
  ozetKarti: {
    backgroundColor: renkler.gomulu, // gökyüzüne gömülü, çizgisiz kart
    borderRadius: yaricap.l,
    paddingVertical: bosluk.s,
    paddingHorizontal: bosluk.l,
  },
  ozetSatiri: {
    flexDirection: 'row', // simge ve cümle yan yana
    alignItems: 'center',
    paddingVertical: bosluk.s,
  },
  ozetYazi: { fontSize: yazi.normal, color: renkler.metin, marginLeft: bosluk.m },
  dugme: {
    flexDirection: 'row', // simge ve yazı yan yana
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: renkler.dugmeZemin, // yarı saydam açık mavi
    borderRadius: yaricap.tam, // hap şekli
    paddingVertical: bosluk.m,
    marginTop: bosluk.m,
  },
  dugmeYazi: { fontSize: yazi.normal, fontWeight: '600', color: renkler.metin, marginLeft: bosluk.s },
  bolum: {
    flexDirection: 'row', // takvim simgesi ve başlık yan yana
    alignItems: 'center',
    marginTop: bosluk.xl,
    marginBottom: bosluk.m,
  },
  bolumBaslik: {
    fontSize: yazi.kucuk,
    fontWeight: '600',
    color: renkler.metinIkincil,
    letterSpacing: 0.5, // harfler arası biraz boşluk (büyük harf başlık)
    marginLeft: bosluk.xs,
  },
});
