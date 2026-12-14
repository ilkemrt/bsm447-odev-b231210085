// API'nin gönderdiği hava durumu kodunu (weather_code, WMO kodu) emojiye ve Türkçe yazıya çevirir.
// Emoji tablosu ödev belgesinden (K12): 0 ☀️, 1–3 ⛅, 45–48 🌫️, 51–67 🌧️, 71–77 ❄️, 95–99 ⛈️.
// Yazılar Open-Meteo belgesindeki "WMO Weather interpretation codes" tablosundan çevrildi.

export function havaEmojisi(kod) {
  // if zinciri: yukarıdan aşağı ilk tutan koşulun emojisi döner (C++'taki if / else if gibi).
  if (kod === 0) return '☀️'; // açık
  if (kod >= 1 && kod <= 3) return '⛅'; // az / parçalı / çok bulutlu
  if (kod >= 45 && kod <= 48) return '🌫️'; // sis
  if (kod >= 51 && kod <= 67) return '🌧️'; // çisenti ve yağmur
  if (kod >= 71 && kod <= 77) return '❄️'; // kar
  if (kod >= 95 && kod <= 99) return '⛈️'; // gök gürültülü fırtına

  // Belgede yok, API'de var: 80–82 sağanak yağmur, 85–86 kar sağanağı.
  if (kod >= 80 && kod <= 82) return '🌧️';
  if (kod >= 85 && kod <= 86) return '❄️';

  return '❔'; // tanımadığımız bir kod gelirse
}

// Her kodun Türkçe açıklaması ("Hafif yağmur", "Sağanak" …). Yine if zinciri, her kod tek tek.
export function havaDurumu(kod) {
  if (kod === 0) return 'Açık';
  if (kod === 1) return 'Çoğunlukla açık';
  if (kod === 2) return 'Parçalı bulutlu';
  if (kod === 3) return 'Kapalı';
  if (kod === 45) return 'Sis';
  if (kod === 48) return 'Kırağılı sis';
  if (kod === 51) return 'Hafif çisenti';
  if (kod === 53) return 'Çisenti';
  if (kod === 55) return 'Yoğun çisenti';
  if (kod === 56) return 'Hafif dondurucu çisenti';
  if (kod === 57) return 'Yoğun dondurucu çisenti';
  if (kod === 61) return 'Hafif yağmur';
  if (kod === 63) return 'Yağmur';
  if (kod === 65) return 'Kuvvetli yağmur';
  if (kod === 66) return 'Hafif dondurucu yağmur';
  if (kod === 67) return 'Kuvvetli dondurucu yağmur';
  if (kod === 71) return 'Hafif kar';
  if (kod === 73) return 'Kar';
  if (kod === 75) return 'Yoğun kar';
  if (kod === 77) return 'Kar taneleri';
  if (kod === 80) return 'Hafif sağanak';
  if (kod === 81) return 'Sağanak';
  if (kod === 82) return 'Şiddetli sağanak';
  if (kod === 85) return 'Hafif kar sağanağı';
  if (kod === 86) return 'Yoğun kar sağanağı';
  if (kod === 95) return 'Gök gürültülü fırtına';
  if (kod === 96) return 'Hafif dolulu fırtına';
  if (kod === 97) return 'Kuvvetli gök gürültülü fırtına';
  if (kod === 99) return 'Kuvvetli dolulu fırtına';

  return 'Bilinmiyor'; // tabloda olmayan bir kod gelirse
}
