# Promo Diskon di Beranda, Landing & Iklan — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Label promo "4–7 hari hemat 5% · 8+ hari hemat 10%" tampil di hero beranda (4 bahasa) dan 5 landing iklan, dan teks Google Ads transport + panduannya diperbarui.

**Architecture:** `teksPromo` di `lib/diskon.ts` menyusun teks dari `DISKON_DURASI` lewat kamus; satu komponen `PromoDiskonChip` dipakai `HomeContent` dan `LandingTemplate`. Iklan: data di `_iklan-google-ads/transport/data.json`, panduan dirakit ulang dan diterbitkan ke artifact yang sama.

**Tech Stack:** Next.js 14, TypeScript, Tailwind, vitest; artifact claude.ai.

**Spec:** `docs/superpowers/specs/2026-12-11-promo-diskon-beranda-iklan-design.md`

## Global Constraints

- Persen hanya dari `DISKON_DURASI` (teks-situs.test melarang "10%/20%" tulis tangan di app/components/lib).
- Kamus `paket.promoChip`: id "Promo: {tingkat}", en "Promo: {tingkat}", zh "优惠：{tingkat}", ko "프로모션: {tingkat}"; en `booking.discountTier` = "{hari} days, save {persen}%".
- Label menaut ke `/promo`; tidak tampil bila tidak ada tingkat diskon.
- Iklan: callout ≤ 25, judul ≤ 30 karakter. Grup 1: callout "Sewa 8+ Hari Hemat 10%", judul "Lihat Harga Semua Mobil" → "Sewa 4+ Hari Hemat s.d. 10%". Grup 2: "Harga Tertera per Unit" → "Sewa 4+ Hari Hemat s.d. 10%". Grup 3: "Bisa Sewa Mingguan & Bulanan" → "Sewa 8+ Hari Hemat 10%".
- Branch `feat/promo-diskon-beranda` dari main 221623c; tidak commit/push sampai user mengizinkan deploy.

## Review Focus

- Promo berakhir (`DISKON_DURASI` kosong): label hilang, bukan "Promo: " kosong, build tidak gagal (Task 1, tes dengan modul tarif di-mock).
- Bahasa Inggris tidak bertitik dua ganda: "Promo: 4–7 days, save 5% · 8+ days, save 10%" (Task 1).
- Hero HP 390 px: chip harga dua baris + label promo tidak meluber/terpotong (Task 4 tangkapan layar).
- Batas karakter iklan baru (Task 3 skrip cek).
- Teks iklan lama "Mingguan & Bulanan" tidak tersisa di callout/judul (Task 3).

---

### Task 1: Teks promo

**Files:** Modify `lib/diskon.ts`, `lib/i18n/dictionaries.ts`, `lib/diskon.test.ts`, `lib/i18n/dictionaries.test.ts`; Create `lib/diskon-kosong.test.ts`

**Interfaces:** Produces `teksPromo(templatPromo: string, templatTingkat: string): string | null` = `fill(templatPromo, { tingkat: ringkasDiskon(templatTingkat, " · ") })`, null bila tidak ada tingkat; kamus `paket.promoChip`.

- [ ] **Step 1: Tes gagal** —
  - `teksPromo(dictionaries.id.paket.promoChip, dictionaries.id.booking.discountTier)` = `"Promo: 4–7 hari hemat 5% · 8+ hari hemat 10%"`
  - en = `"Promo: 4–7 days, save 5% · 8+ days, save 10%"`
  - dictionaries.test: `paket.promoChip` memuat `{tingkat}`
  - `diskon-kosong.test.ts`: `vi.mock("./tarif-sewa", ...)` dengan `DISKON_DURASI: []` → `teksPromo("Promo: {tingkat}", "{hari} {persen}")` = null
- [ ] **Step 2:** `npx vitest run lib/diskon.test.ts lib/diskon-kosong.test.ts lib/i18n` → FAIL
- [ ] **Step 3:** Tulis `teksPromo`, kamus 4 bahasa, ubah en `discountTier`.
- [ ] **Step 4:** `npx vitest run` → semua lulus.

### Task 2: Label di beranda & landing

**Files:** Create `components/PromoDiskonChip.tsx`; Modify `components/HomeContent.tsx` (di bawah chip harga hero), `components/LandingTemplate.tsx` (di bawah intro hero)

**Interfaces:** Consumes `teksPromo` (Task 1). `PromoDiskonChip({ teks }: { teks: string })` → `<Link href="/promo">` pil hijau (bg-green-600/90 putih atau putih-hijau sesuai latar), ikon `PartyPopper`/`BadgePercent` lucide, panah kanan. HomeContent memakai `dict` aktif; LandingTemplate memakai `dictionaries.id`. Tidak dirender bila `teksPromo` null.

- [ ] **Step 1:** Komponen + dua pemakai.
- [ ] **Step 2:** `npx tsc --noEmit` → bersih; `npx vitest run` → lulus.

### Task 3: Iklan Google Ads & panduan

**Files:** Modify `_iklan-google-ads/transport/data.json`, `_iklan-google-ads/transport/template.html`, rakit ulang `index.html`; terbitkan artifact slug `c6279d61-8c21-4fb3-bd4f-0e5a6fdc7ca9`

- [ ] **Step 1:** Ganti teks sesuai Global Constraints (callout[8], grup[0], grup[1], grup[2]).
- [ ] **Step 2:** Skrip cek: semua callout ≤ 25, judul ≤ 30, deskripsi ≤ 90; tidak ada judul kembar dalam satu grup; tidak ada "Mingguan & Bulanan" di callout/judul → lulus.
- [ ] **Step 3:** template.html: kotak "Pembaruan 11 Des 2026" di atas langkah pertama — 2 langkah untuk kampanye yang tayang: (a) Aset → Info tambahan: hapus "Sewa Mingguan & Bulanan", tambah "Sewa 8+ Hari Hemat 10%"; (b) Iklan grup Rental Mobil Manado → edit: judul "Lihat Harga Semua Mobil" diganti "Sewa 4+ Hari Hemat s.d. 10%". Rakit `index.html` (template + data, `</` di-escape), terbitkan ulang artifact (base version dari get_artifact).

### Task 4: Verifikasi

- [ ] **Step 1:** `npx vitest run`, `npx tsc --noEmit`, build produksi (API live) → sukses.
- [ ] **Step 2:** Tangkapan layar hero beranda HP 390 & desktop 1440 (id, en), satu landing (/sewa-mobil-lepas-kunci-manado); label menaut ke /promo.
- [ ] **Step 3:** Review seluruh branch (reviewer segar), lalu minta izin deploy.
