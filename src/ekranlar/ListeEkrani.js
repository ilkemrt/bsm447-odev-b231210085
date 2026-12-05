// Liste ekranı ("Şehirler" sekmesi).
// Üstte gradyanlı başlık alanı (hero) ve içinde arama kutusu var.
// İleride: yazılan şehir geocoding API'de aranıp sonuçlar FlatList ile listelenecek.

// import: başka bir dosyadaki/kütüphanedeki şeyleri kullanmak için (C++'taki #include gibi)
import { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { renkler, bosluk, yaricap, yazi, gradyan } from '../tema';

// Bileşen = ekranda bir parça çizen fonksiyon. Döndürdüğü JSX, ekranda görünecek ağaçtır.
// export default: bu dosyanın dışarıya verdiği ana şey budur (App.js bunu import eder).
export default function ListeEkrani() {
  // useState: bileşenin hafızası (hook). arama = kutudaki yazı, setArama = onu değiştiren fonksiyon.
  // setArama çağrılınca React ekranı yeni değerle yeniden çizer.
  const [arama, setArama] = useState('');

  // Çentik ve durum çubuğunun kapladığı alan; hero'yu bunun altından başlatıyoruz.
  const kenarlar = useSafeAreaInsets();

  return (
    <View style={stiller.ekran}>
      {/* Hero: renk geçişli başlık alanı. Üst boşluk telefona göre değiştiği için inline (dinamik) stil. */}
      <LinearGradient colors={gradyan} style={[stiller.hero, { paddingTop: kenarlar.top + bosluk.xl }]}>
        <Text style={stiller.baslik}>Damla</Text>
        <Text style={stiller.altBaslik}>Haftalık yağış tahmini</Text>

        <View style={stiller.aramaKutusu}>
          <Ionicons name="search" size={20} color={renkler.metinIkincil} />
          {/* value + onChangeText: kutudaki yazı her harfte arama değişkenine yazılır. */}
          <TextInput
            style={stiller.aramaGirdisi}
            value={arama}
            onChangeText={setArama}
            placeholder="Şehir ara…"
            placeholderTextColor={renkler.metinIkincil}
            autoCorrect={false}
          />
        </View>
      </LinearGradient>

      {/* Koşullu çizim: arama boşsa ipucunu göster (&& → C++'taki if gibi düşün). */}
      {arama.length === 0 && (
        <View style={stiller.ipucu}>
          <Text style={stiller.ipucuEmoji}>🌧️</Text>
          <Text style={stiller.ipucuYazi}>Yağış tahmini için bir şehir ara</Text>
        </View>
      )}
    </View>
  );
}

const stiller = StyleSheet.create({
  ekran: {
    flex: 1, // ekranda kalan tüm alanı kapla
    backgroundColor: renkler.arkaPlan,
  },
  hero: {
    paddingHorizontal: bosluk.xl,
    paddingBottom: bosluk.xl,
    borderBottomLeftRadius: yaricap.l, // yalnızca alt köşeler yuvarlak
    borderBottomRightRadius: yaricap.l,
  },
  baslik: {
    fontSize: yazi.dev,
    fontWeight: 'bold',
    color: renkler.beyaz,
  },
  altBaslik: {
    fontSize: yazi.normal,
    color: renkler.beyaz,
    opacity: 0.8, // %80 görünür
    marginTop: bosluk.xs,
  },
  aramaKutusu: {
    flexDirection: 'row', // simge ve yazı kutusu yan yana
    alignItems: 'center',
    backgroundColor: renkler.beyaz,
    borderRadius: yaricap.tam, // hap şekli
    paddingHorizontal: bosluk.l,
    height: 48,
    marginTop: bosluk.l,
  },
  aramaGirdisi: {
    flex: 1, // simgeden arta kalan genişliğin hepsi
    marginLeft: bosluk.s,
    fontSize: yazi.normal,
    color: renkler.metin,
  },
  ipucu: {
    alignItems: 'center',
    marginTop: bosluk.xl * 2,
  },
  ipucuEmoji: {
    fontSize: 40,
  },
  ipucuYazi: {
    fontSize: yazi.normal,
    color: renkler.metinIkincil,
    marginTop: bosluk.s,
  },
});
