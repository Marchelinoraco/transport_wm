# Diskon Durasi Sewa — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sewa 4–7 hari otomatis hemat 5%, 8 hari ke atas hemat 10% (dari harga sewa, paket Full day & Lepas kunci), terlihat sama di form booking, pesan WhatsApp, ERP, halaman Promo, FAQ, dan artikel.

**Architecture:** Satu konstanta `DISKON_DURASI` di `lib/tarif-sewa.ts`; modul kecil `lib/diskon.ts` menurunkan tingkat, label ("4–7", "8+"), dan teks; `hitungBooking` menambah `diskon` + `tingkat`; semua teks memakai templat kamus `{hari}`/`{persen}`/`{tingkat}` sehingga tidak ada persen yang diketik tangan.

**Tech Stack:** Next.js 14 (App Router), TypeScript, Tailwind, vitest.

**Spec:** `docs/superpowers/specs/2026-12-11-diskon-durasi-sewa-design.md`

## Global Constraints

- Tingkat: 1–3 hari 0%; 4–7 hari 5%; 8 hari ke atas 10%. Angka ini HANYA ditulis di `DISKON_DURASI`.
- Diskon = `Math.round(sewa × persen / 100)`; `sewa` = tarif × hari. Biaya Area, antar-jemput, over time, denda tidak dipotong. Transfer tidak pernah didiskon.
- `lib/teks-situs.test.ts` tetap melarang `\b(10|20)\s*%` dan "diskon otomatis" di app/components/lib (termasuk komentar) — persen selalu lewat templat.
- Teks UI 4 bahasa (id, en, zh, ko); placeholder sama di semua bahasa (`dictionaries.test.ts`). Pesan WhatsApp & notes ERP selalu bahasa Indonesia.
- Branch `feat/diskon-durasi-sewa` dari main 87977ac. **Tidak commit/push** sampai user mengizinkan deploy; satu commit di akhir.

## Review Focus

- Batas tingkat tepat: 3 → 0; 4 → 5%; 7 → 5%; 8 → 10%; 365 → 10% (Task 1).
- Area 4 (biaya dikonfirmasi) 4+ hari: diskon tetap berlaku atas sewa (Task 1).
- Lepas kunci + antar-jemput: antar tidak didiskon — Xpander lepas kunci 4 hari Area 2 = 2.000.000 − 100.000 + 300.000 = 2.200.000 (Task 1).
- Transfer 8 trip: diskon 0, `tingkat` null (Task 1).
- Harga tak bulat: 333.333 × 4 hari × 5% = 66.666,6 → 66.667 (Task 1).

---

### Task 1: Aturan diskon + hitungBooking

**Files:**
- Modify: `lib/tarif-sewa.ts` (tambah konstanta), `lib/hitungBooking.ts`
- Create: `lib/diskon.ts`, `lib/diskon.test.ts`
- Test: `lib/hitungBooking.test.ts`

**Interfaces:**
- Produces:
  - `DISKON_DURASI: readonly { minHari: number; persen: number }[]` = `[{ minHari: 4, persen: 5 }, { minHari: 8, persen: 10 }]`
  - `type TingkatDiskon = { dari: number; sampai: number | null; persen: number }`
  - `tingkatDiskon(): TingkatDiskon[]` → `[{dari:4,sampai:7,persen:5},{dari:8,sampai:null,persen:10}]`
  - `tingkatUntuk(hari: number): TingkatDiskon | null`
  - `labelHari(t: TingkatDiskon): string` → `"4–7"` (en dash) / `"8+"`
  - `teksTingkat(templat: string, t: TingkatDiskon): string` → `fill(templat, { hari: labelHari(t), persen: t.persen })`
  - `ringkasDiskon(templat: string, pemisah: string): string` → teksTingkat tiap tingkat, digabung pemisah
  - `HasilBooking` bertambah `diskon: number` dan `tingkat: TingkatDiskon | null`; `total = sewa − diskon + biayaTambahan`

- [ ] **Step 1: Tes gagal** — `lib/diskon.test.ts`: `tingkatDiskon()` sama dengan nilai di atas; `tingkatUntuk(3)` null, `(4)`/`(7)` persen 5, `(8)`/`(365)` persen 10; `labelHari` "4–7"/"8+"; `ringkasDiskon("{hari} hari hemat {persen}%", " · ")` = `"4–7 hari hemat 5% · 8+ hari hemat 10%"`. `lib/hitungBooking.test.ts` blok baru "diskon durasi":
  - Avanza Full day 8 hari Area 1 → `sewa` 5.600.000, `diskon` 560.000, `total` 5.040.000, `tingkat.persen` 10
  - Avanza Full day 3 hari Area 2 → `diskon` 0, `tingkat` null, total tetap 2.550.000
  - Avanza Full day 4 hari Area 2 → sewa 2.800.000, diskon 140.000, area 600.000, total 3.260.000
  - Xpander Lepas kunci 4 hari Area 2 → total 2.200.000 (antar 300.000 tidak didiskon)
  - Fortuner Full day 5 hari Area 4 → diskon 625.000, total 11.875.000, `dikonfirmasi` true
  - Avanza Transfer 8 trip → diskon 0, tingkat null, total 2.400.000
  - `mobil({ price_rent: 333_333 })` Full day 4 hari Area 1 → diskon 66.667
- [ ] **Step 2:** `npx vitest run lib/diskon.test.ts lib/hitungBooking.test.ts` → FAIL (modul/field belum ada)
- [ ] **Step 3:** Tulis `DISKON_DURASI` (komentar tanpa menulis persen literal), `lib/diskon.ts`, dan perluas `hitungBooking` (`tanpaTambahan` dan dua cabang bertambahan ikut memotong diskon; transfer → 0/null).
- [ ] **Step 4:** `npx vitest run` → semua lulus (biayaArea.test tetap lulus karena jumlah 1).

### Task 2: Pesan WhatsApp & payload ERP

**Files:** Modify `lib/booking.ts`; Test `lib/booking.test.ts`

**Interfaces:** Consumes `HasilBooking.diskon/tingkat`, `labelHari` (Task 1).

- [ ] **Step 1: Tes gagal** — Avanza Full day 8 hari Area 1:
  - `buatPesanWa` memuat `"   • Diskon sewa 8+ hari (10%) = − Rp 560.000"` tepat setelah baris Sewa, dan `"💰 Est. Total : Rp 5.040.000"`
  - `buatPayloadBooking` → `total_price` 5.040.000, `notes` memuat `"Diskon durasi 10% (− Rp 560.000)"`
  - Xpander 2 hari (tes lama) tidak memuat "Diskon"; notes tetap null.
- [ ] **Step 2:** `npx vitest run lib/booking.test.ts` → FAIL
- [ ] **Step 3:** Tambah baris rincian dan catatan bila `hasil.diskon > 0`; urutan catatan: transfer, pool, diskon, catatan pemesan.
- [ ] **Step 4:** `npx vitest run lib/booking.test.ts` → PASS

### Task 3: Kamus 4 bahasa + FAQ

**Files:** Modify `lib/i18n/dictionaries.ts`, `components/Faq.tsx`, `app/page.tsx` (FAQ JSON-LD), `lib/i18n/dictionaries.test.ts`, `lib/teks-situs.test.ts` (komentar saja); Add tes ke `lib/diskon.test.ts`

**Interfaces:**
- Produces kunci `booking.discountTier` dan `booking.discountLine` (placeholder `{hari}`, `{persen}`):
  - id: `"{hari} hari hemat {persen}%"`, `"Diskon sewa {hari} hari ({persen}%)"`
  - en: `"{hari} days: save {persen}%"`, `"Rental discount, {hari} days ({persen}%)"`
  - zh: `"租 {hari} 天省 {persen}%"`, `"租期 {hari} 天优惠（{persen}%）"`
  - ko: `"{hari}일 렌트 {persen}% 할인"`, `"{hari}일 렌트 할인 ({persen}%)"`
- `isiFaq(items: { q: string; a: string }[], templatTingkat: string)` di `lib/diskon.ts` → jawaban di-`fill` dengan `{ tingkat: ringkasDiskon(templatTingkat, ", ") }`
- FAQ "harga khusus mingguan/bulanan" diganti (q dan a, 4 bahasa), jawaban memuat `{tingkat}`; isi: ada diskon untuk paket Full day & Lepas kunci: {tingkat}; dihitung dari harga sewa dan langsung terlihat di form booking; Biaya Area & antar-jemput tidak dipotong. Nama paket memakai istilah kamus bahasa itu (`paket.full_day`, `paket.self_drive`).

- [ ] **Step 1: Tes gagal** — dictionaries.test: `booking.discountTier` & `discountLine` memuat `{hari}` dan `{persen}`; diskon.test: `isiFaq(dictionaries.id.faq.items, dictionaries.id.booking.discountTier)` memuat jawaban dengan `"4–7 hari hemat 5%, 8+ hari hemat 10%"` dan tidak ada jawaban yang masih memuat `"{"`; tidak ada FAQ id yang memuat "mingguan".
- [ ] **Step 2:** `npx vitest run lib/i18n lib/diskon.test.ts` → FAIL
- [ ] **Step 3:** Isi kamus; `Faq.tsx` dan JSON-LD `app/page.tsx` memakai `isiFaq(...)`; perbarui komentar teks-situs.test (janji lama tetap dilarang; persen promo kini hanya lewat `DISKON_DURASI`).
- [ ] **Step 4:** `npx vitest run` → semua lulus.

### Task 4: Form booking

**Files:** Modify `components/BookingForm.tsx`

**Interfaces:** Consumes `hasil.diskon`, `hasil.tingkat`, `teksTingkat`, `ringkasDiskon`, `dict.booking.discountTier/discountLine`.

- [ ] **Step 1:** Di bawah grid jumlah hari/tanggal, untuk paket harian (`harian`): teks kecil hijau `ringkasDiskon(dict.booking.discountTier, " · ")`.
- [ ] **Step 2:** Rincian langkah 1: bila `hasil.diskon > 0`, baris hijau setelah baris Sewa — label `teksTingkat(dict.booking.discountLine, hasil.tingkat)`, nilai `AnimatedNumber` dengan format `− Rp …`.
- [ ] **Step 3:** Ringkasan langkah 2: baris hijau kecil yang sama di bawah total.
- [ ] **Step 4:** `npx tsc --noEmit` → tanpa error.

### Task 5: Halaman Promo & artikel

**Files:** Modify `app/promo/page.tsx`, `lib/posts/harga-sewa-mobil-manado-2026.ts:123`, `lib/posts/sewa-mobil-bandara-sam-ratulangi.ts:95`

- [ ] **Step 1:** Promo: kartu "Sewa Mingguan & Bulanan" → judul "Diskon Sewa Lebih Lama", tag "HEMAT", deskripsi `${ringkasDiskon(dictionaries.id.booking.discountTier, " · ")}` + " dari harga sewa, untuk paket Full day dan Lepas kunci. Potongan langsung terhitung di form booking."; meta description menyebut "diskon sewa mulai `${tingkatDiskon()[0].dari}` hari" (bukan "harga khusus mingguan & bulanan").
- [ ] **Step 2:** Dua artikel: kalimat "tanyakan harga khusus via WhatsApp" untuk mingguan/bulanan diganti kalimat diskon yang memakai `ringkasDiskon(..., ", ")`.
- [ ] **Step 3:** `npx vitest run` (termasuk teks-situs & tes artikel) → lulus; `grep -rn "harga khusus" app components lib` → tidak ada sisa soal mingguan/bulanan.

### Task 6: Verifikasi menyeluruh

- [ ] **Step 1:** `npx vitest run` → semua lulus; `npx tsc --noEmit` → bersih.
- [ ] **Step 2:** `NEXT_PUBLIC_API_BASE_URL=https://api.welcomemanado.my.id/api npx next build` → sukses.
- [ ] **Step 3:** `next start`, lalu lewat CDP isi 8 hari di `/mobil/toyota-avanza`: tangkap layar HP & desktop (baris diskon, total 5.040.000), langkah 2, `/promo`, FAQ beranda (id & en).
- [ ] **Step 4:** Laporkan ke user, minta izin commit + merge ke dev/main + push (Vercel).
