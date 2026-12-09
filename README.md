# Recopa · Petshop e Hospital Veterinário 24h

Site estático da Recopa, em Ji-Paraná/RO: HTML, CSS e JavaScript puros, sem framework e sem etapa de build.
Funciona em qualquer hospedagem comum (Hostinger, HostGator, GitHub Pages): basta enviar os arquivos.

Desenvolvido por [JL Inovações Tecnológicas](https://jlinovatec.com.br/).

## Estrutura

```
index.html               Início (/): banners, apresentação, atalhos, transporte pet, aplicativo
petshop/index.html       Petshop (/petshop/): planos de banho e loja com carrinho
hospital/index.html      Hospital 24h (/hospital/): procedimentos, equipe e "Como chegar"
privacidade/index.html   Política de Privacidade (/privacidade/)
petshop.html, ...        Endereços antigos: só redirecionam para os novos

css/style.css            Todo o visual, em seções numeradas (índice no topo do arquivo)
js/config.js             Link da planilha do Google, tempo de cache e dos banners
js/dados-padrao.js       Dados de reserva: contatos, banners, planos, equipe e produtos
js/site.js               Núcleo: utilidades, dados, contatos, tema, menu, rodapé, mapa e WhatsApp flutuante
js/banners.js            Carrossel da página inicial
js/planos.js             Planos de banho (abas Ilimitado, Semanal e Quinzenal)
js/loja.js               Catálogo, filtros, busca, ordenação e carrinho
js/equipe.js             Cards da equipe veterinária

img/                     Imagens (img/icones.svg reúne todos os ícones)
fontes/                  Poppins e Inter, hospedadas no próprio site
testes/testar.py         Testes automáticos
.htaccess                Endereços limpos, redirecionamentos, compressão e cache (Apache)
```

## Como os dados funcionam

1. `js/site.js` busca a planilha do Google (`apiUrl` em `js/config.js`).
2. O que vier vazio ou com erro usa `js/dados-padrao.js`, então o site nunca fica em branco.
3. Linhas com **Ativo = não** são ignoradas.
4. Os dados ficam em cache no navegador por `cacheMinutos`.

Os campos têm os mesmos nomes na planilha e em `dados-padrao.js`:

| Parte    | Campos                                                                                                                       |
| -------- | ---------------------------------------------------------------------------------------------------------------------------- |
| contatos | `whatsapp_loja1`, `whatsapp_loja2`, `whatsapp_hospital`, `email_petshop`, `email_hospital`, `instagram`, `facebook`          |
| banners  | `img`, `img_escuro`, `img_celular`, `img_escuro_celular`, `link`, `alt`, `cor`, `cor_escuro`                                 |
| planos   | `nome` (vira a aba: Banho ilimitado, semanal, quinzenal), `porte`, `pelagem` (curto/longo), `valor`, `periodo`, `observacao` |
| equipe   | `nome`, `cargo`, `crmv`, `especialidades` (separadas por vírgula), `foto`                                                    |
| produtos | `categoria`, `subcategoria`, `nome`, `preco`, `destaque`, `foto`, `icone`                                                    |

Hoje a Recopa usa um único WhatsApp para todas as unidades; os três campos `whatsapp_*` têm o mesmo número e a
unidade escolhida vai escrita na mensagem.

Links de contato no HTML usam atributos que o `site.js` preenche com os dados atuais:
`data-wa="loja1|loja2|hospital"` (+ `data-msg`), `data-tel`, `data-mail="petshop|hospital"`, `data-rede="instagram|facebook"`.

### Banners pelo Google Drive

Os banners vêm da pasta do Drive. Variações do mesmo banner, pelo fim do nome do arquivo:

```
05-natal.webp                  computador (1600 × 400), modo claro
05-natal-escuro.webp           computador, modo escuro
05-natal-celular.webp          celular (800 × 400), modo claro
05-natal-escuro-celular.webp   celular, modo escuro
```

Sem a versão escura, o banner aparece levemente escurecido. No celular, o formato 2:1 só é usado quando todos os
banners têm a versão `-celular`. Links de banner devem usar `petshop/`, `hospital/` ou `#transporte`.

## Endereços limpos

Cada página fica numa pasta própria e é acessada sem ".html". Links internos e arquivos são relativos
(`../css/...` nas subpastas), então o site funciona na raiz do domínio e numa subpasta (GitHub Pages).

O `.htaccess` faz o redirecionamento definitivo (301) dos endereços com `.html` e do endereço antigo do Wix
(`/política-de-privacidade`). Quando o domínio estiver apontado, descomente o bloco que força https e www.

## Tema claro e escuro

- Um script curto no `<head>` de cada página escolhe o tema antes de a página aparecer: a escolha salva pela chave
  sol/lua ou, sem escolha, o horário (escuro das 18h às 6h, conferido a cada minuto pelo `js/site.js`).
- Esse script é liberado na política de segurança (CSP) pela assinatura `sha256-…`. **Se alterar qualquer caractere
  dele, gere a assinatura nova** e troque nas 4 páginas:
  `printf '%s' 'conteúdo do script' | openssl dgst -sha256 -binary | base64`
- As cores do escuro ficam na seção "Modo escuro" do CSS (variáveis `--cor-*` em `:root[data-tema="escuro"]`).
  Textos sobre amarelo usam `--cor-tinta`, que é sempre escura.

## Velocidade

- Fontes no próprio site, com as duas principais pré-carregadas.
- O primeiro banner já vem escrito no HTML e é pré-carregado na versão certa (tema e tamanho de tela).
- Banners e recortes dos pets têm versões menores para celular (`srcset`).
- O espaço do carrossel é reservado antes de carregar: a página não "pula".
- **Ao publicar uma mudança em CSS/JS, troque o `?v=` no `<head>` das 4 páginas** para os navegadores baixarem a versão nova.

## Convenções

- Classes em português, com prefixo do componente (`plano-preco`, `carrinho-item`); estados com `is-` (`is-aberto`).
- Ícones: `<svg class="icone"><use href="img/icones.svg#nome"></use></svg>`.
- JavaScript em funções isoladas com `"use strict"`; o único objeto global é `Recopa`.
- Pontos de quebra do CSS: 1100, 1024, 1000, 900 (tablet), 680 (celular), 389 e 370 px.
- Formatação com Prettier (`.prettierrc.json`); o VS Code formata ao salvar.

## Abrir no VS Code

1. Abra a pasta do projeto no VS Code (Arquivo → Abrir Pasta) e aceite as extensões recomendadas.
2. Clique em **Go Live** (canto inferior direito) para ver o site; ele atualiza a cada alteração salva.
3. Para publicar: **Controle do Código-fonte** → descreva a mudança → **Confirmar** → **Sincronizar**.
   O GitHub Pages atualiza o site em cerca de 1 minuto.
4. A pasta `google-drive/` (script da planilha e planilha modelo) fica no projeto, mas não é publicada.

## Testes

```
pip install playwright
python -m playwright install chromium
python testes/testar.py
```

São 66 testes: arquivos e ícones, 8 larguras de tela (360 a 1920 px), todos os links, endereços antigos,
acessibilidade básica, carrossel, tema claro/escuro, planos, loja, carrinho, rodapé, mapa e o funcionamento com a
planilha (inclusive com ela fora do ar).
