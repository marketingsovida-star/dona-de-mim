import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  Citrus,
  CreditCard,
  Droplets,
  Eye,
  Flower2,
  Headphones,
  HeartHandshake,
  Leaf,
  MilkOff,
  Moon,
  Plus,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Truck,
  Waves,
  WheatOff,
  X,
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
} from "./commerce";
import { products } from "./data";
import { assetUrl } from "./paths";
import { CompositionButton, type FormulaId } from "./composition-dialog";

type Active = { name: string; text: string; Icon: LucideIcon };
const actives: Record<FormulaId, Active[]> = {
  balance: [
    { name: "Própolis", text: "2%", Icon: Leaf },
    { name: "Betaína", text: "0,8%", Icon: Droplets },
    { name: "Inulina", text: "0,5%", Icon: Sprout },
    { name: "Pantenol", text: "0,5%", Icon: Waves },
    { name: "Beta-glucana", text: "0,2%", Icon: Flower2 },
  ],
  hydra: [
    { name: "Ácido hialurônico", text: "3%", Icon: Droplets },
    { name: "Glicerina", text: "3%", Icon: Waves },
    { name: "TCM", text: "1%", Icon: Leaf },
    { name: "Pantenol", text: "0,5%", Icon: Sprout },
    { name: "Beta-glucana", text: "0,2%", Icon: Flower2 },
  ],
};

export function RitualProductSection({ id }: { id: FormulaId }) {
  const product = products[id];
  const day = id === "balance";
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const move = (index: number) => {
    const element = track.current;
    const card = element?.firstElementChild as HTMLElement | null;
    if (!element || !card) return;
    element.scrollTo({
      left: Math.max(0, Math.min(4, index)) * (card.offsetWidth + 16),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  return (
    <section
      className={`ritual-product-intro ritual-product-intro--${day ? "day" : "night"}`}
      id={day ? "produtos" : "hydra-ativos"}
      data-product={id}
      aria-labelledby={`${id}-intro-title`}
    >
      <div className="ritual-intro-inner">
        <div className="ritual-intro-main">
          <div className="ritual-intro-copy">
            <p className="ritual-product-meta">
              {day ? <Flower2 size={16} /> : <Droplets size={16} />}
              {product.moment}
            </p>
            <h2 id={`${id}-intro-title`}>{product.name}</h2>
            <p className="ritual-intro-tagline">{product.title}</p>
            <p className="ritual-intro-description">{product.description}</p>
            <dl className="ritual-intro-facts">
              <div>
                <dt>Cuidado</dt>
                <dd>{day ? "Limpeza" : "Hidratação"}</dd>
              </div>
              <div>
                <dt>Conteúdo</dt>
                <dd>{product.size}</dd>
              </div>
            </dl>
            <Link to={`/${id}`} className="ritual-action">
              Adquirir {product.name}
            </Link>
          </div>
          <Link
            to={`/${id}`}
            className="ritual-intro-product m-zoom"
            aria-label={`Conhecer ${product.name}`}
          >
            <img
              src={assetUrl(`/images/intro-${id}.webp`)}
              srcSet={`${assetUrl(`/images/intro-${id}-560.webp`)} 560w, ${assetUrl(`/images/intro-${id}.webp`)} 1120w`}
              sizes="(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) 520px, 600px"
              alt={day ? products[id].imageAlt : products[id].imageAlt}
              width="1120"
              height="1120"
              loading="lazy"
            />
          </Link>
        </div>
        <div className="ritual-ingredients-heading">
          <p>Ingredientes em destaque</p>
          <CompositionButton id={id} />
        </div>
        <div
          className="ritual-active-track"
          ref={track}
          role="region"
          tabIndex={0}
          aria-label={`Ingredientes de ${product.name}`}
          onKeyDown={(event) => {
            if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
            event.preventDefault();
            move(current + (event.key === "ArrowRight" ? 1 : -1));
          }}
          onScroll={() => {
            const el = track.current;
            const first = el?.firstElementChild as HTMLElement | null;
            if (el && first)
              setCurrent(
                Math.max(
                  0,
                  Math.min(
                    4,
                    Math.round(el.scrollLeft / (first.offsetWidth + 16)),
                  ),
                ),
              );
          }}
        >
          {actives[id].map(({ name, text, Icon }) => (
            <article className="ritual-active-card" key={name}>
              <Icon size={28} strokeWidth={1.35} aria-hidden="true" />
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
        <div
          className="ritual-active-pages"
          aria-label={`Navegar pelos ingredientes de ${product.name}`}
        >
          {actives[id].map(({ name }, index) => (
            <button
              type="button"
              key={name}
              aria-label={`Ver ${name}`}
              aria-pressed={current === index}
              onClick={() => move(index)}
            >
              <span />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export const commercialInfo = [
  {
    id: "garantia",
    label: "Garantia",
    Icon: HeartHandshake,
    text: "Consulte a equipe para conhecer as condições de troca e devolução da Dona de Mim.",
  },
  {
    id: "pagamento",
    label: "Pagamento",
    Icon: CreditCard,
    text: "As condições de pagamento serão apresentadas no checkout quando as vendas forem liberadas.",
  },
  {
    id: "envio",
    label: "Entrega",
    Icon: Truck,
    text: "Entregamos para todo o Brasil. As opções de 3 e 5 unidades ou kits têm frete grátis. Na opção de 1, o frete e o prazo são calculados pelo CEP no checkout.",
  },
] as const;

function CommercialTabs() {
  const [active, setActive] = useState(0);
  const prefix = useId();
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const navigate = (event: KeyboardEvent, index: number) => {
    let target = index;
    if (event.key === "ArrowRight") target = (index + 1) % 3;
    else if (event.key === "ArrowLeft") target = (index + 2) % 3;
    else if (event.key === "Home") target = 0;
    else if (event.key === "End") target = 2;
    else return;
    event.preventDefault();
    setActive(target);
    buttons.current[target]?.focus();
  };
  return (
    <div className="ritual-commercial-tabs">
      <div role="tablist" aria-label="Informações de compra">
        {commercialInfo.map(({ id, label, Icon }, index) => (
          <button
            type="button"
            key={id}
            id={`${prefix}-${id}`}
            role="tab"
            aria-selected={active === index}
            aria-controls={`${prefix}-${id}-panel`}
            tabIndex={active === index ? 0 : -1}
            ref={(el) => {
              buttons.current[index] = el;
            }}
            onClick={() => setActive(index)}
            onKeyDown={(event) => navigate(event, index)}
          >
            <Icon size={17} strokeWidth={1.6} />
            {label}
          </button>
        ))}
      </div>
      <div className="ritual-tab-panels">
        {commercialInfo.map(({ id, text }, index) => (
          <div
            key={id}
            id={`${prefix}-${id}-panel`}
            role="tabpanel"
            aria-labelledby={`${prefix}-${id}`}
            hidden={active !== index}
            tabIndex={0}
          >
            {text}
            {index === 0 && (
              <>
                {" "}
                <Link to="/sac">Falar com a equipe</Link>.
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function OfferTrust() {
  return (
    <ul className="ritual-offer-trust">
      <li>
        <ShieldCheck size={17} strokeWidth={1.5} />
        Composição disponível
      </li>
      <li>
        <Truck size={17} strokeWidth={1.5} />
        Cuidado na sua rotina
      </li>
      <li>
        <Link to="/sac">
          <Headphones size={17} strokeWidth={1.5} />
          Atendimento
        </Link>
      </li>
    </ul>
  );
}

const photoFor = (id: ProductId, quantity: Quantity) =>
  id === "kit"
    ? `/images/ritual-kit-${quantity}.webp`
    : quantity === 1
      ? `/images/ritual-${id}-cutout.webp`
      : `/images/ritual-${id}-${quantity}.webp`;
const galleryItems = (id: ProductId) => [
  ...quantities.map((q) => ({
    key: String(q),
    quantity: q,
    label: offerContents(id, q).label,
    src: photoFor(id, q),
    alt:
      id !== "kit" && q === 1
        ? `Embalagem de ${products[id].name}, ${products[id].size}, com rótulo oficial`
        : `${offerContents(id, q).description}, sobre pedra clara sob luz natural`,
  })),
  ...(id === "kit"
    ? []
    : [
        {
          key: "rotina",
          quantity: null,
          label: "Na rotina",
          src: products[id].image,
          alt: products[id].imageAlt,
        },
      ]),
];

function PackGroup({ id, quantity }: { id: ProductId; quantity: Quantity }) {
  return (
    <div
      className={`pack-group pack-group--${id === "kit" ? "kit" : "single"}`}
      data-quantity={quantity}
      aria-label={offerContents(id, quantity).description}
    >
      {Array.from({ length: quantity }, (_, index) => (
        <div className="pack-pair" key={index}>
          {(id === "kit" ? (["balance", "hydra"] as const) : [id]).map(
            (pid) => (
              <div className={`pack-bottle pack-bottle--${pid}`} key={pid}>
                <img
                  src={assetUrl(products[pid].packshot!)}
                  alt={`${products[pid].name}, ${products[pid].size}`}
                  width="1254"
                  height="1254"
                  loading="lazy"
                />
              </div>
            ),
          )}
        </div>
      ))}
    </div>
  );
}

export function RitualOffer({
  id,
  productPage = false,
}: {
  id: ProductId;
  productPage?: boolean;
}) {
  const product = products[id];
  const [quantity, setQuantity] = useState<Quantity>(3);
  const [view, setView] = useState("3");
  const touch = useRef<{ x: number; y: number } | null>(null);
  const gallery = galleryItems(id);
  const selectedImage = gallery.find((item) => item.key === view) ?? gallery[1];
  const offer = offers[id][quantity];
  const available = canPurchase(offer);
  const contents = offerContents(id, quantity);
  const choose = (q: Quantity) => {
    setQuantity(q);
    setView(String(q));
  };
  const changeImage = (offset: number) => {
    const index = gallery.findIndex((item) => item.key === view);
    const next = gallery[index + offset];
    if (next) setView(next.key);
  };
  const titleId = useId();
  const Heading = productPage ? "h1" : "h2";
  return (
    <section
      className={`ritual-offer-shell ${productPage ? "ritual-offer-shell--product" : ""}`}
      id={id === "kit" ? "rituais" : "escolher"}
      aria-labelledby={titleId}
    >
      <div className="ritual-offer-grid">
        <div className="ritual-gallery">
          <div
            className="ritual-gallery-photo"
            data-moment="picture-develops"
            data-moment-opts='{"look":"film","duration":1600}'
            data-packshot={(id !== "kit" && view === "1") || undefined}
            tabIndex={0}
            role="region"
            aria-label={`Galeria de ${product.name}`}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
                event.preventDefault();
                changeImage(event.key === "ArrowRight" ? 1 : -1);
              }
            }}
            onTouchStart={(event) => {
              const point = event.touches[0];
              if (point) touch.current = { x: point.clientX, y: point.clientY };
            }}
            onTouchEnd={(event) => {
              const start = touch.current,
                point = event.changedTouches[0];
              touch.current = null;
              if (!start || !point) return;
              const dx = point.clientX - start.x,
                dy = point.clientY - start.y;
              if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy))
                changeImage(dx < 0 ? 1 : -1);
            }}
          >
            <span className="ritual-gallery-label">
              {id === "kit"
                ? "Balance 150 ml + Hydra 120 g"
                : `${product.moment} · ${product.size}`}
            </span>
            {selectedImage.quantity ? (
              <PackGroup id={id} quantity={selectedImage.quantity} />
            ) : (
              <img
                src={assetUrl(selectedImage.src)}
                alt={selectedImage.alt}
                width="1120"
                height="1120"
                loading="lazy"
              />
            )}
          </div>
          <div
            className="ritual-gallery-thumbs"
            data-count={gallery.length}
            role="group"
            aria-label={`Imagens de ${product.name}`}
          >
            {gallery.map((item) => (
              <button
                type="button"
                key={item.key}
                aria-label={`Ver imagem: ${item.label}`}
                aria-pressed={view === item.key}
                onClick={() => setView(item.key)}
              >
                {item.quantity ? (
                  <div className="thumb-packs" aria-hidden="true">
                    <PackGroup id={id} quantity={item.quantity} />
                  </div>
                ) : (
                  <img
                    src={assetUrl(item.src)}
                    alt=""
                    width="180"
                    height="180"
                    loading="lazy"
                  />
                )}
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="ritual-buy-panel">
          <div className="ritual-buy-heading">
            <Heading id={titleId}>{product.name}</Heading>
            <p>
              {id === "kit"
                ? "Limpeza e hidratação, no seu tempo."
                : product.title}
            </p>
          </div>
          <fieldset className="ritual-quantity-options">
            <legend>
              Escolha a quantidade {id === "kit" ? "de kits" : "de unidades"}
            </legend>
            {quantities.map((q) => {
              const content = offerContents(id, q),
                option = offers[id][q];
              return (
                <label
                  key={q}
                  className={`ritual-quantity-option ${quantity === q ? "is-selected" : ""}`}
                >
                  <input
                    type="radio"
                    name={`offer-${id}`}
                    value={q}
                    checked={quantity === q}
                    onChange={() => choose(q)}
                  />
                  <span className="ritual-radio" aria-hidden="true">
                    {quantity === q && <Check size={12} strokeWidth={3} />}
                  </span>
                  <span className="ritual-option-copy">
                    <strong>{content.label}</strong>
                    <span>
                      {id === "kit"
                        ? `${q} Balance + ${q} Hydra`
                        : `${q} frasco${q > 1 ? "s" : ""} · ${product.size} cada`}
                    </span>
                  </span>
                  <span className="ritual-option-price">
                    <strong>
                      {option.priceInCents !== null && option.priceInCents > 0
                        ? formatPrice(option.priceInCents)
                        : "Em breve"}
                    </strong>
                    <small>
                      {q === 1 ? "Frete por CEP" : "Para sua rotina"}
                    </small>
                  </span>
                </label>
              );
            })}
          </fieldset>
          <p
            className="ritual-selection-summary"
            aria-live="polite"
            aria-atomic="true"
          >
            {contents.description} · {contents.jars}{" "}
            {contents.jars === 1 ? "frasco" : "frascos"} no total
          </p>
          {available ? (
            <a
              href={offer.checkoutUrl!}
              className="ritual-action ritual-purchase"
            >
              Comprar {contents.label} — {formatPrice(offer.priceInCents!)}
            </a>
          ) : (
            <button
              className="ritual-action ritual-purchase"
              type="button"
              disabled
            >
              Vendas em breve
            </button>
          )}
          {!available && (
            <p className="ritual-launch-note">
              Preços e compra serão disponibilizados no lançamento.
            </p>
          )}
          <OfferTrust />
          <CommercialTabs />
        </div>
      </div>
      {id === "kit" && (
        <div className="ritual-separate">
          <span>Prefere adquirir apenas um produto?</span>
          <div>
            <Link to="/balance">Adquirir Balance</Link>
            <Link to="/hydra">Adquirir Hydra</Link>
          </div>
        </div>
      )}
    </section>
  );
}

const careItems = [
  {
    title: "Composição à vista",
    text: "Ingredientes e concentrações de Balance e Hydra disponíveis para você consultar.",
    Icon: Eye,
  },
  {
    title: "Limpeza com Balance",
    text: "Espuma de limpeza íntima em frasco de 150 ml.",
    Icon: Flower2,
  },
  {
    title: "Hidratação com Hydra",
    text: "Gel hidratante íntimo em frasco de 120 g.",
    Icon: Droplets,
  },
  {
    title: "Seu cuidado, sua escolha",
    text: "Conheça os produtos separadamente ou juntos no Kit Balance + Hydra.",
    Icon: HeartHandshake,
  },
  {
    title: "Uma linha que cresce",
    text: "Fresh, o desodorante íntimo em roll-on, chega em breve.",
    Icon: Leaf,
  },
  {
    title: "Atendimento da marca",
    text: "Fale com a equipe sobre os produtos, seu pedido ou orientações da embalagem.",
    Icon: Headphones,
  },
];

export function RitualCare() {
  return (
    <section className="ritual-care" aria-labelledby="ritual-care-title">
      <div className="ritual-care-inner">
        <div className="ritual-care-heading">
          <h2 id="ritual-care-title">O cuidado Dona de Mim</h2>
          <p>Conheça os produtos e escolha seu cuidado.</p>
        </div>
        <ul>
          {careItems.map(({ title, text, Icon }) => (
            <li key={title}>
              <span className="ritual-care-icon">
                <Icon size={24} strokeWidth={1.45} />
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
    "Qual a diferença entre Balance e Hydra?",
    "Balance é a espuma de limpeza íntima de 150 ml. Hydra é o gel hidratante íntimo de 120 g. Cada produto tem sua função e seu modo de uso.",
  ],
  [
    "O que vem no Kit Balance + Hydra?",
    "Cada kit reúne 1 Balance de 150 ml e 1 Hydra de 120 g. As opções de 3 e 5 kits contêm, respectivamente, 3 e 5 frascos de cada produto.",
  ],
  [
    "Como usar os produtos?",
    "Siga as orientações da embalagem: aplicar na área íntima diariamente ou conforme orientação profissional. Na página de cada produto, você encontra a composição completa.",
  ],
  [
    "O Fresh já está disponível?",
    "O desodorante íntimo em roll-on faz parte dos próximos lançamentos da Dona de Mim. A compra será disponibilizada após a finalização do produto.",
  ],
  [
    "As compras já estão disponíveis?",
    "Estamos preparando o lançamento. Você já pode conhecer os produtos e escolher entre as opções de 1, 3 e 5 unidades ou kits. Preços e links de compra serão disponibilizados em breve.",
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
        <h2 id="ritual-faq-title">Perguntas frequentes</h2>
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
          Ainda tem dúvidas? Fale com a nossa equipe
        </Link>
      </div>
    </section>
  );
}

export function ProductAssurances() {
  return (
    <div className="ritual-product-assurances">
      <span>
        <Flower2 size={18} />
        Cuidado íntimo feminino
      </span>
      <span>
        <Eye size={18} />
        Composição completa
      </span>
      <span>
        <Headphones size={18} />
        Atendimento da marca
      </span>
    </div>
  );
}

export function RitualProductDetails({ id }: { id: FormulaId }) {
  const product = products[id];
  const day = id === "balance";
  return (
    <section
      className="ritual-product-details"
      aria-label={`Como usar ${product.name}`}
    >
      <div className="ritual-use-row">
        <span className="ritual-detail-icon">
          {day ? <Sun size={24} /> : <Moon size={24} />}
        </span>
        <div>
          <h2>Modo de uso</h2>
          <p>{product.preparation}</p>
        </div>
      </div>
      <div className="ritual-composition-row">
        <span className="ritual-detail-icon">
          <Leaf size={24} />
        </span>
        <div>
          <h2>Conheça a composição</h2>
          <p>
            Todos os ingredientes e quantidades de {product.name}, em um só
            lugar.
          </p>
        </div>
        <CompositionButton id={id} />
      </div>
      <p className="ritual-use-note">
        Conservar ao abrigo da luz, calor e umidade. Siga as orientações da
        embalagem e a orientação profissional.
      </p>
      <div className="ritual-complete">
        <h2>O cuidado continua.</h2>
        <p>
          {day
            ? "Conheça Hydra, o gel hidratante íntimo da linha."
            : "Conheça Balance, a espuma de limpeza íntima da linha."}
        </p>
        <div>
          <Link to={day ? "/hydra" : "/balance"} className="ritual-secondary">
            Conhecer {day ? "Hydra" : "Balance"}
          </Link>
          <Link to="/#rituais" className="ritual-action">
            Adquirir Kit Balance + Hydra
          </Link>
        </div>
      </div>
    </section>
  );
}
