import type { BlogPost } from "@/lib/blog";
import { dictionaries } from "@/lib/i18n/dictionaries";
import { ringkasDiskon } from "@/lib/diskon";

export const post: BlogPost = {
  slug: "harga-sewa-mobil-manado-2026",
  title: "Harga Sewa Mobil di Manado 2026 (Daftar Resmi per Unit)",
  // Search Console 19 Nov 2026: 330 tayangan di posisi ±7 tetapi CTR 1,8% —
  // judul & deskripsi kini langsung menyebut angka yang dicari orang.
  // Angka "Mulai Rp 350 Ribu" dijaga test agar selalu sama dengan tabel.
  metaTitle: "Harga Sewa Mobil Manado 2026: Mulai Rp 350 Ribu/Hari",
  description:
    "Daftar harga resmi sewa mobil Manado (update Nov 2026): Brio/Agya lepas kunci Rp 350 rb/hari, Avanza + sopir Rp 700 rb/hari, Hiace 14 kursi Rp 1,5 jt/hari.",
  excerpt:
    "Berapa biaya sewa mobil di Manado sekarang? Ini daftar tarif harian per model, faktor yang memengaruhi harga, simulasi biaya nyata, dan cara dapat harga terbaik.",
  keywords: [
    "harga sewa mobil manado",
    "harga sewa mobil di manado",
    "tarif rental mobil manado",
    "biaya sewa mobil manado",
    "sewa mobil manado murah",
    "harga rental mobil manado 2026",
  ],
  date: "2026-05-28",
  updated: "2026-12-15",
  cover: "/images/cars/toyota-avanza.png",
  coverAlt: "Toyota Avanza, pilihan populer rental mobil murah di Manado",
  category: "Tarif & Harga",
  readingMinutes: 7,
  body: [
    {
      type: "callout",
      text: "**Jawaban singkat:** sewa mobil di Manado mulai **Rp 350.000 per hari** untuk city car lepas kunci ([Honda Brio](/mobil/honda-brio), [Toyota Agya](/mobil/toyota-agya)), **Rp 700.000 per hari** untuk [Toyota Avanza](/mobil/toyota-avanza) dengan sopir (Full day 12 jam), dan **Rp 1.500.000 per hari** untuk [Hiace 14 kursi](/sewa-hiace-manado). Rincian semua unit ada di tabel di bawah.",
    },
    {
      type: "p",
      text: "Salah satu pertanyaan paling sering sebelum menyewa mobil adalah: **\"Berapa harganya?\"** Di Manado, tarif sewa mobil bervariasi tergantung tipe kendaraan, durasi, serta apakah Anda memilih lepas kunci atau dengan sopir. Artikel ini merangkum **kisaran harga sewa mobil di Manado tahun 2026** secara transparan, lengkap dengan simulasi biaya dan tips agar dapat tarif terbaik.",
    },
    {
      type: "callout",
      text: "Harga di bawah adalah **daftar harga resmi Welcome Manado Transport yang berlaku sejak 1 Oktober 2026**. Full day dihitung maksimal 12 jam dengan sopir; kelebihannya dikenakan over time per jam. Harga dapat berubah — konfirmasi final selalu via WhatsApp.",
    },
    { type: "h2", text: "Daftar harga sewa mobil di Manado 2026" },
    {
      type: "p",
      text: "Berikut daftar harga resmi per unit yang tersedia di [daftar armada Welcome Manado Transport](/#armada):",
    },
    {
      type: "table",
      caption: "Daftar harga resmi, berlaku sejak 1 Oktober 2026 (Rupiah). — berarti paket itu tidak tersedia untuk unit tersebut.",
      headers: ["Unit", "Full day (12 jam, dengan sopir)", "Transfer sekali jalan", "Lepas kunci / hari", "Over time / jam"],
      // Salinan harga per unit di admin (api /transportations), dicek 19 Nov 2026; Elf (mitra) ditambah 15 Des 2026.
      rows: [
        ["[Honda Brio](/mobil/honda-brio)", "—", "—", "Rp 350.000", "—"],
        ["[Toyota Agya](/mobil/toyota-agya)", "—", "—", "Rp 350.000", "—"],
        ["[Toyota Avanza](/mobil/toyota-avanza)", "Rp 700.000", "Rp 300.000", "Rp 400.000", "Rp 50.000"],
        ["[Mitsubishi Xpander](/mobil/mitsubishi-xpander)", "Rp 850.000", "Rp 350.000", "Rp 500.000", "Rp 50.000"],
        ["[Toyota Innova Reborn (2019–2022)](/mobil/toyota-innova-reborn)", "Rp 1.000.000", "Rp 400.000", "Rp 600.000", "Rp 50.000"],
        ["[Toyota Innova Zenix G (2023)](/mobil/toyota-innova-zenix)", "Rp 1.250.000", "Rp 500.000", "—", "Rp 50.000"],
        ["[Toyota Innova Zenix Q Captain Seat (2023)](/mobil/toyota-innova-zenix-q-captain-seat-2023)", "Rp 1.750.000", "Rp 700.000", "—", "Rp 75.000"],
        ["[Toyota Hiace Commuter 14 pax](/mobil/hiace-commuter)", "Rp 1.500.000", "Rp 700.000", "—", "Rp 100.000"],
        ["[Isuzu Elf Long 20 kursi](/mobil/isuzu-elf-long)", "Rp 1.500.000", "Rp 1.000.000", "—", "Rp 100.000"],
        ["[Toyota Hiace Premio 14 pax (2023)](/mobil/hiace-premio)", "Rp 2.000.000", "Rp 800.000", "—", "Rp 100.000"],
        ["[Bus 30 Seat](/mobil/bus-3033-seater)", "Rp 2.300.000", "Rp 1.200.000", "—", "Rp 100.000"],
        ["[Toyota Fortuner (2020–2023)](/mobil/toyota-fortuner)", "Rp 2.500.000", "Rp 1.000.000", "—", "Rp 150.000"],
        ["[Toyota Alphard (2019–2022)](/mobil/toyota-alphard)", "Rp 3.500.000", "Rp 1.500.000", "—", "Rp 250.000"],
        ["[Toyota Alphard (2022–2026)](/mobil/toyota-alphard-2022-2026)", "Rp 4.000.000", "Rp 2.500.000", "—", "Rp 300.000"],
      ],
    },
    {
      type: "p",
      text: "Pergi rombongan 10–14 orang? Lihat pilihan dan harga di halaman [sewa Hiace Manado](/sewa-hiace-manado). Rombongan sampai 20 orang? Pilih [sewa Elf Manado](/sewa-elf-manado). Baru mendarat di Manado? Baca [panduan sewa mobil dari Bandara Sam Ratulangi](/blog/sewa-mobil-bandara-sam-ratulangi) — paket Transfer sekali jalan biasanya paling hemat untuk antar-jemput bandara.",
    },
    { type: "h2", text: "Faktor yang memengaruhi harga sewa" },
    {
      type: "ul",
      items: [
        "**Tipe & tahun mobil** — semakin baru dan premium, semakin tinggi tarifnya.",
        "**Paket** — Full day dengan sopir, transfer sekali jalan, atau lepas kunci (unit tertentu).",
        "**Lepas kunci vs dengan sopir** — opsi sopir menambah biaya jasa & makan sopir.",
        "**BBM & tol** — perlu dipastikan di awal apakah termasuk atau ditanggung penyewa.",
        "**Area tujuan** — di luar Kota Manado ada Biaya Area per hari: Rp 150.000–350.000 tergantung area dan isi silinder mobil.",
        "**Musim** — saat libur panjang & hari raya, permintaan tinggi sehingga armada cepat penuh.",
      ],
    },
    { type: "h3", text: "Lepas kunci vs dengan sopir — mana lebih murah?" },
    {
      type: "p",
      text: "**Lepas kunci** umumnya lebih hemat karena Anda menyetir sendiri — cocok bagi yang sudah hafal jalan dan ingin fleksibel. **Dengan sopir** sedikit lebih mahal, tetapi jauh lebih nyaman dan aman, apalagi untuk rute menanjak seperti ke Tomohon atau perjalanan rombongan. Pelajari bedanya di halaman [rental dengan sopir](/rental-mobil-dengan-sopir-manado) dan [lepas kunci](/sewa-mobil-lepas-kunci-manado).",
    },
    { type: "h2", text: "Yang biasanya termasuk & belum termasuk" },
    {
      type: "p",
      text: "Agar tidak ada kejutan, pastikan rincian ini saat konfirmasi via WhatsApp:",
    },
    {
      type: "ul",
      items: [
        "**Full day termasuk:** kendaraan, sopir dan uang makannya, BBM sampai 120 km per hari, parkir sampai Rp 50.000 per hari.",
        "**Belum termasuk:** tol, tiket masuk tempat wisata, over time di atas 12 jam, dan Biaya Area di luar Kota Manado.",
        "**Lepas kunci:** BBM, tol, dan parkir tanggungan penyewa; ada deposit; keterlambatan Rp 100.000 per jam.",
      ],
    },
    { type: "h2", text: "Simulasi biaya sewa (contoh nyata)" },
    {
      type: "ol",
      items: [
        "**Liburan keluarga akhir pekan** — Toyota Avanza lepas kunci, 2 hari, ambil di pool: 2 × Rp 400.000 = **Rp 800.000**.",
        "**Wisata ke Tomohon** — Toyota Avanza Full day dengan sopir, 3 hari, Area 2: 3 × Rp 700.000 + 3 × Rp 150.000 = **Rp 2.550.000**.",
        "**Rombongan VIP** — Toyota Alphard (2019–2022) Full day, 2 hari, Area 3: 2 × Rp 3.500.000 + 2 × Rp 350.000 = **Rp 7.700.000**.",
      ],
    },
    {
      type: "callout",
      text: "💡 Butuh hitungan pasti? Form booking di halaman tiap mobil menghitung otomatis harga paket, jumlah hari, dan Biaya Area sesuai tujuan Anda.",
    },
    {
      type: "cta",
      text: "Ingin penawaran harga sesuai tanggal & kebutuhan Anda? Kirim detailnya, kami balas dengan harga final yang transparan.",
      wa: "Halo Welcome Manado Transport, saya mau tanya harga sewa mobil di Manado. Boleh info tarif & ketersediaan?",
    },
    { type: "h2", text: "Tips dapat harga sewa termurah di Manado" },
    {
      type: "ol",
      items: [
        `**Sewa lebih lama, lebih hemat** — ${ringkasDiskon(dictionaries.id.booking.discountTier, ", ")} untuk paket Full day dan Lepas kunci, langsung terpotong di form booking.`,
        "**Pesan jauh hari** — hindari tarif tinggi & kehabisan unit saat musim ramai.",
        "**Pilih mobil sesuai kebutuhan** — city car seperti [Honda Brio](/mobil/honda-brio) sudah cukup untuk 2–3 orang, tak perlu MPV.",
        "**Pertimbangkan lepas kunci** bila Anda nyaman menyetir sendiri.",
        "**Tanyakan paket** untuk wisata atau dinas — sering ada harga khusus.",
        "**Bandingkan unit** lewat fitur [bandingkan mobil](/banding) sebelum memutuskan.",
      ],
    },
    {
      type: "p",
      text: "Dengan memahami struktur harga di atas, Anda bisa menyusun anggaran perjalanan di Manado dengan lebih tenang. Saat siap, cukup buka [daftar armada Welcome Manado Transport](/#armada) dan hubungi kami via WhatsApp — harga final dikonfirmasi langsung, tanpa biaya tersembunyi.",
    },
  ],
};
