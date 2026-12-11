import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds a static site in out/ (used for GitHub Pages).
// NEXT_PUBLIC_BASE_PATH sets the subfolder the site lives in, e.g. /portfoliov1.
const staticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const config: NextConfig = {
  devIndicators: false,
  ...(staticExport && {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default config;
