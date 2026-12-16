# Kartu armada: foto dominan, teks padat — desain singkat

Tanggal: 2026-12-16 · Ukuran: perubahan kecil (satu komponen + helper)

## Maksud
Pemilik menilai kartu armada di beranda (4 kolom, live sejak PR #11) "kurang rapi dan tidak
proporsional" dan ingin **foto lebih besar/dominan**. Penyebab yang terlihat di tangkapan layar
live (mode gelap, 1440px):
- "● TERSEDIA" di samping nama menghimpit nama → terlipat 2–3 baris, tinggi blok nama beda-beda.
- Baris spesifikasi bergantung data yang kebanyakan kosong (kursi 6/15 unit, tahun 1/15,
  transmisi & BBM 0/15) → ada kartu dengan celah kosong lebar (Avanza, Zenix G).
- "LIHAT DETAIL →" memakan tempat dan terlipat pada harga ≥ Rp 1 jt.
- "N FOTO" menambah ramai. Bagian teks ±60% tinggi kartu, foto hanya ±40%.

## Pendekatan (dipilih pemilik: B)
- A. 3 kolom, foto ±395px — ditolak pemilik.
- **B. Tetap 4 kolom, teks dipadatkan sehingga foto ±50–55% tinggi kartu.** ← dipilih.
- Membesarkan foto dengan bingkai lebih tinggi/zoom tidak dipakai: foto seragam 16:10 berlatar
  putih dengan lencana WM tertanam di pojok kanan bawah; zoom/crop memotong lencana dan ujung
  kendaraan panjang (Bus, Hiace, Alphard). Usulan "ubin foto berjarak" dibatalkan (mengecilkan foto).

## Desain (CarCard, dipakai beranda & landing)
```
┌───────────────────────┐
│[LEPAS KUNCI]      (⇄) │  foto 16:10 penuh selebar kartu (tetap), zoom hover tetap
│      [foto mobil]     │
│[DISEWA]               │  chip status HANYA bila status ≠ tersedia
├───────────────────────┤
│ Toyota Innova Reborn  │  nama selebar kartu, maks. 2 baris, tinggi tetap 2 baris
│ (2019–2022)           │
│ MINI MPV · 7 KURSI    │  satu baris info: tipe · kursi · tahun (yang ada saja)
│ ───────────────────── │
│ [Rp 1.000.000/hari](→)│  pill harga + tombol panah bulat (tanpa teks)
│ maks. 12 jam · sopir  │  catatan paket tetap
└───────────────────────┘
```
- Status "tersedia" tidak ditampilkan; "disewa" tampil sebagai chip amber di pojok kiri bawah foto.
- Baris spesifikasi berikon (tahun/kursi/transmisi/BBM) dan "N FOTO" diganti satu baris info.
- "Lihat Detail →" diganti tombol panah bulat; teks "Lihat Detail" tetap ada untuk pembaca layar
  (sr-only). Kunci kamus `car.detailShort` dari branch `fix/label-detail-kartu-sempit` tidak dipakai.
- Nama, baris info, dan harga berada di ketinggian yang sama untuk kartu sebaris (tinggi nama
  tetap 2 baris, info 1 baris, harga didorong ke dasar).

## Keputusan pembuat (bisa dikoreksi pemilik)
- Padding info lebih kecil (p-4), sudut kartu 2rem (dari 2.5rem) agar proporsional di 290px.
- Landing page (3 kolom) ikut memakai kartu baru — satu komponen, tampilan seragam.
- Di ponsel tetap 1 kolom.

## Tidak termasuk
- Mengisi data kursi yang kosong (9 unit) — lewat admin, terpisah, menunggu angka dari pemilik.
- Mengubah foto armada.

## Bukti selesai
- Diukur pada **build produksi** (font Inter termuat, data API asli) di 1440/1280/1024/768/640/390px:
  porsi foto ≥ 50% tinggi kartu pada 4 kolom; tidak ada harga terlipat/meluber; nama, info, dan
  harga sejajar untuk kartu sebaris.
- Tangkapan layar mode terang & gelap dikirim ke pemilik sebelum merge.
