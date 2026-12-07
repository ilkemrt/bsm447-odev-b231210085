// Bir şehri gösteren kart: solda konum simgesi, ortada ad ve "il · ülke", sağda ok.
// Liste ekranında her arama sonucu bu kartla çizilir; dokununca onPress çalışır.

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { renkler, bosluk, yaricap, yazi } from '../tema';

// Props: bileşene dışarıdan verilen değerler (C++'taki fonksiyon parametreleri gibi).
// { sehir, onPress } → gelen props nesnesinden bu iki alanı doğrudan alıyoruz.
export default function SehirKarti({ sehir, onPress }) {
  // admin1 (il/eyalet) gelmeyebilir; o zaman yalnızca ülke yazılır.
  const altSatir = sehir.admin1 ? `${sehir.admin1} · ${sehir.country}` : sehir.country;

  return (
    // Pressable: dokunulabilir alan. style bir fonksiyon: basılıyken (pressed) kart hafif soluklaşır.
    <Pressable onPress={onPress} style={({ pressed }) => [stiller.kart, pressed && { opacity: 0.7 }]}>
      <Ionicons name="location-outline" size={24} color={renkler.birincil} />

      <View style={stiller.yazilar}>
        <Text style={stiller.baslik}>{sehir.name}</Text>
        <Text style={stiller.alt}>{altSatir}</Text>
      </View>

      <Ionicons name="chevron-forward" size={20} color={renkler.metinIkincil} />
    </Pressable>
  );
}

const stiller = StyleSheet.create({
  kart: {
    flexDirection: 'row', // simge, yazılar ve ok yan yana
    alignItems: 'center',
    backgroundColor: renkler.kart,
    borderRadius: yaricap.m,
    borderWidth: 1,
    borderColor: renkler.kenar,
    padding: bosluk.l,
    marginBottom: bosluk.m, // kartlar arası boşluk (ayraç çizgisi yok)
  },
  yazilar: {
    flex: 1, // simge ve oktan arta kalan genişlik
    marginHorizontal: bosluk.m,
  },
  baslik: {
    fontSize: yazi.orta,
    fontWeight: '600',
    color: renkler.metin,
  },
  alt: {
    fontSize: yazi.kucuk,
    color: renkler.metinIkincil,
    marginTop: bosluk.xs,
  },
});
