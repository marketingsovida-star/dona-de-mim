import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Menu, X, Flower2, ArrowUpRight, Leaf, Droplets } from "lucide-react";
import { products, fresh } from "./data";
import { assetUrl } from "./paths";
import { SupportPage } from "./support-page";
import {
  ProductAssurances,
  RitualCare,
  RitualFAQ,
  RitualOffer,
  RitualProductDetails,
  RitualProductSection,
} from "./ritual-experience";
function Meta({
  title = "Dona de Mim — De corpo inteiro.",
  description = "Balance e Hydra: limpeza e hidratação para o seu cuidado íntimo. Conheça a linha Dona de Mim.",
  image = "/images/hero-background-desktop.webp",
}: {
  title?: string;
  description?: string;
  image?: string;
}) {
  useEffect(() => {
    document.title = title;
    for (const [name, content] of [
      ["description", description],
      ["og:title", title],
      ["og:description", description],
      ["og:image", new URL(assetUrl(image), location.origin).href],
    ]) {
      const attr = name.startsWith("og:") ? "property" : "name";
      let el = document.head.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.append(el);
      }
      el.setAttribute("content", content);
    }
  }, [title, description, image]);
  return null;
}
function Navigation() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}
function Motion() {
  useEffect(() => {
    let disposed = false;
    const cleanups: Array<() => void> = [];
    Promise.all([
      import(/* @vite-ignore */ assetUrl("/assets/taste/motion/motion.js")),
      import(/* @vite-ignore */ assetUrl("/assets/taste/moments/moments.js")),
    ])
      .then(async ([motion, moments]) => {
        if (disposed) return;
        motion.refresh();
        for (const host of document.querySelectorAll<HTMLElement>(
          "[data-moment]",
        )) {
          const api = await moments.mount(host);
          if (disposed) api?.destroy?.();
          else if (api?.destroy) cleanups.push(() => api.destroy());
        }
      })
      .catch(() =>
        document.documentElement.classList.add("m-enter-done", "mo-safe"),
      );
    return () => {
      disposed = true;
      cleanups.forEach((fn) => fn());
    };
  }, []);
  return null;
}
function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);
  useEffect(() => setOpen(false), [location.pathname, location.hash]);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
      if (e.key === "Tab") {
        const links = Array.from(menu.current?.querySelectorAll("a") ?? []);
        const first = trigger.current,
          last = links.at(-1);
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first?.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open]);
  const links = (
    <>
      <NavLink to="/balance">Balance</NavLink>
      <NavLink to="/hydra">Hydra</NavLink>
      <Link to="/#fresh">
        Fresh <span className="nav-soon">em breve</span>
      </Link>
      <Link to="/#duvidas">Dúvidas</Link>
      <NavLink to="/sac">Atendimento</NavLink>
    </>
  );
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="header">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="Dona de Mim, início">
            <img
              src={assetUrl("/brand/logo-horizontal.svg")}
              alt="Dona de Mim"
              width="225"
              height="48"
            />
          </Link>
          <nav className="desktop-nav" aria-label="Navegação principal">
            {links}
          </nav>
          <button
            type="button"
            className="menu-button"
            ref={trigger}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav
            ref={menu}
            id="mobile-nav"
            className="mobile-nav"
            aria-label="Navegação de celular"
            onClick={() => setOpen(false)}
          >
            {links}
          </nav>
        )}
      </header>
    </>
  );
}
function Footer() {
  return (
    <footer className="ritual-footer">
      <div className="ritual-footer-inner">
        <div className="ritual-footer-brand">
          <Link to="/" aria-label="Dona de Mim, início">
            <img
              src={assetUrl("/brand/logo-horizontal.svg")}
              alt="Dona de Mim"
              width="300"
              height="64"
            />
          </Link>
          <p>De corpo inteiro.</p>
        </div>
        <p className="ritual-footer-warning">
          Siga as orientações da embalagem e a orientação profissional para o
          seu cuidado íntimo.
        </p>
        <div className="ritual-footer-bottom">
          <p>© 2026 Dona de Mim. Todos os direitos reservados.</p>
          <div>
            <Link to="/sac">Atendimento</Link>
            <Link to="/#duvidas">Dúvidas frequentes</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
function Hero() {
  return (
    <section
      className="dona-hero hero"
      data-enter
      data-product="Balance e Hydra"
      aria-labelledby="hero-title"
    >
      <div className="dona-hero-scene">
        <picture className="dona-hero-background">
          <source
            media="(max-width: 600px)"
            srcSet={assetUrl("/images/hero-background-mobile.webp")}
          />
          <source
            media="(max-width: 999px)"
            srcSet={assetUrl("/images/hero-background-tablet.webp")}
          />
          <img
            className="dona-hero-image"
            src={assetUrl("/images/hero-background-desktop.webp")}
            alt="Balance e Hydra sobre pedra clara, com rosas e linho lilás"
            width="1774"
            height="887"
            fetchPriority="high"
          />
        </picture>
        <div className="dona-hero-inner">
          <div className="dona-hero-content">
            <p className="dona-eyebrow">Dona de Mim · De corpo inteiro.</p>
            <h1 id="hero-title">
              Cuidado íntimo,
              <br />
              no seu tempo.
            </h1>
            <p className="hero__lead">
              Balance para limpar. Hydra para hidratar.
              <br />O cuidado que cabe na sua rotina.
            </p>
            <div className="hero-actions">
              <Link to="/#rituais" className="ritual-action">
                Conhecer o kit <ArrowUpRight size={18} />
              </Link>
              <a href="#produtos" className="hero-secondary">
                Ver os produtos
              </a>
            </div>
            <p className="hero-fact">
              Balance 150 ml <span>+</span> Hydra 120 g
            </p>
            <div className="hero-signature" aria-hidden="true">
              <img
                src={assetUrl("/brand/symbol.svg")}
                alt=""
                width="48"
                height="55"
              />
              <span>
                A liberdade de cuidar
                <br />
                do que é seu.
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="dona-ribbon">
        <span>
          <Flower2 />
          Limpeza com Balance
        </span>
        <span>
          <Droplets />
          Hidratação com Hydra
        </span>
        <span>
          <Leaf />
          Cuidado no seu tempo
        </span>
      </div>
    </section>
  );
}

function Fresh() {
  return (
    <section id="fresh" className="fresh-section" aria-labelledby="fresh-title">
      <div className="fresh-inner">
        <div className="fresh-image">
          <img
            src={assetUrl(fresh.image)}
            alt="Fresh, desodorante íntimo em roll-on da Dona de Mim, no conceito visual da linha"
            width="1151"
            height="1367"
            loading="lazy"
          />
        </div>
        <div className="fresh-copy">
          <p className="dona-eyebrow">Em breve na sua rotina</p>
          <h2 id="fresh-title">{fresh.name}</h2>
          <p className="fresh-category">{fresh.category}</p>
          <p className="fresh-tagline">{fresh.title}</p>
          <p>{fresh.description}</p>
          <span className="fresh-status">{fresh.status}</span>
        </div>
      </div>
    </section>
  );
}
function Home() {
  return (
    <>
      <Meta />
      <Motion />
      <Hero />
      <RitualProductSection id="balance" />
      <RitualProductSection id="hydra" />
      <RitualOffer id="kit" />
      <Fresh />
      <RitualCare />
      <RitualFAQ />
    </>
  );
}
function ProductPage({ id }: { id: "balance" | "hydra" }) {
  const p = products[id];
  return (
    <>
      <Meta
        title={`${p.name} | Dona de Mim`}
        description={p.description}
        image={p.image}
      />
      <Motion />
      <ProductAssurances />
      <RitualOffer id={id} productPage />
      <RitualProductDetails id={id} />
    </>
  );
}
export function App() {
  return (
    <>
      <Navigation />
      <Header />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/balance"
            element={<ProductPage key="balance" id="balance" />}
          />
          <Route
            path="/hydra"
            element={<ProductPage key="hydra" id="hydra" />}
          />
          <Route
            path="/sac"
            element={
              <>
                <Meta
                  title="Atendimento | Dona de Mim"
                  description="Fale com a equipe Dona de Mim sobre produtos, pedidos e entregas."
                />
                <SupportPage />
              </>
            }
          />
          <Route path="/loja" element={<Navigate to="/#produtos" replace />} />
          <Route path="/kit" element={<Navigate to="/#rituais" replace />} />
          <Route
            path="*"
            element={
              <div className="not-found wrap section">
                <Meta title="Página não encontrada | Dona de Mim" />
                <Flower2 size={40} />
                <h1>Página não encontrada.</h1>
                <Link to="/" className="ritual-action">
                  Voltar ao início
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
