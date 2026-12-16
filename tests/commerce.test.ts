import test from "node:test";
import assert from "node:assert/strict";
import {
  canPurchase,
  offerContents,
  offers,
  quantities,
  type ProductId,
} from "../src/commerce.ts";

test("as 12 ofertas têm preços totais e destinos Payt exclusivos", () => {
  const prices: Record<ProductId, number[]> = {
    balance: [11990, 31989, 52992],
    hydra: [9490, 25989, 40992],
    fresh: [9990, 26991, 42990],
    kit: [21490, 48390, 77388],
  };
  assert.deepEqual(quantities, [1, 3, 6]);
  const links = new Set<string>();
  for (const id of Object.keys(prices) as ProductId[]) {
    quantities.forEach((q, i) => {
      const offer = offers[id][q];
      assert.equal(offer.priceInCents, prices[id][i]);
      assert.ok(canPurchase(offer));
      assert.equal(new URL(offer.checkoutUrl!).origin, "https://payt.site");
      links.add(offer.checkoutUrl!);
    });
  }
  assert.equal(links.size, 12);
});

test("avulsos e kits mantêm quantidades de frascos", () => {
  for (const q of quantities) {
    assert.equal(offerContents("balance", q).jars, q);
    assert.equal(offerContents("hydra", q).jars, q);
    assert.equal(offerContents("fresh", q).jars, q);
    assert.equal(
      offerContents("fresh", q).description,
      `${q} ${q === 1 ? "frasco" : "frascos"} de Fresh`,
    );
    assert.equal(offerContents("kit", q).jars, q * 2);
    assert.equal(
      offerContents("kit", q).description,
      `${q} Balance + ${q} Hydra`,
    );
  }
});

test("compras só são liberadas com valor válido em centavos e destino HTTPS", () => {
  assert.equal(
    canPurchase({
      priceInCents: 19990,
      checkoutUrl: "https://checkout.example.com/kit-1",
    }),
    true,
  );
  for (const price of [
    null,
    0,
    -1,
    199.9,
    NaN,
    Infinity,
    Number.MAX_SAFE_INTEGER + 1,
  ]) {
    assert.equal(
      canPurchase({
        priceInCents: price,
        checkoutUrl: "https://checkout.example.com/kit-1",
      }),
      false,
    );
  }
  for (const url of [
    null,
    "",
    "#",
    "/checkout",
    "http://checkout.example.com",
    "javascript:alert(1)",
    "https://user:password@example.com",
  ]) {
    assert.equal(canPurchase({ priceInCents: 19990, checkoutUrl: url }), false);
  }
});
