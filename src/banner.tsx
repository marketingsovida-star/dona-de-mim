import { Link } from "react-router-dom";
import { Droplets, Flower2, Leaf, ListChecks } from "lucide-react";
import { assetUrl } from "./paths";

const faixa = [
  [Flower2, "Balance · espuma de limpeza íntima"],
  [Droplets, "Hydra · gel hidratante íntimo"],
  [Leaf, "Fresh · desodorante íntimo em roll-on"],
  [ListChecks, "Composição completa de cada fórmula"],
] as const;

export function BannerHero() {
  return (
    <section
      className="dona-banner"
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
            <h1 id="banner-title">De corpo inteiro.</h1>
            <p className="dona-banner-description">
              <span className="dona-banner-description-full">
                Limpeza delicada com <strong>Balance</strong> e hidratação com{" "}
                <strong>Hydra.</strong> Um kit com espuma de 150 ml e gel de
                120 g para o seu cuidado íntimo.
              </span>
              <span className="dona-banner-description-medium">
                Limpeza com <strong>Balance</strong> e hidratação com{" "}
                <strong>Hydra.</strong> Um kit com espuma de 150 ml e gel de
                120 g para sua rotina.
              </span>
              <span className="dona-banner-description-compact">
                <strong>Balance</strong> para limpar e <strong>Hydra</strong>{" "}
                para hidratar. Espuma de 150 ml e gel de 120 g.
              </span>
            </p>
            <Link to="/comprar#rituais" className="cta dona-banner-cta">
              Conhecer o kit
            </Link>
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
