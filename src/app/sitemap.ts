import type { MetadataRoute } from "next";
import { base, services } from "./services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: base + "/" }, ...services.map(s => ({ url: base + "/" + s.slug + "/" }))];
}
