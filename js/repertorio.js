/* =========================================================
   Nexo WebStudio — Renderização e filtro do Repertório
   Usa textContent (nunca innerHTML) para evitar injeção de HTML.
   ========================================================= */
(function () {
  "use strict";

  var list = window.PROJETOS || [];
  var grid = document.getElementById("projects");
  var filters = document.getElementById("filters");
  var empty = document.getElementById("empty");
  var counter = document.getElementById("count");
  if (!grid || !filters) return;

  var current = "Todos";

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function safeUrl(u) {
    try {
      var p = new URL(u, window.location.href);
      return p.protocol === "https:" || p.protocol === "http:" ? p.href : null;
    } catch (e) { return null; }
  }

  function card(p) {
    var art = el("article", "card project");
    var thumb = el("div", "thumb");
    if (p.imagem) {
      var img = document.createElement("img");
      img.src = p.imagem;
      img.alt = "Captura de tela do site " + p.titulo;
      img.loading = "lazy";
      img.width = 800; img.height = 500;
      thumb.appendChild(img);
    } else {
      var ph = el("div", "placeholder");
      ph.appendChild(el("strong", null, "Captura em breve"));
      ph.appendChild(el("span", null, "Espaço reservado"));
      thumb.appendChild(ph);
    }
    var body = el("div", "body");
    body.appendChild(el("span", "tag", p.categoria));
    body.appendChild(el("h3", null, p.titulo));
    body.appendChild(el("p", null, p.descricao));

    var publicado = String(p.status).toLowerCase() === "publicado";
    var href = publicado && p.url ? safeUrl(p.url) : null;
    if (href) {
  var a = el("a", "btn btn--primary", "Ver site ↗");
      a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
      body.appendChild(a);
    } else {
      body.appendChild(el("span", "soon", "Em breve"));
    }
    art.appendChild(thumb); art.appendChild(body);
    return art;
  }

  function render() {
    grid.textContent = "";
    var shown = list.filter(function (p) { return current === "Todos" || p.categoria === current; });
    shown.forEach(function (p) { grid.appendChild(card(p)); });
    empty.hidden = shown.length > 0;
    if (counter) counter.textContent = shown.length + (shown.length === 1 ? " projeto" : " projetos");
  }

  function buildFilters() {
    var cats = ["Todos"];
    list.forEach(function (p) { if (cats.indexOf(p.categoria) === -1) cats.push(p.categoria); });
    cats.forEach(function (c) {
      var b = el("button", "filter-btn", c);
      b.type = "button";
      b.setAttribute("aria-pressed", c === current ? "true" : "false");
      b.addEventListener("click", function () {
        current = c;
        filters.querySelectorAll(".filter-btn").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
        render();
      });
      filters.appendChild(b);
    });
  }

  buildFilters();
  render();
})();
