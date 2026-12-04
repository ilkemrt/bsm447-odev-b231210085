---
name: kod-anlat
description: Öğrencinin bir dosyayı, fonksiyonu ya da commit'i satır satır anlamasını sağlar (C++ bilen, JS'i zayıf öğrenci için). Kontrol günü "her satırı açıklayabilmelisiniz" şartına hazırlık. Argüman: dosya yolu ya da commit hash'i.
---

# Kod anlatımı

Öğrenci C++ biliyor (sınıf, fonksiyon, pointer/referans, struct, döngü), JavaScript ve React Native'i zayıf. Hoca kontrolde **her satırı açıklamasını** ve **seçtiği bir commit'i anlatmasını** isteyecek.

## Girdi
- Dosya yolu → o dosyayı anlat.
- Commit hash'i → `git show <hash>` ile değişikliği anlat ("bu commit ne ekledi, neden").
- Girdi yoksa: son commit.

## Anlatım biçimi
1. **Bir cümlelik özet:** bu dosya/commit uygulamada neyi sağlıyor (hangi ekran, hangi şart).
2. **Blok blok anlat** (her blok 1–8 satır): önce kodu alıntıla, sonra sade Türkçe açıklama.
3. İlk kez geçen her JS/React kavramına **C++ benzetmesi** ver, örnekler:
   - `const x = 5` ≈ `const auto x = 5;` · `let` ≈ değiştirilebilir yerel değişken
   - arrow function `(a) => a * 2` ≈ lambda `[](auto a){ return a * 2; }`
   - nesne `{ ad: 'x' }` ≈ struct örneği · dizi `.map()` ≈ `std::transform`
   - `useState` ≈ değişince ekranı yeniden çizdiren üye değişken
   - `useEffect(() => {...}, [arama])` ≈ "`arama` değişince çalışan olay işleyici"; dönen fonksiyon ≈ yıkıcı (cleanup)
   - `async/await` ≈ cevabı beklerken uygulamayı kilitlemeyen bekleme · `fetch` ≈ HTTP isteği
   - props ≈ fonksiyon parametreleri · JSX ≈ arayüzü tarif eden ağaç (HTML benzeri)
   - `?.` ve `??` ≈ "null ise patlama / varsayılan değer kullan"
4. **Neden böyle?** — belgedeki hangi şartı karşıladığını söyle (ör. "keyExtractor şart: her satırın anahtarı olmalı").
5. Sonunda **hocanın sorabileceği 3–5 soru** ve kısa cevapları (ör. "Detay şehri nereden alıyor?" → "route.params'tan, global değişken yok").
6. İstenirse öğrenciye **1 küçük alıştırma** öner (2,5 dakikalık canlı görev ölçeğinde).

## Kurallar
- Kodu **değiştirme**; sadece anlat. Hata görürsen ayrıca belirt, kullanıcı isterse düzelt.
- Jargonu Türkçeleştir, gerekirse İngilizcesini parantezde ver.
- Uzun dosyada kullanıcıya "devam edelim mi?" diye sorup parça parça ilerle.
