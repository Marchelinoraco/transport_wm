# Promo diskon durasi di beranda & iklan — rancangan singkat (2026-12-11)

## Maksud
Promo diskon durasi (4–7 hari 5%, 8+ hari 10%; lihat
`2026-12-11-diskon-durasi-sewa-design.md`) sudah live tetapi hanya terlihat
di form booking, /promo, FAQ, dan satu landing. User minta promo ditampilkan
juga di beranda dan di teks iklan Google Ads transport.

## Disetujui user
- **Beranda:** label hijau terpisah di bawah chip harga hero, menaut ke
  /promo, teks dari aturan diskon, 4 bahasa:
  `🎉 Promo: 4–7 hari hemat 5% · 8+ hari hemat 10% →`.
  (Ditolak: baris ketiga di dalam chip harga — chip jadi padat.)
- **Iklan grup 1 (tayang):** info tambahan "Sewa Mingguan & Bulanan" →
  "Sewa 8+ Hari Hemat 10%" (22/25); judul "Lihat Harga Semua Mobil" →
  "Sewa 4+ Hari Hemat s.d. 10%" (27/30). Teks grup 2–6 disesuaikan; panduan
  artifact diperbarui. User mengisi sendiri di Google Ads (Claude tanpa akses).
- Promo juga tayang selama Natal/Tahun Baru (tanpa pengecualian tanggal).

## Usulan Claude (perlu persetujuan)
- **Label promo yang sama di 5 halaman landing** (`LandingTemplate`: rental
  mobil, dengan sopir, lepas kunci, Alphard, Hiace), di bawah intro hero.
  Alasan: info tambahan berlaku di tingkat kampanye, jadi tampil juga untuk
  grup 2–5; Google meminta promo di iklan tercantum di halaman tujuan.
- Grup 2 (dengan sopir): judul "Harga Tertera per Unit" → "Sewa 4+ Hari
  Hemat s.d. 10%". Grup 3 (lepas kunci): "Bisa Sewa Mingguan & Bulanan" →
  "Sewa 8+ Hari Hemat 10%". Grup 4–6 tidak diubah (grup 6 = transfer bandara,
  tidak didiskon). Cuplikan "Sewa Mingguan" (jenis layanan) dibiarkan.
- Teks Inggris `discountTier` "{hari} days: save {persen}%" → "{hari} days,
  save {persen}%" agar label tidak bertitik dua ganda ("Promo: 4–7 days: …");
  sekaligus merapikan FAQ Inggris (minor tertunda dari review sebelumnya).

## Rancangan
1. `lib/diskon.ts`: `teksPromo(templatPromo, templatTingkat): string | null`
   — null bila tidak ada tingkat (promo berakhir → label hilang, build aman).
2. Kamus `paket.promoChip`: id "Promo: {tingkat}", en "Promo: {tingkat}",
   zh "优惠：{tingkat}", ko "프로모션: {tingkat}".
3. `components/PromoDiskonChip.tsx` (teks → Link /promo, pil hijau) dipakai
   `HomeContent` (bahasa aktif) dan `LandingTemplate` (bahasa Indonesia).
4. `_iklan-google-ads/transport/data.json` + panduan artifact: teks baru,
   kotak "Pembaruan 11 Des" berisi langkah ganti callout & judul grup 1.

## Bukan sasaran
Aset Promosi Google Ads (formulir terpisah, dilewati sejak awal), S&K,
landing bandara (artikel blog, sudah menyebut diskon).
