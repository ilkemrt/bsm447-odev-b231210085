// Liste ekranı ("Şehirler" sekmesi).
// Üstte gradyanlı başlık alanı (hero) ve içinde arama kutusu var.
// Yazılan şehir geocoding API'de aranır, sonuçlar FlatList ile listelenir.
// Bir şehre dokununca Detay ekranı o şehirle (route.params) açılır.

// import: başka bir dosyadaki/kütüphanedeki şeyleri kullanmak için (C++'taki #include gibi)
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { renkler, bosluk, yaricap, yazi, gradyan } from '../tema';
import { sehirAra } from '../api/openMeteo';
import SehirKarti from '../bilesenler/SehirKarti';

// Bileşen = ekranda bir parça çizen fonksiyon. Döndürdüğü JSX, ekranda görünecek ağaçtır.
// export default: bu dosyanın dışarıya verdiği ana şey budur (App.js bunu import eder).
// { navigation }: React Navigation her ekrana bu nesneyi verir; ekranlar arası geçiş onunla yapılır.
export default function ListeEkrani({ navigation }) {
  // useState: bileşenin hafızası (hook). arama = kutudaki yazı, setArama = onu değiştiren fonksiyon.
  // setArama çağrılınca React ekranı yeni değerle yeniden çizer.
  const [arama, setArama] = useState('');
  const [sonuclar, setSonuclar] = useState([]); // API'den gelen şehirler

  // useEffect: "arama" her değiştiğinde içerideki kod çalışır (köşeli parantezdeki liste: [arama]).
  useEffect(() => {
    // 2 harften kısa aramada API sonuç vermiyor; istek atmadan listeyi boşalt.
    if (arama.trim().length < 2) {
      setSonuclar([]);
      return;
    }

    let iptal = false; // bu arama eskidiyse true olacak

    // Her tuşta istek atmamak için 400 ms bekliyoruz; bu sürede yeni harf gelirse aşağıdaki
    // temizlik fonksiyonu zamanlayıcıyı iptal eder ve yalnızca son yazılan aranır.
    const zamanlayici = setTimeout(async () => {
      try {
        const bulunanlar = await sehirAra(arama);
        if (!iptal) {
          setSonuclar(bulunanlar); // geç gelen eski cevap yenisinin üstüne yazmasın
        }
      } catch (hata) {
        console.log('Şehir araması başarısız:', hata); // uygulama çökmesin, yalnızca kayda yaz
      }
    }, 400);

    // Temizlik fonksiyonu: "arama" yeniden değişmeden hemen önce çalışır (C++'taki yıkıcı gibi).
    return () => {
      iptal = true;
      clearTimeout(zamanlayici);
    };
  }, [arama]);

  // Bir şehre dokununca: API'nin uzun cevabından yalnızca gereken alanları alıp Detay'a gönder.
  // Aynı biçim ileride Kaydedilenler'e de yazılacak: { id, name, admin1, country, latitude, longitude }
  function detayaGit(item) {
    const sehir = {
      id: item.id,
      name: item.name,
      admin1: item.admin1,
      country: item.country,
      latitude: item.latitude,
      longitude: item.longitude,
    };
    navigation.navigate('Detay', { sehir }); // { sehir } → { sehir: sehir } kısaltması
  }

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

      {/* FlatList: yalnızca ekranda görünen satırları çizen liste. */}
      <FlatList
        data={sonuclar}
        keyExtractor={(item) => String(item.id)} // her satırın benzersiz anahtarı: şehir id'si
        // Her satır bir SehirKarti; dokununca o satırın şehriyle detayaGit çağrılır.
        renderItem={({ item }) => <SehirKarti sehir={item} onPress={() => detayaGit(item)} />}
        contentContainerStyle={stiller.listeIci}
        keyboardShouldPersistTaps="handled" // klavye açıkken satıra ilk dokunuş da çalışsın
      />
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
  listeIci: {
    padding: bosluk.l,
  },
});
