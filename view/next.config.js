/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["localhost", "img.icons8.com", "back-end-cepd.onrender.com"],
    remotePatterns : [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  reactStrictMode: true,
};

module.exports = nextConfig;
