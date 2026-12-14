// Detay ekranındaki bir günün satırı: solda gün adı ve tarih, ortada hava emojisi,
// sağda yağış miktarı (mm) ve şemsiyeli yağış olasılığı (yüzde + yatay çubuk).
// Satıra dokununca onPress çalışır (Detay, o günün saatlik ekranını açar).
// Satırın zemini yarı saydam koyu lacivert, çizgi yok (SehirKarti gibi).

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { renkler, bosluk, yaricap, yazi } from '../tema';
import { havaEmojisi, havaDurumu } from '../yardimcilar/havaKodu';
import { gunAdi, kisaTarih } from '../yardimcilar/tarih';

// gun: { tarih, yagisMm, yagisOlasiligi, havaKodu } (openMeteo.js'teki gunleriBirlestir'den)
export default function GunSatiri({ gun, onPress }) {
  // toFixed(1): virgülden sonra 1 basamak ("2.40" → "2.4"); replace: Türkçe yazım için nokta → virgül.
  const mm = gun.yagisMm.toFixed(1).replace('.', ',');
  const olasilik = gun.yagisOlasiligi; // bazı günlerde null gelebilir

  return (
    // Pressable: basılıyken satır hafif soluklaşır (SehirKarti'ndaki gibi).
    <Pressable onPress={onPress} style={({ pressed }) => [stiller.kart, pressed && { opacity: 0.7 }]}>
      <View style={stiller.solSutun}>
        <Text style={stiller.gunAdi}>{gunAdi(gun.tarih)}</Text>
        <Text style={stiller.tarih}>{kisaTarih(gun.tarih)}</Text>
      </View>

      <Text style={stiller.emoji}>{havaEmojisi(gun.havaKodu)}</Text>

      <View style={stiller.sagBlok}>
        {/* İç içe Text: aynı satırda kalın mm ve yanında soluk renkli hava durumu yazısı. */}
        <Text style={stiller.mm}>
          {mm} mm<Text style={stiller.durum}>  ·  {havaDurumu(gun.havaKodu)}</Text>
        </Text>

        <View style={stiller.cubukSatiri}>
          {/* Şemsiye: yüzdenin "yağış olasılığı" olduğunu anlatır. */}
          <Ionicons name="umbrella-outline" size={13} color={renkler.vurgu} />
          <Text style={stiller.yuzde}>{olasilik === null ? '–' : `%${olasilik}`}</Text>
          {/* Çubuk: dıştaki açık renkli kutunun içinde, genişliği olasılık kadar olan koyu kutu. */}
          <View style={stiller.cubukDis}>
            {/* Genişlik veriye göre değiştiği için inline (dinamik) stil: %60 → width: '60%' */}
            <View style={[stiller.cubukIc, { width: `${olasilik ?? 0}%` }]} />
          </View>
        </View>
      </View>

      {/* Ok: satırın açılabildiğini (saatlik ekrana gittiğini) gösterir. */}
      <Ionicons name="chevron-forward" size={18} color={renkler.metinIkincil} style={stiller.ok} />
    </Pressable>
  );
}

const stiller = StyleSheet.create({
  kart: {
    flexDirection: 'row', // üç bölüm yan yana
    alignItems: 'center',
    marginBottom: bosluk.s, // satırlar arası boşluk
    borderRadius: yaricap.l, // köşeli ama hafif yuvarlak
    backgroundColor: renkler.gomulu, // yarı saydam koyu zemin: çizgi yok, kart içe gömülü durur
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
  durum: {
    fontSize: yazi.kucuk,
    fontWeight: 'normal',
    color: renkler.metinIkincil,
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
    width: 38, // "%100" sığsın, çubuklar aynı yerden başlasın
    marginLeft: 3,
    fontSize: yazi.kucuk,
    color: renkler.metinIkincil,
  },
});
