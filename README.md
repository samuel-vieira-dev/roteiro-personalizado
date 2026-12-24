# Roteiro Personalizado

Quiz de Gramado e Canela que monta um roteiro dia a dia, revela o plano em formato de stories e oferece o guia completo.

- `quiz/`: o quiz de venda, com resultado em stories. A versão anterior está no histórico do git (commit bd0f552, pasta `quiz/`). `/quiz-2` redireciona para `/quiz/` (`_redirects`).
- `quiz/index.html`: perguntas, regras do roteiro (bloco `core`) e página do plano.
- `quiz/stories.js` e `quiz/stories.css`: as telas cheias do resultado, montadas com as respostas.
- `quiz/img/`: fotos das perguntas. `quiz/midia/v` e `quiz/midia/f`: vídeos e fotos dos stories. Algumas exigem crédito visível (veja `CREDITOS-FOTOS.md`).
- Pra trocar a imagem de uma parada, mude a lista `im` no objeto `P`, em `stories.js` (`v/` é vídeo, `f/` é foto). A primeira que ainda não apareceu nos stories é usada; `casal`, `natal` e `compras` têm prioridade nesses casos. Pratos do almoço ficam em `PRATO`, e os sem carne em `VEG`. `real:1` marca imagem do próprio lugar, que tem preferência nas telas; o aviso de imagens ilustrativas fica só no fim da página do plano.
- Almoços ficam na lista `lunch` e jantares na lista `nights`, em `index.html`. `cupom` é o preço com desconto de cada atração.
- `index.html`: manda quem entra na raiz para `/quiz/`.
- `robots.txt` libera só `/quiz`, pra Meta revisar o anúncio e montar a prévia do link. `_headers` mantém tudo fora dos buscadores (`noindex`).

Hospedagem: Cloudflare Pages, sem etapa de build (diretório de saída: raiz do repositório).

## Antes de vender

Tudo fica no objeto `CFG`, em `quiz/index.html`:

- `checkout`: link da Cakto (`https://pay.cakto.com.br/...`). O botão acrescenta `src`, `sck`, UTMs e `fbclid`, sem nome nem WhatsApp (veja "Eventos da Meta"). Vazio, o botão de compra só abre um aviso.
- `app`: endereço do app. No clique de comprar, as respostas (sem nome, WhatsApp nem e-mail) vão pra `/api/respostas` com um código sorteado, e o mesmo código segue no link da Cakto em `callback`. Se o app demorar mais de 1,5 s ou recusar, a compra segue. Mudou o nome ou o valor de uma resposta? O app precisa mudar junto.
- Cupom do checkout: chega pelo link (`/quiz/?coupon=CODIGO`) e é só repassado. Use sempre `/quiz/`, porque a raiz do site não leva os parâmetros adiante. Nunca escreva um código de verdade neste repositório, que é público.
- `vendaNoAr`: `false` deixa o checkout ligado só na prévia e no computador; no site, o botão abre o aviso. Mudar para `true` quando a entrega do roteiro funcionar.
- `pedirWhats`: pergunta o WhatsApp antes do resultado. Está ligado, mas o número fica só no navegador até a API existir.
- `privacidade`: endereço da política de privacidade, mostrado na frase da primeira tela e em "Privacidade e cookies". Vazio, os dois saem sem o link.
- `lembrete`: botão "fazer o quiz mais tarde". Está desligado até existir envio.
- `preco`: preço mostrado em todas as telas.
- `headlines`: títulos da entrada. O link normal mostra o primeiro; `?h=2` e `?h=3` mostram os outros, pra testar em anúncios diferentes. A primeira escolha gera o evento `comecou_quiz` no Clarity.
- `tempo`: segundos do cronômetro do quiz (0 desliga). Começa na primeira escolha, some quando o roteiro começa a ser montado e, se zerar, mostra "Sem pressa" sem travar nada. O tempo real de cada pessoa vai pro Clarity: `quiz_ate_2min`, `quiz_2_a_3min`, `quiz_mais_3min` e a etiqueta `tempo_quiz_seg`.
- Na última tela dos stories, a página sobe um pouco e volta em looping, mostrando o plano embaixo. Quem arrasta ou rola gera `arrastou_plano` no Clarity; quem toca no link gera `abriu_plano`.
- `depoimentos`: prova social. Preencha só com mensagem real e autorizada (o formato está no comentário). Aparece no story entre a economia e o preço e na página do plano, logo acima da oferta. O story escolhe quem viajou no mesmo perfil do lead. Lista vazia não mostra nada.
- `etiquetas`: a etiqueta da tela inicial. O link normal mostra a primeira; `?t=2` e `?t=3` mostram as outras. A conta do valor está no comentário ao lado: se os cupons mudarem, refaça.
- `PRECO` (perto de `plan`): preço de hoje, sem e com cupom, usado nas telas e nas contas. É a mesma lista do app, então mude nos dois. `cost` e `cupom` de cada lugar só servem pra escolher os passeios: o app escolhe com os mesmos números.

Confira também os preços das atrações, a validade dos cupons (`coupon` e `couponUntil`) e o `robots.txt`.

## Eventos da Meta

- `quiz/meta.js`: consentimento, Pixel, origem do anúncio e link do checkout. `functions/api/meta-event.js`: repassa cada evento pra API de Conversões. Os dois canais usam o mesmo `event_id`, e a Meta conta um só.
- Eventos: `PageView` (uma vez por carregamento, a partir do consentimento), `QuizStart`, `Lead` (ao confirmar o WhatsApp válido), `ViewContent` (quando a oferta aparece) e `ClickCheckout` (só quando a pessoa vai mesmo pra Cakto). `InitiateCheckout` e `Purchase` são da Cakto e o servidor recusa os dois.
- Consentimento: a frase pequena no fim da primeira tela avisa que continuar é concordar, e a primeira escolha do quiz vale como o sim. Antes dela nada é enviado, então quem abre e sai não entra no `PageView`. "Prefiro não" (na frase) ou "Privacidade e cookies" (nas outras telas) desligam. A recusa também para o Clarity, que liga na chegada, e ele não carrega nas próximas visitas. A política fica em `privacidade/index.html`: mudou o que é coletado, mude o texto junto.
- Sem consentimento nada é enviado, e o link da Cakto leva só `src`, `sck` do anúncio e UTMs. Com consentimento, leva também `fbclid` e `sck` com o código anônimo do visitante.
- Vale a primeira origem que chegou com parâmetros; as visitas seguintes não trocam.
- O WhatsApp é convertido em hash no aparelho. O número nunca vai pro servidor, pra URL ou pro log.
- O envio automático do Pixel (`autoConfig`) fica desligado, porque manda o texto dos botões, que aqui são as respostas da pessoa.
- Mudou o preço ou a oferta? Troque em `CFG`, em `quiz/meta.js` e em `functions/api/meta-event.js`. O teste acusa se ficarem diferentes.

No Cloudflare Pages, em variáveis: `META_CAPI_TOKEN` (secret) em produção e na prévia, e `META_TEST_EVENT_CODE` só na prévia. Em produção o código de teste é ignorado. Fora do domínio oficial, os eventos só saem com `?meta=teste` no link.

Testes: `node --test testes/*.test.mjs`

## Como o resultado é montado

- A preocupação marcada define o diagnóstico; "gastar com furada" também segura passeios caros.
- As paradas do mesmo dia são agrupadas por cidade, e a chegada começa pela cidade da hospedagem.
- O dia grátis é o que mais combina com o objetivo e os interesses. Em viagens de 1 ou 2 dias, só parte dele aparece.
- Cada parada mostra um motivo que os dados confirmam (`motivos`, em `stories.js`).

## Comparar versões

`/quiz/?resultado=simples` pula os stories e vai direto para a página do plano. No Clarity, os eventos são `roteiro_pronto`, `story_1` até `story_N_oferta` (N muda com o roteiro; a tela do app é sempre a penúltima), `pulou_stories`, `abriu_plano` e `clicou_comprar`.

Nome e respostas ficam no navegador da pessoa (localStorage). No clique de comprar, as respostas vão pro app, sem nome nem WhatsApp. O botão "Ver roteiro inteiro" só aparece no computador local e nas prévias do Cloudflare. O roteiro é calculado no navegador, então alguém com conhecimento técnico ainda consegue ver os outros dias.
