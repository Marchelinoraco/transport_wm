import { describe, it, expect } from "vitest";
import { mobil } from "./test/mobil";
import { barisInfo, tampilkanStatus } from "./kartuArmada";

describe("barisInfo", () => {
  it("menggabungkan tipe, kursi, dan tahun yang terisi", () => {
    const elf = mobil({ name: "Isuzu Elf Long", type: "Mini Bus", seats: 20, year: 2025 });
    expect(barisInfo(elf, "kursi")).toBe("Mini Bus · 20 kursi · 2025");
  });

  it("melewati kursi & tahun yang kosong", () => {
    const avanza = mobil({ type: "Mini MPV", seats: null, year: null });
    expect(barisInfo(avanza, "kursi")).toBe("Mini MPV");
  });

  it("kosong bila tipe, kursi, dan tahun semuanya kosong", () => {
    expect(barisInfo(mobil({ type: "", seats: null, year: null }), "kursi")).toBe("");
  });

  it("tidak memuat jumlah foto", () => {
    const marlin = mobil({ type: "Boat", seats: null, year: null, images: ["a", "b", "c", "d", "e"] });
    expect(barisInfo(marlin, "kursi")).not.toMatch(/foto|5/);
  });
});

describe("tampilkanStatus", () => {
  it("menyembunyikan status tersedia", () => {
    expect(tampilkanStatus(mobil({ status: "tersedia" }))).toBe(false);
  });

  it("menampilkan status disewa", () => {
    expect(tampilkanStatus(mobil({ status: "disewa" }))).toBe(true);
  });
});
