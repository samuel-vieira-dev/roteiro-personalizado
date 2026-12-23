# Roteiro Personalizado

Quiz de Gramado e Canela que monta um roteiro dia a dia, revela o plano em formato de stories e oferece o guia completo.

- `quiz/index.html`: perguntas, regras do roteiro (bloco `core`) e página do plano.
- `quiz/stories.js` e `quiz/stories.css`: as telas cheias do resultado, montadas com as respostas.
- `quiz/img/`: fotos livres. As da pasta `st` exigem crédito visível (veja `CREDITOS-FOTOS.md`).
- `index.html`: manda quem entra na raiz para `/quiz/`.
- `_headers` e `robots.txt`: pedem para buscadores não indexarem enquanto o site está em teste.

Hospedagem: Cloudflare Pages, sem etapa de build (diretório de saída: raiz do repositório).

## Antes de vender

Tudo fica no objeto `CFG`, em `quiz/index.html`:

- `checkout`: link do checkout. Vazio, o botão de compra só abre um aviso.
- `pedirWhats`: liga a pergunta do WhatsApp e o "fazer mais tarde". Está desligado porque nada é enviado ainda.
- `preco`: preço mostrado em todas as telas.

Confira também os preços das atrações, a validade dos cupons (`coupon` e `couponUntil`) e o `robots.txt`.

## Como o resultado é montado

- A preocupação marcada define o diagnóstico; "gastar com furada" também segura passeios caros.
- As paradas do mesmo dia são agrupadas por cidade, e a chegada começa pela cidade da hospedagem.
- O dia grátis é o que mais combina com o objetivo e os interesses. Em viagens de 1 ou 2 dias, só parte dele aparece.
- Cada parada mostra um motivo que os dados confirmam (`motivos`, em `stories.js`).

## Comparar versões

`/quiz/?resultado=simples` pula os stories e vai direto para a página do plano. No Clarity, os eventos são `story_1` a `story_8_oferta`, `pulou_stories`, `abriu_plano` e `clicou_comprar`.

Nome e respostas ficam só no navegador da pessoa (localStorage). O botão "Ver roteiro inteiro" só aparece no computador local e nas prévias do Cloudflare. O roteiro é calculado no navegador, então alguém com conhecimento técnico ainda consegue ver os outros dias.
