import { describe, it, expect } from "vitest";
import { mobil } from "./test/mobil";
import { urutArmada, saringArmada, pilihanFilter, FILTER_ARMADA } from "./armadaBeranda";

// Sesuai data produksi 16 Des 2026 (kolom dengan_sopir false untuk semua unit).
const brio = mobil({ id: 17, name: "Honda Brio", slug: "honda-brio", type: "City Car", price_rent: 0, price_transfer: null, price_overtime: null, price_self_drive: 350_000, seats: 5 });
const agya = mobil({ id: 18, name: "Toyota Agya", slug: "toyota-agya", type: "City Car", price_rent: 0, price_transfer: null, price_overtime: null, price_self_drive: 350_000, seats: 5 });
const avanza = mobil();
const hiace = mobil({ id: 8, name: "Toyota Hiace Commuter 14 pax", slug: "hiace-commuter", type: "Mini Bus", price_rent: 1_500_000, price_self_drive: null, seats: 14 });
const elf = mobil({ id: 19, name: "Isuzu Elf Long", slug: "isuzu-elf-long", type: "Mini Bus", price_rent: 1_500_000, price_self_drive: null, seats: 20 });
const bus = mobil({ id: 9, name: "Bus 30 Seat", slug: "bus-3033-seater", type: "Bus", price_rent: 2_300_000, price_self_drive: null, seats: 30 });
const kapal = mobil({ id: 13, name: "White Marlin", slug: "white-marlin", type: "Boat", price_rent: 1_850_000, price_self_drive: null, seats: null });
const tanpaHarga = mobil({ id: 99, name: "Unit Baru", slug: "unit-baru", price_rent: 0, price_transfer: null, price_self_drive: null });

const semua = [kapal, bus, tanpaHarga, elf, avanza, agya, hiace, brio];
const nama = (cars: { name: string }[]) => cars.map((c) => c.name);

describe("urutArmada", () => {
  it("termurah di depan, harga sama diurut nama, lalu unit tanpa harga, kapal paling akhir", () => {
    expect(nama(urutArmada(semua))).toEqual([
      "Honda Brio",
      "Toyota Agya",
      "Toyota Avanza",
      "Isuzu Elf Long",
      "Toyota Hiace Commuter 14 pax",
      "Bus 30 Seat",
      "Unit Baru",
      "White Marlin",
    ]);
  });

  it("tidak mengubah urutan larik asal", () => {
    const asal = [...semua];
    urutArmada(semua);
    expect(semua).toEqual(asal);
  });
});

describe("saringArmada", () => {
  it("dengan sopir = unit yang punya harga Full day, tanpa kapal", () => {
    expect(nama(saringArmada(semua, "sopir"))).toEqual(["Toyota Avanza", "Isuzu Elf Long", "Toyota Hiace Commuter 14 pax", "Bus 30 Seat"]);
  });

  it("lepas kunci = unit yang punya harga lepas kunci", () => {
    expect(nama(saringArmada(semua, "lepas_kunci"))).toEqual(["Honda Brio", "Toyota Agya", "Toyota Avanza"]);
  });

  it("rombongan = 10 kursi ke atas, tanpa kapal", () => {
    expect(nama(saringArmada(semua, "rombongan"))).toEqual(["Isuzu Elf Long", "Toyota Hiace Commuter 14 pax", "Bus 30 Seat"]);
  });

  it("semua = seluruh armada, terurut", () => {
    expect(saringArmada(semua, "semua")).toEqual(urutArmada(semua));
  });
});

describe("pilihanFilter", () => {
  it("urutan chip tetap, dengan jumlah unit tiap pilihan", () => {
    expect(pilihanFilter(semua)).toEqual([
      { filter: "semua", jumlah: 8 },
      { filter: "sopir", jumlah: 4 },
      { filter: "lepas_kunci", jumlah: 3 },
      { filter: "rombongan", jumlah: 3 },
    ]);
    expect(FILTER_ARMADA).toEqual(["semua", "sopir", "lepas_kunci", "rombongan"]);
  });

  it("chip tanpa unit disembunyikan, bukan menampilkan daftar kosong", () => {
    const avanzaSopirSaja = mobil({ price_self_drive: null });
    expect(pilihanFilter([avanzaSopirSaja]).map((p) => p.filter)).toEqual(["semua", "sopir"]);
  });

  it("API gagal: hanya 'semua' dengan jumlah 0", () => {
    expect(pilihanFilter([])).toEqual([{ filter: "semua", jumlah: 0 }]);
  });
});
