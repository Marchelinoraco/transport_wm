import { describe, it, expect, vi } from "vitest";

// Bila DISKON_DURASI kosong, label promo harus hilang, bukan tampil "Promo: " kosong.
// (Halaman lain belum aman untuk daftar kosong — lihat catatan di DISKON_DURASI.)
vi.mock("./tarif-sewa", () => ({ DISKON_DURASI: [] }));

describe("teksPromo saat promo berakhir", () => {
  it("tanpa tingkat diskon hasilnya null", async () => {
    const { teksPromo } = await import("./diskon");
    expect(teksPromo("Promo: {tingkat}", "{hari} hari hemat {persen}%")).toBeNull();
  });
});
