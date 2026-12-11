import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Atom,
  ChevronDown,
  Droplet,
  Droplets,
  Feather,
  FlaskConical,
  Flower2,
  Headphones,
  Hexagon,
  Info,
  Leaf,
  ListChecks,
  Sparkles,
  Sprout,
  Waves,
  type LucideIcon,
} from "lucide-react";
import {
  canPurchase,
  formatPrice,
  offerContents,
  offers,
  quantities,
  type ProductId,
  type Quantity,
  type SingleProductId,
} from "./commerce";
import { products } from "./data";
import { assetUrl } from "./paths";
import { CompositionButton } from "./composition-dialog";

export const lineIds: SingleProductId[] = ["balance", "hydra", "fresh"];

const chapters: Record<
  SingleProductId,
  {
    anchor: string;
    title: ReactNode;
    text: string;
    line: string;
  }
> = {
  balance: {
    anchor: "balance-produto",
    title: (
      <>
        Limpeza delicada para a sua <em>rotina íntima</em>
      </>
    ),
    text: "Espuma de limpeza íntima com própolis, betaína, inulina e pantenol. Leveza para o cuidado de todos os dias.",
    line: "Limpeza suave para o cuidado íntimo de todos os dias.",
  },
  hydra: {
    anchor: "hydra-ativos",
    title: (
      <>
        Hidratação e conforto <em>no seu tempo</em>
      </>
    ),
    text: "Gel hidratante íntimo com ácido hialurônico, glicerina e pantenol. Para cuidar da sua intimidade e sentir-se bem.",
    line: "Hidratação e conforto para cuidar da sua intimidade.",
  },
  fresh: {
    anchor: "fresh",
    title: (
      <>
        Frescor em um <em>gesto prático</em>
      </>
    ),
    text: "Desodorante íntimo em roll-on com Hexatrate, betaína, pantenol e óleo de lavanda. Acompanha o seu ritmo.",
    line: "Frescor em um gesto prático que acompanha o seu ritmo.",
  },
};

const icons: Record<string, LucideIcon> = {
  Própolis: Hexagon,
  Betaína: Leaf,
  Inulina: Sprout,
  Pantenol: Sparkles,
  "Óleo essencial de melaleuca": Flower2,
  "Beta-glucana": Atom,
  "Ácido hialurônico": Droplets,
  Glicerina: Droplet,
  TCM: FlaskConical,
  Essência: Flower2,
  Hexatrate: Waves,
  "Matte Sense": Feather,
  "Óleo de lavanda": Flower2,
};

const cutout = (id: SingleProductId) => `/images/${id}-cut.webp`;
const cutSize = {
  balance: [496, 1147],
  hydra: [356, 961],
  fresh: [676, 1326],
} as const;
/** Ingredientes com concentração declarada no rótulo. */
const actives = (id: SingleProductId) =>
  products[id].ingredients.filter(([, amount]) => amount.includes("%"));

/** Revela o bloco quando ele entra na tela. */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`reveal${visible ? " reveal-in" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

/** Fio, flor da marca, fio. */
export function Ornament() {
  return (
    <span className="ornament" aria-hidden="true">
      <i />
    </span>
  );
}

export function Bottle({
  id,
  className = "",
  eager = false,
}: {
  id: SingleProductId;
  className?: string;
  eager?: boolean;
}) {
  const p = products[id];
  return (
    <img
      className={`bottle bottle--${id} ${className}`.trim()}
      src={assetUrl(cutout(id))}
      width={cutSize[id][0]}
      height={cutSize[id][1]}
      alt={`${p.name}, ${p.moment.toLowerCase()}, ${p.size}`}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
    />
  );
}

export function ProductChapter({
  id,
  page = false,
}: {
  id: SingleProductId;
  page?: boolean;
}) {
  const p = products[id],
    chapter = chapters[id];
  const Heading = page ? "h1" : "h2";
  return (
    <section
      className={`produto produto--${id}${page ? " produto--page" : ""}`}
      id={chapter.anchor}
      aria-labelledby={`${id}-title`}
    >
      <div className="wrap">
        <div className="produto-grid">
          <Reveal className="produto-copy">
            <p className="eyebrow">
              {p.name} · {p.size}
            </p>
            <Heading id={`${id}-title`}>{chapter.title}</Heading>
            <Ornament />
            <p className="produto-text">{chapter.text}</p>
            <div className="produto-actions">
              {page ? (
                <a href="#escolher" className="cta">
                  Escolher quantidade
                  <ArrowRight size={20} aria-hidden="true" />
                </a>
              ) : (
                <Link to={`/${id}`} className="cta">
                  Quero o {p.name}
                  <ArrowRight size={20} aria-hidden="true" />
                </Link>
              )}
              <CompositionButton id={id} />
            </div>
          </Reveal>
          <Reveal className="produto-figure">
            <div className="halo">
              <Bottle id={id} eager={page} />
            </div>
          </Reveal>
        </div>
        <Reveal>
          <ul className="ativos" aria-label={`Na fórmula de ${p.name}`}>
            {actives(id)
              .slice(0, 4)
              .map(([name, amount]) => {
                const Icon = icons[name] ?? Leaf;
                return (
                  <li className="joia" key={name}>
                    <span className="medalha">
                      <Icon size={24} strokeWidth={1.4} aria-hidden="true" />
                    </span>
                    <p className="ativo-nome">{name}</p>
                    <p className="ativo-dose">{amount}</p>
                  </li>
                );
              })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function Group({
  id,
  quantity,
  mini = false,
}: {
  id: ProductId;
  quantity: Quantity;
  mini?: boolean;
}) {
  const rows = quantity === 5 ? [3, 2] : [quantity];
  const ids: SingleProductId[] = id === "kit" ? ["balance", "hydra"] : [id];
  return (
    <div
      className={`grupo grupo--${id}${mini ? " grupo--mini" : ""}`}
      data-quantity={quantity}
      role={mini ? undefined : "img"}
      aria-label={mini ? undefined : offerContents(id, quantity).description}
      aria-hidden={mini || undefined}
    >
      {rows.map((count, row) => (
        <div className="grupo-row" key={row}>
          {Array.from({ length: count }, (_, index) =>
            ids.map((pid) => (
              <img
                key={`${index}-${pid}`}
                className={`bottle bottle--${pid}`}
                src={assetUrl(cutout(pid))}
                width={cutSize[pid][0]}
                height={cutSize[pid][1]}
                alt=""
                loading="lazy"
              />
            )),
          )}
        </div>
      ))}
    </div>
  );
}

function CompositionList({ id }: { id: SingleProductId }) {
  const p = products[id];
  return (
    <div className="composicao">
      <h3>
        {p.name} <span>· {p.size}</span>
      </h3>
      <dl>
        {p.ingredients.map(([name, amount]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{amount}</dd>
          </div>
        ))}
      </dl>
      {p.compositionNote && <p>{p.compositionNote}</p>}
    </div>
  );
}

const details = [
  ["Composição", ListChecks],
  ["Modo de uso", Droplets],
  ["Conservação", Info],
] as const;

export function ProductOffer({
  id,
  productPage = false,
}: {
  id: ProductId;
  productPage?: boolean;
}) {
  const p = products[id],
    [quantity, setQuantity] = useState<Quantity>(1),
    [view, setView] = useState<"scene" | Quantity>("scene"),
    [tab, setTab] = useState(0),
    [detail, setDetail] = useState<number | null>(null);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]),
    titleId = useId(),
    tabId = useId();
  const contents = offerContents(id, quantity),
    offer = offers[id][quantity],
    available = canPurchase(offer);
  const ids: SingleProductId[] = id === "kit" ? ["balance", "hydra"] : [id];
  const unit = (q: Quantity) =>
    id === "kit" ? (q === 1 ? "kit" : "kits") : q === 1 ? "unidade" : "unidades";
  const info = [
    {
      title: "Garantia",
      text: "Você tem 7 dias de garantia após receber o pedido. Se tiver qualquer questão com a sua compra, fale com o nosso atendimento e nós resolveremos, sem burocracia.",
    },
    {
      title: "Meios de pagamento",
      text: "O pagamento é processado de forma segura no checkout. As opções disponíveis e o parcelamento aparecem antes de você finalizar o pedido.",
    },
    {
      title: "Meios de envio",
      text: "Enviamos para todo o Brasil. O prazo é calculado pelo seu CEP e aparece no checkout antes de você finalizar o pedido.",
    },
  ];
  const scene =
    id === "kit" ? "/images/kit-refined.webp" : products[id].image;
  const sceneSmall =
    id === "kit"
      ? "/images/kit-refined-640.webp"
      : id === "fresh"
        ? "/images/fresh-campaign-560.webp"
        : `/images/intro-${id}-560.webp`;
  return (
    <section
      className={`compra compra--${id}`}
      id={id === "kit" ? "rituais" : "escolher"}
      aria-labelledby={titleId}
    >
      <div className="wrap">
        <Reveal className="titulo">
          <p className="eyebrow">
            {id === "kit" ? "O kit da linha" : "Escolha a sua quantidade"}
          </p>
          <h2 id={titleId}>
            {id === "kit" ? (
              <>
                Limpeza e hidratação <em>em um só kit</em>
              </>
            ) : (
              <>
                {p.name} para a <em>sua rotina</em>
              </>
            )}
          </h2>
          <Ornament />
        </Reveal>
        <Reveal className="compra-grid">
          <div className="joia compra-card compra-galeria">
            <div
              className={`palco${view === "scene" ? " palco--foto" : ""}`}
              role="region"
              aria-label={`Galeria de ${p.name}`}
            >
              <span className="palco-selo">{p.size}</span>
              {view === "scene" ? (
                <img
                  key="scene"
                  className="palco-foto sobe"
                  src={assetUrl(scene)}
                  srcSet={`${assetUrl(sceneSmall)} ${id === "kit" ? 640 : 560}w, ${assetUrl(scene)} ${id === "kit" ? 1254 : 1120}w`}
                  sizes="(max-width: 900px) calc(100vw - 72px), 520px"
                  width={id === "kit" ? 1254 : 1120}
                  height={id === "kit" ? 1254 : 1120}
                  alt={p.imageAlt}
                  loading="lazy"
                />
              ) : (
                <div key={view} className="sobe palco-grupo">
                  <Group id={id} quantity={view} />
                </div>
              )}
            </div>
            <div
              className="miniaturas"
              role="group"
              aria-label={`Imagens de ${p.name}`}
            >
              <button
                type="button"
                aria-label="Ver foto de ambientação"
                aria-pressed={view === "scene"}
                onClick={() => setView("scene")}
              >
                <img
                  src={assetUrl(`/images/${id}-scene-160.webp`)}
                  alt=""
                  width="160"
                  height="160"
                  loading="lazy"
                />
              </button>
              {quantities.map((q) => (
                <button
                  type="button"
                  key={q}
                  className="palco"
                  aria-label={`Ver ${offerContents(id, q).description}`}
                  aria-pressed={view === q}
                  onClick={() => setView(q)}
                >
                  <Group id={id} quantity={q} mini />
                </button>
              ))}
            </div>
          </div>

          <div className="joia compra-card compra-opcoes">
            <div className="compra-nome">
              <p className="eyebrow">Dona de Mim</p>
              <h3>{p.name}</h3>
              <p>
                {id === "kit"
                  ? "1 Balance de 150 ml + 1 Hydra de 120 g em cada kit."
                  : `${p.moment} · ${p.size}`}
              </p>
            </div>
            <fieldset className="opcoes">
              <legend>
                Escolha a quantidade {id === "kit" ? "de kits" : "de unidades"}
              </legend>
              {quantities.map((q) => {
                const o = offers[id][q],
                  c = offerContents(id, q);
                return (
                  <label
                    className={quantity === q ? "is-selected" : ""}
                    key={q}
                  >
                    <input
                      type="radio"
                      name={`offer-${id}`}
                      value={q}
                      checked={quantity === q}
                      onChange={() => {
                        setQuantity(q);
                        setView(q);
                      }}
                    />
                    <span className="opcao-radio" aria-hidden="true" />
                    <span className="opcao-texto">
                      <strong>
                        {q} {unit(q)}
                      </strong>
                      <small>
                        {id === "kit"
                          ? `${c.description} · ${c.jars} frascos`
                          : c.description}
                      </small>
                    </span>
                    <span className="opcao-preco">
                      {canPurchase(o)
                        ? formatPrice(o.priceInCents!)
                        : "Em breve"}
                    </span>
                  </label>
                );
              })}
            </fieldset>
            <p className="resumo" aria-live="polite" aria-atomic="true">
              {contents.description} · {contents.jars}{" "}
              {contents.jars === 1 ? "frasco" : "frascos"} no total
            </p>
            {available ? (
              <a href={offer.checkoutUrl!} className="cta cta--wide">
                Comprar {contents.label} · {formatPrice(offer.priceInCents!)}
              </a>
            ) : (
              <button type="button" className="cta cta--wide cta--soon" disabled>
                Disponível em breve
              </button>
            )}
            <ul className="selos">
              <li>
                <ListChecks size={19} aria-hidden="true" />
                Composição completa
              </li>
              <li>
                <Link to="/sac">
                  <Headphones size={19} aria-hidden="true" />
                  Atendimento da marca
                </Link>
              </li>
            </ul>
            <div className="abas">
                <div role="tablist" aria-label="Informações de compra">
                  {info.map((item, i) => (
                    <button
                      key={item.title}
                      ref={(el) => {
                        tabs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`${tabId}-${i}`}
                      aria-selected={tab === i}
                      aria-controls={`${tabId}-${i}-panel`}
                      tabIndex={tab === i ? 0 : -1}
                      onClick={() => setTab(i)}
                      onKeyDown={(e) => {
                        let next = i;
                        if (e.key === "ArrowRight") next = (i + 1) % 3;
                        else if (e.key === "ArrowLeft") next = (i + 2) % 3;
                        else if (e.key === "Home") next = 0;
                        else if (e.key === "End") next = 2;
                        else return;
                        e.preventDefault();
                        setTab(next);
                        tabs.current[next]?.focus();
                      }}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
                {info.map((item, i) => (
                  <div
                    id={`${tabId}-${i}-panel`}
                    role="tabpanel"
                    aria-labelledby={`${tabId}-${i}`}
                    hidden={tab !== i}
                    key={item.title}
                    tabIndex={0}
                  >
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            <div className="no-kit">
              {ids.map((pid) => (
                <Link to={`/${pid}`} key={pid} aria-label={`Conhecer ${products[pid].name}`}>
                  <span className="no-kit-foto">
                    <img
                      className="bottle"
                      src={assetUrl(cutout(pid))}
                      width={cutSize[pid][0]}
                      height={cutSize[pid][1]}
                      alt=""
                      loading="lazy"
                    />
                  </span>
                  <span>
                    <strong>{products[pid].name}</strong>
                    <small>
                      {products[pid].moment} · {products[pid].size}
                    </small>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="detalhes">
          <div className="detalhes-botoes">
            {details.map(([label, Icon], i) => {
              const on = detail === i;
              return (
                <button
                  type="button"
                  key={label}
                  aria-expanded={on}
                  aria-controls={`${tabId}-detalhe`}
                  className={on ? "is-open" : ""}
                  onClick={() => setDetail(on ? null : i)}
                >
                  <Icon size={22} aria-hidden="true" />
                  {label}
                  <ChevronDown size={22} aria-hidden="true" />
                </button>
              );
            })}
          </div>
          {detail !== null && (
            <div
              id={`${tabId}-detalhe`}
              key={detail}
              className="joia detalhes-painel sobe"
            >
              {detail === 0 && (
                <div className="composicoes">
                  {ids.map((pid) => (
                    <CompositionList id={pid} key={pid} />
                  ))}
                </div>
              )}
              {detail === 1 &&
                ids.map((pid) => (
                  <p key={pid}>
                    {ids.length > 1 && <strong>{products[pid].name}: </strong>}
                    {products[pid].preparation}
                  </p>
                ))}
              {detail === 2 && (
                <p>
                  Conservar ao abrigo da luz, calor e umidade. Siga as
                  orientações da embalagem e a orientação profissional.
                </p>
              )}
            </div>
          )}
        </div>
        {productPage && (
          <p className="compra-ajuda">
            Tem uma dúvida sobre {p.name}?{" "}
            <Link to={`/sac?produto=${id}&quantidade=${quantity}`}>
              Fale com a equipe
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

export function RelatedProducts({ id }: { id: SingleProductId }) {
  return (
    <section className="linha" aria-labelledby="related-title">
      <div className="wrap">
        <Reveal className="titulo">
          <p className="eyebrow">Explore a linha</p>
          <h2 id="related-title">
            O cuidado <em>continua</em>
          </h2>
          <Ornament />
        </Reveal>
        <Reveal>
          <div className="linha-grid">
            {lineIds
              .filter((pid) => pid !== id)
              .map((pid) => (
                <Link
                  to={`/${pid}`}
                  key={pid}
                  className={`joia linha-card linha-card--${pid}`}
                >
                  <span className="halo">
                    <Bottle id={pid} />
                  </span>
                  <span className="linha-card-texto">
                    <strong>{products[pid].name}</strong>
                    <span>
                      {products[pid].moment} · {products[pid].size}
                    </span>
                    <small>{chapters[pid].line}</small>
                    <b>
                      Conhecer {products[pid].name}
                      <ArrowRight size={19} aria-hidden="true" />
                    </b>
                  </span>
                </Link>
              ))}
            <Link to="/#rituais" className="joia linha-card linha-card--kit">
              <span className="halo">
                <span className="linha-card-par">
                  <Bottle id="balance" />
                  <Bottle id="hydra" />
                </span>
              </span>
              <span className="linha-card-texto">
                <strong>Kit</strong>
                <span>Balance + Hydra · 150 ml + 120 g</span>
                <small>Limpeza e hidratação juntas, em um só kit.</small>
                <b>
                  Conhecer o kit
                  <ArrowRight size={19} aria-hidden="true" />
                </b>
              </span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ProductDetails({ id }: { id: SingleProductId }) {
  return (
    <>
      <ProductChapter id={id} page />
      <ProductOffer id={id} productPage />
      <RelatedProducts id={id} />
    </>
  );
}
