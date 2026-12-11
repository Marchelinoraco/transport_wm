// Chip harga di hero beranda. Dulu hanya Full day dengan sopir termurah
// ("Mulai Rp 700.000/hari"), sehingga unit lepas kunci saja (Brio & Agya,
// Rp 350.000) tidak terlihat dan pengunjung mengira harga termurah Rp 700 ribu.
import type { Car } from "./types";
import { hargaMulai } from "./paket";
import { hargaLepasKunciMulai } from "./landing";
import { fill } from "./i18n/format";

export type TeksChipHarga = { priceChipSelfDrive: string; priceChipDriver: string };

/** Baris chip: lepas kunci termurah, lalu dengan sopir termurah; baris tanpa harga dilewati. */
export function barisChipHarga(cars: Car[], teks: TeksChipHarga, format: (n: number) => string): string[] {
  const baris: [string, number | null][] = [
    [teks.priceChipSelfDrive, hargaLepasKunciMulai(cars)],
    [teks.priceChipDriver, hargaMulai(cars)],
  ];
  return baris.flatMap(([templat, harga]) => (harga === null ? [] : [fill(templat, { price: format(harga) })]));
}
