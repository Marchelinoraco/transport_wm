import { describe, it, expect } from "vitest";
import { mobil } from "./test/mobil";
import { unitElf, kapasitasElf, judulElf, deskripsiElf } from "./elf";

// Angka contoh untuk test, bukan harga admin. Kapasitas 20 kursi sesuai info user 15 Des 2026.
const elfLong = mobil({ id: 90, name: "Isuzu Elf Long", slug: "isuzu-elf-long", type: "Mini Bus", price_rent: 1_800_000, price_transfer: 900_000, price_overtime: 150_000, price_self_drive: null, engine_cc: 2771, seats: 20 });
const elfShort = mobil({ id: 91, name: "ISUZU ELF NLR", slug: "isuzu-elf-nlr", type: "Mini Bus", price_rent: 1_600_000, price_self_drive: null, seats: 15 });
const commuter = mobil({ id: 8, name: "Toyota Hiace Commuter 14 pax", slug: "hiace-commuter", type: "Mini Bus", price_rent: 1_500_000, price_self_drive: null, engine_cc: 2500, seats: 14 });
const avanza = mobil();

describe("unitElf", () => {
  it("hanya unit Elf yang tampil, termurah di depan", () => {
    expect(unitElf([avanza, elfLong, commuter, elfShort])).toEqual([elfShort, elfLong]);
  });

  it("mengenali variasi nama Elf, tetapi tidak menangkap kata yang kebetulan memuat 'elf'", () => {
    expect(unitElf([mobil({ name: "Elf Long 19 Seat" })])).toHaveLength(1);
    expect(unitElf([mobil({ name: "Paket Self Drive" }), mobil({ name: "Delfi" })])).toEqual([]);
  });

  it("kosong bila armada tidak punya Elf", () => {
    expect(unitElf([avanza, commuter])).toEqual([]);
  });
});

describe("kapasitasElf", () => {
  it("memakai kursi terbanyak di antara unit Elf, bukan unit lain", () => {
    expect(kapasitasElf([elfLong, elfShort, mobil({ name: "Bus 30 Seat", seats: 30 })])).toBe(20);
  });

  it("null bila data kursi tidak ada atau API gagal — tidak pernah menebak", () => {
    expect(kapasitasElf([{ ...elfLong, seats: null }])).toBeNull();
    expect(kapasitasElf([])).toBeNull();
  });
});

describe("judulElf", () => {
  it("menyebut kapasitas dari data unit", () => {
    expect(judulElf([elfLong, avanza])).toBe("Sewa Elf Manado 20 Kursi dengan Sopir");
  });

  it("tanpa angka kursi bila kapasitas tidak terbaca", () => {
    expect(judulElf([])).toBe("Sewa Elf Manado dengan Sopir");
  });

  it("muat tanpa terpotong di hasil Google", () => {
    expect(judulElf([elfLong]).length).toBeLessThanOrEqual(60);
  });
});

describe("deskripsiElf", () => {
  it("menyebut harga Full day termurah dari unit Elf", () => {
    const d = deskripsiElf([elfLong, elfShort]);
    expect(d).toContain("Rp 1.600.000/hari");
    expect(d.length).toBeLessThanOrEqual(160);
  });

  it("tanpa angka bila unit Elf sedang disewa (harga mulai tidak terbaca)", () => {
    expect(deskripsiElf([{ ...elfLong, status: "disewa" }])).not.toMatch(/Rp/);
  });

  it("tidak pernah menulis Rp 0 bila harga lupa diisi", () => {
    expect(deskripsiElf([{ ...elfLong, price_rent: 0 }])).not.toMatch(/Rp/);
  });

  it("tanpa angka bila API gagal, tetap muat di hasil Google", () => {
    const d = deskripsiElf([]);
    expect(d).not.toMatch(/Rp/);
    expect(d.length).toBeLessThanOrEqual(160);
  });

  it("tidak memakai harga unit lain", () => {
    expect(deskripsiElf([avanza])).not.toContain("700.000");
  });
});
