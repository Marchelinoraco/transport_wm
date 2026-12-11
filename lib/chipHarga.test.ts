import { describe, it, expect } from "vitest";
import { barisChipHarga } from "./chipHarga";
import { mobil } from "./test/mobil";
import { formatRupiah } from "./whatsapp";

const teks = {
  priceChipSelfDrive: "Lepas kunci mulai {price}/hari",
  priceChipDriver: "Dengan sopir mulai {price}/hari",
};

const brio = mobil({ name: "Honda Brio", price_rent: 0, price_transfer: null, price_overtime: null, price_self_drive: 350_000 });
const avanza = mobil();
const alphard = mobil({ name: "Toyota Alphard", price_rent: 3_500_000, price_self_drive: null });

describe("barisChipHarga", () => {
  it("lepas kunci termurah lalu dengan sopir termurah — unit lepas kunci saja (Brio) ikut dihitung", () => {
    expect(barisChipHarga([alphard, avanza, brio], teks, formatRupiah)).toEqual([
      "Lepas kunci mulai Rp 350.000/hari",
      "Dengan sopir mulai Rp 700.000/hari",
    ]);
  });

  it("unit yang sedang disewa tidak dihitung", () => {
    const brioDisewa = { ...brio, status: "disewa" as const };
    expect(barisChipHarga([brioDisewa, avanza], teks, formatRupiah)).toEqual([
      "Lepas kunci mulai Rp 400.000/hari",
      "Dengan sopir mulai Rp 700.000/hari",
    ]);
  });

  it("tanpa unit lepas kunci hanya baris dengan sopir", () => {
    expect(barisChipHarga([alphard], teks, formatRupiah)).toEqual(["Dengan sopir mulai Rp 3.500.000/hari"]);
  });

  it("tanpa harga sama sekali tidak ada baris (chip disembunyikan), bukan 'Rp 0'", () => {
    expect(barisChipHarga([], teks, formatRupiah)).toEqual([]);
    expect(barisChipHarga([mobil({ price_rent: 0, price_self_drive: null })], teks, formatRupiah)).toEqual([]);
  });
});
