/* ==========================================================================
   LNA SPACE · Cursor espacial (solo ordenador con ratón)
   Una estrella de cuatro puntas con halo y una estela corta.

   NO SE ACTIVA: en móviles ni tabletas, con "reducir movimiento", con alto
                 contraste del sistema ni al tocar una pantalla táctil.
   RENDIMIENTO:  solo se mueven capas ya dibujadas (transform y opacity) y el
                 bucle se detiene en cuanto el ratón está quieto.
   PRECISIÓN:    la estrella va exactamente donde está el ratón; lo que se
                 retrasa con suavidad es el halo y la estela.
   Los colores y tamaños están en css/styles.css (busca "CURSOR ESPACIAL").
   ========================================================================== */
(function () {
  "use strict";
  var ratonFino = matchMedia("(hover: hover) and (pointer: fine)");
  var quieto = matchMedia("(prefers-reduced-motion: reduce)"), contraste = matchMedia("(forced-colors: active)");
  var raiz = document.documentElement, CLAVE = "lna-cursor";

  var PULSABLE = "a, button, label, summary, select, [role=button], input[type=range], input[type=radio], input[type=checkbox], .sim__globe svg, .ncard, .lead, .team > li";
  var TEXTO = "input:not([type=range]):not([type=radio]):not([type=checkbox]), textarea";
  var CLARO = ".btn--main, .save:hover, .chip[aria-pressed=true], .topics label:has(:checked)";
  var RAPIDEZ = [0, 13, 24, 17, 12];   // estrella (0 = sin retraso), halo y tres puntos de estela
  var LEJOS = 0.12;                    // por debajo de esta distancia (px) se da por quieto

  var caja, capas, x = 0, y = 0, pos = [], id = 0, antes = 0, dentro = false, arriba = false;

  function crear() {
    caja = document.createElement("div");
    caja.className = "cursor"; caja.setAttribute("aria-hidden", "true");
    caja.innerHTML = '<i class="cursor__halo"><b></b></i><i class="cursor__cola"></i><i class="cursor__cola"></i><i class="cursor__cola"></i>' +
      '<i class="cursor__estrella"><svg viewBox="-16 -16 32 32"><path d="M0-14.500C.9-3.600 3.600-.9 14.500 0 3.600.9.9 3.600 0 14.500-.9 3.600-3.600.9-14.500 0-3.600-.9-.9-3.600 0-14.500Z"/></svg></i>';
    document.body.appendChild(caja);
    var i = caja.children;
    capas = [i[4], i[0], i[1], i[2], i[3]];
    /* "popover" lo coloca por encima de las ventanas modales; si no existe, en ellas se ve el cursor normal */
    arriba = !!caja.showPopover;
    if (arriba) { caja.setAttribute("popover", "manual"); caja.showPopover(); }
    new MutationObserver(function (cambios) {
      var abierta = cambios.some(function (c) { return c.target.tagName === "DIALOG"; });
      if (!abierta) return;
      if (arriba) { caja.hidePopover(); caja.showPopover(); }
      else raiz.classList.toggle("cursor-modal", !!document.querySelector("dialog[open]"));
    }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ["open"] });
  }

  function colocar(i) { capas[i].style.transform = "translate3d(" + pos[i][0].toFixed(2) + "px," + pos[i][1].toFixed(2) + "px,0)"; }
  function saltar() { for (var i = 0; i < 5; i++) { pos[i] = [x, y]; colocar(i); } }

  function cuadro(ahora) {
    var dt = Math.min(0.05, (ahora - antes) / 1000) || 0.016, sigue = false;
    antes = ahora;
    pos[0][0] = x; pos[0][1] = y; colocar(0);
    for (var i = 1; i < 5; i++) {
      /* Interpolación independiente de los fotogramas: va igual a 60 que a 144 Hz */
      var k = 1 - Math.exp(-RAPIDEZ[i] * dt), guia = i < 3 ? pos[0] : pos[i - 1];
      var dx = guia[0] - pos[i][0], dy = guia[1] - pos[i][1];
      if (Math.abs(dx) + Math.abs(dy) < LEJOS) { pos[i][0] = guia[0]; pos[i][1] = guia[1]; }
      else { pos[i][0] += dx * k; pos[i][1] += dy * k; sigue = true; }
      colocar(i);
    }
    caja.classList.toggle("is-viva", sigue);
    id = sigue ? requestAnimationFrame(cuadro) : 0;
  }
  function despertar() { if (!id) { antes = performance.now(); id = requestAnimationFrame(cuadro); } }

  function mostrar(si) {
    dentro = si;
    raiz.classList.toggle("con-cursor", si);
  }
  function mirar(el) {
    if (!el || !el.closest) return;
    var texto = el.closest(TEXTO), pulsa = !texto && el.closest(PULSABLE);
    raiz.classList.toggle("cursor-texto", !!texto);
    caja.classList.toggle("is-pulsable", !!pulsa);
    caja.classList.toggle("is-cristal", !pulsa && !!el.closest(".glass, .liquid"));
    caja.classList.toggle("is-claro", !!el.closest(CLARO));
  }

  function mover(e) {
    if (e.pointerType !== "mouse") return mostrar(false);
    x = e.clientX; y = e.clientY;
    if (!dentro) { saltar(); mostrar(true); mirar(e.target); }
    despertar();
  }
  function sobre(e) { if (dentro && e.pointerType === "mouse") mirar(e.target); }
  function pulsar(e) {
    if (e.pointerType !== "mouse") return mostrar(false);
    caja.classList.add("is-abajo");
  }
  function soltar(e) { caja.classList.remove("is-abajo"); if (dentro) mirar(document.elementFromPoint(e.clientX, e.clientY)); }
  function salir(e) { if (!e.relatedTarget) mostrar(false); }
  /* Al cambiar de página, la estrella aparece donde estaba */
  function guardar() { try { if (dentro) sessionStorage.setItem(CLAVE, x + "," + y); else sessionStorage.removeItem(CLAVE); } catch (e) { /* modo privado */ } }

  var activo = false;
  function revisar() {
    var debe = ratonFino.matches && !quieto.matches && !contraste.matches;
    if (debe === activo) return;
    activo = debe;
    if (debe && !caja) crear();
    var f = debe ? "addEventListener" : "removeEventListener", o = { passive: true };
    window[f]("pointermove", mover, o); window[f]("pointerdown", pulsar, o);
    window[f]("pointerup", soltar, o); window[f]("pointercancel", soltar, o);
    document[f]("pointerover", sobre, o); document[f]("mouseout", salir, o);
    window[f]("pagehide", guardar);
    if (!debe) { cancelAnimationFrame(id); id = 0; mostrar(false); }
  }
  [ratonFino, quieto, contraste].forEach(function (m) { if (m.addEventListener) m.addEventListener("change", revisar); });
  revisar();

  if (activo) {
    var previo = null;
    try { previo = sessionStorage.getItem(CLAVE); sessionStorage.removeItem(CLAVE); } catch (e) { /* modo privado */ }
    if (previo) { previo = previo.split(","); x = +previo[0]; y = +previo[1]; saltar(); mostrar(true); mirar(document.elementFromPoint(x, y)); }
  }
})();
