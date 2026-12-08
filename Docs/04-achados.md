# Achados e decisões: Doces Caseiros

Registro vivo de tudo que for descoberto e decidido nas conversas com Isabela e Gabriela. Serve de memória do projeto: antes de construir qualquer parte da aplicação, consultar este documento.

**Documentos relacionados:**
- [01-processo-da-empresa.md](01-processo-da-empresa.md): processo atual (As Is) do discovery de 20/11/2026.
- [02-escopo-aplicacao-digital.md](02-escopo-aplicacao-digital.md): escopo proposto da aplicação.
- [03-desenho-do-processo.html](03-desenho-do-processo.html): desenho do processo.
- [05-paleta-de-cores.html](05-paleta-de-cores.html): paleta oficial da marca (rosa, marrom e branco).
- [06-variacoes-do-logo.png](06-variacoes-do-logo.png): variações estudadas em 21/11 (histórico, substituídas pelo logo final).
- [07-manual-da-logo.html](07-manual-da-logo.html): manual de uso da logo.
- [08-identidade-redes-sociais.html](08-identidade-redes-sociais.html): identidade nas redes sociais (Instagram, WhatsApp, Facebook).
- [09-design-system-site.html](09-design-system-site.html): design system do site e do painel.
- [../site/](../site/): protótipo navegável do site e do painel para validar com as sócias (roteiro em `site/validacao.html`, publicação no GitHub Pages em `site/README.md`).
- [marca/](marca/): arquivos da marca (logos em PNG transparente, selos, peças prontas para as redes em `marca/redes/` e tokens do site em `marca/tokens.css`).

**Como usar este documento**
- Cada conversa ou descoberta entra como um novo item em "Registro cronológico" (mais recente no topo), com data e origem.
- Decisão tomada vai também para o "Log de decisões". Pergunta respondida sai de "Pendências" e vira decisão ou achado.
- Quando uma decisão mudar o escopo, atualizar o documento 02 e anotar aqui o que mudou (coluna "Impacto").
- Marcar a confiança do que foi dito: **[confirmado]** (dito pelas sócias de forma clara), **[estimativa]** (número de memória) ou **[hipótese]** (nossa interpretação, a validar).

---

## 1. Log de decisões

| # | Data | Decisão | Quem decidiu | Impacto no escopo |
|---|---|---|---|---|
| D01 | 21/11/2026 | **Pagamento é combinado e feito pelo WhatsApp.** O site não terá fluxo de pagamento: só encaminha o cliente para o WhatsApp. | Henrique, com base no que a Isabela já faz | Confirma o que o escopo já previa como fora do escopo (pagamento online e checkout). O botão de WhatsApp com mensagem pré-montada (PUB-05) passa a ser o **único** ponto de conversão do site. No painel, o pagamento da encomenda (ENC-03) é só um **registro** feito pela sócia (sinal, total, pago/pendente), sem integração com meio de pagamento. |
| D02 | 21/11/2026 | **Gabriela é sócia com os mesmos acessos da Isabela.** | Henrique | Responde a pergunta 5 do escopo. O painel terá duas usuárias com permissão igual (GER-01). Não é preciso criar perfis ou níveis de acesso. |
| D03 | 21/11/2026 | **Vamos ajudar as sócias a definir nome e identidade visual** antes do design da aplicação. | Henrique | Formaliza a Fase 0. Nome, logo, paleta e tipografia viram etapa de trabalho do projeto e pré-requisito do design do cardápio (P9 e P10 do documento 01). |
| D04 | 21/11/2026 | **A Isabela vai levantar o que já tem registrado** (anotações de ingredientes e quantidades por doce, preços de insumos por mercado). | Henrique vai pedir | Esses dados alimentam receitas, custo e estoque. Sem eles a Fase de custo e estoque não começa. |
| D05 | 21/11/2026 | **Nome da marca: Docê · doces caseiros** ("Docê" como nome, "doces caseiros" como assinatura). Logo novo enviado pelo Henrique: "Docê" em letra cursiva, "DOCES CASEIROS" em caixa alta com sombra rosa e os dois corações em aquarela. | Henrique (a confirmar com Isabela e Gabriela) | Fecha Q1 (nome). Falta verificar @ do Instagram, domínio e INPI. Próximo passo é a paleta de cores (arquivo `05-paleta-de-cores.html`). |
| D06 | 22/11/2026 | **Logo final definido:** imagem `discovery/photos/WhatsApp Image 2026-11-21 at 20.12.02.jpeg`. "Docê" cursivo e corações em aquarela mantidos; "DOCES CASEIROS" em letra arredondada, sem sombra, com um batedor entre as palavras. | Isabela (via Henrique) | Fecha A13. As 6 variações do arquivo 06 viram histórico. Versões derivadas (principal, reduzida, símbolo, selo, cacau, branca) e regras de uso no documento 07. |
| D07 | 22/11/2026 | **Paleta oficial em rosa, marrom e branco**, como a Isabela pediu: framboesa `#B53953` (cor medida no logo), framboesa escura, rosa aquarela (hoje "rosa coração"), rosa algodão-doce, rosa névoa, cacau `#4B2C26`, chocolate ao leite, batedor `#9F7377` (cor do batedor do logo), leite, branco e doce de leite como destaque. Proporção 60/25/10/5. | Isabela pediu as famílias; tons definidos por nós (validar com as sócias) | Substitui as opções A a D. Documento 05 reescrito. Tokens do site em `marca/tokens.css`. |
| D08 | 22/11/2026 | **Tipografia da marca:** Fredoka (títulos e preços), Nunito (textos) e Sacramento (só toque afetivo, até 4 palavras). Todas gratuitas no Google Fonts e no Canva. | Henrique (validar com as sócias) | Base dos documentos 08 e 09. Mesma foto de perfil (logo reduzido em rosa névoa) nos três aplicativos. |
| D09 | 26/11/2026 | **Corações do logo trocados:** os dois corações em aquarela saem e entram dois corações em contorno fino, um maior (rosa `#D4788F`) e um menor (framboesa `#B53953`), cruzados (Proposta 4 de 4, imagem `10-propostas-coracao-logo.png`). Sem o traço com coração no meio entre "Docê" e "DOCES CASEIROS", que foi testado e descartado. "Docê", "DOCES CASEIROS" e o batedor ficam como estavam. | Equipe de validação (via Henrique) | Substitui os corações da D06 em todo o material: logos, símbolos, selos, redes sociais, ícones e protótipo do site. As 6 variações do arquivo 06 foram refeitas com os corações novos. O nome "rosa aquarela" da paleta passou a "rosa coração" (mesmo `#D4788F`). |
| D10 | 26/11/2026 | **Cardápio atual e fotos reais:** as sócias enviaram o cardápio que usam hoje e as fotos dos produtos. Palha italiana nos 4 sabores (brigadeiro, leite Ninho, leite Ninho com Oreo e paçoca) a R$ 5,00 cada, e bombom de uva no pote a R$ 8,00. | Isabela e Gabriela (via Henrique) | Fecha a lista dos 4 sabores (Q6) e troca os preços de exemplo da palha e do bombom de uva. O protótipo agora usa as fotos reais e esses preços. Alfajor, travessa e bombom de morango não estavam no cardápio nem nas fotos, e seguem com ilustração e preço de exemplo. O cardápio enviado ainda usa o logo antigo (aquarela). |

---

## 2. Registro cronológico

### 22/11/2026: Protótipo do site

**Origem:** pedido do Henrique de um protótipo para validar com Isabela e Gabriela e servir de base para o site definitivo.

**Entrega:** pasta `site/` (estática, pronta para GitHub Pages): início, cardápio com pedido montado para o WhatsApp, encomendas e dúvidas, painel das sócias (encomendas com custo e margem, insumos × estoque, estoque, receitas, lista de compras) e roteiro de validação.

**Premissas do protótipo [hipótese, validar]:** preços, receitas, preços de insumos, estoque e prazo mínimo de 2 dias são exemplos; descrições dos doces escritas por nós; lista de compras olha as encomendas dos próximos 7 dias mais a meta semanal (20 palhas, 10 alfajores); bombom de morango aparece como "em breve".

### 22/11/2026: Logo final, paleta e identidade visual

**Origem:** última foto enviada pelo Henrique (logo definido) e pedido da Isabela por paleta em marrom, rosa e branco.

**Achados**
- A14. A cor da letra "Docê" no arquivo final é `#B53953`, o "DOCES CASEIROS" é `#B94A63` e os corações vão de `#CC7087` a rosa claro. **[confirmado, medido na imagem]**
- A15. O batedor do logo é um rosa amarronzado (`#9F7377`). Ele virou a cor "batedor" da paleta e faz a ponte entre o rosa e o marrom que a Isabela pediu. **[confirmado, medido na imagem]**
- A16. O logo só existe como JPEG de WhatsApp (1600 px). Os PNGs transparentes de `marca/` foram recortados dele: bons para redes, site e adesivo pequeno, insuficientes para impressão grande. **[confirmado]**
- A17. Tipografia, foto de perfil única, destaques do Instagram e a frase "O sabor que combina com você" são propostas nossas. **[hipótese, validar com as sócias]**

**Entregas:** documentos 05 (reescrito), 07, 08 e 09; pasta `marca/` com logos, selos, foto de perfil, capa do Facebook, 6 capas de destaque e `tokens.css`.

**Decisões tomadas:** D06, D07, D08.

### 21/11/2026: Ideias de nome e cores (identidade visual)

**Origem:** logo atual em `Docs/discovery/photos` (adesivos redondos), trecho da reunião de 20/11 sobre a ideia "Docê" e pedido do Henrique de explorar um nome mineiro que fale de "você".

**Achados sobre a marca atual**
- A8. O logo é composto por "Doces" em letra cursiva, "CASEIROS" em caixa alta bold, dois corações em aquarela e um círculo de contorno. Fundo branco com textura de papel amassado. **[confirmado, fonte: imagem]**
- A9. A cor é um rosa-framboesa escuro (aproximadamente `#B5365C`, a confirmar). É a única cor da marca, e a Isabela diz que essa limitação a impede de criar outras peças. **[confirmado na reunião, cor estimada pela imagem]**
- A10. O coração em aquarela é o elemento que ela já usa "para tudo". É o ativo de marca mais forte e deve ser mantido. **[confirmado]**
- A11. A ideia "Docê" nasceu como forma curta de dizer "doces", sem o "caseiros". A Isabela hesita porque teria de refazer logo e materiais. **[confirmado]**
- A12. "Cê" é a forma mineira de "você". "Docê" funciona como "doce" mais "cê": o doce que é de você, ou feito para você. **[hipótese de leitura, a validar com as sócias]**

**Retorno da Isabela sobre o logo novo (21/11/2026)**
- A13. Ela **gostou do "Docê"** (letra cursiva e corações) e **não gostou da fonte do "doces caseiros"** (caixa alta bold com sombra rosa). **[confirmado]**
- Resposta: `06-variacoes-do-logo.png` mostra 6 opções que mantêm o "Docê" e os corações e trocam só o texto e o formato (serifa Cormorant, Montserrat espaçada, Playfair itálico, selo redondo, versão em fundo framboesa, ícones de perfil). Aguardando a escolha delas.
- Paletas de cor para escolher: `05-paleta-de-cores.html` (opções A a D).

**Ideias de nome em avaliação** (nada decidido): Docê (manter o descritivo "doces caseiros" como assinatura), Doce Cê, Doce Prosa, Doce Trem, Casa Docê. Detalhes e recomendação na conversa de 21/11; registrar aqui o que as sócias escolherem.

**Direções de paleta em avaliação** (nada decidido): A) Framboesa evoluída, B) Doce de leite e Ninho, C) Cerrado mineiro.

**Cuidados a verificar antes de fechar o nome:** disponibilidade do @ no Instagram e do domínio, busca no INPI, e como o cliente digita o nome (sem acento) para achar o perfil.

### 21/11/2026: Análise do discovery e primeiras decisões

**Origem:** análise dos documentos 01 e 02 e da transcrição da reunião de 20/11, mais conversa do Henrique.

**Achados**
- A1. A solução que mais atende o objetivo "vender mais por encomenda" é um sistema web responsivo (site público mais painel administrativo), usado principalmente pelo celular. **[hipótese, alinhada ao escopo 02]**
- A2. As dores mais fortes e com maior retorno prático são estoque (já faltou ingrediente no dia da produção), custo e margem por produto, e cálculo de insumos por encomenda. O cardápio resolve a dúvida do cliente, mas depende menos de dados que ainda não existem. **[confirmado nas dores; a ordem é hipótese]**
- A3. A Isabela citou o estoque como a ferramenta mais desejada e o cardápio como primeiro passo para as encomendas. **[confirmado, fonte: documento 02]**
- A4. A Isabela quer que o cliente tenha clareza de preço, ingredientes e quantas pessoas cada doce serve antes de comprar. **[confirmado]**
- A5. Controle em Excel foi descartado porque ela não tem computador próprio. Tudo precisa funcionar no celular e no tablet. **[confirmado]**
- A6. O WhatsApp é o canal principal de venda e ela quer manter o contato direto com o cliente. O site complementa esse canal, não o substitui. **[confirmado]**

**Decisões tomadas:** D01, D02, D03, D04 (ver log acima).

**Hipótese de ordem das fases (a validar no protótipo com as sócias)**

| Ordem | Entrega | Motivo |
|---|---|---|
| 0 | Nome e identidade visual | Base de todo o design |
| 1 | Encomendas com cálculo de valor, desconto, custo e margem | É o foco do negócio. Depende das receitas e preços (D04) |
| 2 | Estoque, receitas e lista de compras | Maior dor operacional |
| 3 | Cardápio público com botão de WhatsApp | Pode sair em versão simples já nas primeiras fases, junto com a identidade visual |
| 4 | Planejamento e relatórios | Precisa de histórico de vendas, que só existe depois de usar o sistema |

> Esta ordem difere da do documento 02 (cardápio primeiro). Só vira decisão depois de validada com as sócias.

---

## 3. Pendências

### 3.1 Perguntas em aberto

| # | Pergunta | Quem responde | Status |
|---|---|---|---|
| Q1 | Nome final: "Doces Caseiros" ou "Docê"? Marca ou pessoa como referência? | Isabela e Gabriela | **Decidida em D05** (Docê · doces caseiros). Falta confirmar com as sócias e verificar @, domínio e INPI |
| Q2 | Domínio do site | Isabela e Gabriela | Aberta (depende de Q1) |
| Q3 | Qual o prazo mínimo para encomenda? | Isabela | Aberta |
| Q4 | Regras de pagamento nas encomendas: sinal, percentual, Pix, prazo para quitar? | Isabela | Aberta. D01 define o canal (WhatsApp), mas não as regras |
| Q5 | Estoque e compras são mais urgentes que o cardápio? | Isabela | Aberta (testar no protótipo) |
| Q6 | Quais são os 4 sabores exatos de palha italiana e a produção semanal exata (20 ou 22)? | Isabela | Sabores resolvidos em 26/11 (brigadeiro, leite Ninho, leite Ninho com Oreo e paçoca). Produção semanal segue aberta |
| Q7 | Nome correto do ponto de venda (transcrição diz "Hemominas") | Isabela | Aberta |
| Q8 | Qual o papel da Gabriela em cada etapa (produção, compras, divulgação)? | Gabriela | Aberta. Acesso ao painel já decidido (D02) |
| Q9 | A venda no ponto da mãe entra no sistema (registro de vendas) ou só as encomendas? | Isabela | Aberta |

### 3.2 Material a receber

| Item | Responsável | Para que serve | Status |
|---|---|---|---|
| Logo | Isabela | Identidade visual | Recebida por WhatsApp. Versão final definida em D06 |
| Arquivo original do logo (PDF, SVG ou PNG em alta) | Quem criou o logo | Impressão grande (banner, caixa personalizada) | **Pendente** (A16) |
| Anotações de ingredientes e quantidades por doce | Isabela | Receitas e custo (REC-02, REC-03) | **Pendente** (D04) |
| Lista de preços de insumos por mercado | Isabela | Cadastro de ingredientes e histórico de preço | **Pendente** (D04) |
| Fotos dos produtos | Isabela e Gabriela | Cardápio | Não solicitado ainda |
| Descrição e ingredientes de alfajor e bombom de uva | Isabela | Cardápio (produtos menos conhecidos) | Não solicitado ainda |

### 3.3 Próximos passos
1. Apresentar a Isabela e a Gabriela os documentos 05, 07 e 08 e validar tons da paleta, fontes, foto de perfil e a frase "O sabor que combina com você" (D07, D08, A17).
1a. Verificar @ do Instagram, domínio e INPI para "Docê" (Q1, Q2) e pedir o arquivo original do logo (A16).
2. Receber o material de D04 e transformar em dados iniciais de ingredientes e receitas.
3. Montar protótipo e validar com as duas, incluindo a ordem das fases.
4. Atualizar o documento 02 com D01, D02 e D03 (ver seção 4).

---

## 4. Alterações pendentes nos outros documentos

| Documento | O que atualizar | Motivo |
|---|---|---|
| 02, seção 3.1 | Registrar que o pedido é sempre pelo WhatsApp (a "decisão a validar" virou decisão) | D01 |
| 02, seção 3.2 c) | ENC-03: deixar claro que o pagamento é registro manual | D01 |
| 02, seção 3.3 | GER-01: duas usuárias com permissões iguais | D02 |
| 02, seção 8 | Marcar perguntas 1 e 5 como respondidas | D01 e D02 |
| 02, seção 4 | Revisar a ordem das fases, após validar a hipótese da seção 2 | A2 |
