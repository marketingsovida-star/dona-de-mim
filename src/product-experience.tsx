import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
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
const chapters = {
  balance: {
    number: "01",
    verb: "Limpar",
    noun: "Limpeza",
    anchor: "balance-produto",
    article: "o",
    line: "Limpeza suave para trazer leveza ao cuidado íntimo de todos os dias.",
  },
  hydra: {
    number: "02",
    verb: "Hidratar",
    noun: "Hidratação",
    anchor: "hydra-ativos",
    article: "o",
    line: "Hidratação e conforto para cuidar da sua intimidade no seu tempo.",
  },
  fresh: {
    number: "03",
    verb: "Refrescar",
    noun: "Frescor",
    anchor: "fresh",
    article: "o",
    line: "Frescor em um gesto prático que acompanha o seu ritmo.",
  },
};
const smallPhoto = (id: ProductId) =>
  id === "kit"
    ? "/images/kit-refined-640.webp"
    : id === "fresh"
      ? "/images/fresh-campaign-560.webp"
      : `/images/intro-${id}-560.webp`;
const scenePhoto = (id: ProductId) =>
  id === "kit" ? "/images/kit-refined.webp" : products[id].image;
const packWidth = (id: SingleProductId) => (id === "fresh" ? 1122 : 1254);
const packHeight = (id: SingleProductId) => (id === "fresh" ? 1402 : 1254);
/** Ingredientes com concentração declarada no rótulo. */
const actives = (id: SingleProductId) =>
  products[id].ingredients.filter(([, amount]) => amount.includes("%"));

function LineCard({ id }: { id: SingleProductId }) {
  const p = products[id];
  return (
    <Link to={`/${id}`} className={`line-card line-card--${id}`}>
      <div className="line-card-figure">
        <img
          src={assetUrl(p.packshot!)}
          width={packWidth(id)}
          height={packHeight(id)}
          alt={`${p.name}, ${p.moment.toLowerCase()}, ${p.size}`}
          loading="lazy"
        />
      </div>
      <div className="line-card-body">
        <h3>{p.name}</h3>
        <p className="line-card-category">
          {p.moment} · {p.size}
        </p>
        <p className="line-card-text">{chapters[id].line}</p>
        <span className="text-link">
          Conhecer {p.name}
          <ArrowRight size={17} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function ProductLineIntro() {
  return (
    <section
      className="line section"
      id="produtos"
      aria-labelledby="line-title"
    >
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A linha Dona de Mim</p>
            <h2 id="line-title">Cada cuidado no seu momento.</h2>
          </div>
          <p>
            Limpeza, hidratação e frescor. Três produtos para o seu cuidado
            íntimo, juntos ou um de cada vez.
          </p>
        </div>
        <div className="line-grid">
          {lineIds.map((id) => (
            <LineCard id={id} key={id} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FormulaList({
  id,
  limit = 4,
}: {
  id: SingleProductId;
  limit?: number;
}) {
  return (
    <ol className="formula-list">
      {actives(id)
        .slice(0, limit)
        .map(([name, amount], index) => (
          <li key={name}>
            <span className="formula-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="formula-name">{name}</span>
            <span className="formula-amount">{amount}</span>
          </li>
        ))}
    </ol>
  );
}

export function ProductChapter({ id }: { id: SingleProductId }) {
  const p = products[id],
    chapter = chapters[id];
  return (
    <section
      className={`chapter chapter--${id} section`}
      id={chapter.anchor}
      aria-labelledby={`${id}-chapter-title`}
    >
      <div className="wrap chapter-grid">
        <div className="chapter-copy">
          <p className="eyebrow">
            {chapter.number} · {chapter.verb}
          </p>
          <h2 id={`${id}-chapter-title`} className="product-name">
            {p.name}
          </h2>
          <p className="chapter-category">
            {p.moment} · {p.size}
          </p>
          <p className="chapter-line">{chapter.line}</p>
          <p className="chapter-description">{p.description}</p>
          <Link to={`/${id}`} className="button">
            Quero {chapter.article} {p.name}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <Link
          to={`/${id}`}
          className="chapter-photo"
          aria-label={`Conhecer ${p.name}`}
        >
          <img
            src={assetUrl(p.image)}
            srcSet={`${assetUrl(smallPhoto(id))} 560w, ${assetUrl(p.image)} 1120w`}
            sizes="(max-width: 900px) min(78vw, 420px), 400px"
            width="1120"
            height="1120"
            loading="lazy"
            alt={p.imageAlt}
          />
        </Link>
        <div className="chapter-formula">
          <p className="eyebrow">Na fórmula</p>
          <FormulaList id={id} />
          <CompositionButton id={id} />
        </div>
      </div>
    </section>
  );
}

function ProductPack({ id, quantity }: { id: ProductId; quantity: Quantity }) {
  const rows = quantity === 5 ? [3, 2] : [quantity];
  return (
    <div
      className={`pack pack--${id}`}
      data-quantity={quantity}
      role="img"
      aria-label={offerContents(id, quantity).description}
    >
      {rows.map((count, row) => (
        <div className="pack-row" key={row}>
          {Array.from({ length: count }, (_, index) =>
            (id === "kit" ? (["balance", "hydra"] as const) : [id]).map(
              (pid) => (
                <span
                  className={`pack-bottle pack-bottle--${pid}`}
                  key={`${index}-${pid}`}
                >
                  <img
                    src={assetUrl(products[pid].packshot!)}
                    width={packWidth(pid)}
                    height={packHeight(pid)}
                    alt=""
                    loading="lazy"
                  />
                </span>
              ),
            ),
          )}
        </div>
      ))}
    </div>
  );
}

export function ProductOffer({
  id,
  productPage = false,
}: {
  id: ProductId;
  productPage?: boolean;
}) {
  const p = products[id],
    [quantity, setQuantity] = useState<Quantity>(1),
    [view, setView] = useState<"scene" | "pack">("scene"),
    [tab, setTab] = useState(0);
  const touch = useRef<{ x: number; y: number } | null>(null),
    tabs = useRef<Array<HTMLButtonElement | null>>([]),
    titleId = useId(),
    tabId = useId();
  const contents = offerContents(id, quantity),
    offer = offers[id][quantity],
    available = canPurchase(offer);
  const choose = (q: Quantity) => {
    setQuantity(q);
    setView("pack");
  };
  const toggleView = () => setView((v) => (v === "scene" ? "pack" : "scene"));
  const info = [
    {
      title: "Entrega",
      text: "Consulte o frete e o prazo de entrega com a equipe, informando seu CEP.",
    },
    {
      title: "Pagamento",
      text: "A equipe informa os valores e as formas de pagamento para a quantidade escolhida.",
    },
    {
      title: "Trocas",
      text: "Fale com a equipe para conhecer as condições de troca e devolução da Dona de Mim.",
    },
  ];
  const Heading = productPage ? "h1" : "h2";
  const unit = (q: Quantity) =>
    id === "kit"
      ? q === 1
        ? "kit"
        : "kits"
      : q === 1
        ? "unidade"
        : "unidades";
  const packIds: SingleProductId[] = id === "kit" ? ["balance", "hydra"] : [id];
  return (
    <section
      className={`offer offer--${id}${productPage ? " offer--page" : " section"}`}
      id={id === "kit" ? "rituais" : "escolher"}
      aria-labelledby={titleId}
    >
      <div className="wrap">
        {productPage && (
          <nav className="breadcrumb" aria-label="Localização">
            <Link to="/#produtos">
              <ArrowLeft size={15} aria-hidden="true" />
              Toda a linha
            </Link>
            <span aria-hidden="true">/</span>
            <span>{p.name}</span>
          </nav>
        )}
        <div className="offer-grid">
          <div className="gallery">
            <div
              className={`stage${view === "pack" ? " stage--pack" : ""}`}
              role="region"
              aria-label={`Galeria de ${p.name}`}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                  e.preventDefault();
                  toggleView();
                }
              }}
              onTouchStart={(e) => {
                const t = e.touches[0];
                if (t) touch.current = { x: t.clientX, y: t.clientY };
              }}
              onTouchEnd={(e) => {
                const a = touch.current,
                  b = e.changedTouches[0];
                touch.current = null;
                if (
                  a &&
                  b &&
                  Math.abs(a.x - b.clientX) > 40 &&
                  Math.abs(a.x - b.clientX) > Math.abs(a.y - b.clientY)
                )
                  toggleView();
              }}
            >
              {view === "pack" ? (
                <ProductPack id={id} quantity={quantity} />
              ) : (
                <img
                  src={assetUrl(scenePhoto(id))}
                  srcSet={`${assetUrl(smallPhoto(id))} ${id === "kit" ? 640 : 560}w, ${assetUrl(scenePhoto(id))} ${id === "kit" ? 1254 : 1120}w`}
                  sizes="(max-width: 900px) calc(100vw - 40px), 560px"
                  width={id === "kit" ? 1254 : 1120}
                  height={id === "kit" ? 1254 : 1120}
                  alt={p.imageAlt}
                  loading={productPage ? "eager" : "lazy"}
                  fetchPriority={productPage ? "high" : "auto"}
                />
              )}
            </div>
            <div
              className="gallery-views"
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
              <button
                type="button"
                className="gallery-pack-thumb"
                aria-label="Ver embalagens"
                aria-pressed={view === "pack"}
                onClick={() => setView("pack")}
              >
                {packIds.map((pid) => (
                  <img
                    key={pid}
                    src={assetUrl(`/images/${pid}-pack-thumb.webp`)}
                    alt=""
                    width="80"
                    height="80"
                    loading="lazy"
                  />
                ))}
              </button>
              <p>
                {view === "scene"
                  ? "Foto de ambientação"
                  : `${contents.description}`}
              </p>
            </div>
          </div>
          <div className="purchase">
            <p className="eyebrow">
              {p.moment} · {p.size}
            </p>
            <Heading id={titleId} className="product-name">
              {p.name}
            </Heading>
            <p className="purchase-line">
              {id === "kit"
                ? "Limpeza e hidratação em um só kit."
                : chapters[id].line}
            </p>
            <p className="purchase-description">{p.description}</p>
            <fieldset className="quantities">
              <legend>
                Escolha a quantidade {id === "kit" ? "de kits" : "de unidades"}
              </legend>
              <div>
                {quantities.map((q) => (
                  <label
                    className={quantity === q ? "is-selected" : ""}
                    key={q}
                    onClick={() => choose(q)}
                  >
                    <input
                      type="radio"
                      name={`offer-${id}`}
                      value={q}
                      checked={quantity === q}
                      onChange={() => choose(q)}
                    />
                    <strong>{q}</strong>
                    <span>{unit(q)}</span>
                    <small>
                      {offerContents(id, q).jars}{" "}
                      {offerContents(id, q).jars === 1 ? "frasco" : "frascos"}
                    </small>
                  </label>
                ))}
              </div>
            </fieldset>
            <p
              className="selection-summary"
              aria-live="polite"
              aria-atomic="true"
            >
              {contents.description} · {contents.jars}{" "}
              {contents.jars === 1 ? "frasco" : "frascos"} no total
            </p>
            <div className="purchase-action">
              {available ? (
                <>
                  <strong className="price">
                    {formatPrice(offer.priceInCents!)}
                  </strong>
                  <a href={offer.checkoutUrl!} className="button button--wide">
                    Comprar {contents.label}
                    <ArrowRight size={18} aria-hidden="true" />
                  </a>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="button button--wide button--soon"
                    disabled
                  >
                    Disponível em breve
                  </button>
                  <p className="purchase-note">
                    Valores e compra pelo site estarão disponíveis em breve.
                  </p>
                </>
              )}
            </div>
            {available && (
              <div className="commercial-tabs">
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
            )}
            {id === "kit" && (
              <p className="kit-links">
                Prefere escolher separadamente?{" "}
                {lineIds.map((pid) => (
                  <Link to={`/${pid}`} key={pid}>
                    {products[pid].name}
                  </Link>
                ))}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProductInformation({ id }: { id: SingleProductId }) {
  const p = products[id];
  return (
    <section
      className={`information information--${id} section`}
      aria-labelledby="information-title"
    >
      <div className="wrap information-grid">
        <div className="information-formula">
          <p className="eyebrow">O cuidado de perto</p>
          <h2 id="information-title">Na fórmula de {p.name}.</h2>
          <p>
            Ingredientes e concentrações conforme o rótulo. Consulte a
            composição completa quando quiser.
          </p>
          <FormulaList id={id} limit={6} />
          <CompositionButton id={id} />
        </div>
        <div className="information-details">
          <details open>
            <summary>
              Como usar
              <Plus size={18} aria-hidden="true" />
            </summary>
            <p>{p.preparation}</p>
          </details>
          <details>
            <summary>
              Composição completa
              <Plus size={18} aria-hidden="true" />
            </summary>
            <p>
              A fórmula completa reúne todos os ingredientes e suas quantidades,
              conforme o rótulo.
            </p>
            <CompositionButton id={id} />
          </details>
          <details>
            <summary>
              Conservação
              <Plus size={18} aria-hidden="true" />
            </summary>
            <p>
              Conservar ao abrigo da luz, calor e umidade. Siga as orientações
              da embalagem e a orientação profissional.
            </p>
          </details>
          <Link to={`/sac?produto=${id}&quantidade=1`} className="help-link">
            <span>Tem uma dúvida sobre {p.name}?</span>
            <strong>
              Fale com a equipe
              <ArrowRight size={16} aria-hidden="true" />
            </strong>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function RelatedProducts({ id }: { id: SingleProductId }) {
  const kit = products.kit;
  return (
    <section
      className="line line--related section"
      aria-labelledby="related-title"
    >
      <div className="wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Explore a linha</p>
            <h2 id="related-title">O cuidado continua.</h2>
          </div>
          <Link to="/#produtos" className="text-link">
            Ver todos os produtos
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="line-grid">
          {lineIds
            .filter((pid) => pid !== id)
            .map((pid) => (
              <LineCard id={pid} key={pid} />
            ))}
          <Link to="/#rituais" className="line-card line-card--kit">
            <div className="line-card-figure line-card-figure--photo">
              <img
                src={assetUrl("/images/kit-refined-640.webp")}
                width="640"
                height="640"
                alt={kit.imageAlt}
                loading="lazy"
              />
            </div>
            <div className="line-card-body">
              <h3>Kit</h3>
              <p className="line-card-category">Balance + Hydra · {kit.size}</p>
              <p className="line-card-text">
                Limpeza e hidratação juntas, com um frasco de cada produto.
              </p>
              <span className="text-link">
                Conhecer o kit
                <ArrowRight size={17} aria-hidden="true" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ProductDetails({ id }: { id: SingleProductId }) {
  return (
    <>
      <ProductOffer id={id} productPage />
      <ProductInformation id={id} />
      <RelatedProducts id={id} />
    </>
  );
}
