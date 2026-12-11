// Detay ekranı (Stack ile sekmelerin üstünde açılır, başlığı "Yağış Tahmini").
// Seçilen şehri navigasyon parametresinden (route.params) alır, o şehrin
// enlem/boylamıyla 7 günlük yağış tahminini çekip günleri FlatList ile gösterir.

import { useEffect, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { renkler, bosluk, yaricap, yazi, gradyan } from '../tema';
import { tahminGetir } from '../api/openMeteo';
import { kayitliMi, sehirKaydet, sehirCikar } from '../depolama/kaydedilenler';
import { havaEmojisi } from '../yardimcilar/havaKodu';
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

  return (
    // Tek bir FlatList: şehir kartı listenin başlığında (ListHeaderComponent), günler satırlarda.
    // Böylece iç içe kaydırma alanı (ScrollView içinde FlatList) olmaz.
    <FlatList
      style={stiller.ekran}
      contentContainerStyle={stiller.listeIci}
      data={gunler}
      keyExtractor={(item) => item.tarih} // her gün tek tarih → benzersiz anahtar
      ListHeaderComponent={
        <View>
          <LinearGradient colors={gradyan} style={stiller.sehirKarti}>
            <View style={stiller.sehirUst}>
              <View style={stiller.sehirYazilar}>
                <Text style={stiller.ad}>{sehir.name}</Text>
                <Text style={stiller.alt}>{altSatir}</Text>
              </View>
              {/* API'nin ilk günü bugündür; tahmin gelince bugünün emojisini büyük göster. */}
              {gunler.length > 0 && (
                <Text style={stiller.bugunEmoji}>{havaEmojisi(gunler[0].havaKodu)}</Text>
              )}
            </View>

            {gunler.length > 0 && (
              <Text style={stiller.toplam}>
                Bu hafta toplam{' '}
                <Text style={stiller.toplamSayi}>{haftalikToplam.toFixed(1).replace('.', ',')} mm</Text>
              </Text>
            )}
          </LinearGradient>

          {/* Düğmenin rengi iki durumda da aynı; yalnızca yazısı değişir. */}
          <Pressable
            onPress={kaydetVeyaCikar}
            style={({ pressed }) => [stiller.dugme, pressed && { opacity: 0.7 }]}
          >
            <Ionicons name="bookmark-outline" size={20} color={renkler.beyaz} />
            <Text style={stiller.dugmeYazi}>{kayitli ? 'Kaydedilenlerden çıkar' : 'Kaydet'}</Text>
          </Pressable>

          <Text style={stiller.bolumBaslik}>7 Günlük Yağış</Text>
        </View>
      }
      // Güne dokununca o günün saatlik yağışı açılır; şehir ve tarih route.params ile gider.
      renderItem={({ item }) => (
        <GunSatiri gun={item} onPress={() => navigation.navigate('Saatlik', { sehir, tarih: item.tarih })} />
      )}
    />
  );
}

const stiller = StyleSheet.create({
  ekran: {
    flex: 1,
    backgroundColor: renkler.arkaPlan,
  },
  listeIci: {
    padding: bosluk.l,
  },
  sehirKarti: {
    borderRadius: yaricap.l,
    padding: bosluk.xl,
  },
  sehirUst: {
    flexDirection: 'row', // yazılar solda, emoji sağda
    alignItems: 'center',
  },
  sehirYazilar: {
    flex: 1,
  },
  ad: {
    fontSize: yazi.buyuk,
    fontWeight: 'bold',
    color: renkler.beyaz,
  },
  alt: {
    fontSize: yazi.normal,
    color: renkler.beyaz,
    opacity: 0.8,
    marginTop: bosluk.xs,
  },
  bugunEmoji: {
    fontSize: 56,
  },
  toplam: {
    fontSize: yazi.normal,
    color: renkler.beyaz,
    marginTop: bosluk.l,
  },
  toplamSayi: {
    fontWeight: 'bold',
  },
  dugme: {
    flexDirection: 'row', // simge ve yazı yan yana
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: renkler.birincil,
    borderRadius: yaricap.m,
    paddingVertical: bosluk.m,
    marginTop: bosluk.l,
  },
  dugmeYazi: {
    fontSize: yazi.normal,
    fontWeight: 'bold',
    color: renkler.beyaz,
    marginLeft: bosluk.s,
  },
  bolumBaslik: {
    fontSize: yazi.orta,
    fontWeight: 'bold',
    color: renkler.metin,
    marginTop: bosluk.xl,
    marginBottom: bosluk.m,
  },
});
