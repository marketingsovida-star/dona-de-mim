export const SAC_ENDPOINT =
  "https://ewxxdtickxiqkjqthodq.supabase.co/functions/v1/sac";
export const MAX_ATTACHMENTS = 5;
export const MAX_ATTACHMENT_SIZE = 10 * 1024 * 1024;
export const SUPPORT_REASONS = [
  "Dúvida sobre o produto",
  "Meu pedido não chegou",
  "Meu pedido veio com erro",
  "Quero trocar ou devolver",
  "Outro assunto",
];
export const RETURN_CHANNELS = ["E-mail", "WhatsApp", "Ligação telefônica"];
const TYPES =
  /^(image\/(jpeg|png|webp|gif|heic|heif|avif)|video\/(mp4|quicktime|webm|3gpp)|application\/pdf)$/;
const FAILURE =
  "Não foi possível enviar sua mensagem. Tente novamente em instantes.";

export type SupportTicket = {
  nome: string;
  email: string;
  motivo: string;
  assunto: string;
  descricao: string;
  retorno: string;
  cpf?: string;
  telefone?: string;
};

export function validateAttachments(files: File[]) {
  if (files.length > MAX_ATTACHMENTS)
    throw new Error("Você pode anexar até 5 arquivos.");
  for (const file of files) {
    if (!file.size) throw new Error(`O arquivo ${file.name} está vazio.`);
    if (file.size > MAX_ATTACHMENT_SIZE)
      throw new Error("Cada arquivo pode ter no máximo 10 MB.");
    if (!TYPES.test(file.type))
      throw new Error(
        "Anexe fotos, vídeos ou arquivos PDF nos formatos aceitos.",
      );
  }
}

export function validateTicket(ticket: SupportTicket) {
  if (ticket.nome.trim().length < 2 || ticket.nome.trim().length > 150)
    throw new Error("Informe seu nome completo.");
  if (
    !/^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/.test(ticket.email.trim()) ||
    ticket.email.trim().length > 254
  )
    throw new Error("Informe um e-mail válido.");
  if (!SUPPORT_REASONS.includes(ticket.motivo))
    throw new Error("Selecione o motivo do contato.");
  if (
    !ticket.assunto.trim() ||
    ticket.assunto.trim().length > 200 ||
    ticket.descricao.trim().length < 5 ||
    ticket.descricao.trim().length > 5000
  )
    throw new Error("Preencha o assunto e descreva como podemos ajudar.");
  if (!RETURN_CHANNELS.includes(ticket.retorno))
    throw new Error("Escolha como prefere receber a resposta.");
  const phoneDigits = (ticket.telefone ?? "").replace(/\D/g, "");
  if (
    (ticket.retorno !== "E-mail" || phoneDigits.length) &&
    !/^[0-9]{10,11}$/.test(phoneDigits)
  )
    throw new Error(
      "Informe um telefone com DDD para receber o retorno escolhido.",
    );
  if (ticket.cpf && !/^[0-9]{11}$/.test(ticket.cpf.replace(/\D/g, "")))
    throw new Error("Confira o CPF ou deixe o campo em branco.");
}

export async function sendSupportTicket(
  ticket: SupportTicket,
  files: File[] = [],
  request: typeof fetch = fetch,
): Promise<{ protocol: string | null }> {
  validateTicket(ticket);
  validateAttachments(files);
  const body = new FormData();
  body.set("marca", "dona-de-mim");
  for (const [name, value] of Object.entries(ticket))
    body.set(name, (value ?? "").trim());
  for (const file of files) body.append("anexos", file, file.name);
  let response: Response;
  try {
    response = await request(SAC_ENDPOINT, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    throw new Error(FAILURE);
  }
  const data = (await response.json().catch(() => null)) as {
    ok?: boolean;
    erro?: unknown;
    protocolo?: unknown;
  } | null;
  if (!response.ok || data?.ok !== true)
    throw new Error(typeof data?.erro === "string" ? data.erro : FAILURE);
  return {
    protocol: typeof data.protocolo === "string" ? data.protocolo : null,
  };
}
