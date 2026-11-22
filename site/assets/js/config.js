/* ==========================================================================
   Configuração da loja. Troque aqui antes de publicar para as clientes.
   No site definitivo, isto vira configuração do painel (tabela "loja").
   ========================================================================== */
window.DOCE_CONFIG = {
  nome: "Docê",
  descritor: "doces caseiros",
  cidade: "Montes Claros",

  // Número do WhatsApp só com dígitos: 55 + DDD + número. Ex.: "5538999998888".
  // Enquanto estiver vazio, o protótipo mostra a mensagem pronta mas não abre o WhatsApp.
  whatsapp: "",

  instagram: "", // ex.: "docedocescaseiros" (sem @). Pendente: verificar @ livre (04-achados, Q1).

  // Regras de encomenda (pendências Q3 e Q4 do documento 04: valores de exemplo)
  prazoMinimoEncomendaDias: 2,
  retirada: "Retirada combinada pelo WhatsApp",
  pagamento: "Pagamento combinado pelo WhatsApp (Pix)",

  prototipo: true // mostra a faixa "protótipo" no topo das páginas
};
