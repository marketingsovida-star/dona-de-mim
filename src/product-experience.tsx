import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Headphones, Plus } from "lucide-react";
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
  },
  hydra: {
    number: "02",
    verb: "Hidratar",
    noun: "Hidratação",
    anchor: "hydra-ativos",
  },
  fresh: {
    number: "03",
    verb: "Refrescar",
    noun: "Frescor",
    anchor: "fresh",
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

export function ProductLineIntro() {
  return (
    <section className="line-intro" id="produtos" aria-labelledby="line-title">
      <div className="product-wrap">
        <div className="line-intro-heading">
          <p className="product-eyebrow">A linha Dona de Mim</p>
          <h2 id="line-title">Escolha o seu cuidado.</h2>
          <p>
            Limpeza, hidratação e frescor.
            <br />
            Três produtos para conhecer no seu tempo.
          </p>
        </div>
        <nav className="line-index" aria-label="Conheça os produtos">
          {lineIds.map((id) => (
            <a href={`#${chapters[id].anchor}`} key={id}>
              <span className="line-number">{chapters[id].number}</span>
              <span>
                <strong>{products[id].name}</strong>
                <small>
                  {chapters[id].noun} · {products[id].size}
                </small>
              </span>
              <ArrowUpRight size={22} aria-hidden="true" />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

export function ProductChapter({ id }: { id: SingleProductId }) {
  const p = products[id],
    chapter = chapters[id];
  return (
    <section
      className={`product-chapter product-chapter--${id}`}
      id={chapter.anchor}
      aria-labelledby={`${id}-chapter-title`}
    >
      <div className="product-wrap chapter-grid">
        <Link
          to={`/${id}`}
          className="chapter-photo"
          data-moment={id === "balance" ? "picture-develops" : undefined}
          data-moment-opts='{"look":"film","duration":1200}'
          aria-label={`Conhecer ${p.name}`}
        >
          <img
            src={assetUrl(p.image)}
            srcSet={`${assetUrl(smallPhoto(id))} 560w, ${assetUrl(p.image)} 1120w`}
            sizes="(max-width: 760px) calc(100vw - 40px), 46vw"
            width="1120"
            height="1120"
            loading="lazy"
            alt={p.imageAlt}
          />
        </Link>
        <div className="chapter-copy">
          <p className="product-eyebrow">
            <span>{chapter.number}</span> {chapter.verb}
          </p>
          <p className="chapter-category">
            {p.moment} · {p.size}
          </p>
          <h2 id={`${id}-chapter-title`}>{p.name}</h2>
          <p className="chapter-title">{p.title}</p>
          <p className="chapter-description">{p.description}</p>
          <div className="chapter-ingredients">
            <span>Na fórmula</span>
            <p>
              {p.ingredients
                .slice(0, 3)
                .map(([name]) => name)
                .join(" · ")}
            </p>
          </div>
          <div className="chapter-actions">
            <Link to={`/${id}`} className="catalog-action">
              Conhecer {p.name}
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
            <CompositionButton id={id} />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductPack({
  id,
  quantity,
  thumbnail = false,
}: {
  id: ProductId;
  quantity: Quantity;
  thumbnail?: boolean;
}) {
  return (
    <div
      className={`product-pack product-pack--${id}${thumbnail ? " product-pack--thumbnail" : ""}`}
      data-quantity={quantity}
      aria-label={
        thumbnail ? undefined : offerContents(id, quantity).description
      }
      aria-hidden={thumbnail || undefined}
    >
      {Array.from({ length: quantity }, (_, index) => (
        <div className="product-pack-pair" key={index}>
          {(id === "kit" ? (["balance", "hydra"] as const) : [id]).map(
            (pid) => (
              <div className={`pack-bottle pack-bottle--${pid}`} key={pid}>
                <img
                  src={assetUrl(
                    thumbnail
                      ? `/images/${pid}-pack-thumb.webp`
                      : products[pid].packshot!,
                  )}
                  width={pid === "fresh" ? 1122 : 1254}
                  height={pid === "fresh" ? 1402 : 1254}
                  alt={
                    thumbnail
                      ? ""
                      : `${products[pid].name}, ${products[pid].size}`
                  }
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
  const contact = `/sac?${new URLSearchParams({ produto: id, quantidade: String(quantity) })}`;
  const Heading = productPage ? "h1" : "h2";
  return (
    <section
      className={`product-offer product-offer--${id}${productPage ? " product-offer--page" : ""}`}
      id={id === "kit" ? "rituais" : "escolher"}
      aria-labelledby={titleId}
    >
      <div className="product-wrap">
        {productPage && (
          <nav className="product-breadcrumb" aria-label="Localização">
            <Link to="/#produtos">
              <ArrowLeft size={15} aria-hidden="true" />
              Toda a linha
            </Link>
            <span aria-hidden="true">/</span>
            <span>{p.name}</span>
          </nav>
        )}
        <div className="product-offer-grid">
          <div className="product-heading">
            <p className="product-eyebrow">
              {p.moment} · {p.size}
            </p>
            <Heading id={titleId}>{p.name}</Heading>
            <p className="product-heading-line">
              {id === "kit" ? "Dois cuidados, um kit." : p.title}
            </p>
          </div>
          <div className="product-gallery">
            <div
              className={`product-stage${view === "pack" ? " product-stage--pack" : ""}`}
              data-moment={productPage ? "picture-develops" : undefined}
              data-moment-opts='{"look":"film","duration":1200}'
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
                  sizes="(max-width: 760px) calc(100vw - 40px), 49vw"
                  width={id === "kit" ? 1254 : 1120}
                  height={id === "kit" ? 1254 : 1120}
                  alt={p.imageAlt}
                  loading={productPage ? "eager" : "lazy"}
                  fetchPriority={productPage ? "high" : "auto"}
                />
              )}
            </div>
            <div
              className="product-gallery-views"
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
                  width="90"
                  height="90"
                  loading="lazy"
                />
                <span>Na rotina</span>
              </button>
              <button
                type="button"
                aria-label="Ver embalagens"
                aria-pressed={view === "pack"}
                onClick={() => setView("pack")}
              >
                <div className="product-thumb-pack">
                  <ProductPack id={id} quantity={1} thumbnail />
                </div>
                <span>Embalagens</span>
              </button>
            </div>
          </div>
          <div className="product-purchase-panel">
            <p className="product-description">{p.description}</p>
            <dl className="product-facts">
              <div>
                <dt>{id === "kit" ? "Em cada kit" : "Apresentação"}</dt>
                <dd>
                  {id === "kit"
                    ? "1 Balance + 1 Hydra"
                    : id === "fresh"
                      ? "Roll-on"
                      : id === "balance"
                        ? "Espuma"
                        : "Gel"}
                </dd>
              </div>
              <div>
                <dt>Conteúdo</dt>
                <dd>{p.size}</dd>
              </div>
            </dl>
            <fieldset className="product-quantities">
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
                    <span>
                      {id === "kit"
                        ? q === 1
                          ? "kit"
                          : "kits"
                        : q === 1
                          ? "unidade"
                          : "unidades"}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
            <p
              className="product-selection-summary"
              aria-live="polite"
              aria-atomic="true"
            >
              {contents.description} · {contents.jars}{" "}
              {contents.jars === 1 ? "frasco" : "frascos"} no total
            </p>
            <div className="product-price">
              {available ? (
                <strong>{formatPrice(offer.priceInCents!)}</strong>
              ) : (
                <p>Valores e disponibilidade com a equipe</p>
              )}
            </div>
            {available ? (
              <a
                href={offer.checkoutUrl!}
                className="catalog-action product-purchase-action"
              >
                Comprar {contents.label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ) : (
              <Link
                to={contact}
                className="catalog-action product-purchase-action"
              >
                Consultar com a equipe
                <ArrowUpRight size={18} aria-hidden="true" />
              </Link>
            )}
            <p className="product-contact-note">
              <Headphones size={15} aria-hidden="true" />
              Atendimento da Dona de Mim para ajudar na sua escolha.
            </p>
            <div className="product-commercial-tabs">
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
          </div>
        </div>
        {id === "kit" && (
          <div className="product-kit-links">
            <span>Prefere escolher separadamente?</span>
            <div>
              {lineIds.map((pid) => (
                <Link to={`/${pid}`} key={pid}>
                  {products[pid].name}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function ProductInformation({ id }: { id: SingleProductId }) {
  const p = products[id];
  return (
    <section
      className={`product-formula-section product-formula-section--${id}`}
      aria-labelledby="product-formula-section-title"
    >
      <div className="product-wrap information-grid">
        <div className="information-formula">
          <p className="product-eyebrow">O cuidado de perto</p>
          <h2 id="product-formula-section-title">Na fórmula de {p.name}.</h2>
          <p>Conheça os ingredientes que fazem parte deste cuidado.</p>
          <dl>
            {p.ingredients.slice(0, 3).map(([name, amount]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{amount}</dd>
              </div>
            ))}
          </dl>
          <CompositionButton id={id} />
        </div>
        <div className="information-accordions">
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
          <Link to={`/sac?produto=${id}&quantidade=1`} className="product-help">
            Tem uma dúvida sobre {p.name}?
            <span>
              Fale com a equipe
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function RelatedProducts({ id }: { id: SingleProductId }) {
  return (
    <section className="related-products" aria-labelledby="related-title">
      <div className="product-wrap">
        <div className="related-heading">
          <div>
            <p className="product-eyebrow">Explore a linha</p>
            <h2 id="related-title">O cuidado continua.</h2>
          </div>
          <Link to="/#produtos">
            Ver todos os produtos
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <div className="related-grid">
          {lineIds
            .filter((pid) => pid !== id)
            .map((pid) => (
              <Link
                to={`/${pid}`}
                key={pid}
                className={`related-product related-product--${pid}`}
              >
                <div className="related-photo">
                  <img
                    src={assetUrl(`/images/${pid}-scene-160.webp`)}
                    srcSet={`${assetUrl(`/images/${pid}-scene-160.webp`)} 160w, ${assetUrl(`/images/${pid}-scene-280.webp`)} 280w`}
                    sizes="(max-width: 360px) 84px, (max-width: 1000px) 104px, 140px"
                    alt={products[pid].imageAlt}
                    width="560"
                    height="560"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="product-eyebrow">
                    {chapters[pid].noun} · {products[pid].size}
                  </p>
                  <h3>{products[pid].name}</h3>
                  <p>{products[pid].moment}</p>
                </div>
                <ArrowUpRight size={22} aria-hidden="true" />
              </Link>
            ))}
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
