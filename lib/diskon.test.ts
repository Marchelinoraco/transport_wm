import { describe, it, expect } from "vitest";
import { isiFaq, labelHari, ringkasDiskon, teksPromo, tingkatDiskon, tingkatUntuk } from "./diskon";
import { dictionaries, locales } from "./i18n/dictionaries";

describe("tingkat diskon durasi", () => {
  it("diturunkan dari DISKON_DURASI: 4–7 hari dan 8 hari ke atas", () => {
    expect(tingkatDiskon()).toEqual([
      { dari: 4, sampai: 7, persen: 5 },
      { dari: 8, sampai: null, persen: 10 },
    ]);
  });

  it("batas tepat: 3 hari tanpa diskon, 4 dan 7 hari 5, 8 dan 365 hari 10", () => {
    expect(tingkatUntuk(1)).toBeNull();
    expect(tingkatUntuk(3)).toBeNull();
    expect(tingkatUntuk(4)?.persen).toBe(5);
    expect(tingkatUntuk(7)?.persen).toBe(5);
    expect(tingkatUntuk(8)?.persen).toBe(10);
    expect(tingkatUntuk(365)?.persen).toBe(10);
  });

  it("label hari memakai en dash untuk rentang dan + untuk tingkat terbuka", () => {
    const [a, b] = tingkatDiskon();
    expect(labelHari(a)).toBe("4–7");
    expect(labelHari(b)).toBe("8+");
  });

  it("ringkasan semua tingkat dari templat kamus", () => {
    expect(ringkasDiskon("{hari} hari hemat {persen}%", " · ")).toBe("4–7 hari hemat 5% · 8+ hari hemat 10%");
  });
});

describe("FAQ diskon", () => {
  it("jawaban bahasa Indonesia memuat semua tingkat dari konstanta", () => {
    const faq = isiFaq(dictionaries.id.faq.items, dictionaries.id.booking.discountTier);
    expect(faq.some((f) => f.a.includes("4–7 hari hemat 5%, 8+ hari hemat 10%"))).toBe(true);
  });

  it.each(locales)("%s: tidak ada placeholder tersisa dan tak ada lagi 'harga khusus mingguan'", (l) => {
    const faq = isiFaq(dictionaries[l].faq.items, dictionaries[l].booking.discountTier);
    for (const f of faq) expect(f.a).not.toContain("{");
    expect(JSON.stringify(dictionaries.id.faq.items)).not.toMatch(/mingguan|bulanan/);
  });
});

describe("teksPromo (label promo beranda & landing)", () => {
  it("bahasa Indonesia: semua tingkat dari konstanta", () => {
    expect(teksPromo(dictionaries.id.paket.promoChip, dictionaries.id.booking.discountTier)).toBe(
      "Promo: 4–7 hari hemat 5% · 8+ hari hemat 10%",
    );
  });

  it("bahasa Inggris tanpa titik dua ganda", () => {
    expect(teksPromo(dictionaries.en.paket.promoChip, dictionaries.en.booking.discountTier)).toBe(
      "Promo: 4–7 days, save 5% · 8+ days, save 10%",
    );
  });
});
