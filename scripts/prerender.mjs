import { createServer } from "vite";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// React precisa usar o mesmo modo no HTML pré-renderizado e no bundle.
process.env.NODE_ENV = "production";

const escape = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const server = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
const basePath = server.config.base.replace(/\/$/, "");
try {
  const { pages, renderPage } =
    await server.ssrLoadModule("/src/prerender.tsx");
  const template = await readFile("dist/index.html", "utf8");
  for (const page of pages) {
    const imageHints = [];
    const markup = renderPage(page.path).replace(
      /<link rel="preload"[^>]*\/>/g,
      (hint) => {
        imageHints.push(hint);
        return "";
      },
    );
    let html = template
      .replace(/<title>.*?<\/title>/s, `<title>${escape(page.title)}</title>`)
      .replace(
        /<meta name="description" content="[^"]*"\s*\/?>/,
        `<meta name="description" content="${escape(page.description)}" />`,
      )
      .replace(
        '<div id="root"></div>',
        () => `<div id="root" data-page="${page.path}">${markup}</div>`,
      )
      .replace(
        "</head>",
        `<meta property="og:title" content="${escape(page.title)}" /><meta property="og:description" content="${escape(page.description)}" /><meta property="og:type" content="website" /><meta property="og:image" content="${process.env.SITE_ORIGIN || "https://usedonademim.com.br"}${basePath}${page.image ?? "/images/hero-background-desktop.webp"}" /><meta name="twitter:card" content="summary_large_image" />${page.path === "/404" ? '<meta name="robots" content="noindex" />' : ""}</head>`,
      );
    html = html.replace("</head>", `${imageHints.join("")}</head>`);
    const output =
      page.path === "/"
        ? "dist/index.html"
        : page.path === "/404"
          ? "dist/404.html"
          : path.join("dist", page.path.slice(1), "index.html");
    await mkdir(path.dirname(output), { recursive: true });
    await writeFile(output, html);
    if (page.path !== "/" && page.path !== "/404") {
      await writeFile(path.join("dist", `${page.path.slice(1)}.html`), html);
    }
  }
  console.log(
    `Pré-renderizadas ${pages.length} páginas com conteúdo e metadados próprios.`,
  );
  await writeFile("dist/.nojekyll", "");
  // Preserva endereços publicados sem criar novas páginas de conteúdo.
  for (const [route, destination] of [
    ["kit-dia-e-noite", "/#rituais"],
    ["loja", "/#produtos"],
    ["privacidade", "/sac"],
  ]) {
    const target = `${basePath}${destination}`;
    const redirect = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=${target}"><title>Dona de Mim</title><link rel="canonical" href="${target}"></head><body><a href="${target}">Continuar na Dona de Mim</a></body></html>`;
    await mkdir(`dist/${route}`, { recursive: true });
    await writeFile(`dist/${route}/index.html`, redirect);
    await writeFile(`dist/${route}.html`, redirect);
  }
} finally {
  await server.close();
}
