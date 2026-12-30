import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // Shows the palette switcher everywhere except the live site.
    NEXT_PUBLIC_SHOW_PALETTES:
      process.env.VERCEL_ENV === "production" ? "" : "true",
  },
};

export default nextConfig;
