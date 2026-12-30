import { metadataDaPagina, PaginaProvisoria, slugsDaSecao } from "@/modules/site/pagina";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return slugsDaSecao("/escolas");
}

export async function generateMetadata({ params }: Props) {
  return metadataDaPagina(`/escolas/${(await params).slug}`);
}

export default async function Page({ params }: Props) {
  return <PaginaProvisoria href={`/escolas/${(await params).slug}`} />;
}
