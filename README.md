# Doces Caseiros · Docê

Projeto da **Docê · doces caseiros** (Montes Claros), doceria artesanal de duas sócias, Isabela e Gabriela. O repositório reúne a documentação do negócio e o protótipo do site.

## Estrutura

```
.
├── Docs/          documentação do projeto (processo, escopo, identidade visual, discovery)
├── site/          protótipo do site (HTML, CSS e JS puros) publicado no GitHub Pages
└── .github/
    └── workflows/
        └── pages.yml   publica somente a pasta site/ no GitHub Pages
```

### Docs/

| Arquivo | Conteúdo |
|---|---|
| `01-processo-da-empresa.md` | Como a operação funciona hoje (As Is) |
| `02-escopo-aplicacao-digital.md` | Escopo da aplicação digital e requisitos (PUB, ENC, EST, REC, COM, GER, ADM) |
| `03-desenho-do-processo.html` | Desenho do processo |
| `04-achados.md` | Achados da análise |
| `05` a `09` | Paleta, manual da logo, identidade nas redes e design system |
| `marca/` | Logos, selos, símbolos e `tokens.css` |
| `discovery/` | Transcrição da reunião de discovery (20/11/2026) e fotos |

### site/

Protótipo navegável do site: cardápio, encomendas, validação com as sócias, painel administrativo e os guias da marca. Não tem build nem dependências; abre direto no navegador. O detalhamento de cada página e do código está em [site/README.md](site/README.md).

## Publicação no GitHub Pages

O workflow `.github/workflows/pages.yml` roda a cada push na branch `main` e publica apenas a pasta `site/`. O restante do repositório (`Docs/`, workflow, etc.) não vai para o site.

Configuração necessária, feita uma vez: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Endereço do site: https://henriquenobre.github.io/doce-doces-caseiros/

Para acompanhar um deploy, abra a aba **Actions** do repositório.

## Rodar o site localmente

```bash
cd site
python -m http.server 8000
# abra http://localhost:8000
```

## Atenção

- O repositório contém `Docs/discovery/`, com a transcrição da reunião e dados das sócias. Se o repositório for público, esse conteúdo fica visível para qualquer pessoa. Avalie deixar o repositório privado (o Pages em repositório privado exige plano pago do GitHub).
- A pasta `.azul-engai/` está no `.gitignore` e não vai para o repositório.
