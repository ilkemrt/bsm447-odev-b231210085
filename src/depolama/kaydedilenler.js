// Kaydedilen şehirleri telefonun kalıcı belleğinde (AsyncStorage) tutar.
// Uygulama kapatılıp açılınca da kayıtlar yerinde durur.
// Değer, şehir nesnelerinin JSON metni olarak tek anahtar altında saklanır.

import AsyncStorage from '@react-native-async-storage/async-storage';

// AsyncStorage bir anahtar → metin sözlüğü gibidir (C++'taki std::map<string, string> gibi).
const ANAHTAR = '@damla/kaydedilenler';

// Kayıtlı şehirlerin dizisini döndürür; hiç kayıt yoksa boş dizi.
export async function kaydedilenleriGetir() {
  try {
    const metin = await AsyncStorage.getItem(ANAHTAR); // hiç yazılmadıysa null gelir
    if (metin === null) {
      return [];
    }
    return JSON.parse(metin); // metni tekrar JS dizisine çevir
  } catch (hata) {
    console.log('Kaydedilenler okunamadı:', hata);
    return [];
  }
}

// Şehri listenin sonuna ekler ve listeyi kaydeder.
// sehir: { id, name, admin1, country, latitude, longitude }
export async function sehirKaydet(sehir) {
  try {
    const liste = await kaydedilenleriGetir();
    // some: dizide koşulu sağlayan en az bir eleman var mı? Aynı şehir iki kez eklenmesin.
    if (liste.some((kayit) => kayit.id === sehir.id)) {
      return;
    }
    liste.push(sehir); // sona ekle (C++'taki push_back)
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(liste)); // diziyi metne çevirip yaz
  } catch (hata) {
    console.log('Şehir kaydedilemedi:', hata);
  }
}

// Verilen id'deki şehri listeden çıkarır.
export async function sehirCikar(id) {
  try {
    const liste = await kaydedilenleriGetir();
    // filter: koşulu sağlayanlardan yeni bir dizi kurar → id'si eşit olmayanlar kalır.
    const yeniListe = liste.filter((kayit) => kayit.id !== id);
    await AsyncStorage.setItem(ANAHTAR, JSON.stringify(yeniListe));
  } catch (hata) {
    console.log('Şehir çıkarılamadı:', hata);
  }
}

// Bu id'deki şehir kayıtlı mı? true / false döndürür.
export async function kayitliMi(id) {
  try {
    const liste = await kaydedilenleriGetir();
    return liste.some((kayit) => kayit.id === id);
  } catch (hata) {
    console.log('Kayıt durumu okunamadı:', hata);
    return false;
  }
}
