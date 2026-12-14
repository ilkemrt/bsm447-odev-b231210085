// Uygulamanın tüm renkleri, boşlukları, köşe yarıçapları ve yazı boyutları burada.
// Bir rengi değiştirmek istersen yalnızca bu dosyaya bakman yeter.
// Diğer dosyalar bunları import edip kullanır (C++'taki ortak bir header'daki sabitler gibi).
// Tema: "gece gökyüzü" — koyu lacivert zemin, yarı saydam kartlar, beyaz yazılar (14 Ara).

// export const: bu sabiti başka dosyalara açıyoruz; { renkler } diye import edilir.
export const renkler = {
  arkaPlan: '#16213F', // düz zemin rengi (sekme çubuğu, başlık çubuğu)
  kart: 'rgba(255,255,255,0.08)', // kart zemini: %8 beyaz → arkadaki gökyüzü hafifçe görünür
  kenar: 'rgba(255,255,255,0.12)', // kartların ince, yarı saydam kenarlığı
  aramaZemin: 'rgba(255,255,255,0.14)', // arama kutusunun zemini
  birincil: '#2563EB', // ana mavi (Kaydet düğmesi)
  vurgu: '#38BDF8', // açık mavi vurgu (olasılık çubuğu, konum simgesi)
  vurguAcik: 'rgba(255,255,255,0.15)', // olasılık çubuğunun boş kısmı
  metin: '#FFFFFF', // ana yazı rengi (koyu zeminde beyaz)
  metinIkincil: '#A5B1CF', // soluk mavi-gri, ikincil yazılar
  beyaz: '#FFFFFF',
  tehlike: '#F87171', // kırmızı (silme düğmesi), koyu zeminde okunsun diye açık ton
};

// Boşluklar (piksel): kenar boşluğu, iç boşluk vb.
export const bosluk = { xs: 4, s: 8, m: 12, l: 16, xl: 24 };

// Köşe yuvarlaklıkları. "tam" çok büyük olduğu için kenarları tamamen yuvarlar (hap şekli).
export const yaricap = { s: 10, m: 16, l: 24, tam: 999 };

// Yazı boyutları.
export const yazi = { dev: 32, buyuk: 22, orta: 17, normal: 15, kucuk: 13 };

// Ekranların zemini: yukarıdan aşağıya gece gökyüzü (koyu lacivertten biraz açık maviye).
export const gokyuzu = ['#0B1026', '#1B2A4E', '#2E4372'];

// Şehir kartı ve gün satırının zemini: üstte biraz daha açık, altta daha saydam (fade).
export const kartGradyan = ['rgba(255,255,255,0.14)', 'rgba(255,255,255,0.05)'];
