import test from "node:test";
import assert from "node:assert/strict";
import {
  canPurchase,
  offerContents,
  offers,
  quantities,
  type ProductId,
} from "../src/commerce.ts";

test("as doze ofertas aguardam preço e checkout, sem liberar compra", () => {
  const ids: ProductId[] = ["balance", "hydra", "fresh", "kit"];
  assert.equal(
    ids.flatMap((id) => quantities.map((q) => offers[id][q])).length,
    12,
  );
  for (const id of ids)
    for (const quantity of quantities) {
      assert.equal(offers[id][quantity].priceInCents, null);
      assert.equal(offers[id][quantity].checkoutUrl, null);
      assert.equal(canPurchase(offers[id][quantity]), false);
    }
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
