/* ==========================================================================
   Painel das sócias (protótipo)
   --------------------------------------------------------------------------
   Telas por endereço (#inicio, #encomendas, #nova, #estoque, #receitas,
   #compras, #relatorios). Os dados começam em dados.js e as mudanças ficam
   salvas no navegador (localStorage). No site real, isso vira banco de dados
   na nuvem compartilhado pelas duas sócias (GER-02).
   ========================================================================== */
(function () {
  "use strict";
  var BASE = window.DOCE_DADOS;
  var I = window.DoceIcones;
  var CHAVE = "doce-painel-v1", CHAVE_USUARIA = "doce-usuaria";

  /* ---------- Utilidades ---------- */
  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  var num = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 });
  function R(v) { return brl.format(v || 0); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ic(n) { return I.svg(n); }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function ler(k, p) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : p; } catch (e) { return p; } }
  function gravar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- Estado ---------- */
  /* As datas das encomendas de exemplo foram escritas em torno de 22/11/2026. Para o protótipo
     não ficar vazio quando for aberto depois, elas são deslocadas para ficar em torno de hoje. */
  var REFERENCIA = new Date("2026-11-22T00:00");
  function exemploNasDatasDeHoje() {
    var hoje = new Date(); hoje.setHours(0, 0, 0, 0);
    var dias = Math.round((hoje - REFERENCIA) / 864e5);
    return copia(BASE.encomendas).map(function (e) {
      var d = new Date(e.retirada); d.setDate(d.getDate() + dias);
      var p = function (n) { return String(n).padStart(2, "0"); };
      e.retirada = d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + "T" + p(d.getHours()) + ":" + p(d.getMinutes());
      return e;
    });
  }
  function estadoInicial() { return { encomendas: exemploNasDatasDeHoje(), ingredientes: copia(BASE.ingredientes) }; }
  var estado = ler(CHAVE, null) || estadoInicial();
  function salvar() { gravar(CHAVE, estado); }
  function produto(id) { return BASE.produtos.filter(function (p) { return p.id === id; })[0]; }
  function ingrediente(id) { return estado.ingredientes.filter(function (i) { return i.id === id; })[0]; }
  function receita(pid) { return BASE.receitas.filter(function (r) { return r.produtoId === pid; })[0]; }

  var STATUS = { recebida: "Recebida", confirmada: "Confirmada", producao: "Em produção", pronta: "Pronta", retirada: "Retirada", cancelada: "Cancelada" };
  var ABERTAS = ["recebida", "confirmada", "producao", "pronta"];
  var PAG = { pendente: "Pagamento pendente", sinal: "Sinal pago", pago: "Pago" };

  /* ---------- Cálculos (regras de negócio) ---------- */
  function precoPorUnidade(ing) { return ing.embalagem.preco / ing.embalagem.qtd; }
  function custoUnitario(pid) {
    var r = receita(pid); if (!r) return 0;
    return r.itens.reduce(function (s, it) { var g = ingrediente(it.ingredienteId); return s + (g ? it.qtd * precoPorUnidade(g) : 0); }, 0) / r.rendimento;
  }
  function contaEncomenda(e) {
    var subtotal = 0, custo = 0;
    e.itens.forEach(function (it) { var p = produto(it.produtoId); if (!p) return; subtotal += (p.preco || 0) * it.qtd; custo += custoUnitario(it.produtoId) * it.qtd; });
    var desconto = subtotal * (e.descontoPct || 0) / 100, total = subtotal - desconto, lucro = total - custo;
    return { subtotal: subtotal, desconto: desconto, total: total, custo: custo, lucro: lucro, margem: total > 0 ? lucro / total : 0 };
  }
  // RN-04: ingredientes proporcionais à quantidade
  function insumos(listaItens) {
    var mapa = {};
    listaItens.forEach(function (it) {
      var r = receita(it.produtoId); if (!r) return;
      r.itens.forEach(function (ri) { mapa[ri.ingredienteId] = (mapa[ri.ingredienteId] || 0) + ri.qtd * it.qtd / r.rendimento; });
    });
    return mapa;
  }
  // Encomendas ainda por produzir com retirada nos próximos 7 dias
  function itensAbertos() {
    var limite = Date.now() + 7 * 864e5;
    return estado.encomendas.filter(function (e) { return ["recebida", "confirmada", "producao"].indexOf(e.status) >= 0 && new Date(e.retirada).getTime() <= limite; })
      .reduce(function (a, e) { return a.concat(e.itens); }, []);
  }
  function qtdTexto(v, un) {
    if (un === "g" && v >= 1000) return num.format(v / 1000) + " kg";
    if (un === "ml" && v >= 1000) return num.format(v / 1000) + " L";
    return num.format(Math.round(v)) + " " + un;
  }
  function dataHora(iso) {
    var d = new Date(iso); if (isNaN(d)) return "";
    var dias = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
    return dias[d.getDay()] + " " + String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0") + " · " + String(d.getHours()).padStart(2, "0") + "h" + (d.getMinutes() ? String(d.getMinutes()).padStart(2, "0") : "");
  }
  function itensTexto(itens) {
    return itens.map(function (it) { var p = produto(it.produtoId); return it.qtd + " " + (p ? p.nome.toLowerCase() : it.produtoId) + (it.sabor ? " (" + it.sabor + ")" : ""); }).join(", ");
  }
  function classeMargem(m) { return m >= 0.45 ? "boa" : m >= 0.25 ? "media" : "ruim"; }

  /* ---------- Toast ---------- */
  var toastEl, tt;
  function toast(m) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.innerHTML = ic("circle-check") + "<span>" + esc(m) + "</span>"; toastEl.classList.add("visivel");
    clearTimeout(tt); tt = setTimeout(function () { toastEl.classList.remove("visivel"); }, 2200);
  }

  /* ==========================================================================
     Telas
     ========================================================================== */
  var tela = $("#tela");

  function telaInicio() {
    var agora = new Date(), em7 = new Date(agora.getTime() + 7 * 864e5);
    var semana = estado.encomendas.filter(function (e) { var d = new Date(e.retirada); return ABERTAS.indexOf(e.status) >= 0 && d <= em7; })
      .sort(function (a, b) { return new Date(a.retirada) - new Date(b.retirada); });
    var aReceber = estado.encomendas.filter(function (e) { return ABERTAS.indexOf(e.status) >= 0; })
      .reduce(function (s, e) { return s + Math.max(0, contaEncomenda(e).total - (e.pagamento.valorPago || 0)); }, 0);
    var baixos = estado.ingredientes.filter(function (g) { return g.minimo > 0 && g.estoque < g.minimo; });
    var precisa = insumos(itensAbertos());
    var faltas = Object.keys(precisa).filter(function (id) { return precisa[id] > ingrediente(id).estoque; });
    var nome = ler(CHAVE_USUARIA, "") || "";

    tela.innerHTML =
      '<div class="tela-topo"><div><span class="rotulo">Olá, ' + esc(nome) + '</span><h1>Esta semana</h1></div><a class="btn btn-primario" href="#nova">' + ic("plus") + "Nova encomenda</a></div>" +
      '<div class="numeros">' +
        '<div class="numero"><span>Retiradas em 7 dias</span><b>' + semana.length + "</b></div>" +
        '<div class="numero"><span>Encomendas abertas</span><b>' + estado.encomendas.filter(function (e) { return ABERTAS.indexOf(e.status) >= 0; }).length + "</b></div>" +
        '<div class="numero"><span>A receber</span><b>' + R(aReceber) + "</b></div>" +
        '<div class="numero' + (faltas.length ? " aviso" : "") + '"><span>Faltas para 7 dias</span><b>' + faltas.length + "</b></div>" +
      "</div>" +
      (faltas.length ? '<div class="alerta al-aviso">' + ic("triangle-alert") + "<div><b>Vai faltar ingrediente para as retiradas dos próximos 7 dias</b>" + faltas.slice(0, 3).map(function (id) { var g = ingrediente(id); return esc(g.nome) + " (faltam " + qtdTexto(precisa[id] - g.estoque, g.unidade) + ")"; }).join(", ") + (faltas.length > 3 ? " e mais " + (faltas.length - 3) : "") + '. <a href="#compras">Ver lista de compras</a></div></div>' : "") +
      '<div class="duas-colunas">' +
        '<section class="bloco"><div class="bloco-titulo"><h2>Próximas retiradas</h2><a href="#encomendas">Ver todas</a></div>' +
          (semana.length ? '<ul class="mini-lista">' + semana.map(function (e) {
            return "<li><div><b>" + esc(e.cliente) + "</b>" + esc(dataHora(e.retirada)) + " · " + esc(itensTexto(e.itens)) + '</div><span class="status st-' + e.status + '">' + STATUS[e.status] + "</span></li>";
          }).join("") + "</ul>" : '<div class="vazio"><img src="../assets/img/simbolo-coracoes.png" alt=""><b>Nenhuma retirada nos próximos 7 dias</b><p>Quando um pedido chegar pelo WhatsApp, registre aqui para calcular os ingredientes e acompanhar o preparo.</p><a class="btn btn-primario" href="#nova">' + ic("plus") + "Nova encomenda</a></div>") +
        "</section>" +
        '<section class="bloco"><div class="bloco-titulo"><h2>Estoque baixo</h2><a href="#estoque">Abrir estoque</a></div>' +
          (baixos.length ? '<ul class="mini-lista">' + baixos.map(function (g) { return "<li><div><b>" + esc(g.nome) + "</b>tem " + qtdTexto(g.estoque, g.unidade) + ", mínimo " + qtdTexto(g.minimo, g.unidade) + '</div><span class="status st-producao">Baixo</span></li>'; }).join("") + "</ul>" : '<p class="suave">Tudo acima do mínimo.</p>') +
        "</section>" +
      "</div>" +
      '<p class="texto-pequeno suave">Protótipo: as mudanças ficam salvas só neste aparelho. <button class="btn btn-texto btn-pequeno" type="button" data-restaurar-inicio style="padding:0">Restaurar dados de exemplo</button></p>';
    var br = $("[data-restaurar-inicio]");
    if (br) br.addEventListener("click", function () { estado = estadoInicial(); salvar(); toast("Dados de exemplo restaurados"); telaInicio(); });
  }

  /* ---------- Encomendas ---------- */
  var filtroEnc = "abertas";
  function telaEncomendas() {
    var filtros = [["abertas", "Abertas"], ["recebida", "Recebidas"], ["producao", "Em produção"], ["pronta", "Prontas"], ["retirada", "Retiradas"], ["todas", "Todas"]];
    var lista = estado.encomendas.filter(function (e) {
      return filtroEnc === "todas" || (filtroEnc === "abertas" ? ABERTAS.indexOf(e.status) >= 0 : e.status === filtroEnc);
    }).sort(function (a, b) { return new Date(a.retirada) - new Date(b.retirada); });

    tela.innerHTML =
      '<div class="tela-topo"><div><span class="rotulo">ENC-01 a ENC-06</span><h1>Encomendas</h1><p>Mude o status direto no card. O pagamento é só registro: a cobrança continua no WhatsApp (D01).</p></div><a class="btn btn-primario" href="#nova">' + ic("plus") + "Nova encomenda</a></div>" +
      '<div class="chips" role="group" aria-label="Filtrar encomendas">' + filtros.map(function (f) { return '<button class="chip" type="button" data-f="' + f[0] + '" aria-pressed="' + (filtroEnc === f[0]) + '">' + f[1] + "</button>"; }).join("") + "</div>" +
      '<div class="lista-enc">' + (lista.length ? lista.map(cardEncomenda).join("") : '<div class="vazio"><img src="../assets/img/simbolo-coracoes.png" alt=""><b>Nenhuma encomenda aqui</b><p>Troque o filtro ou registre uma nova encomenda.</p></div>') + "</div>";

    $$("[data-f]").forEach(function (b) { b.addEventListener("click", function () { filtroEnc = b.getAttribute("data-f"); telaEncomendas(); }); });
    $$("select[data-status]").forEach(function (s) {
      s.addEventListener("change", function () {
        var e = estado.encomendas.filter(function (x) { return x.id === s.getAttribute("data-status"); })[0];
        e.status = s.value; salvar(); toast(e.cliente + ": " + STATUS[e.status]); telaEncomendas();
      });
    });
    $$("select[data-pag]").forEach(function (s) {
      s.addEventListener("change", function () {
        var e = estado.encomendas.filter(function (x) { return x.id === s.getAttribute("data-pag"); })[0];
        e.pagamento.status = s.value; if (s.value === "pago") e.pagamento.valorPago = contaEncomenda(e).total; if (s.value === "pendente") e.pagamento.valorPago = 0;
        salvar(); toast("Pagamento atualizado"); telaEncomendas();
      });
    });
  }
  function cardEncomenda(e) {
    var c = contaEncomenda(e);
    return '<article class="enc st-borda-' + e.status + '">' +
      '<div class="enc-topo"><div><b>' + esc(e.cliente) + "</b><small>" + esc(e.id) + " · retirada " + esc(dataHora(e.retirada)) + (e.contato ? " · " + esc(e.contato) : "") + '</small></div><span class="status st-' + e.status + '">' + STATUS[e.status] + "</span></div>" +
      '<p class="enc-itens">' + esc(itensTexto(e.itens)) + (e.obs ? "<br>Obs.: " + esc(e.obs) : "") + "</p>" +
      '<div class="enc-rodape"><div class="enc-valores"><span>Total <b>' + R(c.total) + "</b>" + (e.descontoPct ? " (" + e.descontoPct + "% off)" : "") + "</span><span>Pago <b>" + R(e.pagamento.valorPago) + '</b></span><span class="suave">Margem ' + Math.round(c.margem * 100) + "%</span></div>" +
      '<div class="chips"><label class="sr-only" for="pg-' + e.id + '">Pagamento</label><select id="pg-' + e.id + '" data-pag="' + e.id + '">' + Object.keys(PAG).map(function (k) { return '<option value="' + k + '"' + (k === e.pagamento.status ? " selected" : "") + ">" + PAG[k] + "</option>"; }).join("") + "</select>" +
      '<label class="sr-only" for="st-' + e.id + '">Status</label><select id="st-' + e.id + '" data-status="' + e.id + '">' + Object.keys(STATUS).map(function (k) { return '<option value="' + k + '"' + (k === e.status ? " selected" : "") + ">" + STATUS[k] + "</option>"; }).join("") + "</select></div></div></article>";
  }

  /* ---------- Nova encomenda ---------- */
  function telaNova() {
    var vendaveis = BASE.produtos.filter(function (p) { return p.preco; });
    var rascunho = { itens: [{ produtoId: "palha-italiana", sabor: "", qtd: 20 }], descontoPct: 0 };

    tela.innerHTML =
      '<div class="tela-topo"><div><a class="btn btn-texto btn-pequeno" href="#encomendas" style="padding:0">' + ic("arrow-left") + 'Encomendas</a><h1>Nova encomenda</h1><p>Registre o pedido que chegou pelo WhatsApp. O valor, o custo, a margem e os ingredientes são calculados enquanto cê preenche.</p></div></div>' +
      '<form class="duas-colunas" id="form-enc" novalidate>' +
        '<div class="pilha">' +
          '<section class="bloco"><h2 style="font-size:var(--texto-h3)">Cliente e retirada</h2><div class="form-grade duas">' +
            '<div class="campo"><label for="f-cliente">Nome do cliente</label><input id="f-cliente" name="cliente" autocomplete="off" required></div>' +
            '<div class="campo"><label for="f-contato">WhatsApp</label><input id="f-contato" name="contato" inputmode="tel" placeholder="(38) 9 0000-0000"></div>' +
            '<div class="campo"><label for="f-data">Data de retirada</label><input id="f-data" name="data" type="date" required></div>' +
            '<div class="campo"><label for="f-hora">Horário</label><input id="f-hora" name="hora" type="time" value="15:00"></div>' +
          "</div></section>" +
          '<section class="bloco"><div class="bloco-titulo"><h2>Itens</h2><button class="btn btn-secundario btn-pequeno" type="button" id="add-item">' + ic("plus") + "Adicionar item</button></div><div class=\"pilha\" id=\"itens\"></div></section>" +
          '<section class="bloco"><h2 style="font-size:var(--texto-h3)">Desconto e pagamento</h2>' +
            '<div class="campo"><label for="f-desc">Desconto</label><div class="faixa-desconto"><input id="f-desc" type="range" min="0" max="40" step="1" value="0"><output for="f-desc" id="o-desc">0%</output></div><span class="ajuda">Veja ao lado quanto sobra de lucro antes de oferecer o desconto (RN-05).</span></div>' +
            '<div class="form-grade duas"><div class="campo"><label for="f-pag">Pagamento</label><select id="f-pag"><option value="pendente">Pendente</option><option value="sinal">Sinal pago</option><option value="pago">Pago</option></select></div>' +
            '<div class="campo"><label for="f-pago">Valor já pago (R$)</label><input id="f-pago" type="number" min="0" step="0.01" value="0" inputmode="decimal"></div></div>' +
            '<div class="campo"><label for="f-obs">Observação</label><textarea id="f-obs" placeholder="Ex.: embalagem para presente"></textarea></div>' +
          "</section>" +
        "</div>" +
        '<aside class="pilha calculo">' +
          '<section class="bloco"><h2 style="font-size:var(--texto-h3)">Valor da encomenda</h2><div class="conta" id="conta"></div><div class="margem" id="margem"></div></section>' +
          '<section class="bloco"><h2 style="font-size:var(--texto-h3)">Ingredientes necessários</h2><p class="texto-pequeno suave">Para esta encomenda, comparado com o estoque de hoje (ENC-05).</p><div class="tabela-rolagem"><table class="tab" id="insumos"></table></div></section>' +
          '<button class="btn btn-primario btn-grande btn-bloco" type="submit">' + ic("check") + "Salvar encomenda</button>" +
        "</aside>" +
      "</form>";

    var caixaItens = $("#itens");
    function desenharItens() {
      caixaItens.innerHTML = rascunho.itens.map(function (it, i) {
        var p = produto(it.produtoId);
        var sabores = p.sabores && p.sabores.length ? '<div class="campo sabor"><label for="s-' + i + '">Sabor</label><select id="s-' + i + '" data-i="' + i + '" data-campo="sabor"><option value="">Sortidos</option>' + p.sabores.map(function (s) { return "<option" + (s === it.sabor ? " selected" : "") + ">" + esc(s) + "</option>"; }).join("") + "</select></div>" : "";
        return '<div class="linha-item"><div class="campo"><label for="p-' + i + '">Produto</label><select id="p-' + i + '" data-i="' + i + '" data-campo="produtoId">' +
          vendaveis.map(function (v) { return '<option value="' + v.id + '"' + (v.id === it.produtoId ? " selected" : "") + ">" + esc(v.nome) + " · " + R(v.preco) + "</option>"; }).join("") + "</select></div>" +
          '<div class="campo"><label for="q-' + i + '">Qtd.</label><input class="campo-qtd" id="q-' + i + '" type="number" min="1" inputmode="numeric" value="' + it.qtd + '" data-i="' + i + '" data-campo="qtd"></div>' +
          '<button class="remover" type="button" data-remover="' + i + '" aria-label="Remover item"' + (rascunho.itens.length === 1 ? " disabled" : "") + ">" + ic("trash-2") + "</button>" + sabores + "</div>";
      }).join("");
      $$("[data-campo]", caixaItens).forEach(function (el) {
        el.addEventListener(el.tagName === "INPUT" ? "input" : "change", function () {
          var it = rascunho.itens[+el.getAttribute("data-i")], campo = el.getAttribute("data-campo");
          it[campo] = campo === "qtd" ? Math.max(1, parseInt(el.value, 10) || 1) : el.value;
          if (campo === "produtoId") { it.sabor = ""; desenharItens(); }
          recalcular();
        });
      });
      $$("[data-remover]", caixaItens).forEach(function (b) { b.addEventListener("click", function () { rascunho.itens.splice(+b.getAttribute("data-remover"), 1); desenharItens(); recalcular(); }); });
    }
    function recalcular() {
      var c = contaEncomenda(rascunho);
      $("#conta").innerHTML = "<div><span>Subtotal</span><span>" + R(c.subtotal) + "</span></div>" +
        (c.desconto ? "<div><span>Desconto (" + rascunho.descontoPct + "%)</span><span>− " + R(c.desconto) + "</span></div>" : "") +
        '<div class="total"><span>Total</span><span>' + R(c.total) + "</span></div>" +
        '<div class="suave"><span>Custo dos ingredientes</span><span>' + R(c.custo) + "</span></div>";
      var cls = classeMargem(c.margem);
      $("#margem").className = "margem " + cls;
      $("#margem").innerHTML = "<span>Lucro estimado</span><b>" + R(c.lucro) + " · " + Math.round(c.margem * 100) + "% de margem</b><span>" +
        (cls === "boa" ? "Margem saudável." : cls === "media" ? "Margem apertada. Pense bem antes de dar mais desconto." : "Margem muito baixa: o pedido quase não paga os ingredientes.") + "</span>";
      var precisa = insumos(rascunho.itens);
      var linhas = Object.keys(precisa).map(function (id) {
        var g = ingrediente(id), falta = precisa[id] - g.estoque;
        return "<tr" + (falta > 0 ? ' class="falta"' : "") + "><td>" + esc(g.nome) + '</td><td class="num">' + qtdTexto(precisa[id], g.unidade) + '</td><td class="num">' + qtdTexto(g.estoque, g.unidade) + '</td><td class="num">' + (falta > 0 ? "falta " + qtdTexto(falta, g.unidade) : "ok") + "</td></tr>";
      }).join("");
      $("#insumos").innerHTML = '<thead><tr><th>Ingrediente</th><th class="num">Precisa</th><th class="num">Tem</th><th class="num"></th></tr></thead><tbody>' + linhas + "</tbody>";
    }
    $("#add-item").addEventListener("click", function () { rascunho.itens.push({ produtoId: vendaveis[0].id, sabor: "", qtd: 1 }); desenharItens(); recalcular(); });
    $("#f-desc").addEventListener("input", function (e) { rascunho.descontoPct = +e.target.value; $("#o-desc").textContent = e.target.value + "%"; recalcular(); });
    $("#form-enc").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var cli = $("#f-cliente"), dt = $("#f-data"), ok = true;
      [[cli, "Informe o nome do cliente"], [dt, "Informe a data de retirada"]].forEach(function (par) {
        var campo = par[0].closest(".campo"), aj = $(".ajuda", campo);
        if (!par[0].value.trim()) { ok = false; campo.classList.add("erro"); if (!aj) { aj = document.createElement("span"); aj.className = "ajuda"; campo.appendChild(aj); } aj.textContent = par[1]; }
        else { campo.classList.remove("erro"); if (aj) aj.remove(); }
      });
      if (!ok) { cli.closest(".campo").classList.contains("erro") ? cli.focus() : dt.focus(); return; }
      var maior = estado.encomendas.reduce(function (m, e) { return Math.max(m, parseInt(e.id.replace(/\D/g, ""), 10) || 0); }, 0);
      estado.encomendas.push({
        id: "E-" + String(maior + 1).padStart(4, "0"), cliente: cli.value.trim(), contato: $("#f-contato").value.trim(),
        retirada: dt.value + "T" + ($("#f-hora").value || "12:00"), itens: copia(rascunho.itens), descontoPct: rascunho.descontoPct,
        pagamento: { status: $("#f-pag").value, valorPago: parseFloat($("#f-pago").value) || 0 }, status: "recebida", obs: $("#f-obs").value.trim()
      });
      salvar(); filtroEnc = "abertas"; location.hash = "#encomendas"; toast("Encomenda salva");
    });
    desenharItens(); recalcular();
  }

  /* ---------- Estoque ---------- */
  function telaEstoque() {
    var ordem = estado.ingredientes.slice().sort(function (a, b) { return (a.estoque / (a.minimo || 1)) - (b.estoque / (b.minimo || 1)); });
    tela.innerHTML =
      '<div class="tela-topo"><div><span class="rotulo">EST-01 a EST-04</span><h1>Estoque</h1><p>Use + quando comprar uma embalagem e − quando abrir uma. Os mais perto de acabar aparecem primeiro.</p></div></div>' +
      '<div class="estoque-lista">' + ordem.map(function (g) {
        var pct = g.minimo ? Math.min(100, g.estoque / (g.minimo * 2) * 100) : 100;
        var classe = g.estoque <= 0 && g.minimo > 0 ? "zerado" : g.estoque < g.minimo ? "baixo" : "";
        var selo = classe === "zerado" ? '<span class="status st-cancelada">Acabou</span>' : classe === "baixo" ? '<span class="status st-producao">Baixo</span>' : '<span class="status st-pronta">Ok</span>';
        return '<article class="ing ' + classe + '"><div class="ing-topo"><div><b>' + esc(g.nome) + "</b><small>" + qtdTexto(g.estoque, g.unidade) + " em casa · mínimo " + qtdTexto(g.minimo, g.unidade) + "</small></div>" + selo + "</div>" +
          '<div class="barra-nivel" aria-hidden="true"><i style="width:' + pct + '%"></i></div>' +
          '<div class="ing-acoes"><span class="suave">' + esc(g.embalagem.nome) + " · " + R(g.embalagem.preco) + " · " + esc(g.embalagem.mercado) + '</span><span class="btns"><button class="btn btn-secundario btn-pequeno btn-icone" type="button" data-mov="-1" data-id="' + g.id + '" aria-label="Usei uma embalagem de ' + esc(g.nome) + '">' + ic("minus") + '</button><button class="btn btn-primario btn-pequeno btn-icone" type="button" data-mov="1" data-id="' + g.id + '" aria-label="Comprei uma embalagem de ' + esc(g.nome) + '">' + ic("plus") + "</button></span></div></article>";
      }).join("") + "</div>";
    $$("[data-mov]").forEach(function (b) {
      b.addEventListener("click", function () {
        var g = ingrediente(b.getAttribute("data-id"));
        g.estoque = Math.max(0, g.estoque + (+b.getAttribute("data-mov")) * g.embalagem.qtd);
        salvar(); toast(g.nome + ": " + qtdTexto(g.estoque, g.unidade)); telaEstoque();
      });
    });
  }

  /* ---------- Receitas e custo ---------- */
  function telaReceitas() {
    tela.innerHTML =
      '<div class="tela-topo"><div><span class="rotulo">REC-01 a REC-04</span><h1>Receitas e custo</h1><p>Custo calculado com o preço de cada ingrediente. As receitas e preços são exemplos até chegarem as anotações da Isabela (D04).</p></div></div>' +
      '<div class="receitas">' + BASE.receitas.map(function (r) {
        var p = produto(r.produtoId), cu = custoUnitario(r.produtoId), m = p.preco ? (p.preco - cu) / p.preco : 0;
        var porHora = r.tempoMin ? (p.preco - cu) * r.rendimento / (r.tempoMin / 60) : 0;
        return '<article class="bloco receita"><div class="bloco-titulo"><h2>' + esc(p.nome) + '</h2><span class="status st-' + (classeMargem(m) === "boa" ? "pronta" : classeMargem(m) === "media" ? "producao" : "cancelada") + '">' + Math.round(m * 100) + "% de margem</span></div>" +
          '<div class="receita-numeros"><div><span>Preço de venda</span><b>' + R(p.preco) + '</b></div><div><span>Custo por ' + esc(p.unidadeVenda) + "</span><b>" + R(cu) + "</b></div>" +
          "<div><span>Lote rende</span><b>" + r.rendimento + " " + (r.rendimento === 1 ? esc(p.unidadeVenda) : "un.") + "</b></div><div><span>Ganho por hora de trabalho</span><b>" + (porHora ? R(porHora) : "—") + "</b></div></div>" +
          "<details><summary>Ver ingredientes do lote</summary><div class=\"tabela-rolagem\"><table class=\"tab\"><thead><tr><th>Ingrediente</th><th class=\"num\">Qtd.</th><th class=\"num\">Custo</th></tr></thead><tbody>" +
          r.itens.map(function (it) { var g = ingrediente(it.ingredienteId); return "<tr><td>" + esc(g.nome) + '</td><td class="num">' + qtdTexto(it.qtd, g.unidade) + '</td><td class="num">' + R(it.qtd * precoPorUnidade(g)) + "</td></tr>"; }).join("") +
          "</tbody></table></div>" + (r.tempoMin ? '<p class="texto-pequeno suave">Tempo do lote: ' + Math.round(r.tempoMin / 6) / 10 + " h (informado na conversa de 20/11).</p>" : "") + "</details></article>";
      }).join("") + "</div>";
  }

  /* ---------- Lista de compras ---------- */
  var feitos = {};
  function telaCompras() {
    var metas = BASE.metasSemanais.map(function (m) { return { produtoId: m.produtoId, qtd: m.qtd }; });
    var precisa = insumos(itensAbertos().concat(metas));
    var lista = [];
    estado.ingredientes.forEach(function (g) {
      var alvo = Math.max(precisa[g.id] || 0, 0) + (g.minimo || 0); // cobrir a semana e manter o mínimo
      var falta = alvo - g.estoque;
      if (falta > 0) {
        var emb = Math.ceil(falta / g.embalagem.qtd);
        lista.push({ g: g, emb: emb, custo: emb * g.embalagem.preco, motivo: (precisa[g.id] || 0) > g.estoque ? "para as encomendas e a meta da semana" : "repor o estoque mínimo" });
      }
    });
    var mercados = {};
    lista.forEach(function (l) { (mercados[l.g.embalagem.mercado] = mercados[l.g.embalagem.mercado] || []).push(l); });
    var total = lista.reduce(function (s, l) { return s + l.custo; }, 0);

    tela.innerHTML =
      '<div class="tela-topo"><div><span class="rotulo">COM-02</span><h1>Lista de compras</h1><p>Calculada com as encomendas dos próximos 7 dias, a meta da semana (' + esc(BASE.metasSemanais.map(function (m) { return m.qtd + " " + produto(m.produtoId).nome.toLowerCase(); }).join(", ")) + ") e o estoque mínimo.</p></div>" +
      (lista.length ? '<button class="btn btn-secundario" type="button" id="copiar-lista">' + ic("copy") + "Copiar para o WhatsApp</button>" : "") + "</div>" +
      (lista.length ? '<div class="numeros"><div class="numero"><span>Itens</span><b>' + lista.length + '</b></div><div class="numero"><span>Gasto estimado</span><b>' + R(total) + "</b></div></div>" +
        Object.keys(mercados).map(function (mk) {
          return '<section class="bloco compra-grupo"><h3>' + ic("map-pin") + esc(mk) + "</h3>" + mercados[mk].map(function (l) {
            var k = l.g.id;
            return '<label class="compra-item' + (feitos[k] ? " feito" : "") + '"><input type="checkbox" data-k="' + k + '"' + (feitos[k] ? " checked" : "") + "><span><b>" + l.emb + "× " + esc(l.g.nome) + "</b><small>" + esc(l.g.embalagem.nome) + " · " + esc(l.motivo) + "</small></span><span>" + R(l.custo) + "</span></label>";
          }).join("") + "</section>";
        }).join("")
        : '<div class="vazio"><img src="../assets/img/simbolo-coracoes.png" alt=""><b>Nada para comprar</b><p>O estoque cobre as encomendas dos próximos 7 dias e a meta da semana.</p></div>');

    $$("[data-k]").forEach(function (c) { c.addEventListener("change", function () { feitos[c.getAttribute("data-k")] = c.checked; c.closest(".compra-item").classList.toggle("feito", c.checked); }); });
    var bc = $("#copiar-lista");
    if (bc) bc.addEventListener("click", function () {
      var txt = "Lista de compras Docê\n" + Object.keys(mercados).map(function (mk) { return "\n" + mk + ":\n" + mercados[mk].map(function (l) { return "- " + l.emb + "x " + l.g.nome + " (" + l.g.embalagem.nome + ")"; }).join("\n"); }).join("\n") + "\n\nTotal estimado: " + R(total);
      try { navigator.clipboard.writeText(txt).then(function () { toast("Lista copiada"); }, function () { toast("Não foi possível copiar"); }); } catch (e) { toast("Não foi possível copiar"); }
    });
  }

  function telaRelatorios() {
    tela.innerHTML = '<div class="tela-topo"><div><span class="rotulo">Fase 4 · PLA-01 a PLA-03</span><h1>Relatórios</h1></div></div>' +
      '<div class="vazio em-breve"><img src="../assets/img/simbolo-coracoes.png" alt=""><b>Fica para depois</b><p>Vendas por produto, faturamento, custo e lucro do mês. Precisa de algumas semanas de encomendas registradas para ter histórico.</p></div>';
  }

  /* ==========================================================================
     Navegação e entrada
     ========================================================================== */
  var TELAS = { inicio: telaInicio, encomendas: telaEncomendas, nova: telaNova, estoque: telaEstoque, receitas: telaReceitas, compras: telaCompras, relatorios: telaRelatorios };
  function rotear() {
    var t = (location.hash || "#inicio").slice(1);
    if (!TELAS[t]) t = "inicio";
    $$(".app-nav [data-tela]").forEach(function (a) {
      var ativo = a.getAttribute("data-tela") === t || (t === "nova" && a.getAttribute("data-tela") === "encomendas");
      if (ativo) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    TELAS[t]();
    window.scrollTo(0, 0);
  }
  function entrar(nome) {
    try { sessionStorage.setItem(CHAVE_USUARIA, JSON.stringify(nome)); } catch (e) {}
    gravar(CHAVE_USUARIA, nome);
    mostrar();
  }
  function mostrar() {
    var logada = null;
    try { logada = JSON.parse(sessionStorage.getItem(CHAVE_USUARIA)); } catch (e) {}
    $("#entrada").hidden = !!logada;
    $("#app").hidden = !logada;
    if (logada) {
      $$("[data-usuaria]").forEach(function (el) { el.textContent = logada; });
      $$("[data-inicial]").forEach(function (el) { el.textContent = logada.charAt(0); });
      rotear();
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    $$("[data-entrar]").forEach(function (b) { b.addEventListener("click", function () { entrar(b.getAttribute("data-entrar")); }); });
    $$("[data-sair]").forEach(function (b) { b.addEventListener("click", function () { try { sessionStorage.removeItem(CHAVE_USUARIA); } catch (e) {} mostrar(); }); });
    $$("[data-restaurar]").forEach(function (b) { b.addEventListener("click", function () { estado = estadoInicial(); salvar(); toast("Dados de exemplo restaurados"); rotear(); }); });
    window.addEventListener("hashchange", function () { if (!$("#app").hidden) rotear(); });
    mostrar();
  });
})();
