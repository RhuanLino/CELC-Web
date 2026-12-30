"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function BotaoCopiar({ texto, rotulo }: { texto: string; rotulo: string }) {
  const [estado, setEstado] = useState<"pronto" | "copiado" | "erro">("pronto");

  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      setEstado("copiado");
    } catch {
      setEstado("erro"); // Sem permissão ou fora de HTTPS: o texto continua visível para copiar à mão.
    }
    setTimeout(() => setEstado("pronto"), 2500);
  }

  return (
    <button type="button" onClick={copiar} className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#123f59] px-6 py-3.5 font-bold text-white hover:bg-[#0b5277]">
      {estado === "copiado" ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
      <span aria-live="polite">{estado === "copiado" ? "Copiado!" : estado === "erro" ? "Selecione e copie o texto" : rotulo}</span>
    </button>
  );
}
