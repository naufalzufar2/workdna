# 🧬 WorkDNA

Aplikasi web interaktif untuk menemukan **gaya kerja alami** kamu dalam ±3 menit.
Dibuat untuk sesi sharing tentang kolaborasi dengan AI — sebagai jembatan cerita:
sebelum belajar berkolaborasi dengan AI, penting untuk memahami bagaimana manusia
secara alami berkolaborasi satu sama lain.

> ⚠️ **Ini bukan tes psikologi atau MBTI.** Ini murni alat refleksi yang ringan dan
> menyenangkan tentang gaya kerja.

## ✨ Fitur

- Landing page yang ceria dengan CTA "Mulai Kuis"
- Layar intro singkat sebelum kuis dimulai
- 12 pertanyaan pilihan ganda (4 opsi tiap soal), tanpa jawaban benar/salah
- Progress bar animasi + kartu jawaban besar yang bisa diklik
- Layar "menganalisis" dengan pesan lucu yang berganti-ganti (bukan spinner biasa)
- Hasil: 6 tipe WorkDNA — Si Pembangun, Si Detektif, Si Kreator, Si Kolaborator,
  Si Penjelajah, dan Sang Ahli Strategi — lengkap dengan kekuatan, area berkembang,
  tips kolaborasi dengan AI, dan rekan tim ideal
- Confetti saat hasil muncul ✨
- Kartu hasil yang bisa **diunduh sebagai gambar PNG** (1080×1350), cocok untuk
  dibagikan di LinkedIn atau Instagram Story
- Semua data disimpan lokal di browser (localStorage) — **tidak ada database**

## 🛠️ Tech Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4
- Framer Motion (animasi)
- lucide-react (ikon)
- html-to-image (ekspor kartu hasil ke PNG)
- Font self-hosted via `@fontsource` (Fredoka untuk display, Nunito untuk body) —
  jadi build tidak bergantung pada koneksi ke Google Fonts saat build time

## 📂 Struktur Proyek

```
src/
├── app/                  # App Router (layout, halaman utama, global css)
├── components/
│   ├── landing/          # LandingScreen, IntroScreen
│   ├── quiz/             # QuizScreen, QuestionCard, ProgressBar
│   ├── loading/          # LoadingScreen
│   ├── result/           # ResultScreen, ShareCard
│   └── shared/           # Button, Confetti, DnaHelix (motif signature)
├── data/                 # questions.ts, workTypes.ts (konten 6 tipe WorkDNA)
├── hooks/                # useQuiz (state machine alur aplikasi)
├── lib/                  # scoring.ts, downloadImage.ts
└── types/                # definisi TypeScript
```

## 🚀 Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## ☁️ Deploy ke Vercel

1. Push folder ini ke sebuah repo GitHub.
2. Buka [vercel.com/new](https://vercel.com/new) → import repo tersebut.
3. Vercel otomatis mendeteksi Next.js — cukup klik **Deploy**.
4. Tidak perlu environment variable atau database apa pun.

Atau lewat CLI:

```bash
npm i -g vercel
vercel
```

## 🎨 Palet Warna

| Warna  | Hex       |
|--------|-----------|
| Blue   | `#4F7CFF` |
| Yellow | `#FFD93D` |
| Pink   | `#FF6B9D` |
| Green  | `#6BCB77` |
| Purple | `#9B5DE5` |

*(Sang Ahli Strategi memakai satu warna tambahan, `#6C63FF`, campuran blue-purple,
karena ada 6 tipe dari 5 warna dasar di brief.)*

## ✏️ Mengubah pertanyaan / tipe

- Pertanyaan & bobot skor ada di `src/data/questions.ts`
- Konten tiap tipe (deskripsi, kekuatan, tips AI, dsb.) ada di `src/data/workTypes.ts`
- Logika skor ada di `src/lib/scoring.ts`

Semua konten terpisah dari komponen UI, jadi gampang diedit tanpa menyentuh kode
tampilan.
