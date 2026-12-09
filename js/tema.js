/**
 * Recopa – escolhe o tema (claro/escuro) antes da página aparecer.
 *
 * Ordem: escolha salva pelo visitante (botão sol/lua) → modo do aparelho.
 * Carregado sem "defer" no <head> para não piscar branco no modo escuro.
 * O botão em si é ligado em js/site.js.
 */
(function () {
  "use strict";
  var tema = null;
  try {
    tema = localStorage.getItem("recopa:tema");
  } catch {
    /* navegação privada sem armazenamento */
  }
  if (tema !== "claro" && tema !== "escuro") {
    tema = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "escuro" : "claro";
  }
  document.documentElement.setAttribute("data-tema", tema);
})();
