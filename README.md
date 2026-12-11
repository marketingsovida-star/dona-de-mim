# Dona de Mim

Site da Dona de Mim, criado com o método e o modelo final da Elunary: React 19, TypeScript, Vite, páginas estáticas pré-renderizadas e publicação pelo GitHub Pages.

## Desenvolvimento

```sh
npm ci
npm run dev
npm test
npm run build
```

Prévia local em `http://127.0.0.1:5193/`. O build gera a homepage, Balance, Hydra, SAC e 404, com conteúdo e metadados disponíveis antes do JavaScript.

## Conteúdo e identidade

- Página inicial: banner com fotografia de fundo e faixa na primeira tela, título/descrição/botão alinhados como na última Elunary, e cabeçalho que aparece após o banner, apresentações de Balance e Hydra, ingredientes, Kit Balance + Hydra, Fresh, informações da linha e dúvidas.
- `/balance`: espuma de limpeza íntima de 150 ml; opções de 1, 3 e 5 frascos.
- `/hydra`: gel hidratante íntimo de 120 g; opções de 1, 3 e 5 frascos.
- Kit na homepage: 1, 3 e 5 kits, com dois produtos por kit.
- Fresh: próximo lançamento de 70 ml, com mockup atualizado enviado em 11/12/2026; imagem em `public/images/fresh-official-20261211.webp` e versão de 560 px. Textos em `src/data.ts`.
- `/sac`: atendimento integrado à central, com anexos e protocolo.

MIV respeitado: Italiana e DM Sans, marfim `#F5EBDD`, ameixa `#64365E`, lilás `#CEB4DB`, malva `#AB94BE`, sálvia `#A5B894` e oliva `#647043`. Logos SVG oficiais, fontes locais e licenças em `public/fonts/`. A estrutura comercial e as proporções seguem a Elunary; as imagens, composições, textos e estilos foram adaptados à Dona de Mim.

Rótulos atuais: Balance 150 ml, Hydra 120 g e Fresh 70 ml. Não são usados os campos antigos de dose/rendimento do cadastro para estimar duração de uso. A composição e as concentrações ficam em `src/data.ts` e em modais acessíveis, com fechamento por Escape e retorno de foco.

As ambientações de campanha foram geradas com `image_gen` a partir dos mockups enviados. As galerias preservam os mockups originais, repetidos em HTML para mostrar a quantidade exata de frascos; as imagens geradas não são usadas para inventar contagens. Ferramenta, prompts e arquivos em [docs/imagens-prompts.json](docs/imagens-prompts.json) e [docs/refinamento-imagens.json](docs/refinamento-imagens.json). O banner e o mockup Fresh atuais foram enviados pelo usuário em 11/12/2026, substituindo as versões anteriores. Arquivos e origem em [docs/imagens-cliente-20261211.json](docs/imagens-cliente-20261211.json). As imagens anteriores ficam registradas nos respectivos manifests. Não há fotografias de terceiros ou imagens temporárias do Drive.

## Ofertas

As nove combinações estão centralizadas em `src/commerce.ts`. Preços e checkouts são `null`, e as compras ficam desabilitadas até existirem um valor em centavos e uma URL HTTPS válidos. Não foram importadas condições de frete grátis, parcelamento ou garantia de outra marca. Não há depoimentos ou avaliações fictícias.

## Atendimento

Identificador `dona-de-mim` no serviço central `sac`, o mesmo da Elunary. Marca ativa e destinatário da equipe conferidos na configuração central. Nenhuma credencial administrativa está no frontend. Até cinco anexos de 10 MB cada, nos formatos aceitos pelo serviço. Telefone exigido para retorno por WhatsApp ou ligação. O formulário preserva o conteúdo em caso de erro e só confirma após resposta positiva.

Testes de sucesso e falha são interceptados no navegador. Não foi enviado chamado ou e-mail de teste à equipe.

## Publicação

Repositório: [marketingsovida-star/dona-de-mim](https://github.com/marketingsovida-star/dona-de-mim).

O workflow `.github/workflows/pages.yml` executa testes, build e publicação na branch `codex/site-dona-de-mim`, usando `VITE_BASE_PATH=/` e `SITE_ORIGIN=https://usedonademim.com.br`. O domínio `usedonademim.com.br` já está cadastrado no GitHub Pages. O site usa caminhos na raiz e metadados com o domínio próprio. Em 10/12/2026, o domínio respondeu com HTTPS e HTTP 200 por meio da Cloudflare. O GitHub ainda informa `https_enforced=false`; nenhuma alteração de DNS ou certificado faz parte deste refinamento.

Ver [docs/plano.md](docs/plano.md) para as decisões de conteúdo e as pendências do Fresh. O relatório de validação registra separadamente os testes funcionais e os avisos do verificador genérico de design.
