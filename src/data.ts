import type { ProductId } from "./commerce";
export type Product = {
  id: ProductId;
  name: string;
  moment: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  imageMobile?: string;
  packshot?: string;
  flavor?: string;
  dose?: string;
  size: string;
  preparation: string;
  compositionNote?: string;
  ingredients: [string, string][];
};
export const products: Record<ProductId, Product> = {
  balance: {
    id: "balance",
    name: "Balance",
    moment: "Espuma de limpeza íntima",
    title: "Cuidado delicado para a sua rotina íntima.",
    description:
      "Espuma de limpeza íntima com própolis, betaína, inulina e pantenol. Frasco de 150 ml.",
    image: "/images/intro-balance.webp",
    imageAlt: "Balance em uma ambientação de pedra clara, linho e luz natural",
    imageWidth: 1120,
    imageHeight: 1120,
    packshot: "/images/balance-official.webp",
    size: "150 ml",
    preparation:
      "Aplicar na área íntima diariamente ou conforme orientação profissional.",
    ingredients: [
      ["Própolis", "2%"],
      ["Betaína", "0,8%"],
      ["Inulina", "0,5%"],
      ["Pantenol", "0,5%"],
      ["Óleo essencial de melaleuca", "0,2%"],
      ["Beta-glucana", "0,2%"],
      ["Ácido lático", "Q.S."],
      ["Essência", "Q.S."],
      ["Conservante", "Q.S."],
      ["Espuma íntima q.s.p.", "150 ml"],
    ],
  },
  hydra: {
    id: "hydra",
    name: "Hydra",
    moment: "Gel hidratante íntimo",
    title: "Hidratação delicada para sentir-se bem.",
    description:
      "Gel hidratante íntimo com ácido hialurônico, glicerina e pantenol. Frasco de 120 g.",
    image: "/images/intro-hydra.webp",
    imageAlt: "Hydra sobre pedra clara, com linho e fundo malva",
    imageWidth: 1120,
    imageHeight: 1120,
    packshot: "/images/hydra-official.webp",
    size: "120 g",
    preparation:
      "Aplicar na área íntima diariamente ou conforme orientação profissional.",
    ingredients: [
      ["Ácido hialurônico", "3%"],
      ["Glicerina", "3%"],
      ["TCM", "1%"],
      ["Esqueleno", "1%"],
      ["Pantenol", "0,5%"],
      ["Beta-glucana", "0,2%"],
      ["Essência", "0,1%"],
      ["Conservante", "Q.S."],
      ["Gel creme hidratante íntimo q.s.p.", "120 g"],
    ],
  },
  fresh: {
    id: "fresh",
    name: "Fresh",
    moment: "Desodorante íntimo em roll-on",
    title: "Frescor em um gesto prático que acompanha o seu ritmo.",
    description:
      "O cuidado íntimo em uma aplicação roll-on. Com Hexatrate, betaína, pantenol, Matte Sense e óleo de lavanda. Frasco de 70 ml.",
    image: "/images/fresh-campaign.webp",
    imageAlt: "Fresh sobre pedra clara, com rosas e fundo sálvia",
    imageWidth: 1120,
    imageHeight: 1120,
    packshot: "/images/fresh-official-20261211.webp",
    size: "70 ml",
    preparation:
      "Aplicar nas áreas pelo menos duas vezes ao dia, ou conforme orientação profissional.",
    ingredients: [
      ["Hexatrate", "6,5%"],
      ["Betaína", "0,2%"],
      ["Pantenol", "0,1%"],
      ["Matte Sense", "0,1%"],
      ["Óleo de lavanda", "0,1%"],
      ["Base roll-on íntimo q.s.p.", "70 g"],
    ],
    compositionNote:
      "O rótulo apresenta o produto com 70 ml e indica a base da composição como q.s.p. 70 g. As informações acima reproduzem essas indicações.",
  },
  kit: {
    id: "kit",
    name: "Kit Balance + Hydra",
    moment: "Limpeza e hidratação",
    title: "Dois cuidados para a sua intimidade.",
    description:
      "Balance para a limpeza. Hydra para a hidratação. Dois produtos para incluir o cuidado íntimo na sua rotina.",
    image: "/images/hero.webp",
    imageAlt: "Balance e Hydra sobre pedra natural com rosas e linho",
    imageWidth: 1672,
    imageHeight: 941,
    size: "150 ml + 120 g",
    preparation:
      "Siga o modo de uso de cada embalagem e a orientação profissional.",
    ingredients: [],
  },
};
export const faqs: string[][] = [];
