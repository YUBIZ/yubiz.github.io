import type { NextConfig } from "next";

const isProduction = process.env.NODE_ENV === "production";

// The year of the source (SOURCE_DATE_EPOCH, the commit time in the Nix build), so that the
// same source builds the same site; the current year otherwise.
const sourceDate = process.env.SOURCE_DATE_EPOCH
  ? new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000)
  : new Date();

const nextConfig: NextConfig = {
  ...(isProduction
    ? {
        output: "export" as const,
      }
    : {}),
  // GitHub Pages에서 하위 경로를 직접 새로고침할 수 있도록 index.html을 생성합니다.
  ...(isProduction
    ? {
        trailingSlash: true,
      }
    : {}),
  // A build ID from the source, so that the same source builds the same site; Next.js picks a
  // random one otherwise.
  generateBuildId: async () => process.env.NEXT_BUILD_ID ?? null,
  images: {
    unoptimized: true,
  },
  env: {
    BUILD_YEAR: String(sourceDate.getUTCFullYear()),
  },
};

export default nextConfig;
