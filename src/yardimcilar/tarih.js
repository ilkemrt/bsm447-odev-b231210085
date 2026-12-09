// API'den gelen "2026-12-09" biçimindeki tarihi ekranda okunur hale getirir:
// gunAdi → "Bugün" / "Per", kisaTarih → "9 Ara". Gün ve ay adları kendi dizilerimizden gelir.

const GUN_ADLARI = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt']; // getDay(): 0 = Pazar
const AY_ADLARI = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];

// "2026-12-09" → Date nesnesi (telefonun yerel saatine göre).
// new Date("2026-12-09") kullanmıyoruz: o, metni UTC sayar ve gün kayabilir.
function tariheCevir(metin) {
  const parcalar = metin.split('-'); // ["2026", "12", "09"]
  const yil = Number(parcalar[0]);
  const ay = Number(parcalar[1]);
  const gun = Number(parcalar[2]);
  return new Date(yil, ay - 1, gun); // JS'te aylar 0'dan başlar (Ocak = 0)
}

// Bugünse "Bugün", değilse kısa gün adı ("Per").
export function gunAdi(metin) {
  const tarih = tariheCevir(metin);
  // toDateString() saati atıp yalnızca günü yazar; ikisi aynıysa aynı gündür.
  if (tarih.toDateString() === new Date().toDateString()) {
    return 'Bugün';
  }
  return GUN_ADLARI[tarih.getDay()];
}

// "2026-12-09" → "9 Ara"
export function kisaTarih(metin) {
  const tarih = tariheCevir(metin);
  return `${tarih.getDate()} ${AY_ADLARI[tarih.getMonth()]}`;
}
