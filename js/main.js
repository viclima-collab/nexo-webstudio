/* =========================================================
   Nexo WebStudio — JavaScript principal
   Módulos: config · menu · reveal · rede animada (canvas) · formulário
   Sem dependências externas.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Configuração (edite aqui) ---------- */
  var CONFIG = {
    // DDI 55 + DDD 19 + número. Somente dígitos.
    whatsapp: "5519989216666"
  };

  document.documentElement.classList.remove("no-js");

  function waLink(text) {
    return "https://wa.me/" + CONFIG.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  /* ---------- Links de WhatsApp (data-wa="mensagem opcional") ---------- */
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.setAttribute("href", waLink(el.getAttribute("data-wa")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("menu");
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    };
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* ---------- Reveal ao rolar ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Rede de nós animada (hero) ---------- */
  var canvas = document.getElementById("net");
  var ctx = canvas && canvas.getContext ? canvas.getContext("2d") : null;
  if (ctx) {
    var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    var nodes = [], w = 0, h = 0, dpr = 1, running = false, raf = 0;
    var pointer = { x: -999, y: -999 };

    var resize = function () {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.max(18, Math.min(60, Math.round((w * h) / 18000)));
      nodes = [];
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 1
        });
      }
      draw();
    };

    var draw = function () {
      ctx.clearRect(0, 0, w, h);
      var max = Math.min(150, w / 5);
      for (var i = 0; i < nodes.length; i++) {
        var a = nodes[i];
        for (var j = i + 1; j < nodes.length; j++) {
          var b = nodes[j];
          var dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx * dx + dy * dy);
          if (d < max) {
            ctx.strokeStyle = "rgba(34,227,208," + (0.22 * (1 - d / max)).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        var px = a.x - pointer.x, py = a.y - pointer.y;
        if (px * px + py * py < 160 * 160) {
          ctx.strokeStyle = "rgba(124,92,255,.35)";
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
        }
        ctx.fillStyle = "rgba(234,240,255,.8)";
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      }
    };

    var step = function () {
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    var start = function () { if (!running && !reduce) { running = true; raf = requestAnimationFrame(step); } };
    var stop = function () { running = false; cancelAnimationFrame(raf); };

    resize();
    window.addEventListener("resize", resize);
    canvas.parentElement.addEventListener("pointermove", function (e) {
      var r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left; pointer.y = e.clientY - r.top;
    });
    canvas.parentElement.addEventListener("pointerleave", function () { pointer.x = pointer.y = -999; });

    // Só anima quando visível (economiza bateria/CPU)
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en) { en[0].isIntersecting ? start() : stop(); }).observe(canvas);
    } else { start(); }
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  }

  /* ---------- Formulário → WhatsApp ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    var fields = {
      nome: { el: form.elements["nome"], test: function (v) { return v.length >= 2 && v.length <= 80; }, msg: "Informe seu nome (mínimo 2 letras)." },
      segmento: { el: form.elements["segmento"], test: function (v) { return v !== ""; }, msg: "Escolha o segmento da sua empresa." },
      mensagem: { el: form.elements["mensagem"], test: function (v) { return v.length >= 10 && v.length <= 600; }, msg: "Conte um pouco do que precisa (10 a 600 caracteres)." }
    };

    var setError = function (key, message) {
      var f = fields[key];
      var out = document.getElementById("err-" + key);
      f.el.setAttribute("aria-invalid", message ? "true" : "false");
      if (out) out.textContent = message || "";
    };

    Object.keys(fields).forEach(function (key) {
      fields[key].el.addEventListener("blur", function () {
        setError(key, fields[key].test(fields[key].el.value.trim()) ? "" : fields[key].msg);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, firstBad = null;
      Object.keys(fields).forEach(function (key) {
        var valid = fields[key].test(fields[key].el.value.trim());
        setError(key, valid ? "" : fields[key].msg);
        if (!valid) { ok = false; if (!firstBad) firstBad = fields[key].el; }
      });
      if (!ok) { firstBad.focus(); return; }

      var empresa = form.elements["empresa"].value.trim().slice(0, 80);
      var text = "Olá, Nexo WebStudio! Meu nome é " + fields.nome.el.value.trim() +
        (empresa ? " (empresa: " + empresa + ")" : "") +
        ". Segmento: " + fields.segmento.el.value + ".\n\n" + fields.mensagem.el.value.trim();

      var win = window.open(waLink(text), "_blank", "noopener");
      if (!win) window.location.href = waLink(text); // pop-up bloqueado
      var status = document.getElementById("form-status");
      if (status) status.textContent = "Abrindo o WhatsApp com sua mensagem pronta…";
    });
  }
})();
