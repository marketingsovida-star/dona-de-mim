import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Menu, X, Flower2 } from "lucide-react";
import { EditorialHome } from "./editorial-home";
import { BannerHero } from "./banner";
import { products } from "./data";
import { assetUrl } from "./paths";
import { SupportPage } from "./support-page";
import { RitualCare, RitualFAQ } from "./ritual-experience";
import {
  ProductChapter,
  ProductOffer,
  ProductDetails,
} from "./product-experience";
import type { SingleProductId } from "./commerce";
function Meta({
  title = "Dona de Mim — De corpo inteiro.",
  description = "Balance, Hydra e Fresh: limpeza, hidratação e frescor para o seu cuidado íntimo. Conheça a linha Dona de Mim.",
  image = "/images/banner-garden-20261211.webp",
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
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    if (hash) {
      const frame = requestAnimationFrame(() =>
        document.getElementById(hash.slice(1))?.scrollIntoView(),
      );
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash, key]);
  return null;
}
function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const home = location.pathname.replace(/\/$/, "") === "/comprar";
  const hasBanner = home || location.pathname === "/";
  const [afterBanner, setAfterBanner] = useState(false);
  useEffect(() => {
    setAfterBanner(false);
    if (!hasBanner) return;
    const banner = document.querySelector(".dona-banner");
    if (!banner) return;
    const update = () => {
      const passed = banner.getBoundingClientRect().bottom <= 0;
      setAfterBanner(passed);
      if (!passed) setOpen(false);
    };
    const observer = new IntersectionObserver(update, {
      threshold: [0, 0.001],
    });
    observer.observe(banner);
    window.addEventListener("resize", update);
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [hasBanner, location.pathname]);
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
      <NavLink to="/fresh">Fresh</NavLink>
      <Link to={home ? "/comprar#duvidas" : "/#duvidas"}>Dúvidas</Link>
      <NavLink to="/sac">Atendimento</NavLink>
      <Link to={home ? "/comprar#rituais" : "/#rituais"} className="cta cta--small nav-cta">
        Conhecer o kit
      </Link>
    </>
  );
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header
        className={`header${hasBanner ? ` header--after-banner${afterBanner ? " header--visible" : ""}` : ""}`}
        inert={hasBanner && !afterBanner}
        aria-hidden={hasBanner && !afterBanner ? true : undefined}
      >
        <div className="header-inner">
          <Link to="/" className="brand" aria-label="Dona de Mim, início">
            <img
              src={assetUrl("/brand/logo-cabecalho.svg")}
              alt="Dona de Mim"
              width="188"
              height="40"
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
  const path = useLocation().pathname;
  const home = path.replace(/\/$/, "") === "/comprar";
  return (
    <footer className="footer">
      <div className="wrap">
        <Link to="/" className="footer-logo" aria-label="Dona de Mim, início" />
        <p className="footer-lema">De corpo inteiro.</p>
        <nav className="footer-nav" aria-label="Rodapé">
          <Link to="/balance">Balance</Link>
          <Link to="/hydra">Hydra</Link>
          <Link to="/fresh">Fresh</Link>
          <Link to={home ? "/comprar#rituais" : "/#rituais"}>Kit</Link>
          <Link to={home ? "/comprar#duvidas" : "/#duvidas"}>Dúvidas</Link>
          <Link to="/sac">Atendimento</Link>
        </nav>
        {!home && path !== "/" && <Link to="/comprar" style={{marginTop:18,color:"var(--marfim)"}}>Ver todas as opções de compra</Link>}
        <p className="footer-warning">
          Cosméticos de uso externo. Siga o modo de uso da embalagem.
        </p>
        <p className="footer-copy">
          © 2026 Dona de Mim. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
function Home() {
  return (
    <>
      <Meta title="Comprar | Dona de Mim" />
      <BannerHero />
      <div id="produtos" />
      <ProductChapter id="balance" />
      <ProductChapter id="hydra" />
      <ProductChapter id="fresh" />
      <ProductOffer id="kit" />
      <RitualCare />
      <RitualFAQ />
    </>
  );
}
function ProductPage({ id }: { id: SingleProductId }) {
  const p = products[id];
  return (
    <>
      <Meta
        title={`${p.name} | Dona de Mim`}
        description={p.description}
        image={p.image}
      />
      <ProductDetails id={id} />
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
          <Route path="/" element={<><Meta /><EditorialHome /></>} />
          <Route path="/comprar" element={<Home />} />
          <Route
            path="/balance"
            element={<ProductPage key="balance" id="balance" />}
          />
          <Route
            path="/hydra"
            element={<ProductPage key="hydra" id="hydra" />}
          />
          <Route
            path="/fresh"
            element={<ProductPage key="fresh" id="fresh" />}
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
              <div className="not-found wrap">
                <Meta title="Página não encontrada | Dona de Mim" />
                <Flower2 size={40} />
                <h1>Página não encontrada.</h1>
                <Link to="/" className="cta">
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
