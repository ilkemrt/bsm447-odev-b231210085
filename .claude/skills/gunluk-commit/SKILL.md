---
name: gunluk-commit
description: Günün işi bitince kullan. Değişiklikleri gözden geçirir, ödevin commit kurallarına uyan Türkçe anlamlı bir mesajla commit + push yapar ve "10 farklı gün" sayacını raporlar.
---

# Günlük commit

Ödev kuralı: **en az 10 commit, en az 10 farklı günde (5 Kasım – 15 Aralık 2026)**, mesaj işi anlatır, **tarihi değiştirilmiş ve 15 Aralık 23.59'dan sonraki commit'ler sayılmaz.** Hoca kontrolde bir commit seçip kodda anlattıracak.

## Adımlar

Kabuk **PowerShell 5.1**: `&&`, `grep`, `wc` yok; aşağıdaki komutlar ona göre yazıldı.

1. **Tarih kontrolü:** `Get-Date -Format 'yyyy-MM-dd HH:mm zzz'`. Tarih 2026-12-15 23:59'u geçtiyse **commit atma**, kullanıcıya söyle.
2. **Durum:** `git status` ve `git diff --stat`. İzlenmemesi gereken dosya var mı bak (`node_modules/`, `.expo/`, `*.apk`, `*.zip`, `.env`). Varsa `.gitignore`'u düzelt, commit'e alma.
3. **Prova kontrolü:** Değişikliklerde canlı görev provası (Ek 3) kalıntısı var mı? (ör. zebra satır, sıra numarası, ♥ sayacı, "Sonuç bulunamadı"…). Varsa **commit'leme**, kullanıcıya sor.
4. **Tek konu:** Değişiklikler birden fazla bağımsız iş içeriyorsa ayrı commit'lere böl (`git add <dosya>`). Her commit hocaya 1 dakikada anlatılabilmeli.
5. **Mesaj (Türkçe, geçmiş zaman/edilgen, işi anlatan):**
   - ✅ "Kaydedilenlerden çıkarırken onay soruluyor"
   - ✅ "Yağış tahmini günlere dönüştürülüp FlatList'te gösterildi"
   - ❌ "update", "fix", "asd", "düzenleme", "değişiklikler", "wip"
   - İlk satır ≤ 72 karakter. Gerekirse boş satırdan sonra 1–3 satır açıklama.
6. **Commit:** `git commit -m "..."` — **ASLA** `--date`, `--amend` (push edilmişse), `GIT_AUTHOR_DATE`, `GIT_COMMITTER_DATE`, `rebase`, `--no-verify` kullanma.
7. **Push:** `git push`. Hata verirse nedenini kullanıcıya söyle; force-push yapma.
8. **Sayaç:**
   ```powershell
   (git log --since=2026-11-05 --until="2026-12-15 23:59" --format=%cd --date=short | Sort-Object -Unique | Measure-Object).Count   # farklı gün
   git rev-list --count HEAD                                                                                                         # toplam commit
   ```
9. **Rapor (kısa):** commit mesajı, farklı gün sayısı / 10, toplam commit / 10, kalan gün sayısı (15 Aralık'a kadar) ve CLAUDE.md §10.1'e göre **yarının işi**. Farklı gün sayısı kalan günlerle 10'a yetişemeyecekse açıkça uyar.
