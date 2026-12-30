"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheck, LoaderCircle, Send } from "lucide-react";
import { casa } from "../data/casa";
import { contatoSchema, pedidoPreceSchema, UFS, type Contato, type PedidoPrece } from "../formularios";

const campoClass = "w-full rounded-xl border border-[#8a9aa0] bg-white px-4 py-3 text-base text-[#173f59] outline-none focus:border-[#0b5277] focus:ring-4 focus:ring-[#0b5277]/15 aria-invalid:border-[#b3261e]";
const linkClass = "font-semibold text-[#0b5277] underline";

type PropsDoCampo = UseFormRegisterReturn & { id: string; "aria-invalid": boolean; "aria-describedby"?: string };

/** `campo` é registrado aqui em cima, e não em `children`, para o foco ir ao primeiro erro na ordem da tela. */
function Campo({ campo, rotulo, opcional, ajuda, erro, largo, children }: { campo: UseFormRegisterReturn; rotulo: string; opcional?: boolean; ajuda?: string; erro?: string; largo?: boolean; children: (props: PropsDoCampo) => ReactNode }) {
  const id = useId();
  const descricao = [ajuda && `${id}-ajuda`, erro && `${id}-erro`].filter(Boolean).join(" ");
  return (
    <div className={largo ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="mb-2 block font-semibold text-[#173f59]">{rotulo}{opcional && <span className="font-normal text-[#58717d]"> (opcional)</span>}</label>
      {children({ ...campo, id, "aria-invalid": Boolean(erro), "aria-describedby": descricao || undefined })}
      {ajuda && <p id={`${id}-ajuda`} className="mt-2 text-sm leading-6 text-[#58717d]">{ajuda}</p>}
      {erro && <p id={`${id}-erro`} className="mt-2 text-sm font-semibold text-[#b3261e]">{erro}</p>}
    </div>
  );
}

function useEnvio(url: string) {
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");

  async function enviar(dados: Contato | PedidoPrece) {
    setErro("");
    try {
      const response = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(dados) });
      if (response.ok) return setEnviado(true);
      const { message } = (await response.json().catch(() => ({}))) as { message?: string };
      setErro(message ?? "Não foi possível enviar agora.");
    } catch {
      setErro("Falha de conexão.");
    }
  }

  return { enviado, erro, enviar };
}

function Enviado({ titulo, children }: { titulo: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="rounded-[2rem] bg-white p-8 text-center outline-none sm:p-12">
      <CircleCheck className="mx-auto size-12 text-[#2f7d5b]" aria-hidden="true" />
      <h3 className="mt-5 font-serif text-2xl text-[#173f59]">{titulo}</h3>
      <p className="mx-auto mt-3 max-w-lg leading-7 text-[#456372]">{children}</p>
    </div>
  );
}

function Rodape({ enviando, erro, texto }: { enviando: boolean; erro: string; texto: string }) {
  return (
    <div className="sm:col-span-2">
      <div role="alert">
        {erro && <p className="mb-5 rounded-xl bg-[#fbe9e7] p-4 leading-7 text-[#8c1d18]">{erro} Se preferir, fale com a gente pelo <a href={casa.whatsapp.link} className="font-bold underline">WhatsApp {casa.whatsapp.numero}</a>.</p>}
      </div>
      <button type="submit" disabled={enviando} className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123f59] px-7 py-3.5 font-bold text-white hover:bg-[#0b5277] disabled:opacity-60">
        {enviando ? <LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
        {enviando ? "Enviando…" : texto}
      </button>
    </div>
  );
}

const formClass = "grid gap-6 rounded-[2rem] border border-[#e5ddc9] bg-[#fdfcf8] p-6 sm:grid-cols-2 sm:p-10";

export function FormularioContato() {
  const { enviado, erro, enviar } = useEnvio("/api/contatos");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Contato>({
    resolver: zodResolver(contatoSchema),
    defaultValues: { nome: "", email: "", mensagem: "" },
  });

  if (enviado) return <Enviado titulo="Mensagem enviada">Obrigado pelo contato. A resposta vai para o e-mail que você informou.</Enviado>;

  return (
    <form method="post" noValidate onSubmit={handleSubmit(enviar)} className={formClass}>
      <Campo campo={register("nome")} rotulo="Nome" erro={errors.nome?.message}>{(props) => <input {...props} autoComplete="name" required className={campoClass} />}</Campo>
      <Campo campo={register("email")} rotulo="E-mail" erro={errors.email?.message}>{(props) => <input {...props} type="email" autoComplete="email" required className={campoClass} />}</Campo>
      <Campo campo={register("mensagem")} rotulo="Mensagem" largo erro={errors.mensagem?.message}>{(props) => <textarea {...props} rows={6} required className={campoClass} />}</Campo>
      <p className="text-sm leading-6 text-[#58717d] sm:col-span-2">Usamos seus dados só para responder a esta mensagem. Veja a <Link href="/privacidade" className={linkClass}>política de privacidade</Link>.</p>
      <Rodape enviando={isSubmitting} erro={erro} texto="Enviar mensagem" />
    </form>
  );
}

export function FormularioPreces() {
  const { enviado, erro, enviar } = useEnvio("/api/pedidos-prece");
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<PedidoPrece>({
    resolver: zodResolver(pedidoPreceSchema),
    defaultValues: { nome: "", problema: "", endereco: "", cidade: "", uf: "", email: "", whatsapp: "", consentimento: false },
  });

  if (enviado) return <Enviado titulo="Pedido enviado">Seu pedido de preces chegou à nossa equipe. Que a paz esteja com você.</Enviado>;

  return (
    <form method="post" noValidate onSubmit={handleSubmit(enviar)} className={formClass}>
      <Campo campo={register("nome")} rotulo="Nome" largo ajuda="De quem vai receber as preces." erro={errors.nome?.message}>{(props) => <input {...props} autoComplete="name" required className={campoClass} />}</Campo>
      <Campo campo={register("problema")} rotulo="Motivo do pedido" largo ajuda="Escreva só o que achar necessário." erro={errors.problema?.message}>{(props) => <textarea {...props} rows={5} required className={campoClass} />}</Campo>
      <Campo campo={register("endereco")} rotulo="Endereço" opcional largo ajuda="Usado nas preces e irradiações direcionadas ao lar ou ao trabalho." erro={errors.endereco?.message}>{(props) => <input {...props} autoComplete="street-address" className={campoClass} />}</Campo>
      <Campo campo={register("cidade")} rotulo="Cidade" opcional erro={errors.cidade?.message}>{(props) => <input {...props} autoComplete="address-level2" className={campoClass} />}</Campo>
      <Campo campo={register("uf")} rotulo="Estado" opcional erro={errors.uf?.message}>{(props) => (
        <select {...props} autoComplete="address-level1" className={campoClass}>
          <option value="">Selecione</option>
          {UFS.map((uf) => <option key={uf}>{uf}</option>)}
        </select>
      )}</Campo>
      <Campo campo={register("email")} rotulo="E-mail" opcional erro={errors.email?.message}>{(props) => <input {...props} type="email" autoComplete="email" className={campoClass} />}</Campo>
      <Campo campo={register("whatsapp")} rotulo="WhatsApp" opcional erro={errors.whatsapp?.message}>{(props) => <input {...props} type="tel" autoComplete="tel" placeholder="(61) 90000-0000" className={campoClass} />}</Campo>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 rounded-xl bg-[#fdf0c8] p-4 leading-7 text-[#173f59]">
          <input {...register("consentimento")} type="checkbox" required aria-invalid={Boolean(errors.consentimento)} aria-describedby={errors.consentimento && "consentimento-erro"} className="mt-1.5 size-5 shrink-0 accent-[#123f59]" />
          <span>Autorizo a C.E.L.C a usar os dados deste formulário, que podem revelar saúde e crença religiosa, somente para o trabalho de preces. Se o pedido for para outra pessoa, tenho a concordância dela ou sou responsável por ela. Posso cancelar esta autorização quando quiser. Veja a <Link href="/privacidade" className={linkClass}>política de privacidade</Link>.</span>
        </label>
        {errors.consentimento && <p id="consentimento-erro" className="mt-2 text-sm font-semibold text-[#b3261e]">{errors.consentimento.message}</p>}
      </div>
      <Rodape enviando={isSubmitting} erro={erro} texto="Enviar pedido" />
    </form>
  );
}
