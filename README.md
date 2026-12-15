# KanaGo — Belajar Bahasa Jepang Simpel

Aplikasi web simpel dan interaktif untuk belajar dasar bahasa Jepang dengan tampilan modern bernuansa Jepang.

## Fitur
- **Huruf Kana (`ひらがな` & `カタカナ`)**: Tabel 46 huruf dasar, audio pelafalan Jepang (`Web Speech API` `ja-JP`), contoh kata, dan opsi **Sembunyikan Romaji**.
- **Tips Menghafal**: 5 strategi cepat menghafal, perbandingan pasangan huruf mirip (`シ vs ツ`, `ソ vs ン`, `わ vs れ vs ね`, dll.), dan kamus mnemonik visual untuk semua 46 huruf.
- **Kosakata Dasar**: Kosakata pemula per kategori dengan pencarian, audio, dan penanda hafal.
- **Flashcard 3D**: Kartu bolak-balik interaktif dengan fitur acak dan progres hafalan.
- **Kuis Kilat**: 10 soal pilihan ganda dengan skor langsung & penyimpanan skor terbaik.

## Menjalankan Secara Lokal

```bash
pnpm install
pnpm dev
```

## Deploy Otomatis ke Vercel
Repository ini terhubung langsung ke Vercel (`kanago-belajar-jepang`). Setiap `git push` ke branch `main` akan otomatis memicu build dan update ke production di Vercel.
