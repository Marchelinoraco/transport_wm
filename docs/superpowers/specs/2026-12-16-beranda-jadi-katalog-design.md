# Beranda jadi katalog lengkap — rancangan singkat (2026-12-16)

## Maksud
User ingin menu **Katalog** dihapus supaya situs transport lebih rapi & cepat dan
naik ke halaman 1 untuk "sewa/rental mobil manado", mencontoh celerentmanado.com
(semua kendaraan langsung di beranda, judul & H1 beranda memuat "Sewa Mobil
Manado"). Search Console (3 bln s.d. 12 Des): beranda posisi 13,9; "sewa mobil
manado" posisi 27; "rental mobil manado" 32,6. Menghapus tautan menu saja tidak
mempercepat atau menaikkan peringkat — yang dikerjakan adalah beranda yang lebih
kuat (keputusan user: pendekatan A).

## Pendekatan
- **A. Beranda jadi katalog lengkap + judul/H1 "Sewa Mobil Manado" (dipilih user).**
- B. Hanya hapus menu, `/katalog` tetap — ditolak: tidak berdampak ke peringkat.

## Isi pekerjaan
1. **Bagian armada di beranda** (`components/HomeContent.tsx`, `id="armada"`):
   "Armada Unggulan" (6 unit berlencana) diganti **semua unit**, urut harga utama
   termurah (`hargaUtama`), unit tanpa harga (mis. kapal White Marlin) di akhir.
   Chip filter: **Semua · Dengan sopir · Lepas kunci · Rombongan (≥ 10 kursi)**.
   Logika saring & urut di `lib/armadaBeranda.ts` (+ test), bukan di komponen.
   Tombol "Lihat semua" dihapus. Gambar kartu tetap lazy (next/image).
2. **Menu & tautan**: Katalog dihapus dari menu utama (`lib/menuUtama.ts`) dan
   footer. Semua tautan `/katalog` (hero, CTA bawah, LandingTemplate, halaman
   banding, breadcrumb detail mobil, teks /rental-mobil-manado, 2 artikel blog)
   diganti `/#armada`; teks "katalog" → "armada" (4 bahasa untuk teks kamus).
3. **`/katalog` dialihkan permanen** ke `/#armada` (`next.config.js` redirects),
   halaman `app/katalog/` dihapus, `/katalog` keluar dari sitemap.
4. **Judul & H1 beranda**: title default `Sewa Mobil Manado — Lepas Kunci & Dengan
   Sopir | Welcome Manado Transport` (juga OG); H1 Indonesia "Sewa Mobil / Manado"
   (title1/title2), subtitle menyebut "lepas kunci atau dengan sopir". Bahasa lain
   setara ("Car Rental / in Manado", dst.). `/rental-mobil-manado` tetap untuk
   "rental mobil manado" (tidak saling berebut).

## Batasan
- Harga tetap dari data admin; tidak ada angka ditulis di beranda.
- Tautan lama `/katalog` (Google, iklan, situs lain) harus tetap sampai, lewat
  pengalihan permanen.

## Bukan sasaran sekarang
- Bagian "Ulasan Google" (butuh Google Business Profile dulu).
- Filter cari/transmisi/BBM/harga maks dari halaman katalog lama (16 unit cukup
  dengan 4 chip).
- Mengukur PageSpeed (kuota Google habis 16 Des) — diukur sesudah rilis.

## Tindak lanjut di luar kode (user, Google Ads)
- Sitelink "Lihat Semua Armada" → ubah URL ke `/#armada` (sekarang `/katalog`).
- Hapus kata kunci negatif **"elf"** (sekarang ada unit & halaman Elf).

## Diserahkan ke pelaksana
Teks chip & judul bagian 4 bahasa; posisi chip; jumlah kolom kartu tetap seperti
sekarang. Rilis: `feat/beranda-jadi-katalog` → `dev` → PR ke `main`.
