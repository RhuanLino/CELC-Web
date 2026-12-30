import type { MetadataRoute } from "next";
import { casa } from "@/modules/site/data/casa";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/livraria", "/tesouraria", "/login", "/cadastro"] },
    sitemap: `${casa.url}/sitemap.xml`,
  };
}
