import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,

  images: {
    /*
     * Next only serves a `quality` that is on this list — anything else is
     * silently coerced to the nearest allowed value. The hero asks for
     * quality={90} and was quietly being served at 75, which is exactly the
     * kind of thing nobody notices until the full-bleed art looks soft.
     * 75 stays for the small grid thumbnails, which do not need the bytes.
     */
    qualities: [75, 90],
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