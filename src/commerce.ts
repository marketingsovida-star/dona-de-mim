export type ProductId = "balance" | "hydra" | "fresh" | "kit";
export type SingleProductId = Exclude<ProductId, "kit">;
export type Quantity = 1 | 3 | 6;
export type Offer = { priceInCents: number | null; checkoutUrl: string | null };

export const quantities: Quantity[] = [1, 3, 6];

// Valores são totais em centavos; não são o preço unitário.
export const offers: Record<ProductId, Record<Quantity, Offer>> = {
  balance: {
    1: { priceInCents: 11990, checkoutUrl: "https://payt.site/r2Cz8yZ" },
    3: { priceInCents: 31989, checkoutUrl: "https://payt.site/zZC7l95" },
    6: { priceInCents: 52992, checkoutUrl: "https://payt.site/oMC83ln" },
  },
  hydra: {
    1: { priceInCents: 9490, checkoutUrl: "https://payt.site/8oClDyE" },
    3: { priceInCents: 25989, checkoutUrl: "https://payt.site/WOC68L8" },
    6: { priceInCents: 40992, checkoutUrl: "https://payt.site/VqCl1XV" },
  },
  fresh: {
    1: { priceInCents: 9990, checkoutUrl: "https://payt.site/1bCv25E" },
    3: { priceInCents: 26991, checkoutUrl: "https://payt.site/DdC94LA" },
    6: { priceInCents: 42990, checkoutUrl: "https://payt.site/ZyC1lEo" },
  },
  kit: {
    1: { priceInCents: 21490, checkoutUrl: "https://payt.site/KQC2GQk" },
    3: { priceInCents: 48390, checkoutUrl: "https://payt.site/R5CnALD" },
    6: { priceInCents: 77388, checkoutUrl: "https://payt.site/Q5CbEQw" },
  },
};

export function canPurchase(offer: Offer): boolean {
  if (
    !Number.isSafeInteger(offer.priceInCents) ||
    (offer.priceInCents ?? 0) <= 0
  )
    return false;
  try {
    const url = new URL(offer.checkoutUrl ?? "");
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

export function offerContents(product: ProductId, quantity: Quantity) {
  return {
    jars: quantity * (product === "kit" ? 2 : 1),

    label: `${quantity} ${product === "kit" ? (quantity === 1 ? "kit" : "kits") : quantity === 1 ? "unidade" : "unidades"}`,
    description:
      product === "kit"
        ? `${quantity} Balance + ${quantity} Hydra`
        : `${quantity} ${quantity === 1 ? "frasco" : "frascos"} de ${{ balance: "Balance", hydra: "Hydra", fresh: "Fresh" }[product]}`,
  };
}

export const formatPrice = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    cents / 100,
  );
