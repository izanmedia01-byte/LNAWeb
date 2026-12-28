/* ==========================================================================
   LNA SPACE · Interacción
   Menú · progreso orbital · aparición al scroll · contadores · cristal reactivo
   simulador · línea temporal · galería · formulario
   ========================================================================== */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var t = window.LNA.t;
  var quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var alCambiarIdioma = function (f) { document.addEventListener("lna:idioma", f); };
  function numero(n, dec) {
    var l = window.LNA.idioma() === "en" ? "en-GB" : "es-ES";
    return n.toLocaleString(l, { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 });
  }

  /* ---------- Menú móvil ---------- */
  var burger = $(".burger"), enlaces = $(".nav__links");
  function menu(abrir) {
    enlaces.classList.toggle("is-open", abrir);
    burger.setAttribute("aria-expanded", String(abrir));
  }
  if (burger) {
    burger.addEventListener("click", function () { menu(burger.getAttribute("aria-expanded") !== "true"); });
    document.addEventListener("click", function (e) { if (!e.target.closest(".nav")) menu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && enlaces.classList.contains("is-open")) { menu(false); burger.focus(); }
    });
  }

  /* ---------- Progreso de lectura orbital ---------- */
  var nav = $(".nav"), vuelta = $(".lap"), arco = $(".lap .arc"), sat = $(".lap .sat");
  function progreso() {
    var max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    if (nav) nav.classList.toggle("is-scrolled", scrollY > 40);
    if (!vuelta) return;
    vuelta.hidden = max < 200;
    arco.style.strokeDashoffset = 100 - p * 100;
    var a = p * Math.PI * 2 - Math.PI / 2;
    sat.setAttribute("cx", 27 + Math.cos(a) * 21); sat.setAttribute("cy", 27 + Math.sin(a) * 21);
    vuelta.classList.toggle("is-night", p > 0.62);
  }
  addEventListener("scroll", progreso, { passive: true });
  addEventListener("resize", progreso);
  progreso();
  if (vuelta) vuelta.addEventListener("click", function () { scrollTo({ top: 0, behavior: quieto ? "auto" : "smooth" }); });

  /* ---------- Aparición al hacer scroll y contadores ---------- */
  function contar(el) {
    var fin = +el.dataset.count, ini = performance.now(), dura = 1900;
    if (quieto) return;
    (function paso(ahora) {
      var k = Math.min(1, Math.max(0, (ahora - ini) / dura));
      el.textContent = numero(Math.round(fin * (1 - Math.pow(1 - k, 4))));
      if (k < 1) requestAnimationFrame(paso);
    })(ini);
  }
  var visto = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      visto.unobserve(e.target);
      e.target.classList.add("is-in");
      $$("[data-count]", e.target).forEach(contar);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$("[data-reveal]").forEach(function (el) { visto.observe(el); });

  /* ---------- Liquid Glass: el brillo sigue al cursor ---------- */
  if (matchMedia("(hover: hover)").matches) {
    var cristales = $$(".glass"), px = 0, py = 0, cola = false;
    addEventListener("pointermove", function (e) {
      px = e.clientX; py = e.clientY;
      if (cola) return;
      cola = true;
      requestAnimationFrame(function () {
        cola = false;
        var cajas = cristales.map(function (g) { return g.getBoundingClientRect(); });
        cristales.forEach(function (g, i) {
          var r = cajas[i], lejos = r.bottom < -200 || r.top > innerHeight + 200 || !r.width;
          if (lejos) return;
          var cerca = px > r.left - 160 && px < r.right + 160 && py > r.top - 160 && py < r.bottom + 160;
          if (cerca) {
            g.style.setProperty("--mx", (px - r.left).toFixed(0) + "px");
            g.style.setProperty("--my", (py - r.top).toFixed(0) + "px");
          }
          g.style.setProperty("--glow", cerca ? 1 : 0);
        });
      });
    }, { passive: true });
  }

  /* ---------- Punto de la Tierra con el Sol en vertical (cálculo real por hora UTC) ---------- */
  var solEl = $("#subsolar");
  if (solEl) {
    var pintarSol = function () {
      var d = new Date(), rad = Math.PI / 180;
      var n = d.getTime() / 864e5 + 2440587.5 - 2451545;
      var L = (280.46 + 0.9856474 * n) % 360, g = (357.528 + 0.9856003 * n) * rad;
      var lam = (L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * rad, eps = 23.439 * rad;
      var dec = Math.asin(Math.sin(eps) * Math.sin(lam)) / rad;
      var ra = Math.atan2(Math.cos(eps) * Math.sin(lam), Math.cos(lam)) / rad;
      var gmst = (280.46062 + 360.98564737 * n) % 360;
      var lon = ((ra - gmst) % 360 + 540) % 360 - 180;
      var oeste = window.LNA.idioma() === "en" ? "W" : "O";
      solEl.textContent = numero(Math.abs(dec), 2) + "° " + (dec >= 0 ? "N" : "S") + "  " + numero(Math.abs(lon), 2) + "° " + (lon >= 0 ? "E" : oeste);
    };
    pintarSol(); setInterval(pintarSol, 5000); alCambiarIdioma(pintarSol);
  }

  /* ---------- Simulador: una placa de aluminio dando vueltas a la Tierra ---------- */
  var sim = $("#sim");
  if (sim) (function () {
    var PERIODO = 94.6, SOMBRA = 0.378, N = 360;                 // min, fracción en sombra, pasos por órbita (500 km)
    var acabados = { black: [0.95, 0.87], white: [0.2, 0.9], alu: [0.15, 0.05] }; // absorción solar, emisividad
    var enSombra = function (f) { return Math.abs(f - 0.5) < SOMBRA / 2; };
    function curva(a, e) {
      var C = 2700 * 900 * 0.002, dt = PERIODO * 60 / N / 20, T = 280, r = [];
      for (var v = 0; v < 14; v++) for (var i = 0; i < N; i++) {
        for (var s = 0; s < 20; s++) {
          var q = (enSombra(i / N) ? 0 : a * 1361) + e * 118 - 2 * e * 5.67e-8 * Math.pow(T, 4);
          T += q * dt / C;
        }
        r[i] = T - 273.15;
      }
      return r;
    }
    var datos = {}; Object.keys(acabados).forEach(function (k) { datos[k] = curva.apply(null, acabados[k]); });
    var LO = -110, HI = 110, X0 = 52, X1 = 632, Y0 = 82, Y1 = 262;
    var x = function (f) { return X0 + f * (X1 - X0); }, y = function (T) { return Y1 - (T - LO) / (HI - LO) * (Y1 - Y0); };
    var linea = $("#sim-line"), pt = $("#sim-pt"), cab = $("#sim-head"), satS = $("#sim-sat"), rango = $("#sim-range");
    var actual = "black", fase = 0.12, auto = !quieto, visible = false, previo = 0;

    function dibujarCurva() {
      linea.setAttribute("d", datos[actual].map(function (T, i) { return (i ? "L" : "M") + x(i / (N - 1)).toFixed(1) + " " + y(T).toFixed(1); }).join(""));
    }
    function pintar() {
      var i = Math.min(N - 1, Math.floor(fase * N)), T = datos[actual][i], osc = enSombra(fase), a = Math.PI + fase * Math.PI * 2;
      var cx = 200 + Math.cos(a) * 148, cy = 160 + Math.sin(a) * 148;
      satS.setAttribute("transform", "translate(" + cx.toFixed(1) + " " + cy.toFixed(1) + ")");
      satS.classList.toggle("is-dark", osc);
      satS.style.color = osc ? "var(--cold)" : "var(--sun)";
      cab.setAttribute("x1", x(fase)); cab.setAttribute("x2", x(fase));
      pt.setAttribute("cx", x(fase)); pt.setAttribute("cy", y(T));
      $("#sim-temp").textContent = numero(Math.round(T)).replace("-", "−") + " °C";
      $("#sim-light").textContent = numero(osc ? 0 : 1361) + " W/m²";
      $("#sim-state").textContent = t("sim.minute") + " " + Math.floor(fase * PERIODO) + " · " + t(osc ? "sim.night" : "sim.day");
      rango.value = Math.round(fase * 1000);
      rango.setAttribute("aria-valuetext", $("#sim-state").textContent + ", " + $("#sim-temp").textContent);
    }
    $$("[data-mat]", sim).forEach(function (b) {
      b.addEventListener("click", function () {
        actual = b.dataset.mat;
        $$("[data-mat]", sim).forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        dibujarCurva(); pintar();
      });
    });
    rango.addEventListener("input", function () { auto = false; fase = Math.min(0.9999, rango.value / 1000); pintar(); });
    var orb = $("#sim-orbit"), arrastra = false;
    function mover(e) {
      var r = orb.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width * 400 - 200, dy = (e.clientY - r.top) / r.height * 320 - 160;
      fase = ((Math.atan2(dy, dx) - Math.PI) / (Math.PI * 2) + 2) % 1; pintar();
    }
    orb.addEventListener("pointerdown", function (e) { arrastra = true; auto = false; orb.setPointerCapture(e.pointerId); mover(e); });
    orb.addEventListener("pointermove", function (e) { if (arrastra) mover(e); });
    ["pointerup", "pointercancel"].forEach(function (n) { orb.addEventListener(n, function () { arrastra = false; }); });
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (visible && auto) { previo = performance.now(); requestAnimationFrame(paso); }
    }).observe(sim);
    function paso(ahora) {
      if (!visible || !auto) return;
      fase = (fase + Math.min(60, ahora - previo) / 26000) % 1; previo = ahora; pintar();
      requestAnimationFrame(paso);
    }
    alCambiarIdioma(pintar);
    dibujarCurva(); pintar();
  })();

  /* ---------- Línea temporal ---------- */
  var riel = $(".tl__rail");
  if (riel) (function () {
    var tabs = $$("[role=tab]", riel), paneles = $$(".tl__panel");
    function ir(i, foco) {
      tabs.forEach(function (b, j) { b.setAttribute("aria-selected", String(i === j)); b.tabIndex = i === j ? 0 : -1; });
      paneles.forEach(function (p, j) { p.classList.toggle("is-on", i === j); });
      riel.scrollLeft = tabs[i].offsetLeft - riel.clientWidth / 2 + tabs[i].offsetWidth / 2;
      if (foco) tabs[i].focus({ preventScroll: true });
    }
    tabs.forEach(function (b, i) {
      b.addEventListener("click", function () { ir(i); });
      b.addEventListener("keydown", function (e) {
        var n = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); ir((n + tabs.length) % tabs.length, true);
      });
    });
    ir(tabs.findIndex(function (b) { return b.getAttribute("aria-selected") === "true"; }));
  })();

  /* ---------- Galería: filtros y visor ---------- */
  var filtros = $$("[data-filter]");
  if (filtros.length) (function () {
    var fotos = $$(".shot");
    filtros.forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.dataset.filter;
        filtros.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        fotos.forEach(function (s) { s.classList.add("is-out"); });
        setTimeout(function () {
          fotos.forEach(function (s) { s.hidden = f !== "all" && s.dataset.cat.split(" ").indexOf(f) < 0; });
          requestAnimationFrame(function () { requestAnimationFrame(function () { fotos.forEach(function (s) { s.classList.remove("is-out"); }); }); });
        }, quieto ? 0 : 260);
      });
    });
    /* Las fotos reales se pueden ampliar; los huecos vacíos, no. */
    var visor = $(".viewer");
    fotos.forEach(function (s) {
      var img = $(".slot > img", s);
      if (!img || !visor || !visor.showModal) return;
      var b = document.createElement("button");
      b.type = "button"; b.className = "zoom";
      var titulo = function () { b.setAttribute("aria-label", t("gal.zoom") + ": " + $("figcaption .h2", s).textContent); };
      titulo(); alCambiarIdioma(titulo);
      s.appendChild(b);
      b.addEventListener("click", function () {
        $("img", visor).src = img.currentSrc || img.src; $("img", visor).alt = img.alt;
        $("p", visor).textContent = $("figcaption .h2", s).textContent;
        visor.showModal();
      });
    });
    if (visor) visor.addEventListener("click", function (e) { if (e.target === visor || e.target.closest("button")) visor.close(); });
  })();

  /* ---------- Contacto ---------- */
  var copiar = $("#copy-mail");
  if (copiar) {
    var rotulo = $("span", copiar);
    copiar.addEventListener("click", function () {
      navigator.clipboard.writeText(copiar.dataset.mail).then(function () {
        rotulo.textContent = t("con.copied");
        setTimeout(function () { rotulo.textContent = t("con.copy"); }, 2200);
      }).catch(function () { location.href = "mailto:" + copiar.dataset.mail; });
    });
  }

  var form = $("#form");
  if (form) (function () {
    var estado = $(".status", form), enviar = $("button[type=submit]", form), rotulo = $("span", enviar);
    var tema = new URLSearchParams(location.search).get("tema"), radio = tema && $$("[name=tema]", form).filter(function (r) { return r.id === "tema-" + tema; })[0];
    if (radio) radio.checked = true;

    var campos = [["nombre", "form.e.name"], ["email", "form.e.mail"], ["mensaje", "form.e.msg"]].map(function (c) {
      return { el: form.elements[c[0]], err: $("#e-" + c[0]), clave: c[1] };
    });
    function validar(c) {
      var mal = !c.el.value.trim() || !c.el.checkValidity();
      c.el.setAttribute("aria-invalid", String(mal)); c.err.hidden = !mal;
      c.err.textContent = mal ? t(c.clave) : "";
      return !mal;
    }
    campos.forEach(function (c) {
      c.el.addEventListener("input", function () { if (c.el.getAttribute("aria-invalid") === "true") validar(c); });
    });
    alCambiarIdioma(function () { campos.forEach(function (c) { if (!c.err.hidden) c.err.textContent = t(c.clave); }); estado.textContent = ""; });
    function decir(clave, mal) { estado.textContent = t(clave); estado.classList.toggle("is-bad", !!mal); }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var malos = campos.filter(function (c) { return !validar(c); });
      if (malos.length) return malos[0].el.focus();
      if (form.elements._gotcha.value) return;
      var temaEl = $("[name=tema]:checked", form), asunto = "[LNA Space] " + t(temaEl.dataset.key) + " · " + form.elements.nombre.value.trim();
      var url = form.dataset.endpoint;

      if (!url) { // Sin servicio configurado: se abre la aplicación de correo
        var org = form.elements.organizacion.value.trim();
        var cuerpo = form.elements.mensaje.value.trim() + "\n\n" + form.elements.nombre.value.trim() + (org ? "\n" + org : "") + "\n" + form.elements.email.value.trim();
        location.href = "mailto:" + form.dataset.mail + "?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo);
        return decir("form.mailto");
      }
      var datos = new FormData(form); datos.append("_subject", asunto);
      enviar.disabled = true; rotulo.textContent = t("form.sending");
      fetch(url, { method: "POST", body: datos, headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw 0; form.reset(); decir("form.ok"); })
        .catch(function () { decir("form.fail", true); })
        .then(function () { enviar.disabled = false; rotulo.textContent = t("form.send"); });
    });
  })();
})();
