import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, Paperclip, X } from "lucide-react";
import {
  RETURN_CHANNELS,
  SUPPORT_REASONS,
  sendSupportTicket,
  validateAttachments,
} from "./sac-client";
import { assetUrl } from "./paths";
import { offerContents, quantities, type ProductId, type Quantity } from "./commerce";
import { products } from "./data";

const maskCpf = (value: string) =>
  value
    .replace(/\D/g, "")
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
const maskPhone = (value: string) => {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length < 3) return digits;
  const middle = digits.length > 10 ? 7 : 6;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, middle)}${digits.length > middle ? `-${digits.slice(middle)}` : ""}`;
};

export function SupportPrompt() {
  return (
    <section
      className="support-prompt wrap"
      aria-labelledby="support-prompt-title"
    >
      <div>
        <p>Atendimento Dona de Mim</p>
        <h2 id="support-prompt-title">Podemos ajudar?</h2>
        <span>Tire dúvidas sobre os produtos ou fale sobre seu pedido.</span>
      </div>
      <Link to="/sac" className="cta">
        Falar com o SAC
      </Link>
    </section>
  );
}

export function SupportPage() {
  const [params] = useSearchParams();
  const [reason, setReason] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    const product = params.get("produto"),
      count = Number(params.get("quantidade"));
    if (
      product &&
      Object.hasOwn(products, product) &&
      quantities.includes(count as Quantity)
    ) {
      const id = product as ProductId,
        contents = offerContents(id, count as Quantity);
      setReason("Dúvida sobre o produto");
      setSubject(`${products[id].name} — ${contents.label}`);
      setMessage(
        `Olá! Gostaria de consultar valores e disponibilidade para ${contents.description}.`,
      );
    }
  }, [params]);
  const [cpf, setCpf] = useState("");
  const [phone, setPhone] = useState("");
  const [channel, setChannel] = useState("E-mail");
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [protocol, setProtocol] = useState<string | null>(null);
  const confirmation = useRef<HTMLDivElement>(null);

  const addFiles = (list: FileList | null) => {
    const next = [...files, ...Array.from(list ?? [])];
    try {
      validateAttachments(next);
      setFiles(next);
      setError("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Confira os arquivos selecionados.",
      );
    }
  };
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = new FormData(event.currentTarget);
    const field = (name: string) => String(form.get(name) ?? "").trim();
    setError("");
    setSending(true);
    try {
      const result = await sendSupportTicket(
        {
          nome: field("nome"),
          email: field("email"),
          motivo: field("motivo"),
          cpf,
          telefone: phone,
          assunto: field("assunto"),
          descricao: field("descricao"),
          retorno: channel,
        },
        files,
      );
      setProtocol(result.protocol);
      setSent(true);
      requestAnimationFrame(() => {
        confirmation.current?.focus();
        confirmation.current?.scrollIntoView({
          block: "center",
          behavior: "instant",
        });
      });
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível enviar sua mensagem.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <article className="support-page section wrap">
      <header className="support-page-heading">
        <img
          src={assetUrl("/brand/simbolo-compacto.svg")}
          alt=""
          width="32"
          height="37"
        />
        <p>Atendimento Dona de Mim</p>
        <h1>Como podemos ajudar?</h1>
        <span>
          Abra um chamado e escolha como receber a resposta: e-mail, WhatsApp ou
          ligação. Conte com a equipe para esclarecer dúvidas e cuidar do seu
          pedido.
        </span>
      </header>
      <div className="support-layout">
        {sent ? (
          <div
            className="support-confirmation"
            role="status"
            tabIndex={-1}
            ref={confirmation}
          >
            <span className="confirmation-check">
              <Check size={25} />
            </span>
            <h2>Recebemos sua mensagem.</h2>
            <p>
              O chamado foi registrado. A equipe vai responder pelo canal que
              você escolheu.
            </p>
            {protocol && (
              <p className="support-protocol">
                Protocolo <strong>{protocol}</strong>
              </p>
            )}
            <Link to="/" className="cta">
              Voltar à Dona de Mim
            </Link>
            <button
              type="button"
              className="support-new-message"
              onClick={() => {
                setSent(false);
                setFiles([]);
                setCpf("");
                setPhone("");
                setChannel("E-mail");
                setProtocol(null);
                setReason("");
                setSubject("");
                setMessage("");
              }}
            >
              Enviar outra mensagem
            </button>
          </div>
        ) : (
          <form
            className="support-form"
            onSubmit={submit}
            aria-label="Abrir chamado de atendimento"
            aria-busy={sending}
          >
            <fieldset disabled={sending} className="support-fields">
              <legend>Seu contato</legend>
              <label>
                <span>
                  Nome completo <b>*</b>
                </span>
                <input
                  name="nome"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={150}
                  placeholder="Como podemos chamar você?"
                />
              </label>
              <label>
                <span>
                  E-mail <b>*</b>
                </span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  placeholder="seu@email.com"
                />
              </label>
              <label>
                <span>Telefone {channel !== "E-mail" && <b>*</b>}</span>
                <input
                  name="telefone"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(e) => setPhone(maskPhone(e.target.value))}
                  placeholder="(00) 00000-0000"
                  required={channel !== "E-mail"}
                />
              </label>
              <label>
                <span>
                  CPF <small>opcional</small>
                </span>
                <input
                  name="cpf"
                  inputMode="numeric"
                  value={cpf}
                  onChange={(e) => setCpf(maskCpf(e.target.value))}
                  placeholder="000.000.000-00"
                />
              </label>
              <label className="support-full">
                <span>
                  Motivo do contato <b>*</b>
                </span>
                <select
                  name="motivo"
                  required
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                >
                  <option value="" disabled>
                    Selecione um motivo
                  </option>
                  {SUPPORT_REASONS.map((reason) => (
                    <option key={reason}>{reason}</option>
                  ))}
                </select>
              </label>
              <label className="support-full">
                <span>
                  Assunto <b>*</b>
                </span>
                <input
                  name="assunto"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                  maxLength={200}
                  placeholder="Sobre o que você quer falar?"
                />
              </label>
              <label className="support-full">
                <span>
                  Sua mensagem <b>*</b>
                </span>
                <textarea
                  name="descricao"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  minLength={5}
                  maxLength={5000}
                  rows={5}
                  placeholder="Conte os detalhes e, se for sobre uma compra, informe o número do pedido."
                />
              </label>
              <div
                className="support-full return-options"
                role="group"
                aria-labelledby="return-label"
              >
                <p id="return-label">Como prefere receber a resposta?</p>
                <div>
                  {RETURN_CHANNELS.map((value) => (
                    <label key={value}>
                      <input
                        type="radio"
                        name="retorno"
                        value={value}
                        checked={channel === value}
                        onChange={() => setChannel(value)}
                      />
                      <span>{value}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="support-full support-attachments">
                <label className="attachment-button">
                  <Paperclip size={17} />
                  <span>Anexar fotos, vídeos ou PDFs</span>
                  <input
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,image/avif,video/mp4,video/quicktime,video/webm,video/3gpp,application/pdf"
                    aria-label="Anexar arquivos"
                    onChange={(e) => {
                      addFiles(e.target.files);
                      e.target.value = "";
                    }}
                  />
                </label>
                <p>Até 5 arquivos, com no máximo 10 MB cada.</p>
                {files.length > 0 && (
                  <ul>
                    {files.map((file, index) => (
                      <li key={`${file.name}-${index}`}>
                        <span>{file.name}</span>
                        <button
                          type="button"
                          aria-label={`Remover ${file.name}`}
                          onClick={() => {
                            setFiles(files.filter((_, i) => i !== index));
                            setError("");
                          }}
                        >
                          <X size={16} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              {error && (
                <p className="support-error support-full" role="alert">
                  {error}
                </p>
              )}
              <p className="support-data-note support-full">
                Os campos com * são obrigatórios. Seus dados serão usados para
                atender esta solicitação.
              </p>
              <button type="submit" className="cta cta--wide support-full">
                {sending ? "Enviando mensagem…" : "Enviar mensagem"}
              </button>
            </fieldset>
          </form>
        )}
      </div>
      <div className="support-shortcuts">
        <Link to="/#duvidas">Consultar perguntas frequentes</Link>
      </div>
    </article>
  );
}
