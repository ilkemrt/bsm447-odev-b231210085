// Open-Meteo API'leriyle konuşan fonksiyonlar. Tüm adresler bu dosyada.
// Bir parametreyi (count, language…) değiştirmek için yalnızca aşağıdaki adrese bak.

// Şehir araması (geocoding). Aranan şehir adı en sona eklenir.
// count=10 → en fazla 10 sonuç, language=tr → şehir/ülke adları Türkçe gelir.
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search?count=10&language=tr&name=';

// Yağış tahmini (forecast). Enlem/boylam, tahminGetir içinde adresin sonuna eklenir.
// timezone → günler Türkiye saatine göre; daily → istenen günlük alanlar (varyant b: yalnızca yağış).
// Varsayılan 7 gün gelir; gün sayısını değiştirmek için sona &forecast_days=… eklenebilir.
const FORECAST_URL =
  'https://api.open-meteo.com/v1/forecast?timezone=Europe%2FIstanbul&daily=precipitation_sum,precipitation_probability_max,weather_code';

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

// Verilen konumun 7 günlük yağış tahminini çeker ve günlerin dizisini döndürür.
export async function tahminGetir(enlem, boylam) {
  // Template string (`...${değer}...`): değişkeni metnin içine yerleştirir (C++'taki std::format gibi).
  const adres = `${FORECAST_URL}&latitude=${enlem}&longitude=${boylam}`;

  const cevap = await fetch(adres);
  const veri = await cevap.json();

  return gunleriBirlestir(veri);
}

// API günleri "paralel diziler" olarak gönderir: tarihler bir dizide, yağışlar başka dizide…
// Aynı sıradaki (i.) elemanlar aynı güne ait. Bunları her gün için tek bir nesnede topluyoruz
// (C++'ta ayrı ayrı vector'lerden bir struct vector'ü kurmak gibi).
export function gunleriBirlestir(veri) {
  // map: dizinin her elemanı için fonksiyonu çağırır, dönen değerlerden yeni bir dizi kurar.
  // (tarih, i) → o anki eleman ve onun sıra numarası (index).
  const gunler = veri.daily.time.map((tarih, i) => ({
    tarih, // "2026-12-08" (tarih: tarih kısaltması)
    yagisMm: veri.daily.precipitation_sum[i], // o günün toplam yağışı (mm)
    yagisOlasiligi: veri.daily.precipitation_probability_max[i], // en yüksek yağış olasılığı (%), null olabilir
    havaKodu: veri.daily.weather_code[i], // hava durumu kodu (emojiye ileride çevrilecek)
  }));

  return gunler;
}
