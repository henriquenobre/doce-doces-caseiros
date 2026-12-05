/* ==========================================================================
   Dados do protótipo
   --------------------------------------------------------------------------
   Este arquivo faz o papel do banco de dados. A estrutura (campos e relações)
   é a proposta para o site definitivo; os VALORES são de exemplo.

   O que é real:
     - discovery de 20/11/2026 (documento 01): produtos, validades (palha ~1 semana,
       bombom de uva até 3 dias), bombom de uva só por encomenda, travessa de Natal,
       bombom de morango planejado.
     - cardápio que as sócias usam hoje (enviado em 26/11/2026): as 4 palhas italianas
       (brigadeiro, leite Ninho, leite Ninho com Oreo e paçoca) a R$ 5,00 cada e o
       bombom de uva no pote a R$ 8,00, com as fotos reais.
   O que é exemplo (aguardando a Isabela, decisão D04 e pendências Q3, Q6):
     - preços do alfajor e da travessa, receitas e quantidades, preços de insumos,
       estoque, encomendas e nomes de clientes. Alfajor, travessa e bombom de morango
       não estavam no cardápio atual nem nas fotos: seguem com ilustração provisória.
   ========================================================================== */
window.DOCE_DADOS = {

  /* ---------- Produtos (cardápio público) ----------
     disponibilidade: "pronta" | "encomenda" | "esgotado" | "em-breve"
     preco: em reais por unidadeVenda */
  produtos: [
    {
      id: "palha-italiana",
      nome: "Palha italiana",
      resumo: "O nosso carro-chefe, em 4 sabores. Feita à mão e embalada uma a uma.",
      oQueE: "Doce mineiro de brigadeiro misturado com biscoito, firme para cortar em quadrados e finalizado no açúcar.",
      ingredientes: "Leite condensado, creme de leite, manteiga, chocolate em pó, biscoito de maisena e açúcar. Varia conforme o sabor.",
      sabores: ["Brigadeiro", "Leite Ninho", "Leite Ninho com Oreo", "Paçoca"],
      fotosSabor: {
        "Brigadeiro": "assets/img/produtos/palha-brigadeiro.jpg",
        "Leite Ninho": "assets/img/produtos/palha-leite-ninho.jpg",
        "Leite Ninho com Oreo": "assets/img/produtos/palha-ninho-oreo.jpg",
        "Paçoca": "assets/img/produtos/palha-pacoca.jpg"
      },
      preco: 5.0,
      unidadeVenda: "unidade",
      rendimento: "1 pedaço individual",
      validadeDias: 7,
      conservacao: "Em local fresco e bem fechado.",
      disponibilidade: "pronta",
      prazoEncomendaDias: 2,
      categorias: ["pronta", "encomenda"],
      destaque: true,
      imagem: "assets/img/produtos/palhas-4-sabores.jpg"
    },
    {
      id: "bombom-de-uva",
      nome: "Bombom de uva no pote",
      resumo: "Feito na hora da sua encomenda, para chegar fresquinho.",
      oQueE: "Camadas de uva, creme branco e brigadeiro de chocolate, servidas no potinho. Por levar fruta fresca, dura pouco e só fazemos por encomenda.",
      ingredientes: "Uva, leite condensado, creme de leite, manteiga e chocolate ao leite.",
      sabores: [],
      preco: 8.0,
      unidadeVenda: "pote",
      rendimento: "1 pote individual",
      validadeDias: 3,
      conservacao: "Na geladeira. Consumir em até 3 dias.",
      disponibilidade: "encomenda",
      prazoEncomendaDias: 2,
      categorias: ["encomenda"],
      destaque: true,
      imagem: "assets/img/produtos/bombom-de-uva-pote.jpg"
    },
    {
      id: "alfajor",
      nome: "Alfajor de doce de leite",
      resumo: "Dois biscoitos amanteigados com doce de leite no meio.",
      oQueE: "Doce de origem argentina: dois biscoitos macios e amanteigados, recheados com doce de leite e passados no coco. Lembra um biscoito recheado, só que muito mais macio.",
      ingredientes: "Farinha de trigo, amido de milho, manteiga, açúcar, doce de leite e coco ralado.",
      sabores: [],
      preco: 5.0,
      unidadeVenda: "unidade",
      rendimento: "1 alfajor",
      validadeDias: 10,
      conservacao: "Em local fresco e bem fechado.",
      disponibilidade: "pronta",
      prazoEncomendaDias: 1,
      categorias: ["pronta", "encomenda"],
      destaque: false,
      novidade: false,
      imagem: "assets/img/produtos/alfajor.svg"
    },
    {
      id: "travessa-de-bombom",
      nome: "Travessa de bombom",
      resumo: "Tamanho família, para dividir na ceia de Natal.",
      oQueE: "Sobremesa de travessa com camadas de creme e bombom, para servir de colher.",
      ingredientes: "Leite condensado, creme de leite, leite, amido de milho e chocolate ao leite.",
      sabores: [],
      preco: 90.0,
      unidadeVenda: "travessa",
      rendimento: "Serve 10 pessoas",
      validadeDias: 3,
      conservacao: "Na geladeira.",
      disponibilidade: "encomenda",
      prazoEncomendaDias: 3,
      categorias: ["encomenda", "datas"],
      destaque: true,
      sazonal: "Natal",
      imagem: "assets/img/produtos/travessa-de-bombom.svg"
    },
    {
      id: "bombom-de-morango",
      nome: "Bombom de morango",
      resumo: "Em breve no cardápio.",
      oQueE: "Morango inteiro envolvido em brigadeiro e coberto com chocolate.",
      ingredientes: "Morango, leite condensado, creme de leite, manteiga e chocolate.",
      sabores: [],
      preco: null,
      unidadeVenda: "unidade",
      rendimento: "1 bombom",
      validadeDias: 3,
      conservacao: "Na geladeira.",
      disponibilidade: "em-breve",
      prazoEncomendaDias: 2,
      categorias: ["encomenda"],
      destaque: false,
      imagem: "assets/img/produtos/bombom-de-morango.svg"
    }
  ],

  /* ---------- Ingredientes e estoque (painel) ----------
     unidade: unidade de controle ("g", "ml", "un").
     embalagem: como se compra (quantidade na unidade de controle, preço e mercado).
     estoque e minimo: na unidade de controle. */
  ingredientes: [
    { id: "leite-condensado", nome: "Leite condensado", unidade: "g", embalagem: { nome: "lata 395 g", qtd: 395, preco: 7.49, mercado: "Mercado A" }, estoque: 790, minimo: 2370 },
    { id: "creme-de-leite", nome: "Creme de leite", unidade: "g", embalagem: { nome: "caixa 200 g", qtd: 200, preco: 3.89, mercado: "Mercado A" }, estoque: 800, minimo: 400 },
    { id: "manteiga", nome: "Manteiga", unidade: "g", embalagem: { nome: "pote 200 g", qtd: 200, preco: 11.9, mercado: "Mercado B" }, estoque: 350, minimo: 200 },
    { id: "chocolate-em-po", nome: "Chocolate em pó 50%", unidade: "g", embalagem: { nome: "pacote 200 g", qtd: 200, preco: 9.5, mercado: "Mercado A" }, estoque: 120, minimo: 100 },
    { id: "biscoito-maisena", nome: "Biscoito de maisena", unidade: "g", embalagem: { nome: "pacote 200 g", qtd: 200, preco: 4.29, mercado: "Mercado B" }, estoque: 600, minimo: 400 },
    { id: "acucar", nome: "Açúcar refinado", unidade: "g", embalagem: { nome: "pacote 1 kg", qtd: 1000, preco: 4.99, mercado: "Mercado A" }, estoque: 1500, minimo: 500 },
    { id: "chocolate-ao-leite", nome: "Chocolate ao leite (barra)", unidade: "g", embalagem: { nome: "barra 1 kg", qtd: 1000, preco: 44.9, mercado: "Atacado" }, estoque: 300, minimo: 500 },
    { id: "uva", nome: "Uva sem semente", unidade: "g", embalagem: { nome: "bandeja 500 g", qtd: 500, preco: 11.9, mercado: "Sacolão" }, estoque: 0, minimo: 0 },
    { id: "farinha", nome: "Farinha de trigo", unidade: "g", embalagem: { nome: "pacote 1 kg", qtd: 1000, preco: 5.79, mercado: "Mercado A" }, estoque: 1000, minimo: 500 },
    { id: "amido", nome: "Amido de milho", unidade: "g", embalagem: { nome: "caixa 500 g", qtd: 500, preco: 6.99, mercado: "Mercado A" }, estoque: 500, minimo: 250 },
    { id: "doce-de-leite", nome: "Doce de leite", unidade: "g", embalagem: { nome: "pote 400 g", qtd: 400, preco: 9.9, mercado: "Mercado B" }, estoque: 400, minimo: 400 },
    { id: "coco-ralado", nome: "Coco ralado", unidade: "g", embalagem: { nome: "pacote 100 g", qtd: 100, preco: 4.79, mercado: "Mercado A" }, estoque: 100, minimo: 50 },
    { id: "leite", nome: "Leite integral", unidade: "ml", embalagem: { nome: "caixa 1 L", qtd: 1000, preco: 4.99, mercado: "Mercado A" }, estoque: 1000, minimo: 1000 },
    { id: "embalagem", nome: "Embalagem individual", unidade: "un", embalagem: { nome: "pacote 50 un", qtd: 50, preco: 14.9, mercado: "Loja de embalagens" }, estoque: 35, minimo: 30 },
    { id: "travessa-descartavel", nome: "Travessa descartável com tampa", unidade: "un", embalagem: { nome: "unidade", qtd: 1, preco: 6.5, mercado: "Loja de embalagens" }, estoque: 2, minimo: 2 }
  ],

  /* ---------- Receitas (custo e insumos) ----------
     rendimento: quantas unidades de venda um lote produz.
     itens: quantidade de cada ingrediente para um lote (na unidade do ingrediente).
     tempoMin: tempo total do lote, quando a Isabela informou (documento 01). */
  receitas: [
    { produtoId: "palha-italiana", rendimento: 20, tempoMin: 240, itens: [
      { ingredienteId: "leite-condensado", qtd: 1185 }, { ingredienteId: "creme-de-leite", qtd: 200 },
      { ingredienteId: "manteiga", qtd: 30 }, { ingredienteId: "chocolate-em-po", qtd: 60 },
      { ingredienteId: "biscoito-maisena", qtd: 400 }, { ingredienteId: "acucar", qtd: 100 },
      { ingredienteId: "embalagem", qtd: 20 } ] },
    { produtoId: "bombom-de-uva", rendimento: 12, tempoMin: 180, itens: [
      { ingredienteId: "leite-condensado", qtd: 790 }, { ingredienteId: "creme-de-leite", qtd: 200 },
      { ingredienteId: "manteiga", qtd: 20 }, { ingredienteId: "uva", qtd: 300 },
      { ingredienteId: "chocolate-ao-leite", qtd: 400 }, { ingredienteId: "embalagem", qtd: 12 } ] },
    { produtoId: "alfajor", rendimento: 20, tempoMin: 100, itens: [
      { ingredienteId: "farinha", qtd: 300 }, { ingredienteId: "amido", qtd: 200 },
      { ingredienteId: "manteiga", qtd: 200 }, { ingredienteId: "acucar", qtd: 100 },
      { ingredienteId: "doce-de-leite", qtd: 400 }, { ingredienteId: "coco-ralado", qtd: 50 },
      { ingredienteId: "embalagem", qtd: 20 } ] },
    { produtoId: "travessa-de-bombom", rendimento: 1, tempoMin: 90, itens: [
      { ingredienteId: "leite-condensado", qtd: 790 }, { ingredienteId: "creme-de-leite", qtd: 400 },
      { ingredienteId: "leite", qtd: 500 }, { ingredienteId: "amido", qtd: 40 },
      { ingredienteId: "chocolate-ao-leite", qtd: 400 }, { ingredienteId: "travessa-descartavel", qtd: 1 } ] }
  ],

  /* ---------- Metas semanais (planejamento, PLA-01) ---------- */
  metasSemanais: [
    { produtoId: "palha-italiana", qtd: 20 },
    { produtoId: "alfajor", qtd: 10 }
  ],

  /* ---------- Encomendas de exemplo (nomes fictícios) ----------
     status: "recebida" | "confirmada" | "producao" | "pronta" | "retirada" | "cancelada"
     pagamento.status: "pendente" | "sinal" | "pago" (só registro, D01) */
  encomendas: [
    { id: "E-0012", cliente: "Maria Aparecida", contato: "(38) 9 0000-0001", retirada: "2026-11-27T15:00",
      itens: [{ produtoId: "bombom-de-uva", qtd: 12 }], descontoPct: 0,
      pagamento: { status: "sinal", valorPago: 48 }, status: "producao", obs: "" },
    { id: "E-0013", cliente: "João Pedro", contato: "(38) 9 0000-0002", retirada: "2026-11-28T10:00",
      itens: [{ produtoId: "travessa-de-bombom", qtd: 1 }], descontoPct: 0,
      pagamento: { status: "pendente", valorPago: 0 }, status: "confirmada", obs: "Para o aniversário da mãe" },
    { id: "E-0014", cliente: "Ana Luiza", contato: "(38) 9 0000-0003", retirada: "2026-11-28T16:00",
      itens: [{ produtoId: "palha-italiana", sabor: "Leite Ninho", qtd: 10 }, { produtoId: "alfajor", qtd: 5 }], descontoPct: 0,
      pagamento: { status: "pago", valorPago: 75 }, status: "pronta", obs: "" },
    { id: "E-0015", cliente: "Casamento Talita", contato: "(38) 9 0000-0004", retirada: "2026-12-12T09:00",
      itens: [{ produtoId: "palha-italiana", qtd: 150 }, { produtoId: "bombom-de-uva", qtd: 60 }], descontoPct: 10,
      pagamento: { status: "sinal", valorPago: 500 }, status: "recebida", obs: "Embalagem branca com fita framboesa" },
    { id: "E-0011", cliente: "Rafael Souza", contato: "(38) 9 0000-0005", retirada: "2026-11-21T11:00",
      itens: [{ produtoId: "palha-italiana", qtd: 6 }], descontoPct: 0,
      pagamento: { status: "pago", valorPago: 30 }, status: "retirada", obs: "" }
  ]
};
