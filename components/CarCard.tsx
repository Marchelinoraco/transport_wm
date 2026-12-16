"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, KeyRound, Check, GitCompareArrows } from "lucide-react";
import { Car } from "@/lib/types";
import { formatRupiah } from "@/lib/whatsapp";
import { useLang } from "@/lib/i18n/LanguageProvider";
import { useCompare } from "./CompareProvider";
import { hargaPaket, hargaUtama } from "@/lib/paket";
import { barisInfo, tampilkanStatus } from "@/lib/kartuArmada";

const badgeColor: Record<string, string> = {
  POPULER: "bg-red-600 text-white",
  BARU:    "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900",
  PROMO:   "bg-amber-500 text-white",
};

export default function CarCard({
  car,
  sizes = "(max-width:768px) 100vw, 33vw",
}: {
  car: Car;
  /** Atribut `sizes` foto; sesuaikan dengan jumlah kolom grid pemakainya. */
  sizes?: string;
}) {
  const { has, toggle, full } = useCompare();
  const { dict } = useLang();
  const utama = hargaUtama(car);
  const selected = has(car.id);
  const info = barisInfo(car, dict.car.seats);

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-slate-100 bg-white shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-red-900/10 dark:border-slate-800 dark:bg-slate-900">

      {/* Tombol banding */}
      <button
        onClick={() => toggle(car)}
        disabled={!selected && full}
        title={dict.footer.compare}
        className={`absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full transition ${
          selected
            ? "bg-red-600 text-white shadow-lg shadow-red-600/30"
            : "bg-white/90 text-slate-500 shadow backdrop-blur-sm hover:bg-white hover:text-slate-700 disabled:opacity-40 dark:bg-slate-900/80 dark:text-slate-400"
        }`}
      >
        {selected ? <Check className="h-4 w-4" /> : <GitCompareArrows className="h-4 w-4" />}
      </button>

      <Link href={`/mobil/${car.slug}`} className="flex flex-1 flex-col">
        {/* ── Gambar ── */}
        {/* Foto armada diseragamkan: studio putih 16:10, mobil di garis lantai yang sama,
            lencana Welcome Manado tertanam di pojok kanan bawah — jadi bagian bawah foto
            dibiarkan bersih dan zoom saat hover kecil agar lencana tidak terpotong. */}
        <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-100 bg-white dark:border-slate-800">
          {car.images[0] ? (
            <>
              <Image
                src={car.images[0]}
                alt={car.year ? `${car.name} ${car.year}` : car.name}
                fill
                sizes={sizes}
                className="origin-bottom object-contain transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <span aria-hidden className="kilau kilau-hover absolute inset-0 overflow-hidden" />
            </>
          ) : (
            <div className="flex h-full items-center justify-center bg-slate-100 text-sm text-slate-400 dark:bg-slate-800">
              {dict.compare.noPhoto}
            </div>
          )}

          {/* Badge kiri atas */}
          <div className="absolute left-3 top-3 flex gap-1.5">
            {car.badge && (
              <span className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-widest ${badgeColor[car.badge]}`}>
                {car.badge}
              </span>
            )}
            {hargaPaket(car, "self_drive") !== null && (
              <span className="flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-slate-700 shadow-sm backdrop-blur-sm dark:bg-slate-900/80 dark:text-slate-200">
                <KeyRound className="h-3 w-3 text-red-600" /> {dict.paket.self_drive}
              </span>
            )}
          </div>
          {/* Status hanya bila unit tidak tersedia; kiri bawah (lencana WM ada di kanan bawah). */}
          {tampilkanStatus(car) && (
            <span className="absolute bottom-3 left-3 rounded-full bg-amber-500 px-2.5 py-1 text-[10px] font-black uppercase tracking-widest text-white shadow-sm">
              {dict.car.rented}
            </span>
          )}
        </div>

        {/* ── Info ── padat supaya foto dominan (±50% tinggi kartu di 4 kolom).
            Nama tetap 2 baris & info 1 baris → nama, info, dan harga sejajar antarkartu sebaris. */}
        <div className="flex flex-1 flex-col p-4">
          <h3
            title={car.name}
            className="line-clamp-2 min-h-10 text-base font-black leading-5 tracking-tight text-slate-900 dark:text-white"
          >
            {car.name}
          </h3>
          <p className="mt-1 h-4 truncate text-[10px] font-black uppercase leading-4 tracking-widest text-slate-400">
            {info}
          </p>

          {/* ── Harga (pill merah) + tombol panah ── didorong ke dasar kartu */}
          <div className="mt-auto pt-3">
            <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
              {utama ? (
                <span className="whitespace-nowrap rounded-xl bg-red-600 px-3 py-1.5 text-sm font-black text-white shadow-lg shadow-red-600/20 transition-transform duration-300 group-hover:scale-105">
                  {formatRupiah(utama.harga)}
                  <span className="ml-0.5 text-[10px] font-bold opacity-80">{dict.paket.perDay}</span>
                </span>
              ) : (
                <span className="whitespace-nowrap rounded-xl bg-slate-100 px-3 py-1.5 text-sm font-black text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                  {dict.paket.askPrice}
                </span>
              )}
              <span
                aria-hidden
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500 transition group-hover:bg-red-600 group-hover:text-white dark:bg-slate-800 dark:text-slate-300"
              >
                <ArrowRight className="h-4 w-4" />
              </span>
              <span className="sr-only">{dict.car.detail}</span>
            </div>
            {utama && (
              <p className="mt-1 truncate text-[11px] font-medium text-slate-400">
                {utama.paket === "full_day" ? dict.paket.full_dayNote : `${dict.paket.self_drive} · ${dict.paket.self_driveNote}`}
              </p>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
