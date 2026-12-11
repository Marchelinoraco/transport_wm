import Link from "next/link";
import { ArrowRight, BadgePercent } from "lucide-react";

/** Label promo diskon durasi (hero beranda & landing) — menaut ke /promo. Teks dari teksPromo(). */
export default function PromoDiskonChip({ teks }: { teks: string }) {
  return (
    <Link
      href="/promo"
      className="group inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-4 py-2 text-left text-xs font-black text-white shadow-lg shadow-emerald-900/20 transition hover:-translate-y-0.5 hover:bg-emerald-700 md:rounded-full"
    >
      <BadgePercent className="h-4 w-4 shrink-0" />
      <span>{teks}</span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0 transition group-hover:translate-x-0.5" />
    </Link>
  );
}
