import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

// Sejak 16 Des 2026 semua armada tampil di beranda (#armada); halaman /katalog dihapus
// dan dialihkan permanen supaya tautan lama (Google, iklan, situs lain) tetap sampai.
const AKAR = join(__dirname, "..");

function berkasSumber(dir: string): string[] {
  return readdirSync(dir).flatMap((nama) => {
    const p = join(dir, nama);
    if (statSync(p).isDirectory()) return berkasSumber(p);
    return /\.(ts|tsx)$/.test(nama) && !/\.test\.ts$/.test(nama) ? [p] : [];
  });
}

describe("halaman Katalog dihapus", () => {
  it("tidak ada lagi tautan ke /katalog di kode situs", () => {
    const masih = ["app", "components", "lib"]
      .flatMap((d) => berkasSumber(join(AKAR, d)))
      .filter((f) => /["'(]\/katalog\b/.test(readFileSync(f, "utf8")))
      .map((f) => f.slice(AKAR.length + 1));
    expect(masih).toEqual([]);
  });

  it("/katalog dialihkan permanen ke bagian armada di beranda", async () => {
    const config = (await import("../next.config.js")).default as {
      redirects: () => Promise<{ source: string; destination: string; permanent: boolean }[]>;
    };
    expect(await config.redirects()).toContainEqual({ source: "/katalog", destination: "/#armada", permanent: true });
  });
});
