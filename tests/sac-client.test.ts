import test from "node:test";
import assert from "node:assert/strict";
import {
  sendSupportTicket,
  validateAttachments,
  validateTicket,
  MAX_ATTACHMENT_SIZE,
  SAC_ENDPOINT,
  type SupportTicket,
} from "../src/sac-client.ts";

const ticket: SupportTicket = {
  nome: " Pessoa Teste ",
  email: "pessoa@example.com",
  motivo: "Dúvida sobre o produto",
  assunto: "Composição",
  descricao: "Gostaria de saber mais sobre a fórmula.",
  retorno: "E-mail",
};

test("SAC envia a marca, os campos e os anexos para a central", async () => {
  const attachment = new File(["test"], "foto.png", { type: "image/png" });
  const request = (async (url, options) => {
    assert.equal(url, SAC_ENDPOINT);
    assert.equal(options?.method, "POST");
    assert.ok(options?.signal);
    const body = options?.body as FormData;
    assert.equal(body.get("marca"), "dona-de-mim");
    assert.equal(body.get("nome"), "Pessoa Teste");
    assert.equal(body.get("retorno"), "E-mail");
    assert.equal((body.get("anexos") as File).name, "foto.png");
    assert.equal(body.getAll("anexos").length, 1);
    return Response.json({ ok: true, protocolo: "ABC12345" });
  }) as typeof fetch;
  assert.deepEqual(await sendSupportTicket(ticket, [attachment], request), {
    protocol: "ABC12345",
  });
});

test("SAC só confirma após a central aceitar o chamado", async () => {
  for (const response of [
    Response.json({ ok: false, erro: "Tente mais tarde" }),
    Response.json({ ok: true }, { status: 500 }),
    new Response("resposta inválida"),
  ]) {
    await assert.rejects(
      sendSupportTicket(ticket, [], (async () => response) as typeof fetch),
    );
  }
  await assert.rejects(
    sendSupportTicket(ticket, [], (async () => {
      throw new Error("offline");
    }) as typeof fetch),
    /Não foi possível/,
  );
});

test("SAC exige telefone para retorno por WhatsApp e valida dados antes do envio", async () => {
  validateTicket(ticket);
  validateTicket({
    ...ticket,
    retorno: "WhatsApp",
    telefone: "(11) 99999-9999",
  });
  for (const changes of [
    { retorno: "WhatsApp" },
    { email: "inválido" },
    { nome: "x" },
    { descricao: "x" },
    { cpf: "123" },
    { motivo: "Não existe" },
    { retorno: "SMS" },
  ])
    assert.throws(() => validateTicket({ ...ticket, ...changes }));
  let called = false;
  await assert.rejects(
    sendSupportTicket({ ...ticket, retorno: "WhatsApp" }, [], (async () => {
      called = true;
      return Response.json({ ok: true });
    }) as typeof fetch),
  );
  assert.equal(called, false);
});

test("anexos respeitam quantidade, tamanho e formatos aceitos pelo backend", () => {
  const photo = new File(["foto"], "foto.webp", { type: "image/webp" });
  validateAttachments([photo]);
  validateAttachments([
    new File(["pdf"], "pedido.pdf", { type: "application/pdf" }),
  ]);
  assert.throws(() => validateAttachments(Array(6).fill(photo)), /até 5/);
  assert.throws(
    () =>
      validateAttachments([new File([], "vazio.png", { type: "image/png" })]),
    /vazio/,
  );
  assert.throws(
    () =>
      validateAttachments([
        new File(["texto"], "texto.txt", { type: "text/plain" }),
      ]),
    /formatos/,
  );
  assert.throws(
    () =>
      validateAttachments([
        new File([new Uint8Array(MAX_ATTACHMENT_SIZE + 1)], "grande.png", {
          type: "image/png",
        }),
      ]),
    /10 MB/,
  );
});
