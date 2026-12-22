# Roteiro Personalizado

Quiz de Gramado e Canela que monta um roteiro dia a dia, com oferta do guia completo.

- `quiz/index.html`: o quiz inteiro, num arquivo só (HTML, CSS e JavaScript).
- `quiz/img/`: fotos **provisórias** tiradas do quiz do Guia do Pobre, só para teste. Trocar por fotos próprias ou livres antes de abrir o site ao público.
- `index.html`: manda quem entra na raiz para `/quiz/`.
- `_headers` e `robots.txt`: pedem para buscadores não indexarem enquanto o site está em teste.

Hospedagem: Cloudflare Pages, sem etapa de build (diretório de saída: raiz do repositório).

O checkout ainda é de exemplo: o botão de compra só abre um aviso, nada é cobrado. Nome e WhatsApp ficam só no navegador da pessoa (localStorage); nada é enviado.
