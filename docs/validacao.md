GATE: OPEN 33 (rounds used up)

# Correção do banner — Dona de Mim

A orientação do usuário é uma fotografia preenchendo todo o fundo do banner, com as embalagens inteiras e o texto sobre a área livre da cena. O quadro lateral em arco foi removido. Foram criadas composições horizontal, tablet e celular em marfim, pedra clara, linho lilás e rosas, seguindo o MIV. A estrutura de ofertas, produtos e atendimento do refinamento anterior foi preservada.

## Enquadramento e funcionamento

A fotografia ocupa toda a largura e altura da área do banner. O navegador escolhe uma das três composições; a altura da área evita cortes dos frascos em janelas estreitas ou muito largas. Não há borda ou máscara lateral. O texto usa a região livre da imagem, e o texto menor sobre a pedra recebeu uma cor mais escura para leitura.

O teste no navegador conferiu 16 tamanhos, de 320 a 2560 px, incluindo os limites de troca das imagens: fundo cobrindo toda a largura, sem overflow, sem sobreposição do texto com os produtos e com as duas embalagens dentro da área visível. A análise usa limites conservadores das embalagens medidos nas imagens geradas e a transformação real de `object-fit: cover`. Evidência em [banner-background-check.json](banner-background-check.json).

As quatro páginas também passaram em 24 combinações de largura/página, sem imagens quebradas nem erros de execução/hidratação. Galerias, quantidades, composição, teclado, menu, FAQ e SAC interceptado passaram: [banner-functional.json](banner-functional.json). Zero chamados reais enviados. Build e pré-renderização concluídos. O texto comercial não mudou; copy-lint da inicial: zero FAIL e zero WARN.

## Arquivos e identidade

Ferramenta de imagens: image_gen nativo. Os mockups oficiais Balance 150 ml e Hydra 120 g foram usados como referências de identidade. Arquivos finais: `public/images/hero-background-desktop.webp`, `public/images/hero-background-tablet.webp` e `public/images/hero-background-mobile.webp`. Os prompts completos e arquivos originais estão identificados em [banner-fundo-prompts.json](banner-fundo-prompts.json). Arquivos originais gerados foram preservados.

Tipo: produto físico, cuidado íntimo feminino. A identidade oficial substitui o sorteio genérico da skill: Italiana e DM Sans; marfim, ameixa, lilás, malva, sálvia e oliva. Hero fotográfico de fundo conforme pedido explícito. Entrada única e movimento reduzido permanecem. Sem WebGL, imagem de terceiros, depoimento fictício ou fato comercial presumido. Voz direta, feminina e acolhedora. Nenhum nome novo foi criado. Não há contatos fictícios públicos; os exemplos de testes ficam em respostas interceptadas.

## Verificadores e limites

O resultado do gate e todos os achados abertos estão em [banner-gate.log](banner-gate.log). Nenhuma waiver foi cadastrada e nenhum arquivo da skill foi alterado. Os achados genéricos remanescentes incluem a classe de template `.wrap`, alturas exatas de tela em todo o site, hierarquia de tamanhos dos títulos, colunas centradas/espelhadas, linhas divisórias, variações de botão e miniaturas repetidas. O verificador não considera os ingredientes como títulos descritivos nem os ícones da marca/FAQ como visuais suficientes. Isso não equivale a PASS. A verificação funcional e o teste específico de enquadramento são relatados separadamente.

Performance em [banner-perf.log](banner-perf.log): imagens de 720 KiB no desktop e 294 KiB no celular; zero requisições quebradas e layout shift 0.000. LCP relativo de 300 ms e 128 ms em uma execução por largura, sem simulação de rede móvel. Continuam dois FAIL pelo tamanho natural dos mockups oficiais usados em miniaturas e quatro WARN por fontes TTF e símbolos/logotipo abaixo da dobra sem lazy loading. As imagens novas do banner têm 144, 131 e 74 KiB. A medição precede o último ajuste de espaço da faixa inferior; os arquivos de imagem são os mesmos.

As capturas e testes não constituem uma auditoria completa de acessibilidade. O relatório do primeiro refinamento foi preservado em [validacao-2026-12-10-primeiro-refinamento.md](validacao-2026-12-10-primeiro-refinamento.md).

## Publicação

Domínio: usedonademim.com.br, com HTTPS. Nenhuma alteração na Cloudflare. Preços e checkouts seguem aguardando aprovação; Fresh continua em breve com mockup do MIV substituível, sem peso ou fórmula provisórios publicados.
