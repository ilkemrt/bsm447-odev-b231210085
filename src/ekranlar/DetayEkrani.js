// Detay ekranı (Stack ile sekmelerin üstünde açılır, başlığı "Yağış Tahmini").
// Seçilen şehri navigasyon parametresinden (route.params) alır, o şehrin
// enlem/boylamıyla 7 günlük yağış tahminini çekip günleri FlatList ile gösterir.

import { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { renkler, bosluk, yaricap, yazi, gokyuzu } from '../tema';
import { tahminGetir } from '../api/openMeteo';
import { kayitliMi, sehirKaydet, sehirCikar } from '../depolama/kaydedilenler';
import { havaEmojisi, havaDurumu } from '../yardimcilar/havaKodu';
import GunSatiri from '../bilesenler/GunSatiri';

// { route }: React Navigation'ın verdiği nesne; route.params, navigate('Detay', { sehir })
// çağrısında gönderilen değerleri taşır. Global değişken yok: şehir yalnızca buradan gelir.
// { navigation }: güne dokununca Saatlik ekranına geçmek için.
export default function DetayEkrani({ route, navigation }) {
  const { sehir } = route.params; // route.params.sehir'i "sehir" adlı değişkene al
  const [gunler, setGunler] = useState([]); // { tarih, yagisMm, yagisOlasiligi, havaKodu } dizisi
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

  // Ekran açılınca bir kez tahmini çek ([sehir] → şehir değişirse yeniden çek).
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
            {/* Ortalanmış şehir bilgisi: ad, il · ülke, bugünün emojisi ve yağışı büyük. */}
            <View style={stiller.ust}>
              <Text style={stiller.ad}>{sehir.name}</Text>
              <Text style={stiller.alt}>{altSatir}</Text>
              {gunler.length > 0 && (
                <View style={stiller.bugun}>
                  <Text style={stiller.bugunEmoji}>{havaEmojisi(bugun.havaKodu)}</Text>
                  <Text style={stiller.bugunMm}>
                    {bugun.yagisMm.toFixed(1).replace('.', ',')}
                    <Text style={stiller.birim}> mm</Text>
                  </Text>
                  <Text style={stiller.durum}>{havaDurumu(bugun.havaKodu)}</Text>
                  <Text style={stiller.ozet}>
                    Bugün · olasılık {bugun.yagisOlasiligi === null ? '–' : `%${bugun.yagisOlasiligi}`}
                  </Text>
                  <Text style={stiller.ozet}>
                    Bu hafta toplam {haftalikToplam.toFixed(1).replace('.', ',')} mm
                  </Text>
                </View>
              )}
            </View>

            {/* Düğmenin rengi iki durumda da aynı; yalnızca yazısı değişir. */}
            <Pressable
              onPress={kaydetVeyaCikar}
              style={({ pressed }) => [stiller.dugme, pressed && { opacity: 0.7 }]}
            >
              <Ionicons name="bookmark-outline" size={20} color={renkler.beyaz} />
              <Text style={stiller.dugmeYazi}>{kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}</Text>
            </Pressable>

            <View style={stiller.bolum}>
              <Ionicons name="calendar-outline" size={14} color={renkler.metinIkincil} />
              <Text style={stiller.bolumBaslik}>7 GÜNLÜK YAĞIŞ</Text>
            </View>
          </View>
        }
        // Güne dokununca o günün saatlik yağışı açılır; şehir ve tarih route.params ile gider.
        renderItem={({ item }) => (
          <GunSatiri gun={item} onPress={() => navigation.navigate('Saatlik', { sehir, tarih: item.tarih })} />
        )}
      />
    </LinearGradient>
  );
}

const stiller = StyleSheet.create({
  ekran: {
    flex: 1,
  },
  listeIci: {
    padding: bosluk.l,
  },
  ust: {
    alignItems: 'center', // her şey yatayda ortada
    paddingVertical: bosluk.l,
  },
  ad: {
    fontSize: 34,
    color: renkler.metin,
  },
  alt: {
    fontSize: yazi.normal,
    color: renkler.metinIkincil,
    marginTop: bosluk.xs,
  },
  bugun: {
    alignItems: 'center',
    marginTop: bosluk.s,
  },
  bugunEmoji: {
    fontSize: 48,
  },
  bugunMm: {
    fontSize: 64,
    fontWeight: '200', // ince yazı: büyük rakam zarif dursun
    color: renkler.metin,
  },
  birim: {
    fontSize: yazi.buyuk,
  },
  durum: {
    fontSize: yazi.orta,
    color: renkler.metinIkincil,
    marginBottom: bosluk.xs,
  },
  ozet: {
    fontSize: yazi.normal,
    color: renkler.metin,
    marginTop: bosluk.xs,
  },
  dugme: {
    flexDirection: 'row', // simge ve yazı yan yana
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: renkler.birincil,
    borderRadius: yaricap.m,
    paddingVertical: bosluk.m,
    marginTop: bosluk.s,
  },
  dugmeYazi: {
    fontSize: yazi.normal,
    fontWeight: 'bold',
    color: renkler.beyaz,
    marginLeft: bosluk.s,
  },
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
