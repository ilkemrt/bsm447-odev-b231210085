// Kaydedilenler ekranı ("Kaydedilenler" sekmesi).
// AsyncStorage'daki kayıtlı şehirleri listeler; ekran her açıldığında depodan yeniden okur.
// Şehre dokununca Detay açılır; çöp kutusu şehri çıkarır, ama önce "Emin misiniz?" diye sorar (ek kural 4).

import { useCallback, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { renkler, bosluk, gokyuzu } from '../tema';
import { kaydedilenleriGetir, sehirCikar } from '../depolama/kaydedilenler';
import SehirKarti from '../bilesenler/SehirKarti';

// { navigation }: Detay ekranına geçmek için (Liste ekranındaki gibi).
export default function KaydedilenlerEkrani({ navigation }) {
  const [kayitlar, setKayitlar] = useState([]); // kayıtlı şehirler
  const kenarlar = useSafeAreaInsets(); // durum çubuğunun kapladığı alan

  // useFocusEffect: ekran her öne geldiğinde çalışır (sekmeye her geçişte).
  // Böylece Detay'da yeni kaydedilen şehir buraya gelince hemen görünür.
  // useCallback zorunlu: fonksiyonu sabitler; yoksa her çizimde yeni fonksiyon sayılır ve
  // okuma durmadan tekrarlanır. [] → fonksiyon hiçbir değere bağlı değil.
  useFocusEffect(
    useCallback(() => {
      async function oku() {
        const liste = await kaydedilenleriGetir();
        setKayitlar(liste);
      }
      oku();
    }, [])
  );

  // Ek kural 4: çıkarmadan önce onay sor. "Vazgeç"te hiçbir şey yapılmaz, kayıt kalır.
  function silmeyiSor(sehir) {
    // Alert.alert(başlık, mesaj, düğmeler): telefonun kendi uyarı penceresini açar.
    Alert.alert('Emin misiniz?', `${sehir.name} kaydedilenlerden çıkarılacak.`, [
      { text: 'Vazgeç', style: 'cancel' },
      {
        text: 'Çıkar',
        style: 'destructive', // iOS'ta kırmızı yazılır
        // Yalnızca "Çıkar"a basılırsa: depodan sil, listeyi yeniden oku.
        onPress: async () => {
          await sehirCikar(sehir.id);
          const liste = await kaydedilenleriGetir();
          setKayitlar(liste);
        },
      },
    ]);
  }

  return (
    // Zemin: Liste ekranındaki gibi gece gökyüzü renk geçişi.
    <LinearGradient colors={gokyuzu} style={stiller.ekran}>
      <Text style={[stiller.baslik, { paddingTop: kenarlar.top + bosluk.xl }]}>Kaydedilenler</Text>

      <FlatList
        data={kayitlar}
        keyExtractor={(item) => String(item.id)} // her satırın anahtarı: şehir id'si
        // Kayıt, Liste'den gelenle aynı biçimde saklandığı için Detay'a doğrudan gönderilebilir.
        renderItem={({ item }) => (
          <SehirKarti
            sehir={item}
            onPress={() => navigation.navigate('Detay', { sehir: item })}
            onSil={() => silmeyiSor(item)}
          />
        )}
        contentContainerStyle={stiller.listeIci}
      />
    </LinearGradient>
  );
}

const stiller = StyleSheet.create({
  ekran: {
    flex: 1,
  },
  baslik: {
    fontSize: 36,
    fontWeight: 'bold',
    color: renkler.metin,
    paddingHorizontal: bosluk.l,
  },
  listeIci: {
    padding: bosluk.l,
  },
});
