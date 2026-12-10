import { Link } from "react-router-dom";
import { Droplets, Flower2, Leaf } from "lucide-react";
import { assetUrl } from "./paths";

export function BannerHero() {
  return (
    <section
      className="dona-banner hero"
      data-enter
      aria-labelledby="banner-title"
    >
      <div className="dona-banner-scene">
        <div className="dona-banner-ambient" aria-hidden="true" />
        <picture className="dona-banner-background">
          <source
            media="(max-height: 550px) and (min-width: 480px)"
            srcSet={assetUrl("/images/hero-background-desktop.webp")}
          />
          <source
            media="(max-width: 600px)"
            srcSet={assetUrl("/images/hero-background-mobile.webp")}
          />
          <source
            media="(max-width: 999px)"
            srcSet={assetUrl("/images/hero-background-tablet.webp")}
          />
          <img
            className="dona-banner-image"
            src={assetUrl("/images/hero-background-desktop.webp")}
            alt="Balance e Hydra sobre pedra clara, com rosas e linho lilás"
            width="1774"
            height="887"
            fetchPriority="high"
          />
        </picture>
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
            <Link to="/#rituais" className="ritual-action dona-banner-cta">
              Conhecer o kit
            </Link>
          </div>
        </div>
      </div>
      <div className="dona-banner-ribbon" aria-label="Cuidados Dona de Mim">
        <span>
          <Flower2 size={20} aria-hidden="true" />
          Limpeza íntima
        </span>
        <span>
          <Droplets size={20} aria-hidden="true" />
          Hidratação íntima
        </span>
        <span>
          <Leaf size={20} aria-hidden="true" />
          Composição completa
        </span>
      </div>
    </section>
  );
}
