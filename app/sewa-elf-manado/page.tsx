import type { Metadata } from "next";
import { getCars } from "@/lib/api";
import LandingTemplate from "@/components/LandingTemplate";
import { unitElf, kapasitasElf, judulElf, deskripsiElf } from "@/lib/elf";
import { paragrafBiayaArea, paragrafPaketDenganSopir } from "@/lib/landing";

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const cars = await getCars().catch(() => []);
  const title = judulElf(cars);
  const description = deskripsiElf(cars);
  return {
    title,
    description,
    keywords: ["sewa elf manado", "rental elf manado", "harga sewa elf manado", "sewa elf long manado", "sewa elf dengan sopir manado"],
    alternates: { canonical: "/sewa-elf-manado" },
    openGraph: {
      title: `${title} | Welcome Manado Transport`,
      description,
      url: "/sewa-elf-manado",
      type: "website",
    },
  };
}

export default async function Page() {
  const cars = await getCars().catch(() => []);
  const kursi = kapasitasElf(cars);
  const sampai = kursi !== null ? `sampai ${kursi} orang` : "lebih dari 14 orang";

  return (
    <LandingTemplate
      eyebrow="Elf dengan Sopir untuk Rombongan"
      title="Sewa Elf Manado untuk Rombongan Besar"
      intro={`Pergi rombongan besar di Manado — keluarga besar, kantor, gereja, atau peserta acara? Welcome Manado Transport menyewakan Elf untuk rombongan ${sampai}, selalu dengan sopir. Pas untuk rombongan yang terlalu besar untuk satu Hiace: cukup satu kendaraan dan satu sopir, semua berangkat bersama — termasuk antar-jemput rombongan di Bandara Sam Ratulangi.`}
      highlights={[
        `Kapasitas ${sampai}`,
        "Sudah termasuk sopir",
        "Antar-jemput Bandara Sam Ratulangi",
        "Full day 12 jam atau Transfer",
      ]}
      carsHeading="Pilihan Elf di Manado"
      cars={unitElf(cars)}
      waMessage="Halo Welcome Manado Transport, saya ingin sewa Elf di Manado untuk rombongan. Boleh info ketersediaan & harga?"
      path="/sewa-elf-manado"
      breadcrumbName="Sewa Elf Manado"
      sections={[
        {
          heading: "Elf cocok untuk rombongan seperti apa?",
          body: `Elf adalah minibus untuk rombongan ${sampai}. Pilihan paling pas bila rombongan Anda terlalu besar untuk satu Hiace (14 kursi) tetapi belum perlu bus: **keluarga besar** yang berlibur bersama, **rombongan kantor** atau gereja, **peserta acara** dan pernikahan, hingga tamu yang perlu dijemput bersamaan di bandara. Satu kendaraan berarti satu sopir dan satu jadwal — lebih mudah diatur dan biasanya lebih hemat daripada dua mobil.`,
        },
        {
          heading: "Apa saja yang termasuk dalam sewa Elf?",
          body: paragrafPaketDenganSopir("Elf"),
        },
        {
          heading: "Biaya untuk tujuan di luar Kota Manado",
          body: paragrafBiayaArea(),
        },
        {
          heading: "Tujuan rombongan dari Manado",
          body: "Elf cocok untuk wisata sehari ke Tomohon dan Danau Tondano, perjalanan ke pantai-pantai di Likupang, kunjungan kerja ke Bitung, hingga city tour di dalam Kota Manado. Rombongan yang baru mendarat bisa langsung dijemput di bandara — baca juga [panduan sewa mobil dari Bandara Sam Ratulangi](/blog/sewa-mobil-bandara-sam-ratulangi).",
        },
        {
          heading: "Hiace, Elf, atau Bus?",
          body: `Untuk rombongan sampai 14 orang, [sewa Hiace Manado](/sewa-hiace-manado) sudah cukup. Rombongan ${sampai} paling pas dengan Elf. Untuk rombongan sampai 30 orang, pilih [Bus 30 Seat](/mobil/bus-3033-seater). Bandingkan harga semua unit di [daftar harga sewa mobil Manado 2026](/blog/harga-sewa-mobil-manado-2026).`,
        },
      ]}
    />
  );
}
