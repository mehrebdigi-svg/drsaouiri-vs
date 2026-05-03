import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/admin/appointments",
        destination: "/admin",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
