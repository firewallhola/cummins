/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      
      {
        source: "/schlumberger/:path*",
        destination: "https://berger-7hn7.onrender.com:path*",
      },
    ];
  },
};

export default nextConfig;