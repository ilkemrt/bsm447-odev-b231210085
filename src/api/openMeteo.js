// Open-Meteo API'leriyle konuşan fonksiyonlar. Tüm adresler bu dosyada.
// Bir parametreyi (count, language…) değiştirmek için yalnızca aşağıdaki adrese bak.

// Şehir araması (geocoding). Aranan şehir adı en sona eklenir.
// count=10 → en fazla 10 sonuç, language=tr → şehir/ülke adları Türkçe gelir.
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search?count=10&language=tr&name=';

// Yazılan metinle şehir arar ve bulunan şehirlerin dizisini döndürür.
// async: fonksiyon içinde "await" ile cevabı bekleyebiliriz; geriye bir Promise döner
// (C++'taki std::future gibi: sonuç hemen değil, hazır olunca gelir).
export async function sehirAra(arama) {
  // encodeURIComponent: boşluk, Türkçe harf gibi karakterleri adrese uygun hale getirir ("İzmir" → "%C4%B0zmir").
  const adres = GEOCODING_URL + encodeURIComponent(arama.trim());

  const cevap = await fetch(adres); // isteği gönder, cevabı bekle
  const veri = await cevap.json(); // gelen metni JS nesnesine çevir

  // Sonuç yoksa API "results" alanını hiç göndermez; o zaman boş dizi döndürüyoruz.
  // ?? → soldaki değer yoksa (null/undefined) sağdakini kullan.
  return veri.results ?? [];
}
