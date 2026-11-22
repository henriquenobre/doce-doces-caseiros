# Escopo da aplicação digital: Doces Caseiros

**Base:** [01-processo-da-empresa.md](01-processo-da-empresa.md) (discovery de 20/11/2026).
**Status:** proposta inicial, para validar com Isabela e Gabriela no protótipo.

---

## 1. Objetivo

Dar às sócias uma ferramenta única, acessível por celular, tablet ou computador, para:

1. **Vender mais por encomenda**, com um cardápio digital claro (o que é, ingredientes, preço, rendimento).
2. **Organizar a operação**: encomendas, estoque, compras e custos, saindo de anotações e WhatsApp.

Princípio da conversa: o foco é o processo de encomendas. A ferramenta serve a esse processo, não o contrário.

## 2. Usuários

| Perfil | Quem | Acesso |
|---|---|---|
| Cliente | Público em geral, que chega pelo link no Instagram e no WhatsApp | Área pública (cardápio) |
| Administradora | Isabela e Gabriela | Painel administrativo com login |

Os dois ficam no mesmo projeto: o cliente vê só o cardápio, e as sócias acessam o painel por outro endereço.

## 3. Módulos

### 3.1 Área pública: cardápio digital (prioridade alta)

| ID | Requisito |
|---|---|
| PUB-01 | Página inicial com a marca, a história do negócio e o botão de contato |
| PUB-02 | Lista de produtos com foto, descrição, ingredientes, preço e rendimento (quantas pessoas serve) |
| PUB-03 | Indicar disponibilidade: pronta entrega, só por encomenda, ou esgotado |
| PUB-04 | Indicar prazo mínimo e validade do produto (ex.: bombom de uva dura 3 dias) |
| PUB-05 | Botão de **pedir pelo WhatsApp** com mensagem já montada (produto e quantidade) |
| PUB-06 | Destaque de produtos e datas sazonais (ex.: Natal) |
| PUB-07 | Página leve, boa no celular, link fácil de colocar no Instagram |

Decisão a validar: o cliente **faz o pedido pelo site** ou **só consulta e continua pedindo pelo WhatsApp**. Recomendação para a primeira versão: a segunda opção, com o botão do WhatsApp pré-preenchido. Mantém o contato direto que a Isabela já usa e reduz o escopo.

### 3.2 Painel administrativo

#### a) Produtos e cardápio (alta)
| ID | Requisito |
|---|---|
| ADM-01 | Cadastrar, editar e desativar produtos (nome, descrição, foto, preço, rendimento, validade) |
| ADM-02 | Controlar o que aparece no cardápio e o status de disponibilidade |
| ADM-03 | Atualizar tudo pelo celular |

#### b) Receitas e ingredientes (alta)
| ID | Requisito |
|---|---|
| REC-01 | Cadastrar ingredientes com unidade, preço e fornecedor/mercado |
| REC-02 | Cadastrar a receita de cada produto (ingredientes e quantidades por lote/unidade) |
| REC-03 | Calcular o **custo por produto** e a margem sobre o preço de venda |
| REC-04 | Registrar o tempo de produção por produto/lote (opcional, para ver ganho por hora) |

#### c) Encomendas (alta)
| ID | Requisito |
|---|---|
| ENC-01 | Registrar encomenda: cliente, contato, produtos, quantidade, data de retirada |
| ENC-02 | Acompanhar status (recebida, confirmada, em produção, pronta, retirada, cancelada) |
| ENC-03 | Registrar pagamento (sinal, valor total, pago ou pendente) |
| ENC-04 | Calcular valor total com possibilidade de **aplicar desconto** e ver o impacto na margem |
| ENC-05 | Calcular **insumos necessários** para a encomenda e comparar com o estoque |
| ENC-06 | Visão por data/semana das encomendas a produzir |

#### d) Estoque (alta)
| ID | Requisito |
|---|---|
| EST-01 | Saldo atual de cada ingrediente |
| EST-02 | Entrada de estoque (a partir de compras) e baixa por produção/encomenda |
| EST-03 | Definir estoque mínimo e alertar quando estiver baixo |
| EST-04 | Atualização rápida pelo celular |

#### e) Compras (média)
| ID | Requisito |
|---|---|
| COM-01 | Registrar compra (data, mercado, itens, valores) |
| COM-02 | **Lista de compras sugerida** a partir do planejamento da semana/encomendas menos o estoque |
| COM-03 | Histórico de preço por ingrediente e mercado para comparar |

#### f) Planejamento e relatórios (média)
| ID | Requisito |
|---|---|
| PLA-01 | Meta semanal/mensal de produção por produto |
| PLA-02 | Relatório mensal: vendas por produto, faturamento, custo, lucro estimado |
| PLA-03 | Produtos mais vendidos e encomendas por período |

### 3.3 Transversais
| ID | Requisito |
|---|---|
| GER-01 | Login para as sócias (2 usuárias) |
| GER-02 | Dados na nuvem, acessíveis de qualquer dispositivo, com backup |
| GER-03 | Uso confortável no celular (prioridade de design) |
| GER-04 | Identidade visual aplicada (logo, paleta, tipografia) |

## 4. Fases sugeridas

| Fase | Entrega | Valor para o negócio |
|---|---|---|
| 0 | Definir identidade visual e decisão sobre o nome | Base do design |
| 1 | Cardápio digital público + cadastro de produtos | Vender e explicar melhor os doces, link para o Instagram |
| 2 | Encomendas com cálculo de valor e desconto | Organizar o foco do negócio |
| 3 | Ingredientes, receitas, custo, estoque e lista de compras | Resolver a dor de falta de insumo e de custo |
| 4 | Planejamento e relatórios | Decidir com dados |

Alternativa: inverter as fases 1 e 3, se a dor de estoque for mais urgente que o cardápio. A Isabela citou o estoque como a ferramenta mais desejada e o cardápio como o primeiro passo para as encomendas. **Pergunta para o protótipo.**

## 5. Fora do escopo (por enquanto)

- Delivery e rastreamento de entrega (não é viável hoje, segundo a Isabela).
- Pagamento online dentro do site.
- Carrinho com checkout completo.
- Gestão de redes sociais e calendário de postagem (é ação de negócio, e não requisito de sistema).
- Emissão de nota fiscal.
- App nativo (o sistema será um site responsivo).

## 6. Regras de negócio levantadas

- RN-01: palha italiana dura cerca de 1 semana; bombom de uva dura até 3 dias.
- RN-02: bombom de uva passa a ser feito **somente sob encomenda**.
- RN-03: palha italiana tem produção semanal fixa. Encomendas grandes são aceitas porque o excedente costuma vender.
- RN-04: cada produto tem receita com quantidade de ingredientes proporcional ao número de unidades.
- RN-05: desconto em encomenda grande só deve ser sugerido sabendo o custo e a margem do pedido.

## 7. Premissas e riscos

- A Isabela não tem computador próprio. Tudo deve funcionar bem no **celular e no tablet**.
- Dados de entrada ainda dependem das sócias (receitas, preços de insumos, fotos, logo).
- Identidade visual e nome ainda não fechados podem atrasar o design.
- Os números de volume vieram de memória da Isabela e precisam de validação.
- Papel da Gabriela no dia a dia ainda não está claro.

## 8. Perguntas em aberto

1. O cliente deve pedir pelo site ou continuar pelo WhatsApp (recomendado para a v1)?
2. Qual o domínio e o nome final (Doces Caseiros ou "Docê")?
3. Como funciona hoje o pagamento das encomendas (sinal, Pix, prazo)?
4. Qual o prazo mínimo para encomenda?
5. Gabriela também terá acesso ao painel e a quais partes?
6. Estoque e compras são mais urgentes que o cardápio?
