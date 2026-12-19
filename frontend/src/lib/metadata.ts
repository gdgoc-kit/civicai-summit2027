import type { Metadata } from "next";

export const siteUrl = "https://summit2027.lifecore.jp";
export const siteName = "CivicAI Summit 2027";

export const baseOpenGraph = {
  siteName,
  locale: "ja_JP",
  type: "website",
} as const;

// Next.js は子の openGraph で親の openGraph を丸ごと上書きするため、ページごとに組み立てる
export function pageMetadata(
  path: string,
  meta: { title: string; description: string },
): Metadata {
  return {
    ...meta,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      title: `${meta.title} | ${siteName}`,
      description: meta.description,
      url: path,
    },
  };
}
