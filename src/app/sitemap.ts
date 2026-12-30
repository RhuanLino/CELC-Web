import type { MetadataRoute } from "next";
import { casa } from "@/modules/site/data/casa";
import { listarNoticias } from "@/modules/site/data/noticias";
import { paginas } from "@/modules/site/data/paginas";

export default function sitemap(): MetadataRoute.Sitemap {
  const prontas = paginas.filter((pagina) => pagina.pronta).map((pagina) => pagina.href);
  const noticias = listarNoticias().map(({ slug }) => `/noticias/${slug}`);
  return ["/", ...prontas, ...noticias].map((href) => ({ url: new URL(href, casa.url).href }));
}
