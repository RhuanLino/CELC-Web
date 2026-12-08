"use client";
import { useState, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { errorMessage } from "../format";
import { Modal, Notice } from "./shared";

export interface QuickCreateModalProps<T> {
  /** Título da janela, ex.: "Nova marca". */
  title: string;
  /** Rótulo do campo de nome, ex.: "Nome da marca". */
  label: string;
  description?: string;
  placeholder?: string;
  /** Valor inicial do campo (ex.: o que o usuário já tinha digitado). */
  initialValue?: string;
  minLength?: number;
  maxLength?: number;
  /** Persiste o novo registro. Erros lançados aqui aparecem dentro do modal. */
  onSubmit: (nome: string) => Promise<T>;
  /** Chamado com o registro criado; o modal não fecha sozinho, quem abre decide. */
  onCreated: (created: T) => void;
  onClose: () => void;
}

/**
 * Modal genérico para cadastrar rapidamente um registro que só tem nome
 * (marca, gênero, categoria, espírito, autor…) sem sair do formulário atual.
 *
 * É renderizado num portal em <body>: assim o <form> dele nunca fica aninhado
 * dentro do <form> de quem o abriu (HTML inválido). Como eventos do React
 * atravessam portais, o submit é interrompido aqui para não disparar o form pai.
 */
export function QuickCreateModal<T>({
  title,
  label,
  description,
  placeholder,
  initialValue = "",
  minLength = 2,
  maxLength = 120,
  onSubmit,
  onCreated,
  onClose,
}: QuickCreateModalProps<T>) {
  const [nome, setNome] = useState(initialValue);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    e.stopPropagation();
    if (busy) return;
    const value = nome.trim();
    if (value.length < minLength) {
      setError(`Informe pelo menos ${minLength} caracteres.`);
      return;
    }
    setBusy(true);
    setError("");
    try {
      onCreated(await onSubmit(value));
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  const close = () => { if (!busy) onClose(); };

  return createPortal(
    <Modal title={title} description={description} onClose={close}>
      <form onSubmit={submit} className="book-form" noValidate>
        <label>
          {label} *
          <input
            autoFocus
            name="nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            minLength={minLength}
            maxLength={maxLength}
            placeholder={placeholder}
            disabled={busy}
          />
        </label>
        {error && <Notice>{error}</Notice>}
        <div className="dialog-actions">
          <button type="button" className="book-button" onClick={close} disabled={busy}>Cancelar</button>
          <button className="book-button primary" disabled={busy}>{busy ? "Salvando…" : "Cadastrar"}</button>
        </div>
      </form>
    </Modal>,
    document.body,
  );
}
