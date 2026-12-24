import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { App } from "./App";
import { products } from "./data";
import { basePath } from "./paths";

const homeDescription =
  "Balance, Hydra e Fresh: limpeza, hidratação e frescor para o cuidado íntimo feminino. Conheça a linha Dona de Mim.";
export const pages = [
  {
    path: "/",
    title: "Dona de Mim — De corpo inteiro.",
    description: homeDescription,
  },
  { path: "/comprar", title: "Comprar | Dona de Mim", description: homeDescription },
  ...(["balance", "hydra", "fresh"] as const).map((id) => ({
    path: `/${id}`,
    title: `${products[id].name} | Dona de Mim`,
    description: `${products[id].title} ${products[id].description}`,
    image: products[id].image,
  })),
  {
    path: "/sac",
    title: "SAC e atendimento | Dona de Mim",
    description:
      "Fale com a equipe Dona de Mim sobre produtos, pedidos, entregas ou trocas.",
  },
  {
    path: "/404",
    title: "Página não encontrada | Dona de Mim",
    description: "Volte para a Dona de Mim e encontre o seu ritual.",
  },
];

export function renderPage(path: string) {
  return renderToString(
    <MemoryRouter
      basename={basePath || "/"}
      initialEntries={[`${basePath}${path}`]}
    >
      <App />
    </MemoryRouter>,
  );
}
