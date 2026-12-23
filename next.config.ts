import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "jjzfhgtrhijcqlfinxeg.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },

  /*
   * CO₂ Pistols moved under the new CO₂ group when the Shooting tree was
   * deepened, so its old URL is redirected rather than left to 404. Nothing
   * else moved — the rest of the new categories were additive.
   */
  async redirects() {
    return [
      {
        source: "/store/shooting/air-pistols/co2-pistols",
        destination: "/store/shooting/co2/co2-pistols",
        permanent: true,
      },
      /* Pepper Spray and Expandable Batons moved from EDC to Self-Defence,
         where a defence item belongs. Old URLs redirect rather than 404. */
      {
        source: "/store/edc/pepper-spray",
        destination: "/store/self-defence/pepper-spray",
        permanent: true,
      },
      {
        source: "/store/edc/expandable-batons",
        destination: "/store/self-defence/expandable-batons",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;