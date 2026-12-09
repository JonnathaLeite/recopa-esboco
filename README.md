# Recopa · Petshop e Hospital Veterinário 24h

Site estático (HTML, CSS e JavaScript puros, sem framework e sem etapa de build) da Recopa, em Ji-Paraná/RO.
Funciona em qualquer hospedagem comum (Hostinger, HostGator, GitHub Pages…): basta enviar os arquivos.

## Estrutura

```
index.html          Página inicial (endereço: /) (banners, apresentação, atalhos, transporte, aplicativo)
petshop/index.html  (endereço: /petshop/) Planos de banho ilimitado e loja com carrinho
hospital/index.html (endereço: /hospital/) Procedimentos, equipe veterinária e "Como chegar" (mapa, Maps, Waze)
css/style.css       Todo o visual, organizado em seções numeradas (veja o índice no topo)
js/config.js        Configuração: link da planilha do Google, cache e tempo dos banners
js/dados-padrao.js  Dados de reserva (contatos, banners, planos, equipe, produtos)
js/site.js          Núcleo: utilidades, carregamento dos dados, contatos, rodapé, mapa
js/banners.js       Carrossel da página inicial
js/planos.js        Cards dos planos de banho
js/loja.js          Catálogo, filtros, busca, ordenação e carrinho
js/equipe.js        Cards da equipe veterinária
img/                Imagens; img/icones.svg reúne todos os ícones
testes/testar.py    Testes automáticos
```

## Como os dados funcionam

1. `js/site.js` busca a planilha do Google (`apiUrl` em `js/config.js`).
2. Cada parte que vier vazia ou com erro usa `js/dados-padrao.js`, então o site nunca fica em branco.
3. Linhas com **Ativo = não** são ignoradas.
4. Os dados ficam em cache no navegador por `cacheMinutos`.

Os campos têm os mesmos nomes na planilha e em `dados-padrao.js`:

| Parte | Campos |
|---|---|
| contatos | `whatsapp_loja1`, `whatsapp_loja2`, `whatsapp_hospital`, `email_petshop`, `email_hospital`, `instagram`, `facebook` |
| banners | `img`, `link`, `alt`, `cor` opcional (link `whatsapp:loja1` vira o WhatsApp da loja; sem `cor`, a cor da faixa é lida das bordas da imagem) |
| planos | `nome`, `porte`, `valor`, `periodo`, `observacao` |
| equipe | `nome`, `cargo`, `crmv`, `especialidades` (separadas por vírgula), `foto` |
| produtos | `categoria`, `subcategoria`, `nome`, `preco`, `destaque`, `foto`, `icone` |

Links de contato no HTML usam atributos que o `site.js` preenche com os dados atuais:
`data-wa="loja1|loja2|hospital"` (+ `data-msg`), `data-tel`, `data-mail="petshop|hospital"`, `data-rede="instagram|facebook"`.

## Convenções

- Classes em português, com prefixo do componente (`plano-preco`, `carrinho-item`); estados com `is-` (`is-aberto`, `is-ativo`).
- Ícones: `<svg class="icone"><use href="img/icones.svg#nome"></use></svg>`.
- JavaScript em funções isoladas com `"use strict"`; o único objeto global é `Recopa`.
- Pontos de quebra do CSS: 1100, 1000, 900 (tablet), 680 (celular), 389 e 370 px.
- **Ao publicar uma mudança**, troque o `?v=` dos arquivos CSS/JS no `<head>` das três páginas, para os navegadores baixarem a versão nova.

## Testes

```
pip install playwright
python -m playwright install chromium
python testes/testar.py
```

Os 60 testes conferem arquivos e ícones, 8 larguras de tela (360 a 1920 px), todos os links, acessibilidade básica,
carrossel, loja, carrinho, rodapé, mapa e o funcionamento com a planilha (inclusive fora do ar).

## Endereços limpos

Cada página fica numa pasta própria e é acessada sem ".html": `/`, `/petshop/`, `/hospital/` e `/privacidade/`.
Links internos e arquivos são relativos (`../css/...` nas subpastas), então o site funciona tanto na raiz do domínio quanto numa subpasta (GitHub Pages).

- `petshop.html`, `hospital.html` e `privacidade.html` na raiz só redirecionam para o endereço novo (para links antigos e o GitHub Pages).
- `.htaccess` faz o redirecionamento definitivo (301) na hospedagem Apache e leva o endereço antigo do Wix (`/política-de-privacidade`) para `/privacidade/`. Quando o domínio estiver apontado, descomente o bloco que força https e www.
- Links de banners vindos da planilha devem usar `petshop/`, `hospital/` ou `#transporte` (os antigos com `.html` continuam funcionando por causa do redirecionamento).

## Modo escuro

- Um script curto embutido no `<head>` de cada página escolhe o tema antes da página aparecer (escolha salva pelo botão sol/lua; sem escolha, pelo horário: escuro das 18h às 6h, conferido a cada minuto pelo js/site.js) e já pede o primeiro banner na versão certa. Ele é liberado na política de segurança (CSP) pela assinatura `sha256-…`: **se alterar uma letra do script, gere a assinatura nova** (`echo -n 'script' | openssl dgst -sha256 -binary | base64`) e troque nas 4 páginas.
- As cores do escuro ficam no bloco "Modo escuro" do `css/style.css` (variáveis `--cor-*` redefinidas em `:root[data-tema="escuro"]`). Textos sobre amarelo usam `--cor-tinta`, que é sempre escura.
- Banners: o campo `img_escuro` traz a versão escura. No Drive, basta um arquivo com o mesmo nome terminado em `-escuro` (ex.: `05-natal.webp` e `05-natal-escuro.webp`). Sem versão escura, o banner original aparece levemente escurecido.

## Velocidade

- Fontes (Poppins e Inter) ficam em `fontes/`, sem depender do Google Fonts; as duas principais são pré-carregadas.
- Banners têm versão para celular (800×400) e os recortes dos pets têm versão menor (`-440.webp`), escolhida pelo navegador via `srcset`.
- O espaço do carrossel é reservado antes de ele carregar, então a página não "pula".
- `.htaccess` liga compressão e cache longo na hospedagem Apache. Como os arquivos CSS/JS levam `?v=` no endereço, troque esse número a cada atualização para o navegador buscar a versão nova.

## Abrir no VS Code

1. Descompacte e abra a pasta `recopa-esboco` no VS Code (Arquivo → Abrir Pasta).
2. Aceite instalar as extensões recomendadas (Live Server, Prettier, ESLint, HTML-validate).
3. Clique em **Go Live** (canto inferior direito) para ver o site no navegador; ele atualiza sozinho a cada alteração salva.
4. Para publicar: aba **Controle do Código-fonte** → escreva o que mudou → **Confirmar** → **Sincronizar**. O GitHub Pages atualiza o site em cerca de 1 minuto.
5. A pasta `google-drive/` (script da planilha e planilha modelo) fica no projeto, mas não é publicada no site.
