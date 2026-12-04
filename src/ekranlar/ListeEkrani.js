// Liste ekranı ("Şehirler" sekmesi).
// İleride: arama kutusu + geocoding API ile şehir arama + FlatList.
// Şimdilik navigasyonun çalıştığını görmek için boş bir ekran.

// import: başka bir dosyadaki/kütüphanedeki şeyleri kullanmak için (C++'taki #include gibi)
import { StyleSheet, Text, View } from 'react-native';

// Bileşen = ekranda bir parça çizen fonksiyon. Döndürdüğü JSX, ekranda görünecek ağaçtır.
// export default: bu dosyanın dışarıya verdiği ana şey budur (App.js bunu import eder).
export default function ListeEkrani() {
  return (
    <View style={stiller.kap}>
      <Text>Şehir araması burada olacak</Text>
    </View>
  );
}

// Stiller: CSS'e benzer, ama JS nesnesi olarak yazılır.
const stiller = StyleSheet.create({
  kap: {
    flex: 1, // ekranda kalan tüm alanı kapla
    alignItems: 'center', // yatayda ortala
    justifyContent: 'center', // dikeyde ortala
  },
});
