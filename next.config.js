/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "api.welcomemanado.my.id" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
    ],
  },
  // Sejak 16 Des 2026 semua armada ada di beranda; tautan lama /katalog
  // (Google, iklan, situs lain) dialihkan permanen ke bagian armada.
  async redirects() {
    return [{ source: "/katalog", destination: "/#armada", permanent: true }];
  },
};

module.exports = nextConfig;
