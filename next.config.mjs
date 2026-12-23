/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/schlumberger/:path*",
        destination: "https://berger.bethspibackup.workers.dev/schlumberger/:path*",
      },
       {
        source: "/fedex/:path*",
        destination: "https://fed.bethspibackup.workers.dev/fedex/:path*",
      },
    ];
  },
};

export default nextConfig;