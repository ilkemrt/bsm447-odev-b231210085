// Kaydedilenler ekranı ("Kaydedilenler" sekmesi).
// İleride: AsyncStorage'daki kayıtlı şehirleri listeleyecek, silerken onay soracak.
// Şimdilik boş bir ekran.

import { StyleSheet, Text, View } from 'react-native';

export default function KaydedilenlerEkrani() {
  return (
    <View style={stiller.kap}>
      <Text>Kaydedilen şehirler burada olacak</Text>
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
