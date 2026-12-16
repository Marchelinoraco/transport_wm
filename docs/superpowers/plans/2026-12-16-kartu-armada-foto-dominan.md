# Kartu Armada Foto Dominan Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Kartu armada (CarCard) 4 kolom dengan foto ±50–55% tinggi kartu: teks dipadatkan jadi nama (2 baris tetap) + satu baris info + harga dengan tombol panah.

**Architecture:** Logika teks kecil dipisah ke `lib/kartuArmada.ts` (murni, diuji Vitest); `components/CarCard.tsx` ditata ulang memakainya. Tata letak dibuktikan dengan pengukuran Chrome (CDP) pada build produksi, karena dev server lokal tidak memuat font Inter.

**Tech Stack:** Next.js 14, TypeScript, Tailwind 3.4, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-16-kartu-armada-foto-dominan-design.md`

## Global Constraints

- Tetap 4 kolom mulai xl (≥1280px); grid `HomeContent` tidak diubah.
- Foto tetap 16:10 `object-contain`, penuh selebar kartu; tanpa crop/zoom tambahan (lencana WM di pojok kanan bawah tidak boleh terpotong).
- Status "tersedia" tidak ditampilkan; selain itu tampil sebagai chip di pojok kiri bawah foto.
- Tanpa "N FOTO"; tanpa baris spesifikasi berikon.
- Teks "Lihat Detail" tetap ada untuk pembaca layar (`sr-only`).
- Semua teks lewat kamus `dict` (4 bahasa); tidak menambah kunci kamus baru.

## Review Focus

- Nama sangat panjang (> 2 baris pada 290px) → dipotong `line-clamp-2`, nama lengkap tetap di atribut `title`.
- Unit berstatus "disewa" → chip status tampil di foto dan tidak bertabrakan dengan chip "Lepas kunci" (kiri atas) maupun lencana WM (kanan bawah).
- Unit tanpa harga → pill "Tanya harga" tetap satu baris sejajar tombol panah.
- Unit tanpa foto → placeholder tetap 16:10 sehingga baris kartu tetap rata.
- Mode gelap → tombol panah & garis pemisah tetap terlihat (kontras cukup).

---

### Task 1: Helper teks kartu

**Files:**
- Create: `lib/kartuArmada.ts`
- Test: `lib/kartuArmada.test.ts`

**Interfaces:**
- Produces: `barisInfo(car: Car, labelKursi: string): string` — gabungan `type`, `"{seats} {labelKursi}"`, `year` yang terisi saja, dipisah `" · "`; `""` bila semuanya kosong. `tampilkanStatus(car: Car): boolean` — `car.status !== "tersedia"`.

- [ ] **Step 1: Tulis test yang gagal** (pakai `mobil()` dari `lib/test/mobil`)
  - Elf (type "Mini Bus", seats 20, year 2025) → `"Mini Bus · 20 kursi · 2025"`
  - Avanza tanpa kursi & tahun → `"Mini MPV"`
  - type `""`, seats null, year null → `""`
  - tidak pernah memuat jumlah foto (unit dengan 5 gambar) → tidak mengandung `"foto"`
  - `tampilkanStatus`: "tersedia" → false, "disewa" → true
- [ ] **Step 2:** `npx vitest run lib/kartuArmada.test.ts` → FAIL (modul belum ada)
- [ ] **Step 3:** Implementasi `lib/kartuArmada.ts`
- [ ] **Step 4:** `npx vitest run lib/kartuArmada.test.ts` → PASS
- [ ] **Step 5:** Commit `feat(kartu): helper baris info & status kartu armada`

### Task 2: Tata ulang CarCard + bukti tata letak

**Files:**
- Modify: `components/CarCard.tsx`

**Interfaces:**
- Consumes: `barisInfo`, `tampilkanStatus` dari Task 1.

- [ ] **Step 1:** Tata ulang CarCard sesuai spec: sudut `rounded-[2rem]`; chip status (bila `tampilkanStatus`) kiri bawah foto; info `p-4`; nama `line-clamp-2` dengan tinggi tetap 2 baris + `title`; satu baris info `barisInfo(car, dict.car.seats)` (truncate, tinggi tetap); baris harga `mt-auto`: pill harga + tombol panah bulat (`ArrowRight`, `aria-hidden`) + `sr-only` `dict.car.detail`; catatan paket tetap.
- [ ] **Step 2:** `npx tsc --noEmit` → 0; `npm test` → semua lulus.
- [ ] **Step 3:** Build produksi dengan data API asli (`NEXT_PUBLIC_API_BASE_URL=https://api.welcomemanado.my.id/api npm run build`), `next start -p 3107`, ukur lewat CDP di 1440/1280/1024/768/640/390px.
  Expected: font Inter termuat; porsi foto ≥ 0.50 tinggi kartu pada 4 kolom; 0 pill harga terlipat; 0 baris meluber; posisi atas nama, info, dan baris harga sama untuk kartu sebaris; tinggi kartu sebaris sama.
- [ ] **Step 4:** Tangkapan layar 1440px mode terang & gelap untuk pemilik.
- [ ] **Step 5:** Commit `feat(kartu): foto dominan, teks padat, tombol panah`
