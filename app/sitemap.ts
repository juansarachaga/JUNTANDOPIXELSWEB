import type { MetadataRoute } from "next";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/proyectos", "/consulta"].map((path) => ({
    url: `${siteUrl}${path}`
  }));
}
