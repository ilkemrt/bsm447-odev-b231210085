// Detay ekranı (Stack ile sekmelerin üstünde açılır, başlığı "Yağış Tahmini").
// İleride: seçilen şehri route.params'tan alıp 7 günlük yağış tahminini gösterecek.
// Şimdilik boş bir ekran.

import { StyleSheet, Text, View } from 'react-native';

export default function DetayEkrani() {
  return (
    <View style={stiller.kap}>
      <Text>Seçilen şehrin yağış tahmini burada olacak</Text>
    </View>
  );
}

const stiller = StyleSheet.create({
  kap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
