import { z } from "zod";

/** Regras dos formulários públicos, usadas no navegador e nas rotas /api. O backend confere de novo. */

export const UFS = ["AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO"] as const;

const texto = (maximo: number) => z.string().trim().max(maximo, `Use até ${maximo} caracteres.`);
const email = z.email("Informe um e-mail válido, como nome@exemplo.com.").max(254, "Use até 254 caracteres.");

export const contatoSchema = z.object({
  nome: texto(120).min(1, "Informe seu nome."),
  email: z.string().trim().min(1, "Informe seu e-mail.").pipe(email),
  mensagem: texto(3000).min(1, "Escreva sua mensagem."),
});

export const pedidoPreceSchema = z.object({
  nome: texto(120).min(1, "Informe o nome."),
  problema: texto(3000).min(1, "Conte o motivo do pedido."),
  endereco: texto(200),
  cidade: texto(100),
  uf: z.union([z.literal(""), z.enum(UFS)]),
  email: z.string().trim().pipe(z.union([z.literal(""), email], "Informe um e-mail válido, como nome@exemplo.com.")),
  whatsapp: texto(20).refine((valor) => !valor || /^\d{10,13}$/.test(valor.replace(/[\s()+.-]/g, "")), "Informe o número com DDD."),
  consentimento: z.boolean().refine((aceito) => aceito, "Para enviar o pedido, precisamos da sua autorização."),
});

export type Contato = z.infer<typeof contatoSchema>;
export type PedidoPrece = z.infer<typeof pedidoPreceSchema>;
