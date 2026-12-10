GATE: OPEN 37 (rounds used up)

# Refinamento Dona de Mim — 10/12/2026

A abertura foi refeita com texto separado da fotografia, dois frascos completos e proporção fixa de 4:5. O layout ganhou uma apresentação Hydra em ameixa, composição em grade estática, ambientação própria para o kit, informações da marca em lista aberta, FAQ em duas colunas e logotipo oficial em disposição horizontal. O celular usa a mesma fotografia inteira, abaixo do texto. As embalagens e o MIV foram preservados.

## Verificação funcional e visual

Build TypeScript/Vite e pré-renderização concluídos. Sete testes unitários passaram. As quatro páginas (início, Balance, Hydra e SAC) passaram em 320, 390, 768, 820, 1024 e 1440 px: 24 combinações sem overflow horizontal, imagens quebradas ou erros de execução/hidratação. Nove opções de quantidade conferidas em desktop e celular; avulsos mostram 1/3/5 frascos e kits 2/6/10. A seleção inicial é uma unidade ou um kit, com fotografia de ambientação. As miniaturas de quantidades usam os mockups oficiais em HTML.

Galerias, abas por teclado, modais completos de composição, Escape e retorno de foco, menu móvel e FAQ passaram. O SAC foi exercitado com erro e sucesso interceptados: dados preservados após erro e identificação correta da marca. Zero chamados reais enviados. Evidência em [refinamento-funcional.json](refinamento-funcional.json).

Capturas revisadas em 1440, 1024, 820, 768 e 390 px; páginas de produto e atendimento também conferidas. O contraste do pequeno sinal de soma do banner e um deslocamento lateral na composição móvel foram corrigidos. A fotografia agora mantém proporção constante em vez de preencher um quadro esticado.

## Texto, identidade e fontes

Voz: direta, feminina e acolhedora, descrevendo função, conteúdo e composição. Copy-lint das quatro páginas: zero FAIL e zero WARN, em [refinamento-copy.log](refinamento-copy.log). Não foram criados depoimentos, resultados clínicos, preços, condições promocionais, endereço ou números de rendimento.

Produto físico, cuidado íntimo feminino. O modelo comercial da Elunary foi mantido; o pedido de refinamento orientou a nova composição visual. A identidade do cliente substitui o sorteio da skill: Italiana + DM Sans e marfim, ameixa, lilás, malva, sálvia e oliva do MIV. Hero fotográfico, sem WebGL; entrada única, respostas discretas ao ponteiro e momento picture-develops na galeria, com movimento reduzido respeitado.

Os dois novos cenários foram gerados com image_gen a partir das embalagens oficiais. Prompts, fontes e arquivos em [refinamento-imagens.json](refinamento-imagens.json). Não há fotografia de terceiros nem marca inventada. Nenhum nome novo foi criado; não se aplica busca de nome de marca. Não há contato fictício público. Os endereços de exemplo usados nos testes ficam apenas nos testes interceptados.

## Achados abertos dos verificadores

O gate não foi aprovado. Após três rodadas, ficaram 37 achados abertos; nenhuma waiver foi cadastrada e nenhum arquivo da skill foi editado. Todos estão em [refinamento-gate.log](refinamento-gate.log). O verificador completo registrou 187 FAIL e 57 WARN somados entre as larguras, com repetições, em [refinamento-consistency.log](refinamento-consistency.log).

Os achados incluem seções e rodapé sem altura exata de tela, ausência da classe de template `.wrap`, fotografia do hero abaixo de 80% da largura, colunas espelhadas e centradas verticalmente, variação de tamanho entre títulos, linhas divisórias, repetição de miniaturas, botão desabilitado/contraste e fechamento sem botão primário. O checker não reconhece os nomes dos ingredientes como títulos descritivos e considera insuficientes os ícones e o símbolo nas informações da marca/FAQ. Esses resultados continuam abertos; a conferência funcional e visual não os transforma em PASS.

O modo textual do checker de layout falhou ao imprimir `r.sections`, após retornar medidas indefinidas em uma página sem `.wrap`. O [relatório JSON de layout](refinamento-layout.json) preserva a resposta das cinco larguras: sem overflow, com o achado `container` por falta de `.wrap`. Não equivale a uma auditoria completa de acessibilidade.

Performance: [refinamento-perf.log](refinamento-perf.log). Imagens: 733 KiB no desktop e 273 KiB no celular; maior arquivo 167 KiB. Zero requisições quebradas e layout shift 0.000. LCP relativo em CPU: 192 ms e 160 ms, mediana de três execuções; não simula conexão móvel real. Permanecem dois FAIL por mockups originais de 1254 px usados em miniaturas menores, reaproveitados do cache, e quatro WARN por fontes TTF de 266 KiB e símbolos/logotipo abaixo da dobra sem lazy loading.

## Publicação e limites

Domínio real: usedonademim.com.br. Na conferência de 10/12/2026, respondeu HTTPS com HTTP 200 por meio da Cloudflare. Nenhuma alteração de DNS foi feita. O GitHub ainda informa `https_enforced=false`.

Preços e checkouts continuam aguardando aprovação. Fresh permanece em breve com o mockup do MIV, substituível em `public/images/fresh-miv.webp`; não são publicados peso, composição ou modo de uso provisórios. Nenhum outro material do cliente é necessário para este refinamento. O relatório anterior foi preservado em [validacao-2026-12-09.md](validacao-2026-12-09.md).
