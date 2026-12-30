import { CaixaDetalhePage } from "@/modules/livraria/components/caixas";

export default async function CaixaPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <CaixaDetalhePage id={id} />;
}
