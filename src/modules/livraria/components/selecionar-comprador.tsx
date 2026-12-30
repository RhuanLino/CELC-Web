"use client";
import { useId } from "react";
import { UserRound } from "lucide-react";

/**
 * Escolha do comprador de uma venda a prazo.
 *
 * PENDENTE: a API ainda não tem endpoint para listar usuários, então por enquanto
 * o operador informa o ID do comprador. Quando o endpoint existir, troque o
 * conteúdo deste componente por uma busca: a interface (`value` = ID em texto,
 * `onChange`) pode continuar a mesma, e quem o usa não precisa mudar.
 */
export function SelecionarComprador({ value, onChange, required = false, disabled = false }: {
  value: string;
  onChange: (compradorId: string) => void;
  required?: boolean;
  disabled?: boolean;
}) {
  const id = useId();
  const invalid = value !== "" && !/^[1-9]\d*$/.test(value);
  return <div className="summary-label">
    <label htmlFor={id} className="pdv-field-label"><UserRound size={15} /> Comprador {required ? "*" : "(opcional)"}</label>
    <input
      id={id}
      inputMode="numeric"
      pattern="[1-9][0-9]*"
      placeholder="ID do usuário comprador"
      value={value}
      onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
      required={required}
      disabled={disabled}
      aria-invalid={invalid || undefined}
    />
    <small className="pdv-hint">{required ? "Obrigatório para venda a prazo. " : ""}Informe o ID do usuário; a busca por nome virá com o endpoint de usuários.</small>
  </div>;
}

/** ID numérico válido do comprador, ou `undefined`. */
export const compradorIdValido = (value: string) => (/^[1-9]\d*$/.test(value) ? Number(value) : undefined);
