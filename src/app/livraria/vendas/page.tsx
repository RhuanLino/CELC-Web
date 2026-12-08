import { VendasPage } from "@/modules/livraria/components/vendas";

export default async function Page({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const { caixaId } = await searchParams;
  return <VendasPage caixaIdInicial={typeof caixaId === "string" ? caixaId : undefined} />;
}
