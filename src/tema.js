// Uygulamanın tüm renkleri, boşlukları, köşe yarıçapları ve yazı boyutları burada.
// Bir rengi değiştirmek istersen yalnızca bu dosyaya bakman yeter.
// Diğer dosyalar bunları import edip kullanır (C++'taki ortak bir header'daki sabitler gibi).
// Tema: "gece gökyüzü" — koyu mavi zemin, gökyüzüne gömülü yarı saydam kartlar (çizgisiz), beyaz yazılar (14 Ara).

// export const: bu sabiti başka dosyalara açıyoruz; { renkler } diye import edilir.
export const renkler = {
  arkaPlan: '#0F2D6B', // düz zemin rengi (gökyüzünün orta tonu)
  gomulu: 'rgba(2,8,30,0.30)', // kart zemini: %30 koyu lacivert → kart gökyüzüne gömülü (içe çökmüş) görünür
  aramaZemin: 'rgba(255,255,255,0.14)', // arama kutusunun zemini
  dugmeZemin: 'rgba(56,189,248,0.22)', // Kaydet düğmesinin zemini: yarı saydam açık mavi
  vurgu: '#38BDF8', // açık mavi vurgu (olasılık çubuğu, konum simgesi)
  vurguAcik: 'rgba(255,255,255,0.15)', // olasılık çubuğunun boş kısmı
  metin: '#FFFFFF', // ana yazı rengi (koyu zeminde beyaz)
  metinIkincil: '#A5B1CF', // soluk mavi-gri, ikincil yazılar
  beyaz: '#FFFFFF',
  tehlike: '#F87171', // kırmızı (silme düğmesi), koyu zeminde okunsun diye açık ton
};

// Boşluklar (piksel): kenar boşluğu, iç boşluk vb.
export const bosluk = { xs: 4, s: 8, m: 12, l: 16, xl: 24 };

// Köşe yuvarlaklıkları: kartlar köşeli ama sert değil (hafif yuvarlak).
// l: şehir kartı ve gün satırı, m: Kaydet düğmesi ve saatlik satırlar, s: arama kutusu.
// "tam" çok büyük olduğu için kenarları tamamen yuvarlar (hap şekli: olasılık çubukları).
export const yaricap = { s: 8, m: 10, l: 12, tam: 999 };

// Yazı boyutları.
export const yazi = { dev: 32, buyuk: 22, orta: 17, normal: 15, kucuk: 13 };

// Ekranların zemini: yukarıdan aşağıya koyu mavi gökyüzü (çok koyu maviden daha açık maviye).
export const gokyuzu = ['#061538', '#0F2D6B', '#1C4A94'];
