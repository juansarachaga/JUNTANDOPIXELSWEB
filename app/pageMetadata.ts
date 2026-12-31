import type { Metadata } from "next";
import { siteUrl } from "./site";

const image = {
  url: "/juntando-pixels-compartir.jpg",
  width: 1200,
  height: 630,
  alt: "Juntando Pixels"
};

/** Título, descripción y vista al compartir de una página interna. */
export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `${siteUrl}${path}`,
      siteName: "Juntando Pixels",
      images: [image],
      type: "website",
      locale: "es_AR"
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
    alternates: { canonical: path },
    robots: { index: true, follow: true }
  };
}
