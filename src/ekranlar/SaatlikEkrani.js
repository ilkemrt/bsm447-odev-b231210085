// Saatlik yağış ekranı (Stack ile Detay'ın üstünde açılır, başlığı "Saatlik Yağış").
// Detay'da dokunulan günü ve şehri route.params ile alır; o günün 24 saatini çekip
// her saati FlatList'te bir satır olarak gösterir: saat, emoji, mm, hava durumu ve olasılık çubuğu.

import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { renkler, bosluk, yaricap, yazi, gokyuzu } from '../tema';
import { saatlikTahminGetir } from '../api/openMeteo';
import { havaEmojisi, havaDurumu } from '../yardimcilar/havaKodu';
import { gunAdi, kisaTarih } from '../yardimcilar/tarih';

export default function SaatlikEkrani({ route }) {
  const { sehir, tarih } = route.params; // Detay'dan: navigate('Saatlik', { sehir, tarih })
  const [saatler, setSaatler] = useState([]); // { saat, yagisMm, yagisOlasiligi, havaKodu } dizisi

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

  // Günün toplam yağışı: 24 saatin mm değerlerini topla.
  let gunlukToplam = 0;
  for (const s of saatler) {
    gunlukToplam += s.yagisMm;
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
          </View>
        }
        renderItem={({ item }) => (
          <View style={stiller.satir}>
            <Text style={stiller.saat}>{item.saat}</Text>
            <Text style={stiller.emoji}>{havaEmojisi(item.havaKodu)}</Text>
            {/* Sağ blok (gün satırındaki gibi): üstte mm · durum, altta olasılık çubuğu. */}
            <View style={stiller.sagBlok}>
              <Text style={stiller.mm}>
                {item.yagisMm.toFixed(1).replace('.', ',')} mm
                <Text style={stiller.durum}>  ·  {havaDurumu(item.havaKodu)}</Text>
              </Text>
              <View style={stiller.cubukSatiri}>
                <View style={stiller.cubukDis}>
                  <View style={[stiller.cubukIc, { width: `${item.yagisOlasiligi ?? 0}%` }]} />
                </View>
                <Text style={stiller.yuzde}>
                  {item.yagisOlasiligi === null ? '–' : `%${item.yagisOlasiligi}`}
                </Text>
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
  satir: {
    flexDirection: 'row', // saat, emoji ve sağ blok yan yana
    alignItems: 'center',
    // backgroundColor yok → şeffaf, yalnızca ince kenarlık
    borderRadius: yaricap.m,
    borderWidth: 1,
    borderColor: renkler.kenar,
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
    marginRight: bosluk.m,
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
    width: 40,
    textAlign: 'right',
    fontSize: yazi.kucuk,
    color: renkler.metinIkincil,
  },
});
