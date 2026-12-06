# Docê · protótipo do site

Protótipo navegável do site da **Docê · doces caseiros** (Montes Claros), feito para validar com Isabela e Gabriela antes de construir o site definitivo. Usa a identidade visual dos documentos `Docs/05` a `Docs/09`.

É um site estático: HTML, CSS e JavaScript puros, sem build e sem dependências. Abre direto no navegador e sobe no GitHub Pages como está.

## O que tem

| Página | O que valida | Requisitos (Docs/02) |
|---|---|---|
| `index.html` | Marca, destaques, como pedir, sobre nós | PUB-01, PUB-06 |
| `cardapio.html` | Cards com preço, rendimento, validade, ingredientes, sabores, filtros e o pedido montado para o WhatsApp | PUB-02 a PUB-05, PUB-07 |
| `encomendas.html` | Como encomendar, datas especiais, perguntas frequentes | PUB-04, PUB-06 |
| `painel/index.html` | Área das sócias: encomendas com cálculo de valor, desconto, custo e margem; ingredientes necessários × estoque; estoque; receitas e custo; lista de compras | ENC, EST, REC, COM, GER-01 |
| `validacao.html` | Roteiro com as perguntas para a conversa com as sócias, com anotações e botão para copiar as respostas | — |
| `plano-captacao.html` | Estratégia comercial decidida na reunião de 05/12: a embalagem como canal de encomendas, kits de datas, textos do WhatsApp Business, estratégia do Instagram e plano da semana. Imagens em `assets/img/plano/`. Rascunho para conversar com as sócias; tem telefone comercial e @ do Instagram, então decida antes de publicar | — |
| `identidade/` | Os guias da marca: paleta (05), manual da logo (07), redes sociais (08), design system (09) e as imagens para baixar | — |

A pasta `identidade/` é uma cópia dos documentos `Docs/05`, `07`, `08` e `09`, da imagem `Docs/06-variacoes-do-logo.png`, dos PDFs de `Docs/docs da marca/` (em `identidade/pdf/`) e de `Docs/marca/`. Esses documentos não têm dados pessoais nem a transcrição, por isso podem ficar públicos. Se um documento mudar em `Docs/`, copie de novo para cá.

## Rodar no computador

Dá para abrir o `index.html` direto no navegador. Para testar como no GitHub Pages:

```bash
cd site
python -m http.server 8000
# abra http://localhost:8000
```

## Publicar no GitHub Pages

1. Crie um repositório no GitHub (ex.: `doce-site`).
2. Envie **o conteúdo desta pasta `site/`** para a raiz do repositório (o `index.html` precisa ficar na raiz).
   ```bash
   cd site
   git init
   git add .
   git commit -m "Protótipo do site da Docê"
   git branch -M main
   git remote add origin https://github.com/<usuario>/doce-site.git
   git push -u origin main
   ```
3. No GitHub: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)` → Save**.
4. Em um ou dois minutos o site fica em `https://<usuario>.github.io/doce-site/`.

Não envie a pasta `Docs/` junto: ela tem a transcrição da reunião e dados das sócias, e o repositório do GitHub Pages é público. O arquivo `.nojekyll` evita que o GitHub processe o site com Jekyll.

## Antes de mostrar para clientes

Edite `assets/js/config.js`:

- `whatsapp`: número que recebe os pedidos (só dígitos, `55` + DDD + número). Sem ele, o botão mostra a mensagem e oferece copiar.
- `instagram`, `prazoMinimoEncomendaDias`, `retirada`, `pagamento`.
- `prototipo: false` remove a faixa de protótipo do topo.

## O que é real e o que é exemplo

**Real** (discovery de 20/11/2026): produtos, validades (palha cerca de 1 semana, bombom de uva até 3 dias), bombom de uva só por encomenda, travessa de Natal, bombom de morango planejado, retirada sem entrega, pedido e pagamento pelo WhatsApp (D01), duas sócias com o mesmo acesso (D02), tempos de produção.

**Real** (cardápio de 26/11/2026): os 4 sabores de palha e o preço da palha (R$ 5,00) e do bombom de uva no pote (R$ 8,00), com as fotos reais em `assets/img/produtos/*.jpg`.

**Exemplo**, a substituir: preço do alfajor e da travessa, prazo mínimo (Q3), receitas e quantidades, preços de insumos, estoque, encomendas e nomes de clientes, e as fotos do alfajor, da travessa e do bombom de morango (as imagens `.svg` em `assets/img/produtos/` são ilustrações provisórias; troque por fotos ou ajuste o campo `imagem`).

No painel, as mudanças ficam salvas só no navegador de quem está testando (`localStorage`). As datas das encomendas de exemplo são deslocadas para ficar em torno do dia em que o protótipo é aberto. O botão "Restaurar dados de exemplo" volta ao estado inicial.

## Estrutura

```
site/
├── index.html, cardapio.html, encomendas.html, validacao.html, 404.html
├── painel/index.html
├── identidade/          guias da marca (cópia de Docs/05–09) e marca/ com logos e imagens das redes
└── assets/
    ├── css/
    │   ├── tokens.css       cores, fontes, espaços (cópia de Docs/marca/tokens.css)
    │   ├── base.css         reset, tipografia, layout
    │   ├── componentes.css  botões, selos, card de produto, campos, status, modal (Docs/09)
    │   ├── site.css         cabeçalho, páginas públicas, rodapé, sacola
    │   └── painel.css       casca e telas do painel
    ├── js/
    │   ├── config.js        dados da loja (WhatsApp, prazos)
    │   ├── dados.js         produtos, ingredientes, receitas, metas, encomendas
    │   ├── icones.js        ícones Lucide embutidos (<i data-ic="nome">)
    │   ├── site.js          cardápio, detalhes, pedido e mensagem do WhatsApp
    │   └── painel.js        telas e cálculos do painel
    └── img/                 logos, favicon, ilustrações dos produtos
```

## Do protótipo ao site definitivo

O que aproveitar direto:

- **Visual:** `tokens.css` e `componentes.css` já seguem o design system (`Docs/09`). Em qualquer framework, mantenha os tokens e converta cada bloco de `componentes.css` num componente.
- **Modelo de dados:** as listas de `dados.js` viram tabelas: `produtos`, `ingredientes` (com `embalagem` e `estoque`), `receitas` + `receita_itens`, `metas_semanais`, `encomendas` + `encomenda_itens`, `pagamentos`.
- **Regras de negócio** em `painel.js`, separadas das telas: `custoUnitario`, `contaEncomenda` (subtotal, desconto, custo, lucro, margem), `insumos` (RN-04, proporcional ao rendimento), lista de compras (necessidade da semana + estoque mínimo − estoque, arredondado por embalagem).
- **Mensagem do WhatsApp:** `montarMensagem` em `site.js` (PUB-05).

O que precisa mudar:

- **Dados na nuvem e login** (GER-01, GER-02): trocar `dados.js` e o `localStorage` por um banco com autenticação para as duas sócias (ex.: Supabase ou Firebase, ambos com plano gratuito suficiente para o volume da Docê).
- **Cardápio editável pelo painel** (ADM-01 a ADM-03): hoje os produtos estão fixos em `dados.js`.
- **Cabeçalho e rodapé** estão repetidos em cada página; num framework ou gerador de site estático viram componentes.
- **Baixa de estoque** automática ao marcar a encomenda como "em produção" (EST-02), registro de compras (COM-01, COM-03) e relatórios (fase 4).
