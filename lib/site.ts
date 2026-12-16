// Konfigurasi terpusat situs — sumber kebenaran untuk URL & data bisnis (SEO/local SEO)
import { WA_NUMBER } from "./whatsapp";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://transport.welcomemanado.com";

/** Situs utama Welcome Manado (tour & travel). Situs ini khusus transport. */
export const MAIN_SITE_URL = "https://welcomemanado.com";

// Kontak & profil resmi — dipakai footer DAN structured data, supaya data
// yang dibaca customer dan yang dibaca Google selalu sama (NAP konsisten).
export const MAPS_URL = "https://maps.app.goo.gl/sSe6ReKHVfowT2xs9";
export const EMAIL_UTAMA = "info@welcomemanado.com";
export const SOSMED_URL = {
  instagram: "https://instagram.com/welcomemanadotours",
  facebook: "https://web.facebook.com/welcomemanadowisata/",
  tiktok: "https://www.tiktok.com/@welcomemanadotours?_r=1&_t=ZS-9650ww50qye",
} as const;

export const SITE = {
  name: "Welcome Manado Transport",
  legalName: "PT. Welcome Manado Wisata",
  /** Sama dengan alamat di footer (dictionaries.ts) & invoice ERP */
  streetAddress: "Grha Merdeka, Jl. AA. Maramis No. 17, Kairagi Dua",
  postalCode: "95254",
  url: SITE_URL,
  /** Judul default beranda — diawali kata kunci utama "sewa mobil manado" (16 Des 2026). */
  title: "Sewa Mobil Manado — Lepas Kunci & Dengan Sopir | Welcome Manado Transport",
  /** Deskripsi default untuk metadata & structured data (≤ 160 karakter, diawali kata kunci). */
  description:
    "Sewa mobil Manado lepas kunci atau dengan sopir: Brio, Avanza, Innova, Hiace, Elf, hingga Alphard. Jemput Bandara Sam Ratulangi, pesan mudah via WhatsApp.",
  city: "Manado",
  region: "Sulawesi Utara",
  regionCode: "ID-SA",
  country: "ID",
  /** Nomor WhatsApp bisnis dalam format internasional */
  whatsapp: WA_NUMBER,
  /** Untuk schema telephone (E.164) */
  telephone: `+${WA_NUMBER}`,
  /** Koordinat pusat layanan (Kota Manado) */
  geo: { lat: 1.4748, lng: 124.8421 },
  /** Area layanan untuk LocalBusiness areaServed */
  areaServed: ["Manado", "Tomohon", "Bitung", "Minahasa", "Likupang", "Airmadidi"],
  // Pakai endpoint OG dinamis bawaan Next (app/opengraph-image.tsx) — selalu valid,
  // menggantikan /og-image.jpg yang tidak ada (404) dan merusak gambar di structured data.
  ogImage: `${SITE_URL}/opengraph-image`,
} as const;

/** JSON-LD AutoRental (LocalBusiness) — dipasang sekali di layout untuk local SEO */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRental",
  "@id": `${SITE_URL}/#business`,
  name: SITE.name,
  legalName: SITE.legalName,
  description: SITE.description,
  url: SITE_URL,
  telephone: SITE.telephone,
  email: EMAIL_UTAMA,
  priceRange: "Rp 300.000 - Rp 4.000.000",
  currenciesAccepted: "IDR",
  image: SITE.ogImage,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.streetAddress,
    addressLocality: SITE.city,
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: SITE.country,
  },
  hasMap: MAPS_URL,
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE.geo.lat,
    longitude: SITE.geo.lng,
  },
  areaServed: SITE.areaServed.map((name) => ({ "@type": "City", name })),
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "08:00",
    closes: "21:00",
  },
  // Profil yang mewakili usaha yang sama. Link Google Business Profile
  // ditambahkan di sini begitu profilnya jadi.
  sameAs: [SOSMED_URL.instagram, SOSMED_URL.facebook, SOSMED_URL.tiktok],
  parentOrganization: {
    "@type": "TravelAgency",
    name: SITE.legalName,
    url: MAIN_SITE_URL,
  },
};
