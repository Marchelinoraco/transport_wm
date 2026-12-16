# Halaman Sewa Elf Manado — Rencana Kerja

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Halaman `/sewa-elf-manado` yang menampilkan unit Elf mitra (harga dari admin, bisa dibooking) dan tertaut dari halaman-halaman lain, untuk menangkap kueri "sewa elf manado".

**Architecture:** Pola landing yang sudah ada: helper murni di `lib/elf.ts` (menyaring unit dari data admin, judul/deskripsi dari data) + halaman `app/sewa-elf-manado/page.tsx` yang memakai `LandingTemplate`. Unit Elf sendiri adalah data di admin (API Laravel), dibuat lewat skrip server seperti Brio/Agya.

**Tech Stack:** Next.js 14 (App Router, ISR 60 dtk), TypeScript, Vitest; API Laravel di server wm2026.

**Spec:** `docs/superpowers/specs/2026-12-14-halaman-sewa-elf-design.md`

## Global Constraints

- Harga tidak pernah ditulis di kode halaman — selalu dari data admin (kecuali tabel artikel blog yang memang manual).
- Kapasitas kursi dibaca dari data unit (`seats`), tidak ditulis manual.
- Unit Elf dikenali dari nama: pola `/\belf\b/i` (tidak boleh menangkap "Self Drive").
- Elf hanya disewakan dengan sopir (`price_self_drive` kosong).
- Kode baru tayang setelah unit Elf ada di admin.
- Meta description ≤ 160 karakter; judul (sebelum " | Welcome Manado Transport") ≤ 60 karakter.
- Rilis: `feat/halaman-sewa-elf` → `dev` → PR ke `main` (Vercel). Tidak merge ke `main` tanpa izin user.

## Review Focus

1. Unit Elf mitra berstatus **disewa** → unit tetap tampil di halaman, deskripsi Google tanpa angka (karena `hargaMulai` hanya menghitung unit tersedia). Test di Task 1.
2. **Dua unit Elf** dengan kapasitas berbeda (mis. 15 dan 19) → judul memakai kapasitas terbesar. Test di Task 1.
3. Unit Elf dengan **harga 0** (lupa diisi) → tidak pernah tampil "Rp 0". Test di Task 1.
4. **API gagal** (cars kosong) → judul tanpa angka kursi, deskripsi tanpa "Rp", halaman menampilkan "Armada sedang diperbarui". Test di Task 1.
5. Nama unit bervariasi ("ISUZU ELF NLR", "Elf Long 19 Seat") tetap tertangkap, tetapi "Paket Self Drive" / "Delfi" tidak. Test di Task 1.

---

### Task 1: Helper `lib/elf.ts`

**Files:**
- Create: `lib/elf.ts`
- Test: `lib/elf.test.ts`

**Interfaces:**
- Consumes: `unitCocok(cars, pola)` dari `lib/landing.ts`; `hargaMulai(cars)` dari `lib/paket.ts`; `rp(n)` dari `lib/tarif-sewa.ts`; fixture `mobil()` dari `lib/test/mobil.ts`.
- Produces:
  - `unitElf(cars: Car[]): Car[]` — unit Elf, termurah di depan.
  - `kapasitasElf(cars: Car[]): number | null` — kursi terbanyak di antara unit Elf; null bila tidak ada data kursi.
  - `judulElf(cars: Car[]): string` — `"Sewa Elf Manado 19 Kursi dengan Sopir"` bila kapasitas ada, `"Sewa Elf Manado dengan Sopir"` bila tidak.
  - `deskripsiElf(cars: Car[]): string` — ≤ 160 karakter; menyebut `rp(hargaMulai)` + "/hari" bila ada, tanpa "Rp" bila tidak.

- [ ] **Step 1: Tulis test yang gagal** di `lib/elf.test.ts`. Fixture (angka contoh, bukan harga asli):
  `elfLong = mobil({ id: 90, name: "Isuzu Elf Long", slug: "isuzu-elf-long", type: "Mini Bus", price_rent: 1_800_000, price_transfer: 900_000, price_overtime: 150_000, price_self_drive: null, engine_cc: 2771, seats: 19 })`,
  `elfShort = mobil({ id: 91, name: "ISUZU ELF NLR", slug: "isuzu-elf-nlr", price_rent: 1_600_000, price_self_drive: null, seats: 15 })`,
  `commuter` (seperti `lib/hiace.test.ts`), `avanza = mobil()`.
  - `unitElf([avanza, elfLong, commuter, elfShort])` → `[elfShort, elfLong]` (termurah di depan).
  - `unitElf([mobil({ name: "Paket Self Drive" }), mobil({ name: "Delfi" })])` → `[]`; `unitElf([mobil({ name: "Elf Long 19 Seat" })])` panjang 1.
  - `kapasitasElf([elfLong, elfShort])` → `19`; `kapasitasElf([{ ...elfLong, seats: null }])` → `null`; `kapasitasElf([])` → `null`.
  - `judulElf([elfLong, avanza])` → `"Sewa Elf Manado 19 Kursi dengan Sopir"`; `judulElf([])` → `"Sewa Elf Manado dengan Sopir"`; panjang ≤ 60.
  - `deskripsiElf([elfLong, elfShort])` berisi `"Rp 1.600.000/hari"`, panjang ≤ 160.
  - `deskripsiElf([{ ...elfLong, status: "disewa" }])` tidak cocok `/Rp/`.
  - `deskripsiElf([{ ...elfLong, price_rent: 0 }])` tidak cocok `/Rp/`.
  - `deskripsiElf([])` tidak cocok `/Rp/`, panjang ≤ 160.
  - `deskripsiElf([avanza])` tidak menyebut harga Avanza (`not.toContain("700.000")`).

- [ ] **Step 2: Jalankan, pastikan gagal**
  Run: `npx vitest run lib/elf.test.ts`
  Expected: FAIL — `Failed to resolve import "./elf"`.

- [ ] **Step 3: Implementasi `lib/elf.ts`** mengikuti pola `lib/hiace.ts`. `deskripsiElf` memanggil `hargaMulai(unitElf(cars))` (bukan seluruh armada). Kalimat deskripsi menyebut rombongan, sopir, bandara, Tomohon/Likupang; kapasitas disebut bila ada.

- [ ] **Step 4: Jalankan, pastikan lulus**
  Run: `npx vitest run lib/elf.test.ts`
  Expected: PASS semua.

- [ ] **Step 5: Commit**
  `git add lib/elf.ts lib/elf.test.ts && git commit -m "feat(elf): helper unit, judul & deskripsi halaman Sewa Elf"`

### Task 2: Halaman `/sewa-elf-manado`

**Files:**
- Create: `app/sewa-elf-manado/page.tsx`

**Interfaces:**
- Consumes: `unitElf`, `kapasitasElf`, `judulElf`, `deskripsiElf` (Task 1); `getCars()` dari `lib/api.ts`; `LandingTemplate`; `paragrafPaketDenganSopir("Elf")`, `paragrafBiayaArea()` dari `lib/landing.ts`.
- Produces: rute `/sewa-elf-manado` (canonical `/sewa-elf-manado`).

- [ ] **Step 1: Buat halaman** meniru `app/sewa-hiace-manado/page.tsx`: `revalidate = 60`; `generateMetadata` memakai `judulElf`/`deskripsiElf`; keywords `["sewa elf manado", "rental elf manado", "harga sewa elf manado", "sewa elf long manado", "sewa elf dengan sopir manado"]`.
  - eyebrow: `"Elf dengan Sopir untuk Rombongan"`; title (H1): `"Sewa Elf Manado untuk Rombongan Besar"`; carsHeading: `"Pilihan Elf di Manado"`; breadcrumbName: `"Sewa Elf Manado"`; path: `"/sewa-elf-manado"`.
  - Kapasitas di intro & highlights: `kapasitasElf(cars)` → "sampai N orang"; bila null → "lebih dari 14 orang".
  - highlights: kapasitas; "Sudah termasuk sopir"; "Antar-jemput Bandara Sam Ratulangi"; "Full day 12 jam atau Transfer".
  - waMessage: `"Halo Welcome Manado Transport, saya ingin sewa Elf di Manado untuk rombongan. Boleh info ketersediaan & harga?"`
  - sections (heading → isi):
    1. "Elf cocok untuk rombongan seperti apa?" → rombongan yang terlalu besar untuk satu Hiace (14) tetapi terlalu kecil untuk bus: keluarga besar, rombongan kantor/gereja, peserta acara.
    2. "Apa saja yang termasuk dalam sewa Elf?" → `paragrafPaketDenganSopir("Elf")`.
    3. "Biaya untuk tujuan di luar Kota Manado" → `paragrafBiayaArea()`.
    4. "Tujuan rombongan dari Manado" → Tomohon & Danau Tondano, Likupang, Bitung, city tour; tautan `[panduan sewa mobil dari Bandara Sam Ratulangi](/blog/sewa-mobil-bandara-sam-ratulangi)`.
    5. "Hiace, Elf, atau Bus?" → sampai 14 orang `[sewa Hiace Manado](/sewa-hiace-manado)`; di atas itu Elf; sampai 30 orang `[Bus 30 Seat](/mobil/bus-3033-seater)`; bandingkan di `[daftar harga sewa mobil Manado 2026](/blog/harga-sewa-mobil-manado-2026)`.

- [ ] **Step 2: Cek tipe**
  Run: `npx tsc --noEmit`
  Expected: tanpa error.

- [ ] **Step 3: Cek halaman di dev server**
  Run: `npm run dev` (latar), lalu `curl -s localhost:3000/sewa-elf-manado | grep -oE '<title>[^<]*</title>|<h1[^>]*>[^<]*'`
  Expected: `<title>Sewa Elf Manado … dengan Sopir | Welcome Manado Transport</title>` dan H1 "Sewa Elf Manado untuk Rombongan Besar". (API tak terjangkau dari Mac ini → kartu kosong "Armada sedang diperbarui"; itu wajar.)

- [ ] **Step 4: Commit**
  `git add app/sewa-elf-manado && git commit -m "feat(elf): halaman landing /sewa-elf-manado"`

### Task 3: Tautan masuk ke halaman Elf

**Files:**
- Modify: `app/sitemap.ts` (array `landingPages`)
- Modify: `components/Footer.tsx` (array `services`, setelah Hiace)
- Modify: `lib/i18n/dictionaries.ts` (blok `footer`, 4 bahasa, setelah `svcHiace`)
- Modify: `app/sewa-hiace-manado/page.tsx` (bagian "Rombongan lebih dari 14 orang?")
- Modify: `app/rental-mobil-manado/page.tsx` (bagian "Mobil untuk rombongan & tamu VIP")

**Interfaces:**
- Consumes: rute `/sewa-elf-manado` (Task 2).
- Produces: kunci kamus `footer.svcElf`.

- [ ] **Step 1: Sitemap** — tambah `"/sewa-elf-manado"` ke `landingPages` (prioritas 0.9 otomatis).
- [ ] **Step 2: Footer** — `{ href: "/sewa-elf-manado", label: dict.footer.svcElf }` setelah Hiace; kamus: id `"Sewa Elf Manado"`, en `"Elf Minibus Rental Manado"`, zh `"万鸦老Elf中巴租赁"`, ko `"마나도 엘프 미니버스 렌트"`.
- [ ] **Step 3: Halaman Hiace** — bagian "Rombongan lebih dari 14 orang?" diawali tautan `[sewa Elf Manado](/sewa-elf-manado)` untuk rombongan di atas 14 orang, lalu Bus 30 Seat untuk sampai 30 orang (kalimat artikel harga tetap).
- [ ] **Step 4: Rental mobil Manado** — kalimat rombongan: Hiace sampai 14 orang, `[sewa Elf Manado](/sewa-elf-manado)` untuk rombongan lebih besar, Bus 30 Seat untuk sampai 30 orang.
- [ ] **Step 5: Verifikasi**
  Run: `npx tsc --noEmit && npm test`
  Expected: tanpa error tipe; semua test lulus.
  Run (dev server): `curl -s localhost:3000/sitemap.xml | grep -c sewa-elf-manado` → `1`; `curl -s localhost:3000/sewa-hiace-manado | grep -c 'href="/sewa-elf-manado"'` → ≥ 2 (footer + isi).
- [ ] **Step 6: Commit**
  `git add app/sitemap.ts components/Footer.tsx lib/i18n/dictionaries.ts app/sewa-hiace-manado/page.tsx app/rental-mobil-manado/page.tsx && git commit -m "feat(elf): tautan ke halaman Elf dari sitemap, footer, Hiace & rental"`

### Task 4: Unit Elf di admin (produksi) — MENUNGGU data & izin user

**Files:**
- Create: `_dump-database/foto-baru/_alat/armada-foto/buat_elf.php` (dari `buat_mobil_kecil.php`)
- Foto: `armada-foto/asli/<id>-elf/` → `seragamkan.py` → `armada-foto/seragam/`

**Interfaces:**
- Consumes: data dari user — nama/tipe, kursi, tahun, cc, Full day, Transfer, over time, 1–5 foto.
- Produces: unit di API `/transportations` dengan `slug` (dipakai Task 5) dan harga yang sama persis dengan admin.

- [ ] **Step 1: Siapkan foto** — buang EXIF/GPS, samarkan plat nomor bila terlihat (`samarkan.py`), `seragamkan.py` → 1600×1000 + lencana WM. Tunjukkan hasil ke user.
- [ ] **Step 2: Tulis `buat_elf.php`** — salin pola `buat_mobil_kecil.php`: `name` mengandung "Elf", `type` "Mini Bus", `price` = Full day, `price_pickup` = Transfer, `price_overtime`, `price_self_drive` kosong, `engine_cc`, `seats`, `year`, `dengan_sopir` sama dengan unit Hiace di produksi (cek dulu), `available` 1, deskripsi 4 bahasa; mode pratinjau default, `--kirim` untuk menyimpan; cek semua kolom sesudah simpan; lewati bila nama sudah ada.
- [ ] **Step 3: Pratinjau di server** (izin user): unggah foto ke `/tmp/elf-<tanggal>/`, jalankan tanpa `--kirim`. Expected: satu baris "baru" dengan harga yang benar.
- [ ] **Step 4: Kirim** (izin user): jalankan dengan `--kirim`, lalu flush `PublicCache`. Expected: id baru, tanpa "masalah".
- [ ] **Step 5: Verifikasi** dari server: `curl -s 'https://api.welcomemanado.com/api/transportations?per_page=100'` memuat unit Elf dengan harga & jumlah foto yang benar. Simpan log di `armada-foto/log-elf-<tanggal>.txt`.

### Task 5: Artikel harga — baris Elf & tautan (setelah Task 4)

**Files:**
- Modify: `lib/posts/harga-sewa-mobil-manado-2026.ts` (tabel `rows`, paragraf "Pergi rombongan 10–14 orang?", `updated`)
- Test: `lib/posts/harga-sewa-mobil-manado-2026.test.ts`

**Interfaces:**
- Consumes: slug & harga unit Elf dari Task 4.

- [ ] **Step 1: Tulis test yang gagal**:
  - `"memuat unit Elf dan menaut ke halaman sewa Elf"`: ada baris yang `r[0]` cocok `/^\[[^\]]*Elf[^\]]*\]\(\/mobil\/<slug-elf>\)$/`; `JSON.stringify(post.body)` berisi `"(/sewa-elf-manado)"`.
- [ ] **Step 2: Jalankan, pastikan gagal**
  Run: `npx vitest run lib/posts/harga-sewa-mobil-manado-2026.test.ts`
  Expected: FAIL pada test Elf saja.
- [ ] **Step 3: Ubah artikel** — baris Elf di posisi urut Full day (ditulis persis seperti admin: Full day, Transfer, "—" lepas kunci, over time); paragraf rombongan menambah "lebih dari 14 orang → [sewa Elf Manado](/sewa-elf-manado)"; `updated` = tanggal hari ini; komentar "dicek <tanggal>".
- [ ] **Step 4: Jalankan semua test**
  Run: `npm test`
  Expected: PASS semua (termasuk "Mulai Rp 350 Ribu" yang tidak boleh berubah).
- [ ] **Step 5: Commit**
  `git add lib/posts/harga-sewa-mobil-manado-2026.ts lib/posts/harga-sewa-mobil-manado-2026.test.ts && git commit -m "feat(elf): baris Elf di artikel harga sewa mobil Manado"`

### Task 6: Rilis & verifikasi live (izin user per langkah)

- [ ] **Step 1:** `npm test && npx tsc --noEmit && npm run build` — semua lulus.
- [ ] **Step 2:** Merge `feat/halaman-sewa-elf` → `dev`, push; PR `dev` → `main`. Merge ke `main` hanya dengan izin user.
- [ ] **Step 3:** Setelah Vercel selesai (±70 dtk): `https://transport.welcomemanado.com/sewa-elf-manado` menampilkan kartu Elf dengan harga admin; sitemap memuat `/sewa-elf-manado` dan `/mobil/<slug-elf>`.
- [ ] **Step 4:** Minta user "Minta pengindeksan" di Search Console untuk `/sewa-elf-manado` dan `/mobil/<slug-elf>`.
