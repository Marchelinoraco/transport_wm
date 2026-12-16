# Halaman Sewa Elf Manado — rancangan singkat (2026-12-14)

## Maksud
Search Console (3 bulan s.d. 12 Des 2026, filter transport.welcomemanado.com):
kueri **"sewa elf manado"** 29 tayangan di posisi 44, padahal Elf belum ada di
situs. User punya mitra yang bisa menyediakan Elf. Elf juga mengisi celah
rombongan **15–20 orang** antara Hiace (14) dan Bus 30 Seat. Tujuannya: halaman
khusus yang bisa naik untuk "sewa elf manado" dan bisa langsung dibooking.

## Pendekatan
- **A. Elf jadi unit armada di admin, harga tetap (dipilih user).** Halaman
  memakai pola landing yang sudah ada (`LandingTemplate`, seperti
  `/sewa-hiace-manado`): kartu unit, harga, dan form booking otomatis dari data
  admin. Paling kuat untuk SEO dan untuk tamu.
- B. Halaman tanpa harga, hanya "Tanya harga via WhatsApp" — ditolak: halaman
  tanpa harga lebih sulit naik dan kurang meyakinkan; harga mitra tetap.

## Isi pekerjaan
1. **Unit Elf di admin (data, bukan kode).** Nama mengandung kata "Elf"
   (misalnya "Isuzu Elf Long"), hanya dengan sopir, harga Full day, Transfer,
   over time, kapasitas kursi, cc mesin (menentukan golongan Biaya Area), tahun,
   foto diseragamkan 16:10 + lencana WM (`seragamkan.py`), deskripsi 4 bahasa.
2. **`lib/elf.ts`** (+ test): `unitElf(cars)` = `unitCocok(cars, /\belf\b/i)`;
   `deskripsiElf(cars)` menyebut harga Full day termurah bila ada, tanpa angka
   bila tidak (pola `lib/hiace.ts`). Kapasitas kursi juga dibaca dari data unit,
   tidak ditulis manual.
3. **`app/sewa-elf-manado/page.tsx`**: judul, intro, poin keunggulan, dan
   bagian-bagian: Elf cocok untuk siapa; isi paket (`paragrafPaketDenganSopir`);
   Biaya Area (`paragrafBiayaArea`); tujuan rombongan (Tomohon, Likupang,
   Bitung, bandara); perbandingan Hiace vs Elf vs Bus.
   Kata kunci: sewa elf manado, rental elf manado, harga sewa elf manado,
   sewa elf long manado.
4. **Tautan masuk**: sitemap; footer (`svcElf`, 4 bahasa); halaman Hiace
   bagian "Rombongan lebih dari 14 orang?"; `/rental-mobil-manado`; artikel
   "Harga Sewa Mobil Manado 2026" (tabelnya ditulis manual → tambah baris Elf
   dengan angka yang sama persis dengan admin).

## Batasan
- Harga tidak pernah ditulis di kode halaman — selalu dari data admin
  (kecuali tabel artikel blog yang memang manual).
- **Kode baru tayang setelah unit Elf ada di admin.** Halaman landing tanpa
  unit akan kosong; itu kegagalan meski kodenya benar.
- Status unit mitra (tersedia/disewa) diatur di admin seperti unit sendiri.

## Bukan sasaran sekarang
- Menebalkan halaman Hiace & artikel Harga Hiace (pekerjaan terpisah berikutnya).
- Kata kunci Elf di Google Ads; welcomemanado.com dan manado.tours.

## Diserahkan ke pelaksana (usulan Claude)
- Unit dimasukkan Claude lewat skrip server seperti Brio/Agya
  (`buat_mobil_kecil.php`) setelah user mengirim data + foto dan memberi izin;
  atau user sendiri lewat form admin.
- Rilis: `feat/halaman-sewa-elf` → `dev` → PR ke `main` (Vercel).
