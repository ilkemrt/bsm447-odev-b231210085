// Detay ekranı (Stack ile sekmelerin üstünde açılır, başlığı "Yağış Tahmini").
// Seçilen şehri navigasyon parametresinden (route.params) alır, o şehrin
// enlem/boylamıyla 7 günlük yağış tahminini çekip günleri FlatList ile gösterir.

import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { renkler, bosluk, yaricap, yazi } from '../tema';
import { tahminGetir } from '../api/openMeteo';

// { route }: React Navigation'ın verdiği nesne; route.params, navigate('Detay', { sehir })
// çağrısında gönderilen değerleri taşır. Global değişken yok: şehir yalnızca buradan gelir.
export default function DetayEkrani({ route }) {
  const { sehir } = route.params; // route.params.sehir'i "sehir" adlı değişkene al
  const [gunler, setGunler] = useState([]); // { tarih, yagisMm, yagisOlasiligi, havaKodu } dizisi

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

  return (
    // Tek bir FlatList: şehir bilgisi listenin başlığında (ListHeaderComponent), günler satırlarda.
    // Böylece iç içe kaydırma alanı (ScrollView içinde FlatList) olmaz.
    <FlatList
      style={stiller.ekran}
      contentContainerStyle={stiller.listeIci}
      data={gunler}
      keyExtractor={(item) => item.tarih} // her gün tek tarih → benzersiz anahtar
      ListHeaderComponent={
        <View style={stiller.baslikAlani}>
          <Text style={stiller.ad}>{sehir.name}</Text>
          <Text style={stiller.alt}>{altSatir}</Text>
        </View>
      }
      renderItem={({ item }) => (
        <View style={stiller.gun}>
          <Text style={stiller.tarih}>{item.tarih}</Text>
          <Text style={stiller.deger}>{item.yagisMm} mm</Text>
          {/* Olasılık bazı günlerde null gelebilir → "–" yaz. */}
          <Text style={stiller.deger}>%{item.yagisOlasiligi ?? '–'}</Text>
        </View>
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
  baslikAlani: {
    marginBottom: bosluk.l,
  },
  ad: {
    fontSize: yazi.buyuk,
    fontWeight: 'bold',
    color: renkler.metin,
  },
  alt: {
    fontSize: yazi.normal,
    color: renkler.metinIkincil,
    marginTop: bosluk.xs,
  },
  gun: {
    flexDirection: 'row', // tarih, mm ve olasılık yan yana
    alignItems: 'center',
    backgroundColor: renkler.kart,
    borderRadius: yaricap.m,
    borderWidth: 1,
    borderColor: renkler.kenar,
    padding: bosluk.l,
    marginBottom: bosluk.s,
  },
  tarih: {
    flex: 1, // kalan genişliği tarih alsın, değerler sağa yaslansın
    fontSize: yazi.normal,
    color: renkler.metin,
  },
  deger: {
    fontSize: yazi.normal,
    color: renkler.metin,
    marginLeft: bosluk.l,
  },
});
