/**
 * PLANOS DE BANHO (página Petshop)
 * --------------------------------------------------------------------------
 * Monta a seção a partir da aba "Planos" da planilha (ou dos dados padrão),
 * com uma aba para cada "Nome": Banho ilimitado, Banho semanal, Banho quinzenal.
 *
 * - Ilimitado: um card por porte.
 * - Semanal / quinzenal: tabela porte × pelagem (pelo curto / pelo longo) e,
 *   embaixo, os preços por raça (linhas sem pelagem).
 * Os botões abrem o WhatsApp com a mensagem do plano escolhido.
 */
(function () {
  "use strict";

  var raiz = document.getElementById("planos");
  if (!raiz || !window.Recopa) return;

  /* ordem das faixas de peso na tabela */
  var FAIXAS = ["até 2 kg", "2,1 a 10 kg", "10,1 a 20 kg", "20,1 a 40 kg", "acima de 40 kg"];
  var ACIMA_20 = "acima de 20 kg"; /* pelo curto junta 20,1–40 e acima de 40 */

  /* "Banho semanal" → "Semanal" */
  function rotuloAba(nome) {
    var t = String(nome).replace(/^banho\s+/i, "");
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function chave(texto) {
    return String(texto || "")
      .trim()
      .toLowerCase();
  }

  function precoTexto(valor) {
    var v = Recopa.lerPreco(valor);
    return v == null ? null : v.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  }

  function precoHtml(valor, periodo) {
    var t = precoTexto(valor);
    if (t == null) return '<span class="plano-consulte">Consulte</span>';
    return "<small>R$</small>" + t + (periodo ? '<span class="plano-periodo">/' + Recopa.esc(periodo) + "</span>" : "");
  }

  function botoes(contatos, mensagem, curto) {
    return (
      '<div class="plano-botoes">' +
      '<a class="botao escuro" href="' +
      Recopa.linkWhatsApp(contatos.whatsapp_loja1, mensagem + " (1º Distrito)") +
      '">' +
      (curto ? "1º Distrito" : "Assinar no 1º Distrito") +
      "</a>" +
      '<a class="botao contorno" href="' +
      Recopa.linkWhatsApp(contatos.whatsapp_loja2, mensagem + " (2º Distrito)") +
      '">' +
      (curto ? "2º Distrito" : "Assinar no 2º Distrito") +
      "</a>" +
      "</div>"
    );
  }

  /* ---------- Banho ilimitado: cards ---------- */
  function cardIlimitado(plano, indice, contatos) {
    var t = precoTexto(plano.valor);
    var mensagem = "Olá! Tenho interesse no plano " + plano.nome + " – " + plano.porte + (t ? " (R$ " + t + ")" : "") + ".";
    var porte = "";
    for (var n = 0; n < 5; n++) porte += "<i" + (n <= indice ? ' class="acesa"' : "") + "></i>";
    return (
      '<article class="plano">' +
      '<div class="plano-topo">' +
      '<p class="plano-nome">' +
      Recopa.esc(plano.nome) +
      "</p>" +
      '<span class="plano-porte" aria-hidden="true">' +
      porte +
      "</span>" +
      "</div>" +
      "<h3>" +
      Recopa.esc(plano.porte) +
      "</h3>" +
      '<p class="plano-preco">' +
      precoHtml(plano.valor, plano.periodo) +
      "</p>" +
      '<p class="plano-escolha">Assinar na unidade:</p>' +
      botoes(contatos, mensagem, true) +
      '<p class="plano-rodape">' +
      Recopa.esc(plano.observacao || "Tosas e transporte não inclusos") +
      "</p>" +
      "</article>"
    );
  }

  /* ---------- Semanal / quinzenal: tabela ---------- */
  function tabela(nome, lista, contatos) {
    var porPelagem = { curto: {}, longo: {} };
    var racas = [];
    lista.forEach(function (p) {
      var pel = chave(p.pelagem);
      if (pel === "curto" || pel === "longo") porPelagem[pel][chave(p.porte)] = p;
      else racas.push(p);
    });
    var periodo = (lista[0] && lista[0].periodo) || "";
    var curtoAcima20 = porPelagem.curto[ACIMA_20];

    var linhas = FAIXAS.map(function (faixa, i) {
      var curto = porPelagem.curto[faixa];
      var longo = porPelagem.longo[faixa];
      var celulaCurto;
      if (curto) celulaCurto = "<td>" + precoHtml(curto.valor, periodo) + "</td>";
      else if (curtoAcima20 && i === 3)
        celulaCurto =
          '<td rowspan="2" class="plano-tabela-junta">' + precoHtml(curtoAcima20.valor, periodo) + "<small>acima de 20 kg</small></td>";
      else if (curtoAcima20 && i === 4) celulaCurto = "";
      else celulaCurto = "<td>–</td>";
      return (
        '<tr><th scope="row">' +
        Recopa.esc(faixa.charAt(0).toUpperCase() + faixa.slice(1)) +
        "</th>" +
        celulaCurto +
        "<td>" +
        (longo ? precoHtml(longo.valor, periodo) : "–") +
        "</td></tr>"
      );
    }).join("");

    var cartoesRacas = racas.length
      ? '<div class="plano-racas"><p class="plano-escolha">Raças com preço especial</p>' +
        racas
          .map(function (r) {
            return '<div class="plano-raca"><span>' + Recopa.esc(r.porte) + "</span><b>" + precoHtml(r.valor, periodo) + "</b></div>";
          })
          .join("") +
        "</div>"
      : "";

    var observacao = (lista[0] && lista[0].observacao) || "Tosas e transporte não inclusos";
    return (
      '<div class="plano-tabela-caixa">' +
      '<table class="plano-tabela"><caption class="visualmente-oculto">' +
      Recopa.esc(nome) +
      " – preços por porte e pelagem</caption>" +
      '<thead><tr><th scope="col">Porte</th><th scope="col">Pelo curto</th><th scope="col">Pelo longo</th></tr></thead>' +
      "<tbody>" +
      linhas +
      "</tbody></table>" +
      cartoesRacas +
      '<div class="plano-tabela-rodape">' +
      '<p class="plano-rodape">' +
      Recopa.esc(observacao) +
      "</p>" +
      botoes(contatos, "Olá! Tenho interesse na assinatura de " + nome.toLowerCase() + ".", false) +
      "</div></div>"
    );
  }

  Recopa.dados.then(function (d) {
    /* agrupa por "Nome", mantendo a ordem da planilha */
    var grupos = [];
    var indice = {};
    d.planos.forEach(function (p) {
      var nome = String(p.nome || "Banho ilimitado").trim();
      if (!(nome in indice)) {
        indice[nome] = grupos.length;
        grupos.push({ nome: nome, itens: [] });
      }
      grupos[indice[nome]].itens.push(p);
    });

    var abas =
      grupos.length > 1
        ? '<div class="planos-abas" role="tablist" aria-label="Tipo de plano">' +
          grupos
            .map(function (g, i) {
              return (
                '<button type="button" role="tab" id="aba-plano-' +
                i +
                '" aria-controls="painel-plano-' +
                i +
                '" aria-selected="' +
                (i ? "false" : "true") +
                '"' +
                (i ? ' tabindex="-1"' : "") +
                ">" +
                Recopa.esc(rotuloAba(g.nome)) +
                "</button>"
              );
            })
            .join("") +
          "</div>"
        : "";

    var paineis = grupos
      .map(function (g, i) {
        var temPelagem = g.itens.some(function (p) {
          return p.pelagem;
        });
        var conteudo = temPelagem
          ? tabela(g.nome, g.itens, d.contatos)
          : '<div class="planos">' +
            g.itens
              .map(function (p, k) {
                return cardIlimitado(p, k, d.contatos);
              })
              .join("") +
            "</div>";
        return (
          '<div class="planos-painel" role="tabpanel" id="painel-plano-' +
          i +
          '" aria-labelledby="aba-plano-' +
          i +
          '"' +
          (i ? " hidden" : "") +
          ">" +
          conteudo +
          "</div>"
        );
      })
      .join("");

    raiz.innerHTML = abas + paineis;

    /* troca de abas (clique e setas do teclado) */
    var botoesAba = Array.prototype.slice.call(raiz.querySelectorAll('[role="tab"]'));
    function ativar(i, focar) {
      botoesAba.forEach(function (b, k) {
        var ativo = k === i;
        b.setAttribute("aria-selected", ativo ? "true" : "false");
        b.tabIndex = ativo ? 0 : -1;
        document.getElementById("painel-plano-" + k).hidden = !ativo;
      });
      if (focar) botoesAba[i].focus();
    }
    botoesAba.forEach(function (b, i) {
      b.addEventListener("click", function () {
        ativar(i);
      });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") ativar((i + 1) % botoesAba.length, true);
        if (e.key === "ArrowLeft") ativar((i - 1 + botoesAba.length) % botoesAba.length, true);
      });
    });

    /* "a partir de R$ ..." no topo acompanha o banho ilimitado mais barato */
    var base = grupos[0] ? grupos[0].itens : [];
    var precos = base
      .map(function (p) {
        return Recopa.lerPreco(p.valor);
      })
      .filter(function (v) {
        return v != null;
      });
    if (precos.length) {
      var menor = Math.min.apply(null, precos).toLocaleString("pt-BR", { minimumFractionDigits: 2 });
      document.querySelectorAll("[data-preco-minimo]").forEach(function (el) {
        el.textContent = "R$ " + menor;
      });
    }
  });
})();
