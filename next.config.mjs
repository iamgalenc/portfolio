/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // Static export so Cloudflare Pages serves plain HTML (no Worker needed).
  output: "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;