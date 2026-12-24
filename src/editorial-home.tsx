import { RitualFAQ } from "./ritual-experience";
import { BannerHero } from "./banner";
import { Bottle, Group, Ornament } from "./product-experience";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Droplets,
  Flower2,
  Truck,
  Sun,
  Moon,
  Leaf,
} from "lucide-react";
import { offers, formatPrice } from "./commerce";
import { CompositionButton } from "./composition-dialog";
import { products } from "./data";
import { assetUrl } from "./paths";

const participation =
  "A Dra. Fernanda Vitoriano, médica, CRM-MG 41515, experimentou as amostras, falou sobre textura e cheiro e tem participação nas vendas. Isso não é indicação médica nem garantia de resultado.";
const routine = [
  [
    "balance",
    "No banho",
    "Espuma de limpeza",
    "Na região íntima, entra no lugar do sabonete que você usa no corpo todo. A espuma já sai pronta do frasco. Passe com a mão, só por fora, e enxágue. Tem própolis, pantenol e betaína. Os dois últimos ajudam a pele a continuar macia depois do banho.",
  ],
  [
    "hydra",
    "Depois do banho",
    "Gel hidratante",
    "O resto do corpo já tem o seu hidratante, e a região íntima quase sempre fica sem. Vai só na parte de fora. Leva ácido hialurônico e glicerina, que ajudam a segurar a água na pele.",
  ],
  [
    "fresh",
    "Antes de sair",
    "Desodorante em roll-on",
    "Para o suor de um dia quente, de trabalho ou de viagem. Só na parte externa. Tem pantenol, betaína e óleo de lavanda. Dá para levar na bolsa.",
  ],
] as const;
const questions = [
  [
    "Por que não usar só o sabonete comum?",
    "Se ele não te incomoda, tudo bem. O Balance foi feito para a parte externa da região íntima. O Hydra e o Fresh são para depois do banho, um para hidratar e o outro para o suor.",
  ],
  [
    "Posso usar todos os dias?",
    "Sim, na parte externa e seguindo o modo de uso de cada embalagem. Se arder, coçar ou irritar, pare de usar e fale com a sua médica.",
  ],
  [
    "É para usar por dentro?",
    "Não. Os três são só para a parte externa. A vagina não precisa ser lavada por dentro.",
  ],
  [
    "Serve para candidíase ou outra infecção?",
    "Não. Infecção precisa de diagnóstico e tratamento médico.",
  ],
  [
    "Estou grávida ou amamentando. Posso usar?",
    "Leve a lista de ingredientes para a sua médica e decida com ela.",
  ],
  [
    "Tem cheiro forte?",
    "Os três têm cheiro. Balance e Hydra levam essência, e o Balance também leva óleo de melaleuca. O Fresh leva óleo de lavanda. Se a sua pele reage a perfume, própolis ou óleo, confira os ingredientes antes.",
  ],
  ["Qual é a participação da Dra. Fernanda?", participation],
  [
    "E se eu não gostar?",
    "Você tem 7 dias depois de receber para desistir da compra. É só falar com o nosso atendimento.",
  ],
] as const;
const image = (file: string) => assetUrl("images/" + file + ".webp");
export function EditorialHome() {
  return (
    <>
      <BannerHero editorial />
      <section className="dm-story dm-space" id="rotina">
        <div className="wrap dm-spread">
          <div className="dm-arch">
            <img
              src={image("textura-espuma") + "?v=3973d29"}
              alt="Espuma delicada na palma da mão"
              loading="lazy"
              width="900"
              height="900"
            />
          </div>
          <div className="produto-copy">
            <h2>
              O sérum você pesquisou. <em>O sabonete já estava no box.</em>
            </h2>
            <Ornament />
            <p className="produto-text">
              O perfume, você experimentou antes de comprar. Na região íntima,
              vai o mesmo sabonete do corpo.
            </p>
            <p className="produto-text">
              Não é descuido. Quase não se fala disso, e você acaba se
              acostumando com a pele repuxando depois do banho ou com o receio
              do cheiro no fim da tarde.
            </p>
            <aside className="dm-sweat">
              <h3>
                <Droplets aria-hidden="true" strokeWidth={1.35} />
                Suor também tem cheiro
              </h3>
              <p>
                Na parte de fora, a região fica abafada o dia inteiro, e o suor
                aparece. Se o cheiro mudou, ficou forte ou vem com coceira,
                ardor ou corrimento, marque uma consulta antes de usar qualquer
                produto.
              </p>
            </aside>
          </div>
        </div>
      </section>
      <section className="dm-who">
        <div className="wrap">
          <div>
            <h2>Quem participou</h2>
            <Ornament />
          </div>
          <p>{participation}</p>
        </div>
      </section>
      <section id="produtos">
        <div className="titulo dm-intro">
          <h2>
            No banho, depois do banho <em>e antes de sair</em>
          </h2>
          <Ornament />
        </div>
        {routine.map(([id, when, type, text], i) => (
          <article key={id} className={"produto dm-step produto--" + id}>
            <div className="wrap produto-grid">
              <div className="produto-copy">
                <p className="eyebrow">
                  0{i + 1} · {when}
                </p>
                <h3>{products[id].name}</h3>
                <strong>
                  {type} · {products[id].size}
                </strong>
                <Ornament />
                <p className="produto-text">{text}</p>
                <div className="produto-actions">
                  <Link to={"/" + id} className="cta">
                    Conhecer o {products[id].name}
                    <ArrowRight size={19} />
                  </Link>
                  <CompositionButton id={id} compact />
                </div>
              </div>
              <div className="produto-figure">
                <div className="halo">
                  <Bottle id={id} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="dm-compare dm-space">
        <div className="wrap">
          <div className="titulo">
            <h2>
              Só o sabonete do box <em>ou a linha inteira?</em>
            </h2>
            <Ornament />
          </div>
          <div className="dm-matrix joia">
            <div className="dm-columns">
              <h3>Só o sabonete</h3>
              <h3>
                Dona de Mim <small>Os 3 produtos</small>
              </h3>
            </div>
            {(
              [
                [
                  Flower2,
                  "Feito para",
                  "O corpo todo",
                  "A parte externa da região íntima",
                ],
                [
                  Sun,
                  "Depois do banho",
                  "Sai no enxágue",
                  "O Hydra fica e hidrata",
                ],
                [
                  Moon,
                  "No resto do dia",
                  "Não acompanha",
                  "O Fresh, para o suor",
                ],
              ] as const
            ).map(([Icon, label, a, b]) => (
              <div className="dm-row" key={label}>
                <h4>
                  <Icon size={21} strokeWidth={1.4} aria-hidden="true" />
                  {label}
                </h4>
                <p>{a}</p>
                <p>{b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="dm-offer dm-space" id="rituais">
        <div className="wrap">
          <div className="titulo">
            <h2>
              Por onde você quer <em>começar?</em>
            </h2>
            <Ornament />
            <p>
              As duas opções levam a espuma e o gel. Muda a quantidade, e a de 6
              frascos tem frete grátis.
            </p>
          </div>
          <div className="dm-pairs">
            {([1, 3] as const).map((n) => (
              <article key={n} className="joia">
                <div className="dm-count">
                  {n === 1 ? <Leaf size={19} /> : <Truck size={21} />}
                  {n === 1 ? "2 frascos" : "6 frascos · Frete grátis"}
                </div>
                <div className="dm-stage">
                  <Group id="kit" quantity={n} />
                </div>
                <h3>{n === 1 ? "Balance + Hydra" : "3 Balance + 3 Hydra"}</h3>
                <p>
                  {n === 1
                    ? "A espuma do banho e o gel de depois."
                    : "Um no box, um na mala e um de reserva."}
                </p>
                <div className="dm-cost">
                  {formatPrice(offers.kit[n].priceInCents!)}{" "}
                  <small>à vista</small>
                </div>
                <a className="cta" href={offers.kit[n].checkoutUrl!}>
                  {n === 1 ? "Quero os dois" : "Quero os 6 frascos"}
                  <ArrowRight size={19} />
                </a>
              </article>
            ))}
          </div>
          <div className="dm-single">
            Prefere levar só um?{" "}
            <div>
              {routine.map(([id]) => (
                <Link key={id} to={"/" + id}>
                  {products[id].name}
                </Link>
              ))}
            </div>
          </div>
          <p className="dm-note">
            Uso externo. Não trata infecção. · 7 dias depois de receber para
            desistir da compra · Pagamento pela Payt
          </p>
        </div>
      </section>
      <section className="dm-care dm-space">
        <span className="assinatura-flor" aria-hidden="true" />
        <div className="wrap">
          <h2>O que esta linha não faz</h2>
          <p>
            Não trata infecção e não substitui exame. Cheiro que mudou ou ficou
            forte, coceira, ardor, dor, ferida, caroço, corrimento diferente ou
            ressecamento que não melhora pedem consulta. Sangramento fora de
            hora ou depois da menopausa, também.
          </p>
        </div>
      </section>
      <RitualFAQ items={questions} />
      <section className="dm-close dm-space">
        <div className="wrap">
          <h2>
            O rosto você já resolveu. <em>Falta a região íntima.</em>
          </h2>
          <Ornament />
          <p>
            Três produtos de uso externo, para o banho e para o resto do dia.
          </p>
          <Link className="cta" to="/comprar">
            Ver todas as opções de compra <ArrowRight size={19} />
          </Link>
        </div>
      </section>
    </>
  );
}
