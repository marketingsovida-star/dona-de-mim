GATE: OPEN 41 (rounds used up)

# Verificação do site Dona de Mim

O site foi construído pelo método e modelo final da Elunary, com identidade, fotos, composição e textos Dona de Mim. As decisões do usuário sobre o modelo prevalecem sobre o sorteio de uma nova estrutura. Nenhuma waiver foi cadastrada; o kit da skill não foi editado. O gate genérico não foi aprovado: três rodadas terminaram com 41 achados abertos, registrados integralmente em [gate-final.log](gate-final.log).

## Verificação funcional

Build TypeScript/Vite e pré-renderização das quatro páginas de conteúdo e 404 concluídos. Sete testes unitários passaram. O navegador conferiu as quatro páginas em 320, 390, 768, 820, 1024 e 1440 px: 24 combinações, sem overflow horizontal, imagem quebrada, erro de execução ou hidratação. A checagem adicional em 896, 1024, 1152 e 1280 px também confirmou largura da página igual à da janela.

Nove opções de quantidade, em desktop e celular: 1/3/5 mostra 1/3/5 frascos nos avulsos e 2/6/10 nos kits. As miniaturas mostram as respectivas quantidades com os mockups originais; a galeria avulsa também tem ambientação. Comprar permanece bloqueado sem preço e checkout válidos.

Modal com todas as dez linhas de ingredientes de Balance e oito de Hydra, Escape, retorno de foco e permanência da URL conferidos. Abas comerciais por clique e teclado, menu móvel e Escape, perguntas expansíveis e navegação por teclado na faixa de ingredientes passaram. O SAC foi exercitado com duas respostas interceptadas (erro e sucesso); exige telefone para WhatsApp, preserva os dados no erro e envia a identificação correta da marca. Zero chamados reais enviados. Resultado estruturado em [verificacao-funcional.json](verificacao-funcional.json).

SAC central: marca dona-de-mim ativa, com encaminhamento da mesma equipe da Elunary. O serviço e a configuração de e-mail foram lidos e verificados, sem enviar notificação de teste. Nenhuma chave administrativa é distribuída no site.

## Texto e visual

Copy-lint das quatro páginas: consultar a saída integral em [copy-lint.log](copy-lint.log). Voz: simples, feminina e acolhedora, descrevendo limpeza, hidratação, conteúdo e composição; sem promessas terapêuticas, provas sociais inventadas ou duração de uso estimada. Nenhum fato comercial foi assumido. As condições comerciais da referência não foram transferidas.

MIV: marfim/ameixa/lilás/malva/sálvia/oliva; Italiana + DM Sans. A paleta do cliente substitui a paleta genérica da skill. Hero fotográfico e quatro ambientações geradas a partir dos mockups enviados; tool nativo image_gen, prompts e arquivos em [imagens-prompts.json](imagens-prompts.json). Entrada única no hero, hover discreto e momento picture-develops na galeria; movimento reduzido respeitado. Nenhuma fotografia de terceiros. Assets e fontes são locais.

Páginas inicial, Balance, Hydra e SAC revisadas em desktop e celular. Rechecados posicionamento do texto do banner móvel, botões secundários, texto de corpo, composição, cores do SAC e contagens de frascos. As capturas são evidência de layout, não equivalem a uma auditoria completa de acessibilidade.

## Limites dos verificadores genéricos

Os achados abertos concentram regras do template genérico que diferem da referência solicitada: todas as seções e rodapé com altura exata de tela; uma única largura de conteúdo; todos os títulos no mesmo alinhamento e tamanho; proibição de colunas espelhadas e centralizadas, faixa, gradiente de botão, estilo desabilitado e FAQ só de texto. O verificador também não reconheceu a fotografia real dentro do picture do hero, os nomes próprios Fresh/Balance como nomes de produto, nem ícones dos cartões como visual suficiente. Foram preservadas as proporções do modelo pedido. Isso não transforma o resultado em PASS; a saída completa fica anexada.

A fase de estresse da última rodada coincidiu com um ensaio local do base path de publicação. Os achados hero-fill e off-viewport dessa fase têm essa limitação. O build raiz foi restaurado, e a rechecagem isolada nas quatro larguras apontadas não reproduziu o overflow. A conferência funcional final e as capturas foram feitas após a restauração. Na largura 896, o hero pode ser mais alto que a tela; o visitante rola para ver sua base.

Performance: saída em [perf.log](perf.log). Total de imagens de 474 KiB no desktop e 273 KiB no celular; maior imagem de 131 KiB; zero requisições quebradas; layout shift 0.000. O teste em CPU mediu LCP relativo de 180 ms e 236 ms, sem simular uma rede móvel real. Há dois FAIL por dimensões naturais de imagens acima do tamanho exibido: o SVG vetorial do logo, o banner móvel de alta resolução e os mockups originais usados nas contagens. Os mockups são reutilizados do cache; todas as imagens juntas continuam abaixo de 500 KiB. Quatro WARN: fontes TTF de 266 KiB e logo do rodapé sem lazy loading nas duas larguras. Essas limitações permanecem registradas.

## Pendências de lançamento

Preços e checkouts aguardam aprovação. Fresh continua em breve, com mockup do MIV substituível; não são publicados peso, concentração ou modo de uso provisórios. O domínio usedonademim.com.br existe na Cloudflare, mas ainda não aponta para a hospedagem. O painel exigiu login; nenhuma alteração DNS foi feita. O site fica disponível no GitHub Pages enquanto esse acesso é resolvido.
