/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export estatico: o site inteiro vira HTML no diretorio `out`, servido
  // pela CDN do Cloudflare Pages. Os formularios rodam em Pages Functions
  // (diretorio `functions`), fora do Next.
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
