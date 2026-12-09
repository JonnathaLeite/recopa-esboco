/**
 * CARROSSEL DE BANNERS (página inicial)
 * --------------------------------------------------------------------------
 * Os banners vêm da pasta do Google Drive (via planilha) ou, se ela não
 * estiver configurada, de js/dados-padrao.js.
 *
 * Recursos: troca automática, setas, bolinhas, teclado (← →), arrastar com
 * o dedo, pausa ao passar o mouse / focar / trocar de aba, respeita a opção
 * "reduzir movimento" do sistema.
 *
 * Modo escuro: se o banner tiver "img_escuro" (no Drive, um arquivo com o
 * mesmo nome terminado em "-escuro"), essa versão aparece no tema escuro.
 * Celular: "img_celular" / "img_escuro_celular" (no Drive, "-celular" e
 * "-escuro-celular"), no formato 800×400, aparecem em telas pequenas.
 * Sem ela, o banner original é escurecido de leve pelo CSS.
 *
 * Cor da faixa: a faixa atrás do carrossel assume a cor do banner da vez.
 * Ela é lida das bordas esquerda e direita da imagem; se não for possível
 * (imagem de outro site que não permite leitura), usa o campo "cor" do
 * banner (ex.: "#ffc622") ou, por fim, o amarelo da marca.
 */
(function () {
  "use strict";

  var raiz = document.getElementById("banners");
  if (!raiz || !window.Recopa) return;

  var faixa = document.getElementById("topo-banners");
  var trilho = raiz.querySelector(".carrossel-trilho");
  var pontos = raiz.querySelector(".carrossel-pontos");
  var tempo = ((window.RECOPA_CONFIG || {}).tempoBanner || 5) * 1000;
  var reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var atual = 0;
  var total = 0;
  var timer = null;
  var cores = [];
  var bannersAtuais = null;

  document.addEventListener("recopa:tema", trocarTema);

  /** Média das colunas das bordas esquerda e direita da imagem → "rgb(r, g, b)". */
  function lerCorDasBordas(src, pronto) {
    var img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = function () {
      try {
        var w = 48,
          h = 12,
          borda = 3;
        var tela = document.createElement("canvas");
        tela.width = w;
        tela.height = h;
        var ctx = tela.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, w, h);
        var px = ctx.getImageData(0, 0, w, h).data;
        var soma = [0, 0, 0],
          n = 0;
        for (var y = 0; y < h; y++) {
          for (var x = 0; x < w; x++) {
            if (x >= borda && x < w - borda) continue;
            var i = (y * w + x) * 4;
            soma[0] += px[i];
            soma[1] += px[i + 1];
            soma[2] += px[i + 2];
            n++;
          }
        }
        pronto(
          "rgb(" +
            soma
              .map(function (v) {
                return Math.round(v / n);
              })
              .join(", ") +
            ")",
        );
      } catch {
        pronto(null); /* imagem de outro site que não permite leitura */
      }
    };
    img.onerror = function () {
      pronto(null);
    };
    img.src = src;
  }

  function corValida(cor) {
    return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(cor || "").trim()) ? String(cor).trim() : null;
  }

  function aplicarCor() {
    if (faixa && cores[atual]) faixa.style.setProperty("--banner-cor", cores[atual]);
  }

  /** Imagem do banner para o tema atual: a versão "-escuro" no modo escuro, se existir. */
  function imagemDoTema(b) {
    return Recopa.temaEscuro() && b.img_escuro ? b.img_escuro : b.img;
  }

  /** Versão para celular (formato 2:1) no tema atual, se existir. */
  function imagemCelular(b) {
    return Recopa.temaEscuro() && b.img_escuro_celular ? b.img_escuro_celular : b.img_celular;
  }

  /* No celular só usa o formato 2:1 se TODOS os banners tiverem essa versão;
     senão mantém o formato largo para não cortar as laterais de nenhum. */
  var CELULAR = "(max-width: 680px)";

  function prepararCores(banners) {
    var escuro = Recopa.temaEscuro();
    cores = banners.map(function (b) {
      return corValida(escuro ? b.cor_escuro : b.cor);
    });
    banners.forEach(function (b, i) {
      if (cores[i]) return;
      lerCorDasBordas(Recopa.caminho(imagemDoTema(b)), function (cor) {
        if (cor) cores[i] = cor;
        if (i === atual) aplicarCor();
      });
    });
    aplicarCor();
  }

  /** Troca as imagens e a cor da faixa quando o visitante muda o tema. */
  function trocarTema() {
    if (!bannersAtuais) return;
    trilho.querySelectorAll(".carrossel-slide").forEach(function (slide, i) {
      if (slide.classList.contains("carrossel-inicial")) return; /* o CSS troca as duas versões */
      var b = bannersAtuais[i];
      var img = slide.querySelector("img");
      var fonte = slide.querySelector("source");
      if (fonte) fonte.srcset = Recopa.caminho(imagemCelular(b));
      img.src = Recopa.caminho(imagemDoTema(b));
      img.classList.toggle("sem-versao-escura", !b.img_escuro);
    });
    prepararCores(bannersAtuais);
  }

  /** Só aceita links http(s), tel:, mailto: ou do próprio site (bloqueia "javascript:" e afins). */
  function linkSeguro(link) {
    link = String(link || "").trim();
    return /^(https?:\/\/|tel:|mailto:|#|\/|\.\/|[\w-]+\/|[\w-]+\.html)/i.test(link) ? link : "";
  }

  /** Links "whatsapp:loja1" (vindos do Drive) viram link real do WhatsApp. */
  function resolverLink(link, contatos) {
    var m = /^whatsapp:(.+)$/.exec(link || "");
    if (!m) return linkSeguro(link);
    var numero = contatos["whatsapp_" + m[1]];
    return numero ? Recopa.linkWhatsApp(numero) : "";
  }

  function montar(banners, contatos) {
    bannersAtuais = banners;
    total = banners.length;
    var todosComCelular = banners.every(function (b) {
      return b.img_celular;
    });
    raiz.classList.toggle("tem-celular", todosComCelular);
    raiz.classList.add("montado");
    /* o 1º banner já vem escrito no HTML (aparece antes do JS): se for o mesmo,
       é reaproveitado, para a tela não trocar a imagem à toa */
    var inicial = trilho.querySelector(".carrossel-inicial");
    var raizBanner = document.documentElement.getAttribute("data-banner");
    var reaproveitar = inicial && raizBanner && todosComCelular && !banners[0].link && banners[0].img === raizBanner + ".webp";
    if (inicial && !reaproveitar) inicial.remove();

    var html = banners
      .map(function (b, i) {
        var link = resolverLink(b.link, contatos);
        var externo = /^https?:/i.test(link) && link.indexOf(location.host) < 0;
        var img =
          "<picture>" +
          (todosComCelular
            ? '<source media="' + CELULAR + '" srcset="' + Recopa.esc(Recopa.caminho(imagemCelular(b))) + '" width="800" height="400">'
            : "") +
          '<img src="' +
          Recopa.esc(Recopa.caminho(imagemDoTema(b))) +
          '" alt="' +
          Recopa.esc(b.alt) +
          '" width="1600" height="400"' +
          (b.img_escuro ? "" : ' class="sem-versao-escura"') +
          (i ? ' loading="lazy"' : ' fetchpriority="high"') +
          ' draggable="false"></picture>';
        var conteudo = link
          ? '<a href="' + Recopa.esc(link) + '"' + (externo ? ' target="_blank" rel="noopener noreferrer"' : "") + ">" + img + "</a>"
          : img;
        return (
          '<div class="carrossel-slide" role="group" aria-roledescription="banner" aria-label="' +
          (i + 1) +
          " de " +
          total +
          '">' +
          conteudo +
          "</div>"
        );
      })
      .join("");
    if (reaproveitar) {
      inicial.setAttribute("role", "group");
      inicial.setAttribute("aria-roledescription", "banner");
      inicial.setAttribute("aria-label", "1 de " + total);
      Array.prototype.forEach.call(inicial.querySelectorAll("img"), function (img) {
        img.setAttribute("draggable", "false"); /* "loading=lazy" fica: a versão do outro tema não é baixada */
      });
      var temporario = document.createElement("div");
      temporario.innerHTML = html;
      temporario.removeChild(temporario.firstChild);
      while (temporario.firstChild) trilho.appendChild(temporario.firstChild);
    } else {
      trilho.innerHTML = html;
    }

    pontos.innerHTML = banners
      .map(function (_, i) {
        return '<button type="button" aria-label="Ir para o banner ' + (i + 1) + '"></button>';
      })
      .join("");

    raiz.classList.toggle("is-unico", total < 2);
    prepararCores(banners);
    irPara(0, true);
    tocar();
  }

  function irPara(indice, semAnimacao) {
    if (!total) return;
    atual = (indice + total) % total;
    trilho.style.transition = semAnimacao || reduzirMovimento ? "none" : "";
    trilho.style.transform = "translateX(" + -100 * atual + "%)";
    Array.prototype.forEach.call(pontos.children, function (botao, i) {
      botao.setAttribute("aria-current", i === atual ? "true" : "false");
    });
    aplicarCor();
    Array.prototype.forEach.call(trilho.children, function (slide, i) {
      slide.setAttribute("aria-hidden", i === atual ? "false" : "true");
      var link = slide.querySelector("a");
      if (link) link.tabIndex = i === atual ? 0 : -1;
    });
  }

  function tocar() {
    parar();
    if (total > 1 && !reduzirMovimento) {
      timer = setInterval(function () {
        irPara(atual + 1);
      }, tempo);
    }
  }

  function parar() {
    if (timer) clearInterval(timer);
    timer = null;
  }

  /* --- controles --- */
  raiz.querySelector(".carrossel-anterior").addEventListener("click", function () {
    irPara(atual - 1);
    tocar();
  });
  raiz.querySelector(".carrossel-proximo").addEventListener("click", function () {
    irPara(atual + 1);
    tocar();
  });
  pontos.addEventListener("click", function (e) {
    var botao = e.target.closest("button");
    if (!botao) return;
    irPara(Array.prototype.indexOf.call(pontos.children, botao));
    tocar();
  });
  raiz.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") irPara(atual - 1);
    else if (e.key === "ArrowRight") irPara(atual + 1);
    else return;
    tocar();
  });

  /* --- pausas --- */
  raiz.addEventListener("mouseenter", parar);
  raiz.addEventListener("mouseleave", tocar);
  raiz.addEventListener("focusin", parar);
  raiz.addEventListener("focusout", tocar);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) parar();
    else tocar();
  });

  /* --- arrastar com o dedo --- */
  var inicioX = null;
  var arrastou = false;
  trilho.addEventListener(
    "touchstart",
    function (e) {
      inicioX = e.touches[0].clientX;
      arrastou = false;
      parar();
    },
    { passive: true },
  );
  trilho.addEventListener(
    "touchmove",
    function (e) {
      if (inicioX !== null && Math.abs(e.touches[0].clientX - inicioX) > 10) arrastou = true;
    },
    { passive: true },
  );
  trilho.addEventListener("touchend", function (e) {
    if (inicioX === null) return;
    var distancia = e.changedTouches[0].clientX - inicioX;
    inicioX = null;
    if (Math.abs(distancia) > 40) irPara(atual + (distancia < 0 ? 1 : -1));
    tocar();
  });
  /* evita abrir o link do banner quando a pessoa só estava arrastando */
  trilho.addEventListener(
    "click",
    function (e) {
      if (arrastou) {
        e.preventDefault();
        arrastou = false;
      }
    },
    true,
  );

  Recopa.dados.then(function (d) {
    montar(d.banners, d.contatos);
  });
})();
