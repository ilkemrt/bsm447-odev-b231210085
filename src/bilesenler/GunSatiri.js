// Detay ekranındaki bir günün satırı: solda gün adı ve tarih, ortada hava emojisi,
// sağda yağış miktarı (mm) ve yağış olasılığını gösteren yatay çubuk.
// Satıra dokununca onPress çalışır (Detay, o günün saatlik ekranını açar).

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { renkler, bosluk, yaricap, yazi, kartGradyan } from '../tema';
import { havaEmojisi } from '../yardimcilar/havaKodu';
import { gunAdi, kisaTarih } from '../yardimcilar/tarih';

// gun: { tarih, yagisMm, yagisOlasiligi, havaKodu } (openMeteo.js'teki gunleriBirlestir'den)
export default function GunSatiri({ gun, onPress }) {
  // toFixed(1): virgülden sonra 1 basamak ("2.40" → "2.4"); replace: Türkçe yazım için nokta → virgül.
  const mm = gun.yagisMm.toFixed(1).replace('.', ',');
  const olasilik = gun.yagisOlasiligi; // bazı günlerde null gelebilir

  return (
    // Pressable: basılıyken satır hafif soluklaşır (SehirKarti'ndaki gibi).
    <Pressable onPress={onPress} style={({ pressed }) => [stiller.dis, pressed && { opacity: 0.7 }]}>
      {/* Satırın zemini: SehirKarti'ndaki gibi yarı saydam beyazdan daha saydama çapraz geçiş. */}
      <LinearGradient colors={kartGradyan} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={stiller.kart}>
        <View style={stiller.solSutun}>
          <Text style={stiller.gunAdi}>{gunAdi(gun.tarih)}</Text>
          <Text style={stiller.tarih}>{kisaTarih(gun.tarih)}</Text>
        </View>

        <Text style={stiller.emoji}>{havaEmojisi(gun.havaKodu)}</Text>

        <View style={stiller.sagBlok}>
          <Text style={stiller.mm}>{mm} mm</Text>

          <View style={stiller.cubukSatiri}>
            {/* Çubuk: dıştaki açık renkli kutunun içinde, genişliği olasılık kadar olan koyu kutu. */}
            <View style={stiller.cubukDis}>
              {/* Genişlik veriye göre değiştiği için inline (dinamik) stil: %60 → width: '60%' */}
              <View style={[stiller.cubukIc, { width: `${olasilik ?? 0}%` }]} />
            </View>
            <Text style={stiller.yuzde}>{olasilik === null ? '–' : `%${olasilik}`}</Text>
          </View>
        </View>

        {/* Ok: satırın açılabildiğini (saatlik ekrana gittiğini) gösterir. */}
        <Ionicons name="chevron-forward" size={18} color={renkler.metinIkincil} style={stiller.ok} />
      </LinearGradient>
    </Pressable>
  );
}

const stiller = StyleSheet.create({
  dis: {
    marginBottom: bosluk.s, // satırlar arası boşluk
  },
  kart: {
    flexDirection: 'row', // üç bölüm yan yana
    alignItems: 'center',
    borderRadius: yaricap.l, // büyük yarıçap → yumuşak köşeler
    borderWidth: 1,
    borderColor: renkler.kenar,
    paddingVertical: bosluk.xl, // üst-alt boşluk: satır biraz daha uzun
    paddingHorizontal: bosluk.l,
  },
  solSutun: {
    width: 56, // sabit genişlik: emojiler alt alta aynı hizada dursun
  },
  gunAdi: {
    fontSize: yazi.normal,
    fontWeight: 'bold',
    color: renkler.metin,
  },
  tarih: {
    fontSize: yazi.kucuk,
    color: renkler.metinIkincil,
    marginTop: 2,
  },
  emoji: {
    fontSize: 28,
    marginHorizontal: bosluk.m,
  },
  sagBlok: {
    flex: 1, // kalan genişliğin hepsi
  },
  mm: {
    fontSize: yazi.orta,
    fontWeight: 'bold',
    color: renkler.metin,
  },
  cubukSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: bosluk.xs,
  },
  cubukDis: {
    flex: 1,
    height: 6,
    backgroundColor: renkler.vurguAcik,
    borderRadius: yaricap.tam,
    overflow: 'hidden', // içteki çubuk yuvarlak köşelerin dışına taşmasın
  },
  cubukIc: {
    height: '100%',
    backgroundColor: renkler.vurgu,
  },
  ok: {
    marginLeft: bosluk.s,
  },
  yuzde: {
    width: 40, // "%100" sığsın, çubuklar aynı uzunlukta kalsın
    textAlign: 'right',
    fontSize: yazi.kucuk,
    color: renkler.metinIkincil,
  },
});
