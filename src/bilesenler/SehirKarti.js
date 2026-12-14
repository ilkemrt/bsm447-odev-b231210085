// Bir şehri gösteren kart: solda konum simgesi, ortada ad ve "il · ülke", sağda ok.
// Liste ekranında her arama sonucu bu kartla çizilir; dokununca onPress çalışır.
// Kaydedilenler ekranında onSil verilir: o zaman ok yerine çöp kutusu düğmesi çıkar.

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { renkler, bosluk, yaricap, yazi, kartGradyan } from '../tema';

// Props: bileşene dışarıdan verilen değerler (C++'taki fonksiyon parametreleri gibi).
// { sehir, onPress, onSil } → gelen props nesnesinden bu alanları doğrudan alıyoruz.
// Verilmeyen prop undefined olur (ör. Kaydedilenler'de onPress yok, Liste'de onSil yok).
export default function SehirKarti({ sehir, onPress, onSil }) {
  // admin1 (il/eyalet) gelmeyebilir; o zaman yalnızca ülke yazılır.
  const altSatir = sehir.admin1 ? `${sehir.admin1} · ${sehir.country}` : sehir.country;

  return (
    // Pressable: dokunulabilir alan. style bir fonksiyon: basılıyken (pressed) kart hafif soluklaşır.
    // disabled: onPress verilmediyse kart dokunmaya tepki vermesin (soluklaşmasın).
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [stiller.dis, pressed && { opacity: 0.7 }]}
    >
      {/* Kartın zemini: sol üstten (x:0, y:0) sağ alta (x:1, y:1) yarı saydam beyazdan daha saydama geçiş. */}
      <LinearGradient colors={kartGradyan} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={stiller.kart}>
        <Ionicons name="location-outline" size={24} color={renkler.vurgu} />

        <View style={stiller.yazilar}>
          <Text style={stiller.baslik}>{sehir.name}</Text>
          <Text style={stiller.alt}>{altSatir}</Text>
        </View>

        {/* Koşullu çizim: onSil verildiyse çöp kutusu düğmesi, verilmediyse ok simgesi. */}
        {onSil ? (
          <Pressable
            onPress={onSil}
            hitSlop={8} // küçük simgenin dokunma alanını her yönden 8 birim büyüt
            style={({ pressed }) => pressed && { opacity: 0.5 }}
          >
            <Ionicons name="trash-outline" size={22} color={renkler.tehlike} />
          </Pressable>
        ) : (
          <Ionicons name="chevron-forward" size={20} color={renkler.metinIkincil} />
        )}
      </LinearGradient>
    </Pressable>
  );
}

const stiller = StyleSheet.create({
  dis: {
    marginBottom: bosluk.m, // kartlar arası boşluk (ayraç çizgisi yok)
  },
  kart: {
    flexDirection: 'row', // simge, yazılar ve ok yan yana
    alignItems: 'center',
    borderRadius: yaricap.l, // büyük yarıçap → yumuşak köşeler
    borderWidth: 1,
    borderColor: renkler.kenar,
    paddingVertical: bosluk.xl, // üst-alt boşluk: kart biraz daha uzun
    paddingHorizontal: bosluk.l,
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
