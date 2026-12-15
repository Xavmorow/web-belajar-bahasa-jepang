# KanaGo — Belajar Bahasa Jepang Simpel

Aplikasi web simpel dan interaktif untuk belajar dasar bahasa Jepang dengan tampilan modern bernuansa Jepang.

## Fitur
- **Huruf Kana (`ひらがな` & `カタカナ`)**: Tabel 46 huruf dasar, audio pelafalan Jepang (`Web Speech API` `ja-JP`), contoh kata, dan opsi **Sembunyikan Romaji**.
- **Tips Menghafal**: 5 strategi cepat menghafal, perbandingan pasangan huruf mirip (`シ vs ツ`, `ソ vs ン`, `わ vs れ vs ね`, dll.), dan kamus mnemonik visual untuk semua 46 huruf.
- **Kosakata Dasar**: Kosakata pemula per kategori dengan pencarian, audio, dan penanda hafal.
- **Bunpō Chūkyū & Grammar**: 34 pola tata bahasa dari level Dasar (`Shokyū N5–N4`) hingga Menengah (`Chūkyū 中級 N3–N2`), lengkap dengan rumus sambungan (`接続`), penjelasan nuansa, contoh kalimat + audio, filter level/kategori, dan pencarian.
- **Kanji Bertingkat & Tips Hafal**: 42 kanji yang dikelompokkan dari **Mudah (N5)**, **Menengah (N4)**, hingga **Susah (N3–N2)**, lengkap dengan jumlah coretan, On'yomi & Kun'yomi, pemecahan komponen radikal, tips mnemonik menghafal, contoh kata + audio.
- **Flashcard 3D**: Kartu bolak-balik interaktif (Kana, Kosakata, Grammar Dasar, Bunpō Chūkyū, serta Kanji Mudah/Menengah/Susah) dengan fitur acak dan progres hafalan.
- **Kuis Kilat**: 10 soal pilihan ganda (Kana, Kosakata, Kasual/Sosmed, Grammar Dasar, Bunpō Chūkyū, dan Kanji Mudah/Menengah/Susah) dengan skor langsung & penyimpanan skor terbaik.
- **Tes Simulasi JLPT N5 & N4 + Sertifikat**: Simulasi ujian lengkap (*Moji-Goi*, *Bunpō*, dan *Dokkai*) dengan batas waktu countdown (**10 menit** untuk N5, **15 menit** untuk N4), navigasi soal, pembahasan lengkap, serta **sertifikat kelulusan digital** (dapat diunduh PNG atau dicetak PDF) jika mencapai skor minimal (**70%** untuk N5, **75%** untuk N4).
- **Translate Natural Indonesia ↔ Jepang**: Penerjemah dua arah dengan pilihan gaya **Santai (obrolan teman/chat)** dan **Sopan Wajar (tidak kaku)**, pengenalan singkatan chat Indonesia (`gw`, `lu`, `otw`, `gak`, `bgt`), penghapusan kata ganti kaku (`わたし/あなた`), audio pelafalan Jepang, dan frasa obrolan harian siap pakai.

## Menjalankan Secara Lokal

```bash
pnpm install
pnpm dev
```

## Setup Database Supabase (Login, Signup, Progres & Master Data)

1. Buka **Supabase Dashboard → SQL Editor**, lalu jalankan [supabase/schema.sql](supabase/schema.sql) (membuat tabel `profiles`, `user_progress`, `jlpt_attempts`, `vocab_items`, `grammar_items`, `kanji_items`, `jlpt_questions`, RLS policies, trigger otomatis saat signup, serta fungsi RPC untuk login memakai nama/nickname & edit nickname).
2. Jalankan [supabase/seed.sql](supabase/seed.sql) di **SQL Editor** untuk mengisi seluruh master data kosakata, bunpō, kanji, dan soal JLPT N5/N4 ke database.
3. Tambahkan environment variables berikut di `.env.local` dan di **Vercel Project Settings → Environment Variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

## Deploy Otomatis ke Vercel
Repository ini terhubung langsung ke Vercel (`kanago-belajar-jepang`). Setiap `git push` ke branch `main` akan otomatis memicu build dan update ke production di Vercel.
