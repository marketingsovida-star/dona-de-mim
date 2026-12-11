import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, HeartHandshake, Headphones, Plus, X } from "lucide-react";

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
    <section className="care section" aria-labelledby="care-title">
      <span className="care-symbol" aria-hidden="true" />
      <div className="wrap">
        <div className="care-heading">
          <p className="eyebrow">De corpo inteiro</p>
          <h2 id="care-title">A liberdade de cuidar do que é seu.</h2>
          <p>
            O cuidado íntimo pede clareza e delicadeza. A Dona de Mim aproxima
            as duas em uma linha para a sua rotina, no seu ritmo.
          </p>
        </div>
        <ul className="care-list">
          {careItems.map(({ title, text, Icon }) => (
            <li key={title}>
              <Icon size={26} strokeWidth={1.3} aria-hidden="true" />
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
    <section className="faq section" id="duvidas" aria-labelledby="faq-title">
      <div className="wrap faq-grid">
        <div className="faq-heading">
          <p className="eyebrow">Vamos conversar</p>
          <h2 id="faq-title">Suas dúvidas, com clareza.</h2>
          <p>Encontre as informações sobre a linha e o seu pedido.</p>
          <Link to="/sac" className="button button--outline">
            <Headphones size={18} aria-hidden="true" />
            Falar com a equipe
          </Link>
        </div>
        <div className="faq-list">
          {questions.map(([question, answer], index) => (
            <details key={question} open={open === index}>
              <summary
                onClick={(event) => {
                  event.preventDefault();
                  setOpen(open === index ? null : index);
                }}
              >
                {question}
                <span aria-hidden="true">
                  {open === index ? <X size={16} /> : <Plus size={16} />}
                </span>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
