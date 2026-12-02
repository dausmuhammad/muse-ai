// Saat GITHUB_PAGES=true (dipakai GitHub Actions), build menjadi ekspor
// statis di folder out/ dengan basePath sesuai nama repo, supaya bisa
// disajikan GitHub Pages di https://dausmuhammad.github.io/muse-ai/
// Build lokal dan produksi biasa tidak berubah.
const isPages = process.env.GITHUB_PAGES === "true";

/** @type {import('next').NextConfig} */
const nextConfig = isPages
  ? {
      output: "export",
      basePath: "/muse-ai",
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
