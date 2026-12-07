// Detay ekranı (Stack ile sekmelerin üstünde açılır, başlığı "Yağış Tahmini").
// Seçilen şehri navigasyon parametresinden (route.params) alır.
// İleride: bu şehrin enlem/boylamıyla 7 günlük yağış tahmini gösterilecek.

import { StyleSheet, Text, View } from 'react-native';
import { renkler, bosluk, yazi } from '../tema';

// { route }: React Navigation'ın verdiği nesne; route.params, navigate('Detay', { sehir })
// çağrısında gönderilen değerleri taşır. Global değişken yok: şehir yalnızca buradan gelir.
export default function DetayEkrani({ route }) {
  const { sehir } = route.params; // route.params.sehir'i "sehir" adlı değişkene al

  const altSatir = sehir.admin1 ? `${sehir.admin1} · ${sehir.country}` : sehir.country;

  return (
    <View style={stiller.kap}>
      <Text style={stiller.ad}>{sehir.name}</Text>
      <Text style={stiller.alt}>{altSatir}</Text>
    </View>
  );
}

const stiller = StyleSheet.create({
  kap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: renkler.arkaPlan,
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
});
