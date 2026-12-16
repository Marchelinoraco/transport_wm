# Beranda Jadi Katalog Lengkap — Rencana Kerja

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Beranda transport menampilkan semua armada dengan 4 chip filter, menu/halaman Katalog dihapus (dialihkan permanen ke `/#armada`), dan judul + H1 beranda membidik "Sewa Mobil Manado".

**Architecture:** Logika urut & saring armada murni di `lib/armadaBeranda.ts` (dites), dipakai `HomeContent.tsx` (client component). Pengalihan `/katalog` lewat `redirects()` di `next.config.js`. Teks UI 4 bahasa di `lib/i18n/dictionaries.ts`; judul & deskripsi situs di `lib/site.ts`.

**Tech Stack:** Next.js 14 App Router, TypeScript, Tailwind, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-16-beranda-jadi-katalog-design.md`

## Global Constraints

- Harga tidak pernah ditulis di beranda; selalu dari data admin (`hargaUtama`, `hargaPaket`).
- Kolom API `dengan_sopir` bernilai false untuk SEMUA unit (produksi 16 Des) → filter "Dengan sopir" = unit dengan harga Full day (`hargaPaket(c, "full_day") !== null`), bukan kolom itu.
- Kapal (type cocok `/boat|kapal/i`, kini White Marlin) selalu paling akhir dan hanya muncul di chip "Semua".
- Tautan lama `/katalog` (Google, iklan, situs lain) harus tetap sampai: pengalihan permanen ke `/#armada`, query (mis. `gclid`) ikut terbawa.
- Title default: `Sewa Mobil Manado — Lepas Kunci & Dengan Sopir | Welcome Manado Transport`; deskripsi ≤ 160 karakter, diawali "Sewa mobil Manado".
- H1 beranda Indonesia: "Sewa Mobil" + "Manado".
- Rilis: `feat/beranda-jadi-katalog` → `dev` → PR ke `main`. Tidak merge ke `main` tanpa izin user.

## Review Focus

1. **API gagal** (cars kosong) → pesan "belum ada armada", chip tidak tampil. Test di Task 1 (`pilihanFilter([])` hanya "semua" dengan jumlah 0) + UI di Task 2.
2. **Chip tanpa unit** (mis. tidak ada unit lepas kunci yang berharga) → chip itu disembunyikan, bukan daftar kosong. Test di Task 1.
3. **Unit tanpa harga** (Full day & lepas kunci 0) → diurut setelah unit berharga, sebelum kapal, tidak error. Test di Task 1.
4. **`/katalog?gclid=…`** dari iklan → `Location: /?gclid=…#armada` (query di depan hash). Verifikasi di Task 3.
5. **Lompat ke `/#armada` dari halaman lain** dengan navbar menempel → judul bagian tidak tertutup navbar (`scroll-mt`). Cek manual di Task 2.

---

### Task 1: Logika armada beranda

**Files:**
- Create: `lib/armadaBeranda.ts`
- Test: `lib/armadaBeranda.test.ts`

**Interfaces:**
- Consumes: `hargaUtama(car)`, `hargaPaket(car, paket)` dari `lib/paket.ts`; fixture `mobil()` dari `lib/test/mobil.ts`.
- Produces:
  - `type FilterArmada = "semua" | "sopir" | "lepas_kunci" | "rombongan"`
  - `const FILTER_ARMADA: readonly FilterArmada[]` = `["semua", "sopir", "lepas_kunci", "rombongan"]`
  - `urutArmada(cars: Car[]): Car[]` — mobil berharga naik menurut `hargaUtama` (seri → nama), lalu mobil tanpa harga (urut nama), lalu kapal.
  - `saringArmada(cars: Car[], f: FilterArmada): Car[]` — hasil sudah terurut (`urutArmada`). semua = semua; sopir = harga Full day ada & bukan kapal; lepas_kunci = harga lepas kunci ada; rombongan = `seats >= 10` & bukan kapal.
  - `pilihanFilter(cars: Car[]): { filter: FilterArmada; jumlah: number }[]` — urutan `FILTER_ARMADA`, "semua" selalu ada, lainnya hanya bila jumlah > 0.

- [ ] **Step 1: Tulis test yang gagal** — fixture sesuai produksi 16 Des: Brio (fd 0, lk 350 rb, 5 kursi), Agya (sama), Avanza (`mobil()`), Hiace Commuter (fd 1,5 jt, lk null, 14), Elf (fd 1,5 jt, lk null, 20), Bus (fd 2,3 jt, 30), White Marlin (type "Boat", fd 1,85 jt, seats null), unit tanpa harga (fd 0, lk null). Test:
  - `urutArmada` → nama berurutan: Honda Brio, Toyota Agya, Toyota Avanza, Isuzu Elf Long, Toyota Hiace Commuter 14 pax, Bus 30 Seat, <tanpa harga>, White Marlin.
  - `saringArmada(_, "sopir")` tidak memuat Brio, Agya, White Marlin; memuat Avanza, Hiace, Elf, Bus.
  - `saringArmada(_, "lepas_kunci")` = Brio, Agya, Avanza (urut).
  - `saringArmada(_, "rombongan")` = Elf, Hiace, Bus — tanpa White Marlin.
  - `pilihanFilter(semua fixture)` = semua 8, sopir 4, lepas_kunci 3, rombongan 3.
  - `pilihanFilter([avanzaTanpaLepasKunci])` tidak memuat "lepas_kunci" dan "rombongan".
  - `pilihanFilter([])` = `[{ filter: "semua", jumlah: 0 }]`.
- [ ] **Step 2: Jalankan, pastikan gagal** — `npx vitest run lib/armadaBeranda.test.ts` → FAIL "Cannot find module './armadaBeranda'".
- [ ] **Step 3: Implementasi `lib/armadaBeranda.ts`** sesuai Interfaces.
- [ ] **Step 4: Jalankan, pastikan lulus** — perintah sama → PASS.
- [ ] **Step 5: Commit** — `feat(beranda): logika urut & saring armada beranda`.

### Task 2: Bagian armada beranda = semua unit + chip

**Files:**
- Modify: `components/HomeContent.tsx` (bagian "ARMADA UNGGULAN" ±baris 292–333; variabel `featured`/`showcase`)
- Modify: `lib/i18n/dictionaries.ts` blok `home` (4 bahasa)

**Interfaces:**
- Consumes: `saringArmada`, `pilihanFilter`, `FilterArmada` (Task 1).
- Produces: elemen `<section id="armada">` (target `/#armada` di Task 3); kunci kamus baru `home.fleetFilterAll`, `home.fleetFilterDriver`, `home.fleetFilterSelfDrive`, `home.fleetFilterGroup`.

- [ ] **Step 1: Kamus** — ubah `fleetEyebrow`/`fleetTitle1`/`fleetTitle2`/`fleetSub` jadi bagian "semua armada" (id: eyebrow "Sewa Mobil Manado", judul "Semua" + "Armada", sub menyebut lepas kunci atau dengan sopir; tanpa angka harga) dan tambah 4 label chip, untuk id/en/zh/ko. `seeAll`/`seeAllFleet` tidak dipakai lagi (biarkan di kamus).
- [ ] **Step 2: HomeContent** — `useState<FilterArmada>("semua")`; chip dari `pilihanFilter(cars)` (label + jumlah, `aria-pressed`), tidak dirender bila `cars` kosong; grid memakai `saringArmada(cars, filter)` dengan `CarCard` yang sama; section diberi `id="armada"` dan `scroll-mt-[var(--tinggi-navbar)]`; tautan "Lihat semua" (desktop & HP) dihapus; `featured`/`showcase` dihapus. Pesan `emptyFleet` tetap untuk cars kosong.
- [ ] **Step 3: Cek tipe & test** — `npx tsc --noEmit` → 0; `npm test` → semua lulus.
- [ ] **Step 4: Cek dev server** (port 3107, bukan pkill): `curl -s localhost:3107/` memuat `id="armada"` dan 4 label chip id; tidak memuat teks "Lihat semua". (API tak terjangkau dari Mac ini → kartu kosong; logika sudah dites di Task 1.)
- [ ] **Step 5: Commit** — `feat(beranda): semua armada di beranda dengan chip filter`.

### Task 3: Hapus Katalog, alihkan `/katalog`

**Files:**
- Modify: `next.config.js` (tambah `async redirects()`)
- Delete: `app/katalog/` (page.tsx, KatalogClient.tsx, loading.tsx)
- Modify: `lib/menuUtama.ts`, `lib/menuUtama.test.ts`, `components/Footer.tsx`, `app/sitemap.ts`
- Modify tautan `/katalog` → `/#armada`: `components/HomeContent.tsx` (chip harga hero, CTA hero, CTA bawah), `components/LandingTemplate.tsx` (2), `app/banding/page.tsx` (2), `components/CarDetailBody.tsx` (breadcrumb), `app/rental-mobil-manado/page.tsx`, `lib/posts/harga-sewa-mobil-manado-2026.ts`, `lib/posts/sewa-mobil-bandara-sam-ratulangi.ts`
- Modify kamus (4 bahasa): `hero.ctaCatalog`, `home.ctaCatalog`, `compare.toCatalog`, `compare.addMore`, `car.breadcrumbCatalog` → kata "armada"/"fleet"/…; teks "Lihat katalog lengkap" di LandingTemplate → "Lihat semua armada".
- Test: `lib/katalogDihapus.test.ts`

**Interfaces:**
- Consumes: `id="armada"` (Task 2).

- [ ] **Step 1: Tulis test yang gagal** `lib/katalogDihapus.test.ts`:
  - `"tidak ada lagi tautan ke /katalog"`: baca rekursif semua `.ts/.tsx` di `app/`, `components/`, `lib/` (kecuali `*.test.ts`); tidak ada yang cocok `/["'(]\/katalog\b/`.
  - `"/katalog dialihkan permanen ke /#armada"`: `(await (await import("../next.config.js")).default.redirects())` memuat `{ source: "/katalog", destination: "/#armada", permanent: true }`.
  - Ubah `lib/menuUtama.test.ts` harapan jadi `["/", "/promo", "/blog", "/tentang", "/syarat-ketentuan"]`.
- [ ] **Step 2: Jalankan, pastikan gagal** — `npx vitest run lib/katalogDihapus.test.ts lib/menuUtama.test.ts` → FAIL pada ketiganya.
- [ ] **Step 3: Kerjakan** semua perubahan di daftar Files (hapus folder katalog, redirect, menu, footer, sitemap, tautan, kamus).
- [ ] **Step 4: Jalankan semua test & tipe** — `npm test` → lulus; `npx tsc --noEmit` → 0.
- [ ] **Step 5: Cek pengalihan di dev server** — `curl -sI 'localhost:3107/katalog?gclid=abc'` → status 308 dan `location: /?gclid=abc#armada`.
- [ ] **Step 6: Commit** — `feat(beranda): hapus menu & halaman Katalog, alihkan ke /#armada`.

### Task 4: Judul, deskripsi & H1 "Sewa Mobil Manado"

**Files:**
- Modify: `lib/site.ts` (tambah `SITE.title`; ubah `SITE.description`)
- Modify: `app/layout.tsx` (title default & openGraph.title/description memakai `SITE`)
- Modify: `lib/i18n/dictionaries.ts` `hero.title1/title2/subtitle` (4 bahasa)
- Test: `lib/site.test.ts`

**Interfaces:**
- Produces: `SITE.title` = `"Sewa Mobil Manado — Lepas Kunci & Dengan Sopir | Welcome Manado Transport"`.

- [ ] **Step 1: Tulis test yang gagal** di `lib/site.test.ts`: `SITE.title` diawali `"Sewa Mobil Manado"`; `SITE.description` diawali `"Sewa mobil Manado"`, memuat "lepas kunci" dan "dengan sopir", panjang ≤ 160; `dictionaries.id.hero.title1 + " " + title2` = `"Sewa Mobil Manado"` (tanpa "&").
- [ ] **Step 2: Jalankan, pastikan gagal** — `npx vitest run lib/site.test.ts` → FAIL.
- [ ] **Step 3: Implementasi** — `SITE.title`, `SITE.description`; layout memakai keduanya; hero 4 bahasa: id "Sewa Mobil"/"Manado", en "Car Rental"/"in Manado", zh "美娜多"/"租车服务", ko "마나도"/"렌터카"; subtitle 4 bahasa menyebut lepas kunci/self-drive atau dengan sopir/with driver.
- [ ] **Step 4: Jalankan semua test** — `npm test` → lulus; `npx tsc --noEmit` → 0.
- [ ] **Step 5: Cek dev server** — `<title>` beranda = `SITE.title`; H1 berisi "Sewa Mobil" dan "Manado".
- [ ] **Step 6: Commit** — `feat(seo): judul & H1 beranda "Sewa Mobil Manado"`.

### Task 5: Rilis (izin user per langkah)

- [ ] **Step 1:** `npm test && npx tsc --noEmit && npm run build` — lulus; daftar rute build tidak lagi memuat `/katalog`.
- [ ] **Step 2:** Merge ke `dev`, uji ulang, push `dev`; tautan PR `dev` → `main` (gh belum login).
- [ ] **Step 3:** Setelah user merge ke `main`: cek live — beranda (judul, `#armada`, chip), `curl -sI https://transport.welcomemanado.com/katalog` → 308 ke `/#armada`, sitemap tanpa `/katalog`.
- [ ] **Step 4:** Ingatkan user: Google Ads sitelink → `/#armada`; hapus negatif "elf"; Search Console "Minta pengindeksan" beranda.
