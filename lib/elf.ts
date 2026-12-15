// Halaman /sewa-elf-manado. Search Console (3 bulan s.d. 12 Des 2026): "sewa elf
// manado" 29 tayangan di posisi ±44 padahal Elf belum ada di situs. Unit Elf
// (mitra) dikelola di admin; harga & kapasitas selalu dibaca dari data armada,
// tidak pernah ditulis di sini, supaya halaman ini tidak bisa basi.
import type { Car } from "./types";
import { hargaMulai } from "./paket";
import { rp } from "./tarif-sewa";
import { unitCocok } from "./landing";

/** Unit Elf di armada (dikenali dari nama sebagai kata utuh), termurah di depan. */
export function unitElf(cars: Car[]): Car[] {
  return unitCocok(cars, /\belf\b/i);
}

/** Kursi terbanyak di antara unit Elf; null bila tidak ada data kursi. */
export function kapasitasElf(cars: Car[]): number | null {
  const kursi = unitElf(cars)
    .map((c) => c.seats)
    .filter((n): n is number => typeof n === "number" && n > 0);
  return kursi.length ? Math.max(...kursi) : null;
}

/** Judul halaman (tanpa akhiran nama situs): menyebut kapasitas bila terbaca. */
export function judulElf(cars: Car[]): string {
  const kursi = kapasitasElf(cars);
  return kursi !== null ? `Sewa Elf Manado ${kursi} Kursi dengan Sopir` : "Sewa Elf Manado dengan Sopir";
}

/** Meta description: menyebut harga Full day termurah bila terbaca, tanpa angka bila tidak. */
export function deskripsiElf(cars: Car[]): string {
  const kursi = kapasitasElf(cars);
  const rombongan = kursi !== null ? `rombongan sampai ${kursi} orang` : "rombongan besar";
  const mulai = hargaMulai(unitElf(cars));
  return mulai !== null
    ? `Sewa Elf di Manado dengan sopir untuk ${rombongan}, mulai ${rp(mulai)}/hari (12 jam). Jemput bandara, wisata Tomohon & Likupang.`
    : `Sewa Elf di Manado dengan sopir untuk ${rombongan}: jemput bandara, wisata Tomohon, Likupang & Bitung. Pesan mudah via WhatsApp.`;
}
