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
