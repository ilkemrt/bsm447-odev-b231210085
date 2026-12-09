// API'nin gönderdiği hava durumu kodunu (weather_code, WMO kodu) emojiye çevirir.
// Tablo ödev belgesinden (K12): 0 ☀️, 1–3 ⛅, 45–48 🌫️, 51–67 🌧️, 71–77 ❄️, 95–99 ⛈️.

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
