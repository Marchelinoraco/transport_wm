// Bagian "Semua Armada" di beranda (menggantikan halaman /katalog sejak 16 Des 2026).
// Logika urut & saring di sini supaya bisa dites tanpa merender komponen.
// Catatan data: kolom API `dengan_sopir` bernilai false untuk semua unit, jadi
// "dengan sopir" dibaca dari ada-tidaknya harga Full day.
import type { Car } from "./types";
import { hargaPaket, hargaUtama } from "./paket";

export type FilterArmada = "semua" | "sopir" | "lepas_kunci" | "rombongan";
export const FILTER_ARMADA: readonly FilterArmada[] = ["semua", "sopir", "lepas_kunci", "rombongan"];

/** Kursi minimum untuk pilihan "Rombongan" (Hiace 14, Elf 20, Bus 30). */
const KURSI_ROMBONGAN = 10;

const kapal = (c: Car) => /boat|kapal/i.test(c.type);

/** Kelompok urutan: 0 = mobil berharga, 1 = mobil tanpa harga, 2 = kapal. */
const kelompok = (c: Car) => (kapal(c) ? 2 : hargaUtama(c) ? 0 : 1);

/** Mobil berharga dari termurah (harga sama → nama), lalu mobil tanpa harga, lalu kapal. */
export function urutArmada(cars: Car[]): Car[] {
  return [...cars].sort(
    (a, b) =>
      kelompok(a) - kelompok(b) ||
      (hargaUtama(a)?.harga ?? 0) - (hargaUtama(b)?.harga ?? 0) ||
      a.name.localeCompare(b.name),
  );
}

const cocok: Record<FilterArmada, (c: Car) => boolean> = {
  semua: () => true,
  sopir: (c) => !kapal(c) && hargaPaket(c, "full_day") !== null,
  lepas_kunci: (c) => hargaPaket(c, "self_drive") !== null,
  rombongan: (c) => !kapal(c) && (c.seats ?? 0) >= KURSI_ROMBONGAN,
};

/** Unit untuk satu pilihan filter, sudah terurut. */
export function saringArmada(cars: Car[], f: FilterArmada): Car[] {
  return urutArmada(cars.filter(cocok[f]));
}

/** Chip yang ditampilkan: "semua" selalu ada, lainnya hanya bila punya unit. */
export function pilihanFilter(cars: Car[]): { filter: FilterArmada; jumlah: number }[] {
  return FILTER_ARMADA.map((filter) => ({ filter, jumlah: cars.filter(cocok[filter]).length })).filter(
    (p) => p.filter === "semua" || p.jumlah > 0,
  );
}
