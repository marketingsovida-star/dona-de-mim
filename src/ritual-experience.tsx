import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Eye,
  Flower2,
  HeartHandshake,
  Headphones,
  Leaf,
  ListChecks,
  Plus,
} from "lucide-react";
import { Ornament, Reveal } from "./product-experience";

const careItems = [
  {
    title: "Fórmula transparente",
    text: "Cada ingrediente com a sua concentração declarada.",
    Icon: Eye,
  },
  {
    title: "Três cuidados",
    text: "Limpeza, hidratação e frescor na mesma linha.",
    Icon: Flower2,
  },
  {
    title: "Você escolhe",
    text: "Use juntos ou um de cada vez, no seu ritmo.",
    Icon: HeartHandshake,
  },
  {
    title: "Composição completa",
    text: "A fórmula inteira de cada produto, conforme o rótulo.",
    Icon: ListChecks,
  },
  {
    title: "Uso diário",
    text: "Modo de uso claro em cada embalagem.",
    Icon: Leaf,
  },
  {
    title: "Atendimento próximo",
    text: "Um canal da marca para as suas dúvidas.",
    Icon: Headphones,
  },
];
export function RitualCare() {
  return (
    <section className="assinatura" aria-labelledby="care-title">
      <span className="assinatura-flor" aria-hidden="true" />
      <div className="wrap">
        <Reveal className="titulo">
          <p className="eyebrow">A assinatura Dona de Mim</p>
          <h2 id="care-title">
            A liberdade de cuidar do <em>que é seu</em>
          </h2>
          <Ornament />
          <p>Clareza em cada escolha. Delicadeza em cada gesto.</p>
        </Reveal>
        <Reveal>
          <ul className="assinatura-grid">
            {careItems.map(({ title, text, Icon }) => (
              <li className="joia" key={title}>
                <span className="medalha">
                  <Icon size={24} strokeWidth={1.4} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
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
    "Cada kit reúne 1 Balance de 150 ml e 1 Hydra de 120 g. As opções de 3 e 6 kits contêm, respectivamente, 3 e 6 frascos de cada produto.",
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
    "Como comprar os produtos?",
    "Escolha o produto e a quantidade, depois toque em Comprar para finalizar o pedido na Payt. O frete é grátis nas opções de 3 e 6 unidades ou kits. Para 1 unidade ou 1 kit, consulte o frete pelo CEP no checkout.",
  ],
  [
    "Como falar com a Dona de Mim?",
    "Acesse Atendimento para enviar sua dúvida à equipe da marca. Você pode escolher o canal de retorno e anexar fotos, vídeos ou PDFs.",
  ],
] as const;

export function RitualFAQ({ items = questions }: { items?: readonly (readonly [string, string])[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="faq" id="duvidas" aria-labelledby="faq-title">
      <div className="wrap">
        <Reveal className="titulo">
          <p className="eyebrow">Dúvidas</p>
          <h2 id="faq-title">
            Perguntas <em>frequentes</em>
          </h2>
          <Ornament />
        </Reveal>
        <div className="faq-list">
          {items.map(([question, answer], index) => {
            const on = open === index;
            return (
              <div className={`faq-item${on ? " is-open" : ""}`} key={question}>
                <button
                  type="button"
                  aria-expanded={on}
                  onClick={() => setOpen(on ? null : index)}
                >
                  {question}
                  <span aria-hidden="true">
                    <Plus size={18} />
                  </span>
                </button>
                <div className="faq-answer" inert={!on}>
                  <div>
                    <p>{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <Link to="/sac" className="faq-contato">
          <Headphones size={20} aria-hidden="true" />
          Ainda tem dúvidas? Fale com a nossa equipe
        </Link>
      </div>
    </section>
  );
}
