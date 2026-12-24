import { Link } from "react-router-dom";
import { Droplets, Flower2, Leaf, ListChecks } from "lucide-react";
import { assetUrl } from "./paths";

const faixa = [
  [Flower2, "Balance · espuma de limpeza íntima"],
  [Droplets, "Hydra · gel hidratante íntimo"],
  [Leaf, "Fresh · desodorante íntimo em roll-on"],
  [ListChecks, "Composição completa de cada fórmula"],
] as const;

export function BannerHero({ editorial = false }: { editorial?: boolean }) {
  return (
    <section
      className={editorial ? "dona-banner dm-hero" : "dona-banner"}
      aria-labelledby="banner-title"
    >
      <div className="dona-banner-scene">
        <div className="dona-banner-ambient" aria-hidden="true" />
        <div className="dona-banner-background">
          <img
            className="dona-banner-image"
            src={assetUrl("/images/banner-garden-20261211.webp")}
            srcSet={`${assetUrl("/images/banner-garden-20261211-1280.webp")} 1280w, ${assetUrl("/images/banner-garden-20261211.webp")} 1920w`}
            sizes="(max-width: 999px) 200vw, 100vw"
            alt="Hydra, Balance e Fresh entre rosas, sobre pedra natural junto à água"
            width="1920"
            height="1080"
            fetchPriority="high"
          />
        </div>
        <div className="dona-banner-copy">
          <div className="dona-banner-message">
            {editorial ? (
              <>
                <h1 id="banner-title">
                  Você escolhe a dedo o que passa no rosto.{" "}
                  <em>E na região íntima, usa o quê?</em>
                </h1>
                <p className="dona-banner-description">
                  <span className="dona-banner-description-full">
                    Espuma, gel e desodorante para a parte externa. Três
                    produtos para o banho, para depois do banho e para o resto
                    do dia.
                  </span>
                  <span className="dona-banner-description-medium">
                    Espuma, gel e desodorante para a parte externa. Do banho ao
                    resto do dia.
                  </span>
                  <span className="dona-banner-description-compact">
                    Espuma, gel e desodorante para a parte externa.
                  </span>
                </p>
                <Link to="/#rotina" className="cta dona-banner-cta">
                  Conhecer a linha
                </Link>
              </>
            ) : (
              <>
                <h1 id="banner-title">De corpo inteiro.</h1>
                <p className="dona-banner-description">
                  <span className="dona-banner-description-full">
                    Limpeza delicada com <strong>Balance</strong> e hidratação
                    com <strong>Hydra.</strong> Um kit com espuma de 150 ml e
                    gel de 120 g para o seu cuidado íntimo.
                  </span>
                  <span className="dona-banner-description-medium">
                    Limpeza com <strong>Balance</strong> e hidratação com{" "}
                    <strong>Hydra.</strong> Um kit com espuma de 150 ml e gel de
                    120 g para sua rotina.
                  </span>
                  <span className="dona-banner-description-compact">
                    <strong>Balance</strong> para limpar e{" "}
                    <strong>Hydra</strong> para hidratar. Espuma de 150 ml e gel
                    de 120 g.
                  </span>
                </p>
                <Link to="/comprar#rituais" className="cta dona-banner-cta">
                  Conhecer o kit
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="faixa" aria-label="A linha Dona de Mim">
        <div className="faixa-trilho">
          {[0, 1, 2, 3].map((n) => (
            <div key={n} aria-hidden={n > 0 || undefined}>
              {faixa.map(([Icon, text]) => (
                <span key={text}>
                  <Icon size={21} strokeWidth={1.5} aria-hidden="true" />
                  {text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
