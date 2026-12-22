/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/schlumberger/:path*",
        destination: "https://berger.bethspibackup.workers.dev/schlumberger/:path*",
      },
    ];
  },
};

export default nextConfig;