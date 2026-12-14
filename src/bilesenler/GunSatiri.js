// Detay ekranındaki bir günün satırı: solda gün adı ve tarih, ortada hava emojisi ve günün en yüksek/en düşük sıcaklığı,
// sağda yağış miktarı (mm) ve şemsiyeli yağış olasılığı (yüzde + yatay çubuk).
// Satıra dokununca onPress çalışır (Detay, o günün saatlik ekranını açar).
// Satırın zemini yarı saydam koyu lacivert, çizgi yok (SehirKarti gibi).

import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { renkler, bosluk, yaricap, yazi } from '../tema';
import { havaEmojisi, havaDurumu } from '../yardimcilar/havaKodu';
import { gunAdi, kisaTarih } from '../yardimcilar/tarih';

// gun: { tarih, yagisMm, yagisOlasiligi, havaKodu } (openMeteo.js'teki gunleriBirlestir'den)
// enYuksek / enDusuk: o günün sıcaklıkları (°C); sıcaklık isteği gelmediyse null.
export default function GunSatiri({ gun, enYuksek, enDusuk, onPress }) {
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

      {/* Sıcaklık emojinin yanında, alt alta: yukarı ok en yüksek, aşağı ok en düşük. */}
      <View style={stiller.sicaklikSutunu}>
        {enYuksek !== null && (
          <>
            {/* <>…</>: "Fragment" — fazladan kutu oluşturmadan iki satırı birlikte döndürmek için. */}
            <View style={stiller.sicaklikSatiri}>
              <Ionicons name="arrow-up" size={11} color={renkler.metin} />
              <Text style={stiller.enYuksek}>{Math.round(enYuksek)}°</Text>
            </View>
            <View style={stiller.sicaklikSatiri}>
              <Ionicons name="arrow-down" size={11} color={renkler.metinIkincil} />
              <Text style={stiller.enDusuk}>{Math.round(enDusuk)}°</Text>
            </View>
          </>
        )}
      </View>

      <View style={stiller.sagBlok}>
        {/* Üstte kalın mm, altında kendi satırında hava durumu yazısı (uzun yazılar mm'yi bölmesin). */}
        <Text style={stiller.mm}>{mm} mm</Text>
        <Text style={stiller.durum}>{havaDurumu(gun.havaKodu)}</Text>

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
    paddingVertical: bosluk.l, // üst-alt boşluk (sağ blok üç satır olduğu için xl yerine l)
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
    marginLeft: bosluk.m,
  },
  sicaklikSutunu: {
    width: 48, // sabit genişlik: sağ bloklar alt alta aynı hizada başlasın
    marginLeft: bosluk.s,
  },
  sicaklikSatiri: {
    flexDirection: 'row', // ok ve derece yan yana
    alignItems: 'center',
  },
  enYuksek: {
    fontSize: yazi.normal,
    fontWeight: '600',
    color: renkler.metin,
    marginLeft: 2,
  },
  enDusuk: {
    fontSize: yazi.kucuk,
    color: renkler.metinIkincil,
    marginLeft: 2,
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
    color: renkler.metinIkincil,
    marginTop: 2,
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
