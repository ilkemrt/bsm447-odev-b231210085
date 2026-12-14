// Saatlik yağış ekranı (Stack ile Detay'ın üstünde açılır, başlığı "Saatlik Yağış").
// Detay'da dokunulan günü ve şehri route.params ile alır; o günün 24 saatini çekip
// her saati FlatList'te bir satır olarak gösterir: solda saat, emoji ve sıcaklık; sağda mm, hava durumu
// ve şemsiyeli yağış olasılığı (yüzde + çubuk).

import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { renkler, bosluk, yaricap, yazi, gokyuzu } from '../tema';
import { saatlikTahminGetir } from '../api/openMeteo';
import { havaEmojisi, havaDurumu } from '../yardimcilar/havaKodu';
import { gunAdi, kisaTarih } from '../yardimcilar/tarih';

export default function SaatlikEkrani({ route }) {
  const { sehir, tarih } = route.params; // Detay'dan: navigate('Saatlik', { sehir, tarih })
  const [saatler, setSaatler] = useState([]); // { saat, yagisMm, yagisOlasiligi, havaKodu, sicaklik } dizisi

  useEffect(() => {
    let iptal = false;

    async function yukle() {
      try {
        const gelenSaatler = await saatlikTahminGetir(sehir.latitude, sehir.longitude, tarih);
        if (!iptal) {
          setSaatler(gelenSaatler);
        }
      } catch (hata) {
        console.log('Saatlik tahmin alınamadı:', hata); // uygulama çökmesin, yalnızca kayda yaz
      }
    }
    yukle();

    return () => {
      iptal = true;
    };
  }, [sehir, tarih]);

  // Günün toplam yağışı ve en yüksek/en düşük sıcaklığı: 24 saati tek döngüde gez.
  // -Infinity / Infinity: ilk karşılaştırmada mutlaka değişsin diye başlangıç değeri
  // (C++'taki numeric_limits<double>::lowest() / max() gibi).
  let gunlukToplam = 0;
  let enYuksek = -Infinity;
  let enDusuk = Infinity;
  for (const s of saatler) {
    gunlukToplam += s.yagisMm;
    enYuksek = Math.max(enYuksek, s.sicaklik);
    enDusuk = Math.min(enDusuk, s.sicaklik);
  }

  return (
    // Zemin: Detay'daki gibi gece gökyüzü; FlatList saydam.
    <LinearGradient colors={gokyuzu} style={stiller.ekran}>
      <FlatList
        contentContainerStyle={stiller.listeIci}
        data={saatler}
        keyExtractor={(item) => item.saat} // bir günde her saat bir kez → benzersiz anahtar
        ListHeaderComponent={
          <View style={stiller.ust}>
            <Text style={stiller.ad}>{sehir.name}</Text>
            <Text style={stiller.alt}>
              {gunAdi(tarih)} · {kisaTarih(tarih)}
            </Text>
            {saatler.length > 0 && (
              <Text style={stiller.toplam}>
                Gün boyu toplam{' '}
                <Text style={stiller.kalin}>{gunlukToplam.toFixed(1).replace('.', ',')} mm</Text>
              </Text>
            )}
            {/* Sıcaklık hapı (Detay'daki gibi): o günün en yüksek ve en düşük sıcaklığı. */}
            {saatler.length > 0 && (
              <View style={stiller.hap}>
                <Ionicons name="thermometer-outline" size={16} color={renkler.vurgu} />
                <Text style={stiller.hapYazi}>
                  En yüksek {Math.round(enYuksek)}°  ·  En düşük {Math.round(enDusuk)}°
                </Text>
              </View>
            )}
          </View>
        }
        renderItem={({ item }) => (
          <View style={stiller.satir}>
            <Text style={stiller.saat}>{item.saat}</Text>
            <Text style={stiller.emoji}>{havaEmojisi(item.havaKodu)}</Text>
            {/* Sıcaklık emojinin hemen yanında: "hava nasıl" bilgisi bir arada okunur. */}
            <Text style={stiller.sicaklik}>{Math.round(item.sicaklik)}°</Text>
            {/* Sağ blok (gün satırındaki gibi): üstte mm · durum, altta şemsiye + yüzde + çubuk. */}
            <View style={stiller.sagBlok}>
              <Text style={stiller.mm}>
                {item.yagisMm.toFixed(1).replace('.', ',')} mm
                <Text style={stiller.durum}>  ·  {havaDurumu(item.havaKodu)}</Text>
              </Text>
              <View style={stiller.cubukSatiri}>
                {/* Şemsiye: yüzdenin "yağış olasılığı" olduğunu anlatır. */}
                <Ionicons name="umbrella-outline" size={13} color={renkler.vurgu} />
                <Text style={stiller.yuzde}>
                  {item.yagisOlasiligi === null ? '–' : `%${item.yagisOlasiligi}`}
                </Text>
                <View style={stiller.cubukDis}>
                  <View style={[stiller.cubukIc, { width: `${item.yagisOlasiligi ?? 0}%` }]} />
                </View>
              </View>
            </View>
          </View>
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
    alignItems: 'center', // Detay'daki gibi ortalanmış başlık
    paddingVertical: bosluk.l,
    marginBottom: bosluk.s,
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
  toplam: {
    fontSize: yazi.normal,
    color: renkler.metin,
    marginTop: bosluk.s,
  },
  kalin: {
    fontWeight: 'bold',
  },
  hap: {
    flexDirection: 'row', // simge ve yazı yan yana
    alignItems: 'center',
    backgroundColor: renkler.gomulu, // kartlarla aynı gömülü zemin
    borderRadius: yaricap.tam, // hap şekli
    paddingVertical: bosluk.xs + 2,
    paddingHorizontal: bosluk.m,
    marginTop: bosluk.m,
  },
  hapYazi: {
    fontSize: yazi.normal,
    color: renkler.metin,
    marginLeft: bosluk.xs,
  },
  sicaklik: {
    width: 40, // sabit genişlik: sağ bloklar alt alta aynı hizada başlasın
    marginLeft: bosluk.xs,
    fontSize: yazi.orta,
    fontWeight: '600',
    color: renkler.metin,
  },
  satir: {
    flexDirection: 'row', // saat, emoji ve sağ blok yan yana
    alignItems: 'center',
    borderRadius: yaricap.m,
    backgroundColor: renkler.gomulu, // yarı saydam koyu zemin: çizgi yok, kart içe gömülü durur
    paddingVertical: bosluk.m,
    paddingHorizontal: bosluk.l,
    marginBottom: bosluk.s,
  },
  saat: {
    width: 48,
    fontSize: yazi.normal,
    fontWeight: 'bold',
    color: renkler.metin,
  },
  emoji: {
    fontSize: 22,
  },
  sagBlok: {
    flex: 1, // kalan genişliğin hepsi
  },
  mm: {
    fontSize: yazi.normal,
    color: renkler.metin,
  },
  durum: {
    fontSize: yazi.kucuk,
    color: renkler.metinIkincil,
  },
  cubukSatiri: {
    flexDirection: 'row', // çubuk ve yüzde yan yana
    alignItems: 'center',
    marginTop: bosluk.xs,
  },
  cubukDis: {
    flex: 1,
    height: 6,
    backgroundColor: renkler.vurguAcik,
    borderRadius: yaricap.tam,
    overflow: 'hidden',
  },
  cubukIc: {
    height: '100%',
    backgroundColor: renkler.vurgu,
  },
  yuzde: {
    width: 38, // "%100" sığsın, çubuklar aynı yerden başlasın
    marginLeft: 3,
    fontSize: yazi.kucuk,
    color: renkler.metinIkincil,
  },
});
