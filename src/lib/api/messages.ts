// Compartilhado entre servidor e navegador: não importe nada de servidor aqui.

/** Mensagem genérica quando o backend não explica o erro. */
export function statusMessage(status: number): string {
  if (status === 400) return "Dados inválidos. Revise as informações e tente novamente.";
  if (status === 401) return "Sessão inválida ou expirada.";
  if (status === 403) return "Você não tem permissão para esta operação.";
  if (status === 404) return "Registro não encontrado.";
  if (status === 409) return "A operação não é permitida no estado atual.";
  return "Não foi possível comunicar com a API.";
}
