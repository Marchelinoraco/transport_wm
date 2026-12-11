# Diskon durasi sewa — rancangan singkat (2026-12-11)

## Maksud
Tamu yang menyewa lebih lama otomatis mendapat potongan. Angka sesudah diskon
harus sama di form booking, pesan WhatsApp, dan ERP, supaya tamu tidak melihat
harga yang berbeda dengan janji promo. (Alasan bisnis di balik promo tidak
disebut user.)

## Aturan (keputusan user)
| Lama sewa | Potongan |
|---|---|
| 1–3 hari | harga normal |
| 4–7 hari | 5% |
| 8 hari ke atas | 10% |

## Cakupan (usulan Claude, belum dikoreksi user)
- Berlaku untuk paket **Full day (dengan sopir)** dan **Lepas kunci**, semua unit
  yang berharga (termasuk Brio/Agya, Alphard, Bus). **Transfer tidak**: dihitung
  per trip, bukan per hari.
- Potongan dihitung dari **harga sewa saja** (tarif × hari). Biaya Area,
  antar-jemput lepas kunci, over time, dan denda telat tidak dipotong.
- Tanpa tanggal berakhir: berlaku sampai aturannya diubah.
- Sewa bulanan mengikuti aturan 8+ hari (10%). Teks lama "harga khusus
  mingguan/bulanan, tanya via WhatsApp" diganti, supaya tidak ada dua janji.
- **Bukan sasaran sekarang:** chip beranda dan teks iklan Google Ads (bisa
  menyusul); isi pasal Syarat & Ketentuan tidak diubah.

## Pendekatan
- **A. Aturan di kode situs transport (dipilih user).** Satu konstanta di
  `lib/tarif-sewa.ts`, seperti Biaya Area & denda. Hanya transport_wm yang
  berubah; API menyimpan `total_price` apa adanya (dicek di
  `TransportationBookingController::store`, tanpa hitung ulang), jadi ERP ikut
  benar tanpa deploy server.
- B. Aturan diatur dari admin — tim bisa ubah sendiri, tetapi perlu kolom DB,
  form admin, API, dan 3 deploy. Sepadan hanya bila promo sering berganti.
- C. Teks di halaman Promo saja, dihitung manual lewat WhatsApp — form & ERP
  tetap harga penuh, bertentangan dengan janji promo. Ditolak.

## Rancangan
1. `lib/tarif-sewa.ts`: `DISKON_DURASI` = daftar `{ minHari, persen }`
   (8 → 10%, 4 → 5%) — satu-satunya tempat angka ini ditulis; halaman Promo,
   FAQ, form, dan pesan WA menyusun teksnya dari sini.
2. `hitungBooking`: hasil bertambah `diskonPersen` dan `diskon` (rupiah,
   dibulatkan); `total = sewa − diskon + biaya tambahan`. Transfer → 0. Area 4
   (biaya dikonfirmasi) tetap mendapat diskon atas sewa.
3. Form booking: baris hijau "Diskon sewa 8+ hari (10%) − Rp …" di rincian
   (langkah 1 dan ringkasan langkah 2); keterangan kecil di bawah isian jumlah
   hari untuk paket harian: "4–7 hari hemat 5% · 8+ hari hemat 10%". 4 bahasa.
4. Pesan WhatsApp: baris rincian diskon; "Est. Total" sesudah diskon.
   Payload ERP: `total_price` sesudah diskon, `notes` memuat "Diskon durasi 10%".
5. Halaman `/promo`: kartu "Sewa Mingguan & Bulanan" diganti kartu diskon
   durasi; meta description disesuaikan.
6. Teks lama: FAQ beranda (4 bahasa), artikel `harga-sewa-mobil-manado-2026`
   dan `sewa-mobil-bandara-sam-ratulangi` menyebut diskon otomatis.

Contoh: Avanza Full day 8 hari, Area 1 → sewa 700.000 × 8 = 5.600.000;
diskon 10% = 560.000; total 5.040.000.

## Diserahkan ke pelaksana
Tata letak persis baris diskon, kalimat terjemahan (en/zh/ko), dan tes
(`hitungBooking`, `buatPesanWa`, `buatPayloadBooking`, kamus).
