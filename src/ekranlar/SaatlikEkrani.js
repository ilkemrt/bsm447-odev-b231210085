// Saatlik yağış ekranı (Stack ile Detay'ın üstünde açılır, başlığı "Saatlik Yağış").
// Detay'da dokunulan günü ve şehri route.params ile alır; o günün 24 saatini çekip
// her saati FlatList'te bir satır olarak gösterir: saat, emoji, mm ve olasılık çubuğu.

import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { renkler, bosluk, yaricap, yazi, gradyan } from '../tema';
import { saatlikTahminGetir } from '../api/openMeteo';
import { havaEmojisi } from '../yardimcilar/havaKodu';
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
    <FlatList
      style={stiller.ekran}
      contentContainerStyle={stiller.listeIci}
      data={saatler}
      keyExtractor={(item) => item.saat} // bir günde her saat bir kez → benzersiz anahtar
      ListHeaderComponent={
        <LinearGradient colors={gradyan} style={stiller.kart}>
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
        </LinearGradient>
      }
      renderItem={({ item }) => (
        <View style={stiller.satir}>
          <Text style={stiller.saat}>{item.saat}</Text>
          <Text style={stiller.emoji}>{havaEmojisi(item.havaKodu)}</Text>
          <Text style={stiller.mm}>{item.yagisMm.toFixed(1).replace('.', ',')} mm</Text>
          {/* Olasılık çubuğu: Detay'daki gün satırıyla aynı fikir (genişlik = olasılık). */}
          <View style={stiller.cubukDis}>
            <View style={[stiller.cubukIc, { width: `${item.yagisOlasiligi ?? 0}%` }]} />
          </View>
          <Text style={stiller.yuzde}>
            {item.yagisOlasiligi === null ? '–' : `%${item.yagisOlasiligi}`}
          </Text>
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
  kart: {
    borderRadius: yaricap.l,
    padding: bosluk.xl,
    marginBottom: bosluk.l,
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
  toplam: {
    fontSize: yazi.normal,
    color: renkler.beyaz,
    marginTop: bosluk.l,
  },
  kalin: {
    fontWeight: 'bold',
  },
  satir: {
    flexDirection: 'row', // saat, emoji, mm, çubuk ve yüzde yan yana
    alignItems: 'center',
    backgroundColor: renkler.kart,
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
  mm: {
    width: 64,
    fontSize: yazi.normal,
    color: renkler.metin,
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
