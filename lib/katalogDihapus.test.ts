import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { dictionaries, locales } from "./i18n/dictionaries";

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

/** Buang komentar supaya catatan sejarah ("pengganti halaman /katalog") tidak dihitung. */
const tanpaKomentar = (kode: string) => kode.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");

describe("halaman Katalog dihapus", () => {
  it("tidak ada lagi tautan ke /katalog di kode situs", () => {
    const masih = ["app", "components", "lib"]
      .flatMap((d) => berkasSumber(join(AKAR, d)))
      .filter((f) => /\/katalog\b/.test(tanpaKomentar(readFileSync(f, "utf8"))))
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

// Kata "katalog" per bahasa di teks yang menyuruh pengunjung memilih mobil.
const KATA_KATALOG = { id: /katalog/i, en: /catalog/i, zh: /目录/, ko: /목록/ } as const;

describe("teks tidak lagi menyuruh memilih dari katalog", () => {
  it.each(locales)("%s: FAQ (juga JSON-LD) & halaman Banding", (l) => {
    const d = dictionaries[l];
    expect(JSON.stringify(d.faq) + d.compare.emptyDesc).not.toMatch(KATA_KATALOG[l]);
  });
});
