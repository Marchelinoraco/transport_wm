// Diskon durasi sewa — tingkat, label, dan teks diturunkan dari DISKON_DURASI
// supaya form booking, pesan WhatsApp, halaman Promo, FAQ, dan artikel tidak
// pernah menyebut persen yang berbeda (teks-situs.test melarang persen tulis tangan).
import { DISKON_DURASI } from "./tarif-sewa";
import { fill } from "./i18n/format";

export type TingkatDiskon = { dari: number; sampai: number | null; persen: number };

/** Tingkat urut naik; `sampai` = sehari sebelum tingkat berikutnya, null untuk yang terakhir. */
export function tingkatDiskon(): TingkatDiskon[] {
  return DISKON_DURASI.map((d, i) => {
    const berikut = DISKON_DURASI[i + 1];
    return { dari: d.minHari, sampai: berikut ? berikut.minHari - 1 : null, persen: d.persen };
  });
}

/** Tingkat yang berlaku untuk jumlah hari ini; null bila di bawah tingkat pertama. */
export function tingkatUntuk(hari: number): TingkatDiskon | null {
  return tingkatDiskon().filter((t) => hari >= t.dari).pop() ?? null;
}

/** "4–7" (en dash) atau "8+". */
export function labelHari(t: TingkatDiskon): string {
  return t.sampai === null ? `${t.dari}+` : `${t.dari}–${t.sampai}`;
}

/** Isi templat kamus ber-placeholder {hari} dan {persen} untuk satu tingkat. */
export function teksTingkat(templat: string, t: TingkatDiskon): string {
  return fill(templat, { hari: labelHari(t), persen: t.persen });
}

/** Semua tingkat dalam satu kalimat, mis. untuk keterangan form, Promo, dan FAQ. */
export function ringkasDiskon(templat: string, pemisah: string): string {
  return tingkatDiskon().map((t) => teksTingkat(templat, t)).join(pemisah);
}

/** Jawaban FAQ dengan placeholder {tingkat} diisi ringkasan diskon; jawaban lain tidak berubah. */
export function isiFaq<T extends { q: string; a: string }>(items: readonly T[], templatTingkat: string): T[] {
  const tingkat = ringkasDiskon(templatTingkat, ", ");
  return items.map((f) => ({ ...f, a: fill(f.a, { tingkat }) }));
}

/**
 * Label promo (beranda & landing); null bila tidak ada tingkat diskon, sehingga label ini saja yang
 * hilang. Mengakhiri promo tetap butuh sapu teks — lihat catatan di DISKON_DURASI.
 */
export function teksPromo(templatPromo: string, templatTingkat: string): string | null {
  if (tingkatDiskon().length === 0) return null;
  return fill(templatPromo, { tingkat: ringkasDiskon(templatTingkat, " · ") });
}
