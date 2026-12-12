// Uygulamanın tüm renkleri, boşlukları, köşe yarıçapları ve yazı boyutları burada.
// Bir rengi değiştirmek istersen yalnızca bu dosyaya bakman yeter.
// Diğer dosyalar bunları import edip kullanır (C++'taki ortak bir header'daki sabitler gibi).

// export const: bu sabiti başka dosyalara açıyoruz; { renkler } diye import edilir.
export const renkler = {
  arkaPlan: '#DBEAFE', // ekranların zemini (canlı açık mavi)
  kart: '#FFFFFF', // kartların zemini
  kenar: '#FFFFFF', // kart kenarlığı: beyaz, mavi zeminde yumuşak bir çerçeve gibi durur
  birincil: '#2563EB', // ana mavi (düğmeler, seçili sekme)
  birincilKoyu: '#1E3A8A', // koyu lacivert
  vurgu: '#0EA5E9', // açık mavi vurgu (olasılık çubuğu)
  vurguAcik: '#E0F2FE', // çok açık mavi (çubuğun boş kısmı)
  metin: '#0F172A', // ana yazı rengi
  metinIkincil: '#64748B', // gri, ikincil yazılar
  beyaz: '#FFFFFF',
  tehlike: '#DC2626', // kırmızı (silme düğmesi)
};

// Boşluklar (piksel): kenar boşluğu, iç boşluk vb.
export const bosluk = { xs: 4, s: 8, m: 12, l: 16, xl: 24 };

// Köşe yuvarlaklıkları. "tam" çok büyük olduğu için kenarları tamamen yuvarlar (hap şekli).
export const yaricap = { s: 10, m: 16, l: 24, tam: 999 };

// Yazı boyutları.
export const yazi = { dev: 32, buyuk: 22, orta: 17, normal: 15, kucuk: 13 };

// Başlık alanındaki renk geçişi: koyu laciverttan açık maviye.
export const gradyan = ['#1E3A8A', '#2563EB', '#0EA5E9'];

// Şehir kartı ve gün satırının zemini: beyazdan çok açık maviye yumuşak geçiş (fade).
// (Bitiş rengi vurguAcik'ten bir ton açık: olasılık çubuğunun boş kısmı zeminde kaybolmasın.)
export const kartGradyan = ['#FFFFFF', '#EFF6FF'];
