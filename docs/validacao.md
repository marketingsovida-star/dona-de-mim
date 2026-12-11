GATE: OPEN 33 (histórico anterior; não reexecutado nesta revisão focada)

# Abertura com a organização da última Elunary

Referência consultada: `../elunary/src/banner.tsx`, `src/banner.css` e `docs/banner-primeira-tela.md`, na cópia local limpa do projeto Elunary, commit `26d6db4`. O usuário pediu explicitamente a organização e a criação dos textos dessa etapa, além de retirar o cabeçalho da visualização do banner. A validação foi focada no banner e no comportamento da navegação, seguindo o método documentado na última revisão da Elunary.

## Resultado

O banner e sua faixa ocupam exatamente a primeira tela. Na página inicial, o cabeçalho não ocupa espaço e fica oculto, com `inert` e `aria-hidden`, enquanto o banner é visto. Aparece fixo depois que a faixa sai da tela e volta a se esconder ao retornar ao topo. Nas páginas Balance, Hydra e SAC, continua disponível normalmente. As âncoras reservam espaço para o cabeçalho visível; o botão do kit funciona também ao clicar novamente após retornar manualmente ao banner com o mesmo hash.

A abertura usa o slogan oficial “De corpo inteiro.” em uma linha, seguido de um parágrafo contínuo e um único botão “Conhecer o kit”. Título, descrição e botão têm a mesma largura e borda esquerda, com escala uniforme de 90% das dimensões-base, após o ajuste de 11/12/2026. O botão usa a ameixa do MIV e formato arredondado. A descrição tem três linhas por quebra natural, sem `<br>`, com nomes dos produtos em destaque e volumes unidos às unidades. A última linha mantém alinhamento natural para evitar espaços exagerados.

Descrição principal: “Limpeza delicada com Balance e hidratação com Hydra. Um kit com espuma de 150 ml e gel de 120 g para o seu cuidado íntimo.” As variantes menores mantêm os dois produtos, suas funções e os conteúdos. Não foram transferidos os 30 dias/doses, garantia, parcelamento ou selos alimentares da Elunary. Voz direta, feminina e acolhedora; sem fatos comerciais presumidos ou promessas terapêuticas novas.

As fotografias de fundo aprovadas continuam em uso. Em proporções extremas, a imagem principal se dimensiona pela altura, com transições suaves, e a região de parede da mesma foto completa o fundo. Sem novo quadro lateral, nova imagem gerada ou fotografia de terceiros. Assets e prompts em [banner-fundo-prompts.json](banner-fundo-prompts.json). Tipo produto físico; cores e fontes oficiais do MIV substituem o sorteio genérico. Entrada única e movimento reduzido preservados, sem novos loops ou WebGL. Nenhum nome de marca novo foi criado.

## Verificação

- Build TypeScript/Vite e pré-renderização concluídos; sete testes de ofertas e SAC aprovados.
- Copy-lint da inicial: zero FAIL e zero WARN.
- 26 dimensões de 320 a 2560 px, incluindo 320×480, 320×640, 375×667, 568×320 e 844×390: primeira tela inteira com a faixa, cabeçalho oculto, CTA acima da faixa, título em uma linha, parágrafo em três e larguras alinhadas. Embalagens dentro do enquadramento e sem interseção com o texto. Sem overflow ou erros de execução. [Evidência](opening-check.json).
- Cabeçalho depois da faixa, retorno ao topo, menu móvel, Escape, âncora do kit repetida e cabeçalho nas páginas internas conferidos.
- As quatro páginas passaram em 24 combinações de largura/página; galerias, quantidades, composição, teclado, FAQ e SAC interceptado passaram. Zero chamados reais enviados. [Evidência funcional](opening-functional.json).
- Capturas revisadas em 1440, 1024, 820, 768 e 390 px. Proporções das embalagens, margens, preenchimento do fundo e leitura do parágrafo conferidos visualmente.

## Limites e histórico

Esta verificação não é uma nova aprovação integral do site nem uma auditoria completa de acessibilidade ou performance. O gate integral anterior ficou OPEN com 33 achados, registrados em [banner-gate.log](banner-gate.log), sem waivers e sem alteração da skill. Entre eles estão regras genéricas de altura exata de tela em todas as seções, classe `.wrap`, colunas espelhadas/centradas, estilos de botão e escala de títulos. Esse resultado é histórico e não representa aprovação desta etapa. O relatório anterior foi preservado em [validacao-2026-12-10-fundo.md](validacao-2026-12-10-fundo.md).

Domínio real: usedonademim.com.br. Nenhuma alteração na Cloudflare. Preços e checkouts continuam aguardando aprovação; Fresh segue em breve com mockup do MIV substituível. Não há contatos fictícios públicos; endereços de exemplo ficam somente nos testes interceptados.

## Ajuste de tamanho — 11/12/2026

Escala do conjunto de textos e botão alterada de 0,95 para 0,90: redução visual de aproximadamente 5,3% em relação à versão anterior. Build e pré-renderização aprovados; a conferência existente das 26 dimensões passou novamente, preservando título em uma linha, parágrafo em três e alinhamento. Capturas desktop e celular revisadas. Verificação focada nesse ajuste de CSS.

## Imagens enviadas pelo cliente — 11/12/2026

Substituídos o banner e o mockup Fresh pelas duas imagens recebidas. Originais convertidos para WebP com versões responsivas, sem imagem gerada ou alteração dos rótulos; origem e hashes em [imagens-cliente-20261211.json](imagens-cliente-20261211.json). A seção Fresh usa a embalagem inteira com ajuste `contain` e identifica 70 ml, conforme o novo rótulo. O status de próximo lançamento foi mantido. O kit de ofertas continua sendo Balance + Hydra.

Banner conferido em 26 tamanhos de tela com limites conservadores dos três produtos, incluindo Fresh: sem cortes, sobreposição do texto, overflow ou erro de execução; título em uma linha, descrição em três, faixa na primeira tela e cabeçalho oculto sobre o banner preservados. Navegação, CTA repetido e menu conferidos. Evidência em [imagens-cliente-check.json](imagens-cliente-check.json). Capturas em 1440, 1024, 820, 768 e 390 px revisadas. Enquadramento, transição do fundo e leitura conferidos; metadados de compartilhamento usam o novo banner. Validação focada nesta atualização de imagens.
