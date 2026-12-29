/* ==========================================================================
   LNA SPACE · Interacción
   Navegación de cristal líquido · progreso orbital · flechas y aparición al scroll
   contadores · cristal reactivo · simulador · línea temporal · galería
   perfiles del equipo · formulario
   ========================================================================== */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return [].slice.call((c || document).querySelectorAll(s)); };
  var t = window.LNA.t;
  var quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var alCambiarIdioma = function (f) { document.addEventListener("lna:idioma", f); };
  function numero(n, dec) {
    return n.toLocaleString(window.LNA.region(), { useGrouping: false, minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 });
  }

  /* La animación de entrada solo sale si aún no se ha visitado ninguna página */
  try { sessionStorage.setItem("lna-visita", "1"); } catch (e) { /* modo privado */ }

  /* ---------- Refracción: mapa de desplazamiento con forma de cápsula (Chrome y Edge) ---------- */
  var refracta = /Chrome\//.test(navigator.userAgent) && !!window.CSS && CSS.supports("backdrop-filter", "url(#a) blur(1px)");
  var SVG = "http://www.w3.org/2000/svg", defs;
  function crearLente(id) {
    if (!defs) {
      defs = document.createElementNS(SVG, "svg");
      defs.setAttribute("width", 0); defs.setAttribute("height", 0); defs.setAttribute("aria-hidden", "true");
      defs.style.cssText = "position:absolute;pointer-events:none";
      document.body.appendChild(defs);
    }
    var f = document.createElementNS(SVG, "filter"), im = document.createElementNS(SVG, "feImage"), d = document.createElementNS(SVG, "feDisplacementMap");
    f.id = id; f.setAttribute("color-interpolation-filters", "sRGB");
    [["x", 0], ["y", 0], ["width", "100%"], ["height", "100%"]].forEach(function (a) { f.setAttribute(a[0], a[1]); });
    im.setAttribute("result", "mapa"); im.setAttribute("preserveAspectRatio", "none"); im.setAttribute("x", 0); im.setAttribute("y", 0);
    d.setAttribute("in", "SourceGraphic"); d.setAttribute("in2", "mapa"); d.setAttribute("xChannelSelector", "R"); d.setAttribute("yChannelSelector", "G");
    f.appendChild(im); f.appendChild(d); defs.appendChild(f);
    var hecho = "";
    return {
      ancho: function (w) { im.setAttribute("width", w); },
      medir: function (w, h, bisel, fuerza) {
        w = Math.round(w); h = Math.round(h);
        if (!w || !h || hecho === w + "x" + h) return;
        hecho = w + "x" + h;
        var c = document.createElement("canvas"); c.width = w; c.height = h;
        var x = c.getContext("2d"), dat = x.createImageData(w, h), r = h / 2;
        for (var j = 0; j < h; j++) for (var i = 0; i < w; i++) {
          var cx = Math.min(Math.max(i + 0.5, r), w - r), dx = i + 0.5 - cx, dy = j + 0.5 - r, l = Math.hypot(dx, dy) || 1;
          var m = Math.pow(Math.min(1, Math.max(0, 1 - (r - l) / bisel)), 2), k = (j * w + i) * 4;
          dat.data[k] = 128 - dx / l * m * 127; dat.data[k + 1] = 128 - dy / l * m * 127; dat.data[k + 2] = 128; dat.data[k + 3] = 255;
        }
        x.putImageData(dat, 0, 0);
        im.setAttribute("href", c.toDataURL()); im.setAttribute("width", w); im.setAttribute("height", h);
        d.setAttribute("scale", fuerza);
      }
    };
  }

  /* ---------- Navegación: la lente se desliza y se estira entre enlaces ---------- */
  var barra = $(".nav__bar"), hoja = $(".sheet"), botonMenu = $(".nav__cur"), lang = $(".lang"), panel = $(".sheet--lang");
  if (barra) (function () {
    var lBarra = refracta && crearLente("lente-barra"), lMovil = refracta && crearLente("lente-movil");
    if (refracta) document.documentElement.classList.add("refracta");
    var grupo, lente, casa, meta, izq = 0, der = 0, vi = 0, vd = 0, moviendo = false, antes = 0;

    function caja(el) { return { a: el.offsetLeft, b: el.offsetLeft + el.offsetWidth }; }
    function preparar() {
      grupo = $$(".nav__links", barra).filter(function (g) { return g.offsetParent; })[0];
      if (lBarra) lBarra.medir(barra.offsetWidth, barra.offsetHeight, 32, 30);
      if (!grupo) { lente = meta = null; return; } // en móvil no hay lente: solo página actual e idioma
      lente = $(".lens", grupo);
      casa = $("[aria-current]", grupo) || null;
      if (!casa) { lente.classList.remove("is-on"); return; }
      meta = casa; var c = caja(casa); izq = c.a; der = c.b; vi = vd = 0; pintar();
      if (lMovil) lMovil.medir(der - izq, lente.offsetHeight, 20, 12);
      lente.classList.add("is-on");
    }
    function pintar() {
      lente.classList.toggle("is-moving", moviendo);
      lente.style.transform = "translateX(" + izq.toFixed(2) + "px)"; lente.style.width = Math.max(20, der - izq).toFixed(2) + "px";
      if (lMovil) lMovil.ancho(Math.max(20, der - izq));
    }
    function paso(ahora) {
      if (!lente || !meta) { moviendo = false; return; }
      var dt = Math.min(0.032, (ahora - antes) / 1000) || 0.016; antes = ahora;
      var c = caja(meta), dcha = c.a > izq; // el borde que va delante tira más: así se estira
      for (var i = 0; i < 2; i++) {
        var h = dt / 2, ka = dcha ? 210 : 460, kb = dcha ? 460 : 210;
        vi += ((c.a - izq) * ka - vi * 2 * Math.sqrt(ka) * 0.8) * h; izq += vi * h;
        vd += ((c.b - der) * kb - vd * 2 * Math.sqrt(kb) * 0.8) * h; der += vd * h;
      }
      if (Math.abs(vi) + Math.abs(vd) + Math.abs(c.a - izq) + Math.abs(c.b - der) < 0.4) { izq = c.a; der = c.b; vi = vd = 0; moviendo = false; if (lMovil) lMovil.medir(der - izq, lente.offsetHeight, 20, 12); }
      pintar();
      if (moviendo) requestAnimationFrame(paso);
    }
    function ir(el) {
      if (!el || !lente || !grupo.contains(el)) return;
      if (!casa && !lente.classList.contains("is-on")) { var c = caja(el); izq = c.a; der = c.b; lente.classList.add("is-on"); }
      meta = el;
      if (quieto) { var d = caja(el); izq = d.a; der = d.b; return pintar(); }
      if (!moviendo) { moviendo = true; antes = performance.now(); requestAnimationFrame(paso); }
    }
    function volver() { if (casa) ir(casa); else if (lente) lente.classList.remove("is-on"); }

    $$(".nav__links a", barra).forEach(function (a) {
      a.addEventListener("pointerenter", function (e) { if (e.pointerType !== "touch") ir(a); });
      a.addEventListener("pointerdown", function () { ir(a); });
      a.addEventListener("focus", function () { if (a.matches(":focus-visible")) ir(a); });
      a.addEventListener("blur", volver);
    });
    $$(".nav__links", barra).forEach(function (g) { g.addEventListener("pointerleave", volver); g.addEventListener("pointercancel", volver); });

    /* Al hacer scroll gira el brillo del borde y la lente se desplaza un poco */
    var yPrev = scrollY;
    addEventListener("scroll", function () {
      var v = Math.max(-60, Math.min(60, scrollY - yPrev)); yPrev = scrollY;
      barra.style.setProperty("--ang", (scrollY * 0.12 % 360).toFixed(1) + "deg");
      if (quieto || !lente || !meta || matchMedia("(hover: none)").matches && moviendo) return;
      vi += v * 3; vd += v * 5;
      if (!moviendo) { moviendo = true; antes = performance.now(); requestAnimationFrame(paso); }
    }, { passive: true });

    /* Móvil: pulsar la página actual despliega el menú completo */
    function menu(abrir) {
      hoja.classList.toggle("is-open", abrir); botonMenu.setAttribute("aria-expanded", String(abrir));
      if (abrir) idiomas(false);
    }
    /* Desplegable de idiomas, igual en ordenador y en móvil */
    function idiomas(abrir) {
      panel.classList.toggle("is-open", abrir); lang.setAttribute("aria-expanded", String(abrir));
      if (abrir) menu(false);
    }
    botonMenu.addEventListener("click", function () { menu(botonMenu.getAttribute("aria-expanded") !== "true"); });
    lang.addEventListener("click", function () { idiomas(lang.getAttribute("aria-expanded") !== "true"); });
    panel.addEventListener("click", function (e) { if (e.target.closest("[data-lang]")) { idiomas(false); lang.focus({ preventScroll: true }); } });
    panel.addEventListener("focusout", function (e) { if (e.relatedTarget && e.relatedTarget !== lang && !panel.contains(e.relatedTarget)) idiomas(false); });
    document.addEventListener("click", function (e) { if (!e.target.closest(".nav")) { menu(false); idiomas(false); } });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (panel.classList.contains("is-open")) { idiomas(false); lang.focus(); }
      if (hoja.classList.contains("is-open")) { menu(false); botonMenu.focus(); }
    });

    preparar();
    new ResizeObserver(preparar).observe(barra);
    alCambiarIdioma(function () { requestAnimationFrame(preparar); });
    if (document.fonts) document.fonts.ready.then(preparar);
  })();

  /* ---------- Progreso de lectura orbital ---------- */
  var vuelta = $(".lap"), arco = $(".lap .arc"), sat = $(".lap .sat");
  function progreso() {
    var max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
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

  /* ---------- Indicador de scroll: flechas que llevan al bloque siguiente ---------- */
  (function () {
    var flechas = $$(".scroll-indicator"), inicio = $(".scroll-indicator--inicio"), bloques = $$("main > section"), lista = false;
    if (!flechas.length) return;
    function bajar(desde) {
      var alto = innerHeight, margen = $(".nav__bar").getBoundingClientRect().bottom + 24, destino = null;
      bloques.some(function (b, i) {
        var y = b.getBoundingClientRect().top, toca = desde ? bloques[i - 1] === desde : y > 40;
        /* El título del bloque nunca queda debajo del menú */
        if (toca) destino = y - Math.max(0, margen - parseFloat(getComputedStyle(b).paddingTop));
        return toca;
      });
      /* Si el bloque siguiente queda lejos, baja menos de una pantalla para no saltarse nada */
      if (destino === null || !desde && destino > alto * 1.15) destino = alto * 0.75;
      scrollBy({ top: destino, behavior: quieto ? "auto" : "smooth" });
    }
    flechas.forEach(function (f) { f.addEventListener("click", function () { bajar(f === inicio ? null : f.closest("main > section")); }); });

    /* Las intermedias solo se animan mientras se ven */
    var ojo = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("is-on", e.isIntersecting); }); });
    flechas.forEach(function (f) { if (f !== inicio) ojo.observe(f); });
    if (!inicio) return;

    /* La inicial se apaga al bajar 90 px y vuelve al regresar arriba */
    function apagar() { inicio.classList.toggle("is-on", lista && scrollY < 90 && document.documentElement.scrollHeight - innerHeight > 200); }
    function velo() {
      if (scrollY >= 90) return;
      var f = inicio.getBoundingClientRect();
      inicio.classList.toggle("scroll-indicator--velo", $$("h1, h2, h3, p, a, button, img, input, label, .glass", $("main")).some(function (el) {
        var r = el.getBoundingClientRect();
        return r.width && r.bottom > f.top - 6 && r.top < f.bottom && r.right > f.left - 6 && r.left < f.right + 6;
      }));
    }
    addEventListener("scroll", apagar, { passive: true });
    addEventListener("resize", function () { velo(); apagar(); });
    addEventListener("load", velo);
    alCambiarIdioma(function () { requestAnimationFrame(velo); });
    setTimeout(function () { lista = true; velo(); apagar(); }, 900);
  })();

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
      var oeste = /^(en|nl|de|ja|zh)$/.test(window.LNA.idioma()) ? "W" : "O";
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
      $("#sim-state").textContent = t("sim.minute").replace("{n}", Math.floor(fase * PERIODO)) + " · " + t(osc ? "sim.night" : "sim.day");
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
    // Si el dedo pasa por el control para desplazar la página, el navegador cancela el toque: se deshace el cambio
    var antes = null;
    rango.addEventListener("pointerdown", function (e) { antes = e.pointerType === "mouse" ? null : { fase: fase, auto: auto }; }, true);
    rango.addEventListener("pointercancel", function () {
      if (!antes) return;
      fase = antes.fase; auto = antes.auto; antes = null; pintar();
      if (auto && visible) { previo = performance.now(); requestAnimationFrame(paso); }
    });
    var orb = $("#sim-orbit"), arrastra = false;
    function mover(e) {
      var r = orb.getBoundingClientRect(), dx = (e.clientX - r.left) / r.width * 400 - 200, dy = (e.clientY - r.top) / r.height * 320 - 160;
      fase = ((Math.atan2(dy, dx) - Math.PI) / (Math.PI * 2) + 2) % 1; pintar();
    }
    // Solo con ratón: en pantallas táctiles el dedo sirve para desplazar la página
    orb.addEventListener("pointerdown", function (e) { if (e.pointerType !== "mouse") return; arrastra = true; auto = false; orb.setPointerCapture(e.pointerId); mover(e); });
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

  /* ---------- Botón de descarga: en cada foto de la galería y de las noticias ---------- */
  function botonDescarga(donde, archivo, nombre) {
    var baja = document.createElement("a");
    baja.className = "save"; baja.href = archivo; baja.download = "LNA-Space-" + archivo.split("/").pop();
    baja.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg><span></span>';
    function rotular() {
      $("span", baja).textContent = baja.title = t("pics.save");
      baja.setAttribute("aria-label", t("pics.save") + ": " + nombre());
    }
    rotular(); alCambiarIdioma(rotular);
    donde.appendChild(baja);
  }
  $$(".article .slot > img, .article + .trioF .slot > img").forEach(function (img) {
    botonDescarga(img.parentNode, img.dataset.full || img.getAttribute("src"), function () { return img.alt; });
  });

  /* ---------- Galería: filtros y visor ---------- */
  var filtros = $$("[data-filter]");
  if (filtros.length) (function () {
    var fotos = $$(".shot"), estrecha = matchMedia("(max-width: 860px)");
    /* Al filtrar, la cuadrícula pasa a ser regular y la primera foto se ensancha si sobra sitio: nunca quedan huecos */
    function cuadrar() {
      var todo = $('[data-filter="all"]').getAttribute("aria-pressed") === "true", cols = estrecha.matches ? 2 : 3;
      var vistas = fotos.filter(function (s) { return !s.hidden; }), falta = (cols - vistas.length % cols) % cols;
      fotos[0].parentNode.classList.toggle("bento--regular", !todo);
      fotos.forEach(function (s) { s.classList.remove("es-doble", "es-entera"); });
      if (!todo && falta) vistas[0].classList.add(falta === 2 ? "es-entera" : "es-doble");
    }
    estrecha.addEventListener("change", cuadrar);
    filtros.forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.dataset.filter;
        filtros.forEach(function (o) { o.setAttribute("aria-pressed", String(o === b)); });
        fotos.forEach(function (s) { s.classList.add("is-out"); });
        setTimeout(function () {
          fotos.forEach(function (s) { s.hidden = f !== "all" && s.dataset.cat.split(" ").indexOf(f) < 0; });
          cuadrar();
          requestAnimationFrame(function () { requestAnimationFrame(function () { fotos.forEach(function (s) { s.classList.remove("is-out"); }); }); });
        }, quieto ? 0 : 260);
      });
    });
    /* Cada foto real recibe sola su botón de descarga y se puede ampliar; los huecos vacíos, no.
       data-full="ruta" en la <img> permite descargar una versión más grande que la que se muestra. */
    var visor = $(".viewer");
    fotos.forEach(function (s) {
      var img = $(".slot > img", s);
      if (!img) return;
      var titulo = $("figcaption .h2", s), archivo = img.dataset.full || img.getAttribute("src");
      var b = document.createElement("button");
      b.type = "button"; b.className = "zoom";
      function rotular() {
        b.setAttribute("aria-label", t("gal.zoom") + ": " + titulo.textContent);
      }
      rotular(); alCambiarIdioma(rotular);
      s.appendChild(b); botonDescarga(s, archivo, function () { return titulo.textContent; });
      if (visor && visor.showModal) b.addEventListener("click", function () {
        $("img", visor).src = archivo; $("img", visor).alt = img.alt;
        $("p", visor).textContent = titulo.textContent;
        visor.showModal();
      });
    });
    if (visor) visor.addEventListener("click", function (e) { if (e.target === visor || e.target.closest("button")) visor.close(); });
  })();

  /* ---------- Equipo: ventana con el perfil ---------- */
  var modal = $("#perfil");
  if (modal && modal.showModal) {
    $$(".member").forEach(function (m) {
      m.addEventListener("click", function () {
        var li = m.closest("li"), dentro = $(".modal__in", modal);
        var foto = $(".slot", m).cloneNode(true), mas = $(".member__plus", foto); if (mas) mas.remove();
        var info = document.createElement("div");
        info.appendChild($(".name", li).cloneNode(true)).id = "perfil-nombre";
        var rol = $(".role", li).cloneNode(true); rol.className = "role"; info.appendChild(rol);
        [].slice.call($(".member__more", li).cloneNode(true).children).forEach(function (n) { info.appendChild(n); });
        dentro.replaceChildren(foto, info); dentro.scrollTop = 0;
        modal.showModal();
      });
    });
    /* Se cierra con la X, pulsando fuera o con Escape (esto último lo hace el navegador) */
    modal.addEventListener("click", function (e) { if (e.target === modal || e.target.closest(".close")) modal.close(); });
  }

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
      if (form.elements._honey.value) return;
      var temaEl = $("[name=tema]:checked", form), asunto = "[Web LNA Space] " + temaEl.value + " · " + form.elements.nombre.value.trim();
      var url = form.dataset.endpoint;

      if (!url) { // Sin servicio configurado: se abre la aplicación de correo
        var org = form.elements.organizacion.value.trim();
        var cuerpo = form.elements.mensaje.value.trim() + "\n\n" + form.elements.nombre.value.trim() + (org ? "\n" + org : "") + "\n" + form.elements.email.value.trim();
        location.href = "mailto:" + form.dataset.mail + "?subject=" + encodeURIComponent(asunto) + "&body=" + encodeURIComponent(cuerpo);
        return decir("form.mailto");
      }
      var datos = new FormData(form);
      datos.append("idioma", document.documentElement.lang);
      datos.append("_subject", asunto); datos.append("_template", "table"); datos.append("_captcha", "false");
      enviar.disabled = true; rotulo.textContent = t("form.sending");
      fetch(url, { method: "POST", body: datos, headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        /* El servicio puede contestar "200" aunque no lo haya enviado: solo damos por bueno su success */
        .then(function (r) { if (String(r.success) !== "true") throw 0; form.reset(); decir("form.ok"); })
        .catch(function () { decir("form.fail", true); })
        .then(function () { enviar.disabled = false; rotulo.textContent = t("form.send"); });
    });
  })();
})();
