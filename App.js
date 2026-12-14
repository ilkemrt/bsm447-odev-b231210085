// Uygulamanın giriş bileşeni: TÜM navigasyon burada tanımlı.
// Düzen: kök Stack → "Sekmeler" (alt sekmeler: Şehirler, Kaydedilenler) + "Detay" + "Saatlik".
// Detay, Stack sayesinde sekmelerin üstünde açılır; Saatlik de Detay'ın üstünde. Geri tuşuyla kapanırlar.

import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { renkler, gokyuzu } from './src/tema';
import ListeEkrani from './src/ekranlar/ListeEkrani';
import DetayEkrani from './src/ekranlar/DetayEkrani';
import KaydedilenlerEkrani from './src/ekranlar/KaydedilenlerEkrani';
import SaatlikEkrani from './src/ekranlar/SaatlikEkrani';

// İki navigatör nesnesi oluşturuyoruz. Her biri bir Navigator ve Screen bileşeni verir.
const Yigin = createNativeStackNavigator(); // Stack: ekranlar üst üste biner (C++'taki std::stack gibi)
const Sekme = createBottomTabNavigator(); // Bottom Tab: alttaki sekme çubuğu

// Alt sekmeleri kuran bileşen. Kök Stack'in "Sekmeler" ekranı budur.
function Sekmeler() {
  return (
    <Sekme.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: renkler.beyaz, // seçili sekmenin rengi
        tabBarInactiveTintColor: renkler.metinIkincil, // diğer sekmelerin rengi
        // Sekme çubuğu gökyüzünün en alt rengiyle aynı → ekranla bütün görünür.
        // borderTopWidth: 0 → sekme çubuğunun üstündeki ince çizgi olmasın.
        tabBarStyle: { backgroundColor: gokyuzu[2], borderTopWidth: 0 },
      }}
    >
      <Sekme.Screen
        name="Liste"
        component={ListeEkrani}
        options={{
          tabBarLabel: 'Şehirler',
          // tabBarIcon bir fonksiyon: navigasyon kütüphanesi onu { focused, color, size } nesnesiyle çağırır.
          // ({ focused, color, size }) => ... : ok fonksiyonu (lambda); süslü parantezle nesnenin alanlarını tek tek alıyoruz.
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'search' : 'search-outline'} size={size} color={color} />
          ),
        }}
      />
      <Sekme.Screen
        name="Kaydedilenler"
        component={KaydedilenlerEkrani}
        options={{
          tabBarLabel: 'Kaydedilenler',
          tabBarIcon: ({ focused, color, size }) => (
            <Ionicons name={focused ? 'bookmark' : 'bookmark-outline'} size={size} color={color} />
          ),
        }}
      />
    </Sekme.Navigator>
  );
}

export default function App() {
  return (
    // SafeAreaProvider: çentik ve durum çubuğu gibi güvenli alan ölçülerini alt bileşenlere sağlar.
    <SafeAreaProvider>
      {/* NavigationContainer: tüm navigasyon durumunu tutan kök kapsayıcı (yalnızca bir tane olur). */}
      <NavigationContainer>
        <Yigin.Navigator>
          {/* Sekmelerin kendi üst başlığı olmasın; başlık yalnızca Detay'da görünür. */}
          <Yigin.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
          <Yigin.Screen
            name="Detay"
            component={DetayEkrani}
            options={{
              title: 'Yağış Tahmini',
              // Başlık çubuğu gökyüzünün en üst rengiyle aynı (gokyuzu[0]: dizinin ilk elemanı) → ekranla bütün görünür.
              headerStyle: { backgroundColor: gokyuzu[0] },
              headerShadowVisible: false, // başlığın altındaki ayırıcı çizgi olmasın
              headerTintColor: renkler.beyaz, // başlık yazısı ve geri oku beyaz
            }}
          />
          <Yigin.Screen
            name="Saatlik"
            component={SaatlikEkrani}
            options={{
              title: 'Saatlik Yağış',
              headerStyle: { backgroundColor: gokyuzu[0] },
              headerShadowVisible: false,
              headerTintColor: renkler.beyaz,
            }}
          />
        </Yigin.Navigator>
      </NavigationContainer>
      {/* Zemin koyu (gece gökyüzü) olduğu için durum çubuğu yazıları (saat, pil) açık renk. */}
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
