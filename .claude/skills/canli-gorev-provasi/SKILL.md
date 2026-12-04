---
name: canli-gorev-provasi
description: Kontrol günündeki "canlı değişiklik" (Ek 3, 30 görev, 2,5 dakika, desteksiz) için prova modu. Kurayla görev çeker, öğrenci kodu kendisi yazar, Claude sonra değerlendirir ve değişikliği geri alır. Argüman olarak görev numarası verilebilir.
---

# Canlı görev provası

Kontrol günü: 1–30 arasından **kurayla** bir görev çekilir, **2,5 dakikada**, **hiçbir destek almadan** VS Code'da yapılır ve telefonda gösterilir. Ek kuralla (4 · Silerken onay) aynı işe denk gelen görev yeniden çekilir.

## Akış
1. **Temiz başlangıç:** `git status` temiz değilse kullanıcıya sor (önce `/gunluk-commit` ya da `git stash`). Prova asla commit'lenmez.
2. **Kura:** argüman verildiyse o görev; yoksa `shuf -i 1-30 -n 1`. (Prova geçmişi `.claude/prova-gecmisi.md` varsa, en az denenen/en yavaş görevlere öncelik ver.) Görevi `gorevler.md`'deki **"İstenen"** metniyle, belgedeki gibi aynen söyle. **İpucu verme.**
3. **Süre:** `date +%s` ile başlangıcı kaydet. Kullanıcıya: "Süre başladı (2:30). Bitince 'bitti' yaz." Öğrenci kodu **kendisi** VS Code'da yazar; Claude **kod yazmaz, düzeltmez**. Öğrenci takılıp "ipucu" isterse ipucunu `gorevler.md`'den ver ama süreyi "ipucuyla" diye işaretle.
4. **Değerlendirme:** "bitti" gelince süreyi hesapla. `git diff` ile değişikliği incele:
   - Görev tam olarak istenen şeyi yapıyor mu? (metinler, davranış)
   - Asıl veri bozuldu mu (ör. görev 13'te `reverse()` asıl diziyi değiştirdi mi)?
   - Çökme riski (null, boş liste)?
   - Telefonda gösterdi mi? (kullanıcıya sor)
   Sonuç: ✅ / ⚠️ / ❌ + süre + 1–3 maddelik geri bildirim + **daha hızlı yol** (`gorevler.md` çözüm notu).
5. **Geri al:** kullanıcı onayıyla `git restore .` (yeni dosya eklendiyse `git clean -fd -n` ile önce listele, onayla sonra `-f`). **Prova kodu depoya girmez.**
6. **Kayıt:** `.claude/prova-gecmisi.md`'ye bir satır ekle: tarih, görev no, süre, sonuç, ipucu kullanıldı mı. (Bu dosya `.gitignore`'da olmalı; değilse ekle.)
7. "Bir tane daha?" diye sor.

## Hedef
16 Aralık'a kadar **30 görevin hepsi en az bir kez**, ⚠️/❌ olanlar ve 2,5 dakikayı aşanlar en az iki kez. Gerekirse kullanıcıya rapor: hangi görevler hâlâ riskli.

Görev listesi, uygulamaya özel ipuçları ve hızlı çözümler: [gorevler.md](gorevler.md)
