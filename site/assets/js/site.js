/* ==========================================================================
   Site público: menu, cardápio, detalhes do produto e pedido pelo WhatsApp.
   Sem dependências. Dados em dados.js, configuração em config.js.
   ========================================================================== */
(function () {
  "use strict";
  var CFG = window.DOCE_CONFIG || {};
  var DADOS = window.DOCE_DADOS || { produtos: [] };
  var I = window.DoceIcones;
  var CHAVE_PEDIDO = "doce-pedido-v1";

  /* ---------- Utilidades ---------- */
  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  function dinheiro(v) { return brl.format(v || 0); }
  function $(sel, raiz) { return (raiz || document).querySelector(sel); }
  function $$(sel, raiz) { return Array.prototype.slice.call((raiz || document).querySelectorAll(sel)); }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function produto(id) { return DADOS.produtos.filter(function (p) { return p.id === id; })[0]; }
  function ler(chave, padrao) { try { var v = localStorage.getItem(chave); return v ? JSON.parse(v) : padrao; } catch (e) { return padrao; } }
  function gravar(chave, valor) { try { localStorage.setItem(chave, JSON.stringify(valor)); } catch (e) { /* sem armazenamento: o pedido vale só nesta página */ } }
  function ic(nome) { return I ? I.svg(nome) : ""; }
  function plural(n, um, varios) { return n + " " + (n === 1 ? um : varios); }

  var ROTULO_DISP = { pronta: "Pronta entrega", encomenda: "Só por encomenda", esgotado: "Esgotado", "em-breve": "Em breve" };

  /* ---------- Toast ---------- */
  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) { toastEl = document.createElement("div"); toastEl.className = "toast"; toastEl.setAttribute("role", "status"); document.body.appendChild(toastEl); }
    toastEl.innerHTML = ic("circle-check") + "<span>" + esc(msg) + "</span>";
    toastEl.classList.add("visivel");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { toastEl.classList.remove("visivel"); }, 2200);
  }

  /* ---------- Faixa de protótipo, menu e rodapé ---------- */
  function iniciarCasca() {
    if (CFG.prototipo) {
      var faixa = document.createElement("div");
      faixa.className = "faixa-prototipo";
      var raiz = document.body.getAttribute("data-raiz") || "";
      faixa.innerHTML = "Protótipo para validação. Palha italiana e bombom de uva têm foto e preço reais; o resto é exemplo.<a href=\"" + raiz + "validacao.html\">Roteiro de validação</a> · <a href=\"" + raiz + "plano-captacao.html\">Estratégia comercial</a> · <a href=\"" + raiz + "identidade/index.html\">Identidade visual</a>";
      document.body.insertBefore(faixa, document.body.firstChild);
    }
    var btn = $(".btn-menu"), menu = $("#menu-movel");
    if (btn && menu) {
      btn.addEventListener("click", function () {
        var aberto = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!aberto));
        menu.hidden = aberto;
        btn.innerHTML = ic(aberto ? "menu" : "x");
      });
    }
    $$("[data-cfg]").forEach(function (el) {
      var k = el.getAttribute("data-cfg");
      if (k === "whatsapp") el.textContent = CFG.whatsapp ? formatarFone(CFG.whatsapp) : "(38) [número]";
      if (k === "instagram") el.textContent = CFG.instagram ? "@" + CFG.instagram : "@[perfil]";
      if (k === "cidade") el.textContent = CFG.cidade || "";
      if (k === "prazo") el.textContent = plural(CFG.prazoMinimoEncomendaDias || 2, "dia", "dias");
      if (k === "ano") el.textContent = new Date().getFullYear();
    });
    $$("[data-zap-geral]").forEach(function (b) {
      b.addEventListener("click", function () {
        abrirMensagem("Falar com a Docê", "Oi, Docê! Vim pelo site e queria tirar uma dúvida:");
      });
    });
  }
  function formatarFone(n) {
    var d = String(n).replace(/\D/g, "").replace(/^55/, "");
    return d.length >= 10 ? "(" + d.slice(0, 2) + ") " + d.slice(2, d.length - 4) + "-" + d.slice(-4) : n;
  }

  /* ---------- Pedido (sacola) ---------- */
  var pedido = ler(CHAVE_PEDIDO, []); // [{ produtoId, sabor, qtd }]
  function salvarPedido() { gravar(CHAVE_PEDIDO, pedido); renderBarra(); }
  function adicionar(produtoId, sabor, qtd) {
    var item = pedido.filter(function (i) { return i.produtoId === produtoId && (i.sabor || "") === (sabor || ""); })[0];
    if (item) item.qtd += qtd; else pedido.push({ produtoId: produtoId, sabor: sabor || "", qtd: qtd });
    salvarPedido();
  }
  function totais() {
    var itens = 0, valor = 0;
    pedido.forEach(function (i) { var p = produto(i.produtoId); if (!p) return; itens += i.qtd; valor += (p.preco || 0) * i.qtd; });
    return { itens: itens, valor: valor };
  }
  function prazoDoPedido() {
    return pedido.reduce(function (m, i) { var p = produto(i.produtoId); return Math.max(m, p ? p.prazoEncomendaDias || 0 : 0); }, 0);
  }

  var barra;
  function renderBarra() {
    if (!barra) {
      barra = document.createElement("div");
      barra.className = "barra-pedido";
      barra.setAttribute("aria-live", "polite");
      barra.innerHTML = '<div class="container"><div class="resumo"><b></b><span></span></div><button class="btn btn-primario" type="button">' + ic("shopping-bag") + "Ver pedido</button></div>";
      document.body.appendChild(barra);
      $("button", barra).addEventListener("click", abrirSacola);
    }
    var t = totais();
    barra.classList.toggle("visivel", t.itens > 0);
    $(".resumo b", barra).textContent = plural(t.itens, "item escolhido", "itens escolhidos");
    $(".resumo span", barra).textContent = "Total estimado " + dinheiro(t.valor);
  }

  /* ---------- Modal genérico ---------- */
  var modal;
  function abrirModal(titulo, html, aoAbrir) {
    if (!modal) {
      modal = document.createElement("dialog");
      modal.className = "modal";
      modal.innerHTML = '<div class="modal-caixa"><div class="modal-topo"><h2 class="modal-titulo"></h2><button class="modal-fechar" type="button" aria-label="Fechar">' + ic("x") + '</button></div><div class="modal-corpo"></div></div>';
      document.body.appendChild(modal);
      $(".modal-fechar", modal).addEventListener("click", function () { modal.close(); });
      modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
    }
    $(".modal-titulo", modal).textContent = titulo;
    $(".modal-corpo", modal).innerHTML = html;
    if (aoAbrir) aoAbrir($(".modal-corpo", modal));
    if (typeof modal.showModal === "function") { if (!modal.open) modal.showModal(); } else modal.setAttribute("open", "");
  }

  /* ---------- Mensagem do WhatsApp ---------- */
  function linkZap(texto) { return "https://wa.me/" + String(CFG.whatsapp).replace(/\D/g, "") + "?text=" + encodeURIComponent(texto); }
  function blocoEnvio(texto) {
    var html = '<div class="pilha"><span class="rotulo">Mensagem que vai para o WhatsApp</span><div class="mensagem-zap" data-msg>' + esc(texto) + "</div>";
    if (CFG.whatsapp) {
      html += '<a class="btn btn-primario btn-grande btn-bloco" target="_blank" rel="noopener" href="' + esc(linkZap(texto)) + '">' + ic("message-circle") + "Abrir o WhatsApp</a>";
    } else {
      html += '<div class="alerta al-info">' + ic("info") + "<div><b>Número ainda não configurado</b>No site real este botão abre o WhatsApp da Docê com a mensagem acima pronta. Para testar, preencha o número em assets/js/config.js.</div></div>" +
        '<button class="btn btn-primario btn-grande btn-bloco" type="button" data-copiar>' + ic("copy") + "Copiar mensagem</button>";
    }
    return html + "</div>";
  }
  function ligarCopiar(raiz) {
    var b = $("[data-copiar]", raiz); if (!b) return;
    b.addEventListener("click", function () {
      var t = $("[data-msg]", raiz).textContent;
      try { navigator.clipboard.writeText(t).then(function () { toast("Mensagem copiada"); }, function () { toast("Selecione e copie a mensagem"); }); }
      catch (e) { toast("Selecione e copie a mensagem"); }
    });
  }
  function abrirMensagem(titulo, texto) {
    abrirModal(titulo, blocoEnvio(texto), ligarCopiar);
  }

  function dataMinima(dias) {
    var d = new Date(); d.setDate(d.getDate() + dias);
    return d.toISOString().slice(0, 10);
  }
  function dataBR(iso) { if (!iso) return ""; var p = iso.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }

  function montarMensagem(nome, data, obs) {
    var linhas = ["Oi, Docê! Vi o cardápio no site e quero fazer um pedido:", ""];
    pedido.forEach(function (i) {
      var p = produto(i.produtoId); if (!p) return;
      linhas.push("• " + i.qtd + "x " + p.nome + (i.sabor ? " (" + i.sabor + ")" : "") + " = " + dinheiro(p.preco * i.qtd));
    });
    linhas.push("", "Total estimado: " + dinheiro(totais().valor));
    linhas.push("Retirada: " + (data ? dataBR(data) : "[data]"));
    linhas.push("Meu nome: " + (nome || "[nome]"));
    if (obs) linhas.push("Observação: " + obs);
    return linhas.join("\n");
  }

  function abrirSacola() {
    if (!pedido.length) { toast("Seu pedido está vazio"); return; }
    var prazo = prazoDoPedido();
    var itens = pedido.map(function (i, idx) {
      var p = produto(i.produtoId);
      return '<li class="item-pedido"><img src="' + esc(raizImg(p.imagem)) + '" alt=""><div><b>' + esc(p.nome) + "</b><small>" + (i.sabor ? esc(i.sabor) + " · " : "") + dinheiro(p.preco) + " cada</small></div>" +
        '<div class="qtd" role="group" aria-label="Quantidade de ' + esc(p.nome) + '"><button type="button" data-acao="menos" data-idx="' + idx + '" aria-label="Diminuir">' + ic(i.qtd === 1 ? "trash-2" : "minus") + "</button><output>" + i.qtd + '</output><button type="button" data-acao="mais" data-idx="' + idx + '" aria-label="Aumentar">' + ic("plus") + "</button></div></li>";
    }).join("");
    var html = '<ul class="itens-pedido">' + itens + '</ul><div class="total-pedido"><span>Total estimado</span><span class="preco">' + dinheiro(totais().valor) + "</span></div>" +
      '<form class="form-pedido" novalidate><div class="duas"><div class="campo"><label for="ped-nome">Seu nome</label><input id="ped-nome" name="nome" autocomplete="name" required></div>' +
      '<div class="campo"><label for="ped-data">Data de retirada</label><input id="ped-data" name="data" type="date" min="' + dataMinima(prazo) + '" required></div></div>' +
      '<p class="texto-pequeno suave">' + (prazo ? "Peça com pelo menos " + plural(prazo, "dia", "dias") + " de antecedência. " : "") + esc(CFG.retirada || "") + ".</p>" +
      '<div class="campo"><label for="ped-obs">Observação (opcional)</label><textarea id="ped-obs" name="obs" placeholder="Ex.: é para presente, embalagem separada"></textarea></div>' +
      '<button class="btn btn-primario btn-grande btn-bloco" type="submit">' + ic("message-circle") + "Continuar pelo WhatsApp</button>" +
      '<p class="texto-pequeno suave">O pagamento e a confirmação são combinados direto com a gente no WhatsApp. Nada é cobrado pelo site.</p></form>';
    abrirModal("Seu pedido", html, function (corpo) {
      $$("[data-acao]", corpo).forEach(function (b) {
        b.addEventListener("click", function () {
          var i = pedido[+b.getAttribute("data-idx")];
          i.qtd += b.getAttribute("data-acao") === "mais" ? 1 : -1;
          if (i.qtd <= 0) pedido.splice(+b.getAttribute("data-idx"), 1);
          salvarPedido();
          if (pedido.length) abrirSacola(); else modal.close();
        });
      });
      $("form", corpo).addEventListener("submit", function (e) {
        e.preventDefault();
        var f = e.target, nome = f.nome.value.trim(), data = f.data.value, ok = true;
        [["nome", nome, "Conte seu nome para a gente saber de quem é o pedido"], ["data", data, "Escolha a data em que vai retirar"]].forEach(function (c) {
          var campo = f[c[0]].closest(".campo"), aj = $(".ajuda", campo);
          if (!c[1]) { ok = false; campo.classList.add("erro"); if (!aj) { aj = document.createElement("span"); aj.className = "ajuda"; campo.appendChild(aj); } aj.textContent = c[2]; }
          else { campo.classList.remove("erro"); if (aj) aj.remove(); }
        });
        if (!ok) return;
        var texto = montarMensagem(nome, data, f.obs.value.trim());
        abrirModal("Quase lá", blocoEnvio(texto) + '<button class="btn btn-texto" type="button" data-voltar>' + ic("arrow-left") + "Voltar ao pedido</button>", function (c2) {
          ligarCopiar(c2);
          $("[data-voltar]", c2).addEventListener("click", abrirSacola);
        });
      });
    });
  }

  /* ---------- Cards de produto ---------- */
  function raizImg(src) { return (document.body.getAttribute("data-raiz") || "") + src; }
  function card(p) {
    var indisponivel = p.disponibilidade === "esgotado" || p.disponibilidade === "em-breve";
    var etq = p.sazonal ? '<span class="etq etq-sazonal">' + esc(p.sazonal) + "</span>" : (p.novidade ? '<span class="etq etq-novidade">Novidade</span>' : "");
    var sabores = p.sabores && p.sabores.length && !indisponivel
      ? '<div class="campo"><label for="sabor-' + p.id + '">Sabor</label><select id="sabor-' + p.id + '" data-sabor>' + p.sabores.map(function (s) { return "<option>" + esc(s) + "</option>"; }).join("") + "</select></div>" : "";
    var prazo = p.disponibilidade === "encomenda" ? '<span class="info">' + ic("calendar") + "Peça com " + plural(p.prazoEncomendaDias, "dia", "dias") + "</span>" : "";
    var acoes = indisponivel
      ? '<button class="btn btn-secundario btn-bloco" type="button" data-avisar>' + (p.disponibilidade === "em-breve" ? "Quero saber quando chegar" : "Perguntar quando volta") + "</button>"
      : '<div class="card-linha"><span class="preco">' + dinheiro(p.preco) + " <small>/ " + esc(p.unidadeVenda) + '</small></span><div class="qtd" role="group" aria-label="Quantidade de ' + esc(p.nome) + '"><button type="button" data-q="-1" aria-label="Diminuir">' + ic("minus") + '</button><output data-qtd>1</output><button type="button" data-q="1" aria-label="Aumentar">' + ic("plus") + "</button></div></div>" +
        '<button class="btn btn-primario btn-bloco" type="button" data-adicionar>' + ic("shopping-bag") + (p.disponibilidade === "encomenda" ? "Adicionar à encomenda" : "Adicionar ao pedido") + "</button>";
    return '<article class="card' + (indisponivel ? " indisponivel" : "") + '" data-id="' + p.id + '">' +
      '<div class="card-foto"><img src="' + esc(raizImg(p.imagem)) + '" alt="' + esc(p.nome) + '" loading="lazy" width="800" height="600"><span class="selo selo-' + p.disponibilidade + '">' + ROTULO_DISP[p.disponibilidade] + "</span>" + etq + "</div>" +
      '<div class="card-corpo"><h3>' + esc(p.nome) + '</h3><p class="card-resumo">' + esc(p.resumo) + "</p>" +
      '<div class="infos"><span class="info">' + ic("users") + esc(p.rendimento) + '</span><span class="info">' + ic("clock") + "Validade " + plural(p.validadeDias, "dia", "dias") + "</span>" + prazo + "</div>" +
      '<button class="link-detalhes" type="button" data-detalhes>O que é e ingredientes</button>' + sabores +
      '<div class="card-acoes">' + acoes + "</div></div></article>";
  }

  function ligarCards(raiz) {
    $$(".card", raiz).forEach(function (el) {
      var p = produto(el.getAttribute("data-id"));
      var out = $("[data-qtd]", el);
      $$("[data-q]", el).forEach(function (b) {
        b.addEventListener("click", function () { out.textContent = Math.max(1, +out.textContent + +b.getAttribute("data-q")); });
      });
      var selFoto = $("[data-sabor]", el), imgFoto = $(".card-foto img", el);
      if (selFoto && imgFoto && p.fotosSabor) selFoto.addEventListener("change", function () {
        var f = p.fotosSabor[selFoto.value];
        if (f) imgFoto.src = raizImg(f);
      });
      var add = $("[data-adicionar]", el);
      if (add) add.addEventListener("click", function () {
        var sel = $("[data-sabor]", el), q = +out.textContent;
        adicionar(p.id, sel ? sel.value : "", q);
        out.textContent = "1";
        toast(q + "x " + p.nome + " no pedido");
      });
      var av = $("[data-avisar]", el);
      if (av) av.addEventListener("click", function () {
        abrirMensagem(p.nome, "Oi, Docê! Vi no site o " + p.nome.toLowerCase() + " e queria saber quando vai ter. Pode me avisar?");
      });
      $("[data-detalhes]", el).addEventListener("click", function () { detalhes(p); });
    });
  }

  function detalhes(p) {
    var html = '<div class="modal-foto"><img src="' + esc(raizImg(p.imagem)) + '" alt="' + esc(p.nome) + '"></div>' +
      '<div class="infos"><span class="selo selo-' + p.disponibilidade + '">' + ROTULO_DISP[p.disponibilidade] + "</span>" + (p.preco ? '<span class="preco">' + dinheiro(p.preco) + " <small>/ " + esc(p.unidadeVenda) + "</small></span>" : "") + "</div>" +
      '<dl class="lista-def"><div><dt>O que é</dt><dd>' + esc(p.oQueE) + "</dd></div>" +
      (p.sabores && p.sabores.length ? "<div><dt>Sabores</dt><dd>" + esc(p.sabores.join(", ")) + "</dd></div>" : "") +
      "<div><dt>Ingredientes</dt><dd>" + esc(p.ingredientes) + "</dd></div>" +
      "<div><dt>Rendimento</dt><dd>" + esc(p.rendimento) + "</dd></div>" +
      "<div><dt>Validade e conservação</dt><dd>Até " + plural(p.validadeDias, "dia", "dias") + ". " + esc(p.conservacao) + "</dd></div>" +
      (p.disponibilidade === "encomenda" ? "<div><dt>Encomenda</dt><dd>Peça com pelo menos " + plural(p.prazoEncomendaDias, "dia", "dias") + " de antecedência.</dd></div>" : "") + "</dl>";
    abrirModal(p.nome, html);
  }

  /* ---------- Listas ---------- */
  function renderLista(alvo, lista) {
    alvo.innerHTML = lista.length ? lista.map(card).join("") :
      '<div class="vazio" style="grid-column:1/-1"><img src="' + raizImg("assets/img/simbolo-coracoes.png") + '" alt=""><b>Nada por aqui agora</b><p>Nesta categoria não tem produto no momento. Veja o cardápio completo ou chame a gente no WhatsApp.</p></div>';
    ligarCards(alvo);
  }
  function iniciarCardapio() {
    var alvo = $("#lista-produtos"); if (!alvo) return;
    var chips = $$("[data-filtro]");
    function filtrar(f) {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-filtro") === f)); });
      var lista = DADOS.produtos.filter(function (p) { return f === "todos" || p.categorias.indexOf(f) >= 0; });
      renderLista(alvo, lista);
    }
    chips.forEach(function (c) { c.addEventListener("click", function () { filtrar(c.getAttribute("data-filtro")); history.replaceState(null, "", "#" + c.getAttribute("data-filtro")); }); });
    var inicial = (location.hash || "#todos").slice(1);
    filtrar(chips.some(function (c) { return c.getAttribute("data-filtro") === inicial; }) ? inicial : "todos");
  }
  function iniciarDestaques() {
    var alvo = $("#destaques"); if (!alvo) return;
    renderLista(alvo, DADOS.produtos.filter(function (p) { return p.destaque; }).slice(0, 3));
  }

  document.addEventListener("DOMContentLoaded", function () {
    iniciarCasca();
    iniciarCardapio();
    iniciarDestaques();
    renderBarra();
    $$("[data-abrir-pedido]").forEach(function (b) { b.addEventListener("click", abrirSacola); });
  });
})();
