import type { Car } from "./types";

/**
 * Satu baris info di kartu armada: tipe · kursi · tahun, hanya yang terisi.
 * Menggantikan baris spesifikasi berikon yang sering kosong (data transmisi/BBM belum diisi).
 */
export function barisInfo(car: Car, labelKursi: string): string {
  return [
    car.type,
    car.seats != null ? `${car.seats} ${labelKursi}` : "",
    car.year != null ? String(car.year) : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

/** Status hanya ditampilkan bila unit tidak tersedia; "tersedia" adalah keadaan normal. */
export function tampilkanStatus(car: Car): boolean {
  return car.status !== "tersedia";
}
