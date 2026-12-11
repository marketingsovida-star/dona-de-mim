GATE: OPEN 18 (3 rodadas). Verificação funcional concluída sem falhas.

# Produtos — 11/12/2026

A seção da linha foi reorganizada com índice dos três produtos, fotos grandes e capítulos em marfim, ameixa e sálvia. Páginas individuais usam uma galeria de ambientação e embalagens, seleção de 1, 3 ou 5 unidades, composição, modo de uso, conservação e outros produtos. O Fresh ganhou rota própria e deixou de ser apresentado como lançamento futuro.

O banner aprovado e seu comportamento de cabeçalho foram preservados. O kit continua contendo somente Balance e Hydra. A paleta e as fontes Italiana/DM Sans seguem o MIV da marca e a referência de organização solicitada para o projeto. A voz dos textos é direta e descritiva, com funções e quantidades do rótulo; não foram acrescentadas alegações clínicas, preços, avaliações ou benefícios de ingredientes.

## Rótulo Fresh

Fonte: PDF do cliente `C:/Users/auxil/Downloads/Dona de mim Fresh - 5x5.3.pdf`, páginas 1 e 2, extraídas e inspecionadas visualmente. Apresentação frontal: 70 ml; base da composição: q.s.p. 70 g. Ambas as unidades foram mantidas como impressas, com esclarecimento na composição. O modo de uso reproduz a orientação de pelo menos duas aplicações diárias ou orientação profissional. Não se inferiu a área de aplicação além do texto do rótulo.

A imagem ambientada do Fresh foi criada com IA usando o mockup atual como referência, sem imagens de outra marca. A vista Embalagens mantém os arquivos exatos enviados pelo cliente. Prompt e origem em `produtos-20261211-imagens.json`. Não há imagens pendentes para esta entrega.

## Verificação funcional

- Build TypeScript/Vite e pré-renderização de seis páginas concluídos.
- Sete testes de comércio e SAC aprovados, incluindo as 12 ofertas e contagens do Fresh.
- Cinco rotas em seis larguras (320, 390, 768, 820, 1024 e 1440): sem imagens quebradas, erros de execução/hidratação ou rolagem horizontal.
- Quatro ofertas, três quantidades, desktop e celular: frascos e resumos conferidos; kit com dois frascos por unidade de kit.
- Troca de imagens por controles e teclado, abas com teclado, janelas de composição, Escape/retorno do foco, acordeões, menu móvel e rota Fresh conferidos.
- Consulta leva ao formulário com produto e quantidade; a mensagem só é enviada após ação da pessoa. Duas respostas do SAC foram simuladas, uma falha e um sucesso. Nenhum chamado real foi enviado.
- Regressão do banner em 26 combinações de dimensões: fotos inteiras, textos/CTA alinhados, faixa no primeiro quadro, cabeçalho oculto enquanto o banner aparece.
- Revisão visual de home e produtos em desktop/celular; Fresh também em 1024, 820 e 768.
- Performance: zero FAIL; seis WARN, repetidos em dois tamanhos: CPU do host ocupada, peso das duas fontes da identidade e logotipo compartilhado do rodapé sem lazy. Sem deslocamento de layout medido ou requisições quebradas. Miniaturas próprias reduzem o carregamento das imagens.

## Limites comerciais

As ofertas não têm preços ou checkout cadastrados. O botão funcional permite consultar a equipe com o contexto selecionado. A disponibilidade de estoque e as condições comerciais serão informadas pela marca. Nenhuma venda, prazo, frete ou garantia foi inventado. A Cloudflare não foi alterada.

## Verificador de estilo

O verificador genérico terminou com 18 apontamentos abertos após três rodadas; não é um resultado PASS. Os registros completos estão em `produtos-20261211-gate.log`. A avaliação visual manteve a organização de catálogo solicitada: foto e informações em duas colunas, categoria acima do nome do produto, seções com altura conforme o conteúdo e navegação discreta para produtos relacionados. O verificador exige um formato de landing page com seções em telas inteiras, classe `.wrap`, imagem com pelo menos 80% do conteúdo e CTA na primeira tela do celular. Essas regras não equivalem aos testes funcionais acima. Nenhuma dispensa nova foi aplicada para esconder apontamentos.

### Apontamentos abertos

1. **cta** — main#conteudo > section.related-products "O cuidado continua.": the last section before the footer ends with no button

2. **copy-headline** — div.product-wrap > div.product-offer-grid > div.product-heading > h1 "Fresh": "Fresh" does not name what is sold (cosmeticos intimos, cosmeticos, intimos, from flags)

3. **product-shown** — div.product-offer-grid > div.product-gallery > div.product-stage.mo-pd > img "img: Fresh sobre pedra clara, com rosas ": the hero's product is drawn 627 x 627px, 49% of the 1280px content width at 1440px (its img is 627px wide): a product page shows the product at 80% of the content width or more (under 60% FAILs)

4. **hero-screen** — section#escolher "Toda a linha/FreshDesodorante íntimo em ": the hero ends at 1055px on a 900px screen, 155px below the fold: it ends at the fold, 1px either way (SR-1)

5. **section-height** — div#root > footer.ritual-footer "De corpo inteiro.Siga as orientações da ": the section is 267px tall (0.3 screens), 633px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)

6. **section-height** — main#conteudo > section.related-products "Explore a linhaO cuidado continua.Ver to": the section is 480px tall (0.5 screens), 420px short of one screen (900px): every section after the hero is one screen or two, 2px either way (SR-2)

7. **one-section** — h2#related-title "O cuidado continua.": the screen at scroll 1055px (the top of section 2) shows 326px of section 3 and the heading of section 3 whole and the content of 2 sections, over 24px each beside section 2: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)

8. **one-section** — div#root > footer.ritual-footer "De corpo inteiro.Siga as orientações da ": the screen at scroll 1476px (the top of section 3) shows 267px of section 4 and the content of 3 sections, over 24px each beside section 3: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)

9. **one-section** — main#conteudo > section.related-products "Explore a linhaO cuidado continua.Ver to": the screen at scroll 900px (stride 1) shows 171px of section 3 and the content of 3 sections, over 24px each beside section 2: a screen shows one section (another may peek 8px, 24px WARN) (SR-4)

10. **one-heading** — h2#related-title "O cuidado continua.": headings of two sections show whole on one screen at 5 of 30 scroll positions (16.7%; at scroll 950, 1000, 1050, 1100px), here with "Na fórmula de Fresh.": at most 3% on a desktop (SR-5)

11. **container-edges** — div#root "Pular para o conteúdoBalanceHydraFreshDú": a <div> at the top of the page, outside header.nav, main, footer.closing and nav.actionbar (SR-6)

12. **container-edges** — section#escolher "Toda a linha/FreshDesodorante íntimo em ": the section needs exactly one in-flow child .wrap (it has 1 in-flow child, 0 .wrap) (SR-6)

13. **container-edges** — main#conteudo > section.product-formula-section.product-formula-section--fresh "O cuidado de pertoNa fórmula de Fresh.Co": the section needs exactly one in-flow child .wrap (it has 1 in-flow child, 0 .wrap) (and 2 more like it: "Explore a linhaO cuidado", "De corpo inteiro.Siga as") (SR-6)

14. **container-edges** — div.product-wrap > div.product-offer-grid > div.product-heading > h1 "Fresh": the h1 starts 699px right of the container's left: every h1 and h2 starts on it, 2px either way (SR-6)

15. **container-edges** — section.product-formula-section.product-formula-section--fresh > div.product-wrap.information-grid > div.information-accordions > a.product-help "Tem uma dúvida sobre Fresh?Fale com a eq": 1 text block starts on a left line at x 778, 698px from the container's left: text starts on the container's left, or on one split line (x 623, 732, 841) (SR-6)

16. **split-pair** — main#conteudo > section.product-formula-section.product-formula-section--fresh > div.product-wrap.information-grid "O cuidado de pertoNa fórmula de Fresh.Co": the split's columns are off the page's one pair of lines: its right column starts at x 778, on none of the split lines 623 (k=5), 732 (k=6), 841 (k=7) (SR-8)

17. **fold-action** — div.product-wrap > div.product-offer-grid > div.product-purchase-panel > a.catalog-action.product-purchase-action: the hero's main button "Consultar com a equipe" starts 409px below the first screen (844px tall): it is not seen on load

18. **container** — page: no .wrap

### Avisos registrados

- **fold-cut** — div.product-offer-grid > div.product-gallery > div.product-gallery-views > button:nth-of-type(1) "Na rotina": the hero's button "Na rotina" is cut by the bottom of the first screen (44px of its 117px below the fold) (inside a held section or scroll scene, whose motion --quick does not check)
- **copy-headline** — div.product-wrap > div.product-offer-grid > div.product-heading > h1 "Fresh": the h1 has 1 word (2 to 8 read at a glance)
- **copy-headings** — h2#related-title "O cuidado continua.": "O cuidado continua." names no product, part, place or section (the one brand line a page may have)
- **copy-buttons** — div.product-wrap > div.product-offer-grid > div.product-purchase-panel > a.catalog-action.product-purchase-action "Consultar com a equipe": "Consultar com a equipe" does not start with a verb (book, buy, try, start, get, see...)
- **copy-actions** — (the page): the main action "Consultar com a equipe" does not read word for word the same in the closing section
- **heading-scale** — h2#related-title "O cuidado continua.": h2 headings in 2 sizes, 48px ("Na fórmula de Fresh.") to 56px (x1.17)
- **off-grid** — div.product-offer-grid > div.product-purchase-panel > fieldset.product-quantities > legend "Escolha a quantidade de unidades": left edge at 781px, 2px off a common edge of its section at 779px (12 elements, like label:nth-of-type(1))
- **one-screen** — main#conteudo > section.product-formula-section.product-formula-section--fresh "Na fórmula de Fresh.": 1 section is shorter than the screen, so the next one's heading or picture shows with it: "Na fórmula de Fresh." is 574px of the 900px under the nav, and "O cuidado continua." shows below it
- **product-shown** — (the page): no picture on this product page shows the intimos: its 3 pictures are "Fresh sobre pedra clara, com rosas e fun", "Balance em uma ambientação de pedra clar", "Hydra sobre pedra clara, com linho e fun"
- **skip-link** — div#root > a.skip-link "Pular para o conteúdo": the first Tab stop is "Pular para o conteúdo", not a skip link: a keyboard user tabs through the whole nav on every visit
- **nav** — div#root > header.header > div.header-inner > button.menu-button: the nav is lopsided: its last item ends 11px inside the content's edge (370px), while its first starts on the other edge
- **tap-size** — div#root > header.header > div.header-inner > a.brand: a 200x43px tap target: under the 44px a phone needs
- **tap-size** — section#escolher > div.product-wrap > nav.product-breadcrumb > a "Toda a linha": a 85x15px tap target: under the 44px a phone needs
- **tap-size** — div.product-purchase-panel > div.product-commercial-tabs > div:nth-of-type(1) > button:nth-of-type(1) "Entrega": a 117x42px tap target (and 2 more like it on this screen): under the 44px a phone needs
- **tap-size** — section.related-products > div.product-wrap > div.related-heading > a "Ver todos os produtos": a 350x22px tap target: under the 44px a phone needs
- **copy-stat-strip** — copy x1: "1 / 3 / 5": stat strip x1

Não há fatos comerciais presumidos, contatos fictícios, formulários de exemplo ou domínio pendente. O domínio de publicação continua sendo usedonademim.com.br.
