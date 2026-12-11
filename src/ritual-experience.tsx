import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, HeartHandshake, Headphones, Plus, X } from "lucide-react";
import { assetUrl } from "./paths";

const careItems = [
  {
    title: "Você conhece a fórmula",
    text: "Consulte os ingredientes e as concentrações de cada produto.",
    Icon: Eye,
  },
  {
    title: "Você escolhe o cuidado",
    text: "Balance, Hydra e Fresh: você escolhe os produtos para a sua rotina.",
    Icon: HeartHandshake,
  },
  {
    title: "A gente conversa",
    text: "Um canal da marca para dúvidas sobre produtos e pedidos.",
    Icon: Headphones,
  },
];
export function RitualCare() {
  return (
    <section className="ritual-care" aria-labelledby="ritual-care-title">
      <div className="ritual-care-inner">
        <div className="ritual-care-heading">
          <img
            src={assetUrl("/brand/symbol.svg")}
            width="58"
            height="66"
            alt=""
          />
          <h2 id="ritual-care-title">De corpo inteiro.</h2>
          <p>O cuidado íntimo faz parte do seu dia.</p>
        </div>
        <ul>
          {careItems.map(({ title, text, Icon }) => (
            <li key={title}>
              <span className="ritual-care-icon">
                <Icon size={23} strokeWidth={1.4} />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const questions = [
  [
    "Qual a diferença entre Balance, Hydra e Fresh?",
    "Balance é a espuma de limpeza íntima de 150 ml. Hydra é o gel hidratante íntimo de 120 g. Fresh é o desodorante íntimo em roll-on de 70 ml. Cada produto tem sua função e seu modo de uso.",
  ],
  [
    "O que vem no Kit Balance + Hydra?",
    "Cada kit reúne 1 Balance de 150 ml e 1 Hydra de 120 g. As opções de 3 e 5 kits contêm, respectivamente, 3 e 5 frascos de cada produto.",
  ],
  [
    "Como usar os produtos?",
    "Cada produto tem sua orientação de uso. Na página de Balance, Hydra ou Fresh, você encontra o modo de uso e a composição completa conforme o rótulo.",
  ],
  [
    "O que é o Fresh?",
    "Fresh é o desodorante íntimo em roll-on da Dona de Mim, em frasco de 70 ml. Conheça sua página para ver as imagens, a composição e o modo de uso.",
  ],
  [
    "Como consultar valores e fazer um pedido?",
    "Escolha o produto e a quantidade e toque em Consultar com a equipe. A seleção aparece no formulário de atendimento. Envie a mensagem para consultar valores, disponibilidade e condições de entrega.",
  ],
  [
    "Como falar com a Dona de Mim?",
    "Acesse Atendimento para enviar sua dúvida à equipe da marca. Você pode escolher o canal de retorno e anexar fotos, vídeos ou PDFs.",
  ],
] as const;

export function RitualFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section
      className="ritual-faq"
      id="duvidas"
      aria-labelledby="ritual-faq-title"
    >
      <div className="ritual-faq-inner">
        <div className="faq-heading">
          <p className="dona-eyebrow">Vamos conversar</p>
          <h2 id="ritual-faq-title">
            Suas dúvidas,
            <br />
            com clareza.
          </h2>
          <p>Encontre as informações sobre a linha e o seu pedido.</p>
          <Link to="/sac" className="faq-contact">
            Falar com a equipe <Headphones size={17} />
          </Link>
        </div>
        <div className="ritual-faq-list">
          {questions.map(([question, answer], index) => (
            <details key={question} open={open === index}>
              <summary
                onClick={(event) => {
                  event.preventDefault();
                  setOpen(open === index ? null : index);
                }}
              >
                {question}
                <span>
                  {open === index ? <X size={16} /> : <Plus size={16} />}
                </span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
        <Link to="/sac" className="ritual-help-link button">
          <Headphones size={18} />
          Falar com a equipe
        </Link>
      </div>
    </section>
  );
}
