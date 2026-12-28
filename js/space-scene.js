/* ==========================================================================
   LNA SPACE · Escenas 3D (Three.js desde CDN)
   Cada página elige escena con <div class="space" data-scene="...">:
     earth · module · orbits · drift · signal · lost
   Si no hay WebGL, falla la red o está activo el ahorro de datos, queda el
   fondo estático definido en css/styles.css (.space).
   ========================================================================== */
(function () {
  "use strict";

  var CDN = ["https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js", "https://unpkg.com/three@0.170.0/build/three.module.min.js"];
  var TEX = document.currentScript.src.replace(/js\/[^\/]*$/, "assets/textures/"); // funciona también desde /noticias/
  var box = document.querySelector(".space[data-scene]");
  if (!box) return;

  var tipo = box.dataset.scene;
  var quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var movil = matchMedia("(max-width: 860px), (pointer: coarse)").matches;
  var ligero = tipo === "drift" || tipo === "orbits" || tipo === "signal";

  function sinWebGL() {
    document.documentElement.classList.add("no-webgl");
    if (quieto) return;
    // Sin 3D, los destellos son 8 puntos de CSS que cambian de sitio al terminar cada ciclo
    for (var i = 0; i < 8; i++) {
      var d = document.createElement("i"); d.className = "destello";
      var mover = function () {
        this.style.left = Math.random() * 100 + "%"; this.style.top = Math.random() * 65 + "%";
        this.style.setProperty("--t", (10 + Math.random() * 16).toFixed(0) + "px");
      };
      mover.call(d); d.addEventListener("animationiteration", mover);
      d.style.animationDuration = (4 + Math.random() * 5).toFixed(1) + "s"; d.style.animationDelay = (-Math.random() * 6).toFixed(1) + "s";
      box.appendChild(d);
    }
  }
  if (navigator.connection && navigator.connection.saveData) return sinWebGL();
  try {
    if (!document.createElement("canvas").getContext("webgl2")) return sinWebGL();
  } catch (e) { return sinWebGL(); }

  var intro = window.LNA_INTRO || Promise.resolve(); // la librería se descarga mientras tanto
  import(CDN[0]).catch(function () { return import(CDN[1]); })
    .then(function (T) { return intro.then(function () { arrancar(T); }); }).catch(sinWebGL);

  function arrancar(T) {
    var canvas = document.createElement("canvas");
    box.appendChild(canvas);
    var gl = new T.WebGLRenderer({ canvas: canvas, antialias: !movil || tipo === "module" || tipo === "lost", alpha: true, powerPreference: ligero || movil ? "low-power" : "high-performance" });
    // Nitidez: como máximo 1,5 en móvil, para no calentar el dispositivo
    var dpr = Math.min(window.devicePixelRatio || 1, ligero || movil ? 1.5 : 1.75);
    gl.setClearColor(0x03060b, 1);
    var scene = new T.Scene();
    var cam = new T.PerspectiveCamera(30, 1, 0.1, 200);
    cam.position.z = 10;

    var W = 1, H = 1, mediaH = 1, mediaW = 1, vertical = false;
    var raton = { x: 0, y: 0, sx: 0, sy: 0 };
    var scroll = { p: 0, s: 0 };
    var pendiente = true;
    var opacidad = 1;

    /* ---------- utilidades ---------- */
    function lerp(a, b, k) { return a + (b - a) * k; }
    function clamp01(x) { return Math.min(1, Math.max(0, x)); }
    function suave(x) { x = clamp01(x); return x * x * (3 - 2 * x); }
    var cargador = new T.TextureLoader();
    function textura(archivo) {
      var t = cargador.load(TEX + archivo, function () { pendiente = true; });
      t.wrapS = T.RepeatWrapping;
      t.anisotropy = Math.min(8, gl.capabilities.getMaxAnisotropy());
      return t;
    }
    function enEsfera(lat, lon, r) {
      var th = (90 - lat) * Math.PI / 180, ph = (lon + 180) * Math.PI / 180;
      return new T.Vector3(-Math.cos(ph) * Math.sin(th) * r, Math.cos(th) * r, Math.sin(ph) * Math.sin(th) * r);
    }
    function mirarA(lon) { return -Math.PI / 2 - lon * Math.PI / 180; }

    /* ---------- estrellas ---------- */
    function crearEstrellas(n, brillo) {
      var pos = new Float32Array(n * 3), dat = new Float32Array(n * 2);
      for (var i = 0; i < n; i++) {
        var z = -8 - Math.pow(Math.random(), 0.6) * 60, amp = (10 - z) * 0.3;
        pos[i * 3] = (Math.random() * 2 - 1) * amp * 2.3;
        pos[i * 3 + 1] = (Math.random() * 2 - 1) * amp * 1.35;
        pos[i * 3 + 2] = z;
        dat[i * 2] = Math.pow(Math.random(), 7);
        dat[i * 2 + 1] = Math.random();
      }
      var g = new T.BufferGeometry();
      g.setAttribute("position", new T.BufferAttribute(pos, 3));
      g.setAttribute("dat", new T.BufferAttribute(dat, 2));
      var m = new T.ShaderMaterial({
        transparent: true, depthWrite: false, blending: T.AdditiveBlending,
        uniforms: { dpr: { value: dpr }, brillo: { value: brillo }, viaje: { value: 0 } },
        vertexShader:
          "attribute vec2 dat; uniform float dpr, viaje; varying vec2 v; varying float vF;" +
          "void main(){ vec3 p=position; p.z=mod(p.z+68.+viaje,60.)-68.; vF=smoothstep(-68.,-58.,p.z)*smoothstep(-8.,-14.,p.z);" +
          "vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv; v=dat; gl_PointSize=(1.1+dat.x*3.2)*dpr; }",
        fragmentShader:
          "uniform float brillo; varying vec2 v; varying float vF; void main(){ float d=length(gl_PointCoord-.5);" +
          "float a=smoothstep(.5,.05,d)*(.28+v.x*.9)*brillo*vF; vec3 c=mix(vec3(.72,.84,1.),vec3(1.,.9,.76),step(.8,v.y)); gl_FragColor=vec4(c,a); }"
      });
      var p = new T.Points(g, m);
      p.frustumCulled = false;
      return p;
    }

    /* ---------- órbitas: línea tenue con estela que sigue al satélite ---------- */
    function crearOrbita(r, inclX, inclZ, vel, color, base) {
      var N = 320, pos = new Float32Array((N + 1) * 3), ang = new Float32Array(N + 1);
      for (var i = 0; i <= N; i++) {
        var a = i / N * Math.PI * 2;
        pos[i * 3] = Math.cos(a) * r; pos[i * 3 + 2] = Math.sin(a) * r; ang[i] = i / N;
      }
      var g = new T.BufferGeometry();
      g.setAttribute("position", new T.BufferAttribute(pos, 3));
      g.setAttribute("ang", new T.BufferAttribute(ang, 1));
      var m = new T.ShaderMaterial({
        transparent: true, depthWrite: false, blending: T.AdditiveBlending,
        uniforms: { cab: { value: 0 }, col: { value: new T.Color(color) }, base: { value: base == null ? 0.13 : base } },
        vertexShader: "attribute float ang; varying float vA; void main(){ vA=ang; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
        fragmentShader: "uniform float cab, base; uniform vec3 col; varying float vA; void main(){ float d=fract(cab-vA); gl_FragColor=vec4(col, base+pow(1.-d,9.)*.85); }"
      });
      var grupo = new T.Group();
      grupo.add(new T.Line(g, m));
      var sat = new T.Sprite(new T.SpriteMaterial({ map: halo(), color: 0xffffff, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
      sat.scale.setScalar(r * 0.055);
      grupo.add(sat);
      grupo.rotation.set(inclX, 0, inclZ);
      grupo.userData.mover = function (t) {
        var f = (t * vel + r * 0.37) % 1; if (f < 0) f += 1;
        m.uniforms.cab.value = f;
        sat.position.set(Math.cos(f * 6.28319) * r, 0, Math.sin(f * 6.28319) * r);
      };
      return grupo;
    }

    var _halo;
    function halo() {
      if (_halo) return _halo;
      var c = document.createElement("canvas"); c.width = c.height = 128;
      var x = c.getContext("2d"), g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.1, "rgba(255,255,255,.9)");
      g.addColorStop(0.22, "rgba(255,255,255,.22)"); g.addColorStop(0.5, "rgba(255,255,255,.05)"); g.addColorStop(1, "rgba(255,255,255,0)");
      x.fillStyle = g; x.fillRect(0, 0, 128, 128);
      return (_halo = new T.CanvasTexture(c));
    }

    /* =====================  TIERRA (Inicio)  ===================== */
    function escenaTierra() {
      var sol = { value: new T.Vector3(0.5, 0.62, -0.6).normalize() };
      var centro = { value: new T.Vector3() }, radio = { value: 1 };
      var estrellas = crearEstrellas(movil ? 420 : 2000, 1);
      scene.add(estrellas);

      var uni = {
        dia: { value: textura("earth-day.webp") },
        noche: { value: textura(movil ? "earth-night-2k.webp" : "earth-night-4k.webp") },
        mas: { value: textura("earth-mask.webp") },
        sol: sol, nubes: { value: 0 }
      };
      var tierra = new T.Mesh(new T.SphereGeometry(1, movil ? 72 : 128, movil ? 48 : 96), new T.ShaderMaterial({
        uniforms: uni,
        vertexShader:
          "varying vec2 vUv; varying vec3 vN, vP; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal);" +
          "vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",
        fragmentShader: [
          "uniform sampler2D dia, noche, mas; uniform vec3 sol; uniform float nubes; varying vec2 vUv; varying vec3 vN, vP;",
          "float ruido(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }",
          "void main(){",
          "  vec3 N=normalize(vN), V=normalize(cameraPosition-vP);",
          "  float nl=dot(N,sol), nv=max(dot(N,V),0.);",
          "  vec3 d=texture2D(dia,vUv).rgb; vec3 n=texture2D(noche,vUv).rgb;",
          "  float agua=texture2D(mas,vUv).r; vec2 cu=vec2(vUv.x+nubes,vUv.y); float nube=texture2D(mas,cu).g;",
          "  float sombra=texture2D(mas,cu+vec2(.0025,-.0015)).g;",
          "  float luz=smoothstep(-.06,.42,nl);",
          "  d=mix(vec3(dot(d,vec3(.3,.59,.11))),d,.78)*vec3(.74,.88,1.08); d=d/(1.+d*.55);",
          "  vec3 h=normalize(sol+V); float brillo=pow(max(dot(N,h),0.),70.)*agua*(1.-nube);",
          "  vec3 c=d*luz*1.15*(1.-sombra*.45); c=mix(c,vec3(.8,.88,1.)*luz*.92,nube*.86);",
          "  c+=vec3(1.,.86,.62)*brillo*luz*.75;",
          "  c+=vec3(1.,.45,.16)*exp(-pow((nl-.02)/.05,2.))*.03*(.4+nube);",
          "  float osc=1.-smoothstep(-.16,.06,nl);",
          "  float ciudad=smoothstep(.16,.9,n.r); float resplandor=smoothstep(.1,.75,texture2D(noche,vUv,3.2).r);",
          "  vec3 luces=vec3(1.,.66,.3)*ciudad*2.3+vec3(1.,.93,.78)*pow(ciudad,1.8)*2.+vec3(1.,.5,.16)*resplandor*.75;",
          "  c+=osc*(luces*(1.-nube*.72)+(d*vec3(.05,.085,.16)+nube*vec3(.035,.055,.09)));",
          "  float borde=pow(1.-nv,3.2);",
          "  c+=vec3(.24,.56,1.)*borde*(smoothstep(-.35,.45,nl)*1.05+.07);",
          "  c+=(ruido(gl_FragCoord.xy)-.5)/200.;",
          "  gl_FragColor=vec4(c,1.);",
          "}"].join("\n")
      }));

      /* Atmósfera: densidad según la distancia del rayo visual al centro */
      var atm = new T.Mesh(new T.SphereGeometry(1.22, movil ? 48 : 96, movil ? 32 : 64), new T.ShaderMaterial({
        side: T.BackSide, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
        uniforms: { sol: sol, centro: centro, radio: radio },
        vertexShader: "varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",
        fragmentShader: [
          "uniform vec3 sol, centro; uniform float radio; varying vec3 vP;",
          "void main(){ vec3 d=normalize(vP-cameraPosition); vec3 q=cameraPosition+d*dot(centro-cameraPosition,d)-centro;",
          "  float b=length(q)/radio; float alt=max(b-1.,0.); float s=dot(q/(b*radio),sol);",
          "  float fino=exp(-alt/.0085), ancho=exp(-alt/.042)*smoothstep(.215,.05,alt);",
          "  float l=smoothstep(-.42,.75,s);",
          "  vec3 c=vec3(.42,.74,1.)*fino*(l*1.25+.05)+vec3(.12,.36,.95)*ancho*(l*.62+.015);",
          "  c+=vec3(1.,.62,.3)*fino*pow(max(s,0.),10.)*.7;",
          "  gl_FragColor=vec4(c,1.); }"].join("\n")
      }));

      var giro = new T.Group(); giro.add(tierra);
      var planeta = new T.Group(); planeta.add(giro, atm);
      var orbitas = [
        crearOrbita(1.075, 0.42, 0.62, 0.014, 0xffb650, 0.14),
        crearOrbita(1.12, 0.5, -0.5, -0.0095, 0x6cd6ff, 0.1),
        crearOrbita(1.2, -0.25, 0.3, 0.006, 0x7ba0ee, 0.07)
      ];
      orbitas.forEach(function (o) { planeta.add(o); });
      scene.add(planeta);

      function destello(color, op, prueba) {
        var s = new T.Sprite(new T.SpriteMaterial({ map: halo(), color: color, opacity: op, transparent: true, depthWrite: false, depthTest: prueba, blending: T.AdditiveBlending }));
        scene.add(s); return s;
      }
      var nucleo = destello(0xfff0d8, 1, true), aura = destello(0xff9a3c, 0.55, false), velo = destello(0x4a90ff, 0.35, false);

      /* p: scroll · x: fracción del ancho · y,r: fracción del alto · lon: longitud de cara · o: opacidad */
      var claves = movil ? [
        { p: 0, x: 0.35, y: -1.3, r: 1.12, lon: 12, lat: 8, o: 1 },
        { p: 0.2, x: 1.1, y: -0.5, r: 0.9, lon: 12, lat: 24, o: 0.4 },
        { p: 0.85, x: -0.6, y: -1.0, r: 0.9, lon: 34, lat: 22, o: 0.4 },
        { p: 1, x: 0, y: -1.45, r: 1.1, lon: 42, lat: 28, o: 0.85 }
      ] : [
        { p: 0, x: 0.68, y: -0.95, r: 1.56, lon: 32, lat: 14, o: 1 },
        { p: 0.18, x: 0.98, y: -0.55, r: 1.25, lon: 48, lat: 18, o: 0.42 },
        { p: 0.45, x: -0.95, y: -0.5, r: 1.15, lon: 70, lat: 18, o: 0.4 },
        { p: 0.8, x: 0.9, y: -0.7, r: 1.2, lon: 95, lat: 20, o: 0.42 },
        { p: 1, x: 0.15, y: -1.62, r: 1.75, lon: 112, lat: 8, o: 0.9 }
      ];
      function clave(p) {
        for (var i = 1; i < claves.length - 1 && p > claves[i].p; i++);
        var a = claves[i - 1], b = claves[i], k = suave((p - a.p) / (b.p - a.p)), r = {};
        for (var c in a) r[c] = lerp(a[c], b[c], k);
        return r;
      }
      return function (t) {
        var k = clave(scroll.s), r = k.r * mediaH;
        planeta.position.set(k.x * mediaW - raton.sx * 0.09, k.y * mediaH + raton.sy * 0.06, 0);
        planeta.scale.setScalar(r);
        planeta.updateMatrixWorld();
        centro.value.copy(planeta.position); radio.value = r;
        giro.rotation.x = k.lat * Math.PI / 180 + raton.sy * 0.02;
        tierra.rotation.y = mirarA(k.lon) + t * 0.004 + raton.sx * 0.03;
        uni.nubes.value = -t * 0.00025;
        sol.value.set(0.42 + scroll.s * 0.2 + raton.sx * 0.04, 0.66, -0.6 + scroll.s * 0.22).normalize();
        orbitas.forEach(function (o) { o.userData.mover(t); });
        var l = Math.hypot(sol.value.x, sol.value.y), f = r * 1.012;
        nucleo.position.set(planeta.position.x + sol.value.x / l * f, planeta.position.y + sol.value.y / l * f, 0);
        aura.position.copy(nucleo.position); velo.position.copy(nucleo.position);
        nucleo.scale.setScalar(mediaH * 0.75); aura.scale.setScalar(mediaH * 1.7); velo.scale.setScalar(mediaH * 4.2);
        aura.material.opacity = 0.5 * k.o; velo.material.opacity = 0.3 * k.o;
        estrellas.position.set(-raton.sx * 0.25, raton.sy * 0.2 + scroll.s * 2.2, 0);
        opacidad = k.o;
      };
    }

    /* =====================  MÓDULO ARGOS  ===================== */
    function construirModulo() {
      var grupo = new T.Group(), piezas = [];

      function caja(w, h, d, r) {
        r = Math.min(r == null ? 0.02 : r, w / 2.01, h / 2.01, d / 2.01);
        var s = new T.Shape(), x = w / 2 - r, y = h / 2 - r;
        s.moveTo(-x, -y); s.lineTo(x, -y); s.lineTo(x, y); s.lineTo(-x, y); s.closePath();
        var g = new T.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 3 });
        g.translate(0, 0, -(d - 2 * r) / 2);
        return g;
      }
      function cil(r, h, n) { return new T.CylinderGeometry(r, r, h, n || 40); }
      function mat(color, metal, rug) { return new T.MeshStandardMaterial({ color: color, metalness: metal, roughness: rug }); }

      /* parte: subsistema · pos: posición montada · sep: desplazamiento al despiezar */
      function pieza(parte, geo, m, pos, sep, rot) {
        var o = new T.Mesh(geo, m);
        o.position.fromArray(pos);
        if (rot) o.rotation.fromArray(rot);
        grupo.add(o);
        piezas.push({ o: o, parte: parte, casa: o.position.clone(), sep: new T.Vector3().fromArray(sep), color: m.color.clone(), luz: 0 });
        return o;
      }
      var ALU = 0xc9d2dc, AZUL = 0x1c8fe8, PCB = 0x0e6a3c, PCB2 = 0x12447c, NEGRO = 0x15181d, ORO = 0xe0a94a, ACERO = 0x8e99a8;
      var A = 1.45, L = 1.3, Hh = 0.98;

      // Estructura: base, cuatro esquinas y cuatro paredes
      pieza("structure", caja(2 * A + 0.14, 0.09, 2 * L + 0.14), mat(0x173e66, 0.5, 0.45), [0, -0.05, 0], [0, -0.75, 0]);
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (e) {
        pieza("structure", caja(0.3, Hh + 0.05, 0.3, 0.03), mat(AZUL, 0.25, 0.4), [e[0] * (A - 0.08), Hh / 2 + 0.02, e[1] * (L - 0.08)], [e[0] * 0.75, 0, e[1] * 0.75]);
      });
      pieza("structure", caja(2 * A - 0.46, Hh - 0.05, 0.13), mat(ALU, 0.62, 0.42), [0, Hh / 2, -L], [0, 0, -1.05]);
      pieza("structure", caja(2 * A - 0.46, Hh - 0.05, 0.13), mat(ALU, 0.62, 0.42), [0, Hh / 2, L], [0, 0, 1.05]);
      pieza("structure", caja(0.13, Hh - 0.05, 2 * L - 0.46), mat(ALU, 0.62, 0.42), [-A, Hh / 2, 0], [-1.05, 0, 0]);
      pieza("structure", caja(0.13, Hh - 0.05, 2 * L - 0.46), mat(ALU, 0.62, 0.42), [A, Hh / 2, 0], [1.05, 0, 0]);

      // Capas aislantes: lámina arrugada
      function lamina(w) {
        var g = new T.PlaneGeometry(w, Hh - 0.2, 22, 9), p = g.attributes.position;
        for (var i = 0; i < p.count; i++) { var u = p.getX(i) * 7, v = p.getY(i) * 7; p.setZ(i, (Math.sin(u + 2.1 * Math.sin(v * 0.8)) * Math.cos(v * 1.3 + Math.sin(u * 0.6)) + Math.sin(u * 2.3 - v * 1.7) * 0.5) * 0.02 + 0.03); }
        g = g.toNonIndexed(); g.computeVertexNormals();
        return g;
      }
      function manta() { var m = mat(0xf0bd5c, 0.72, 0.34); m.side = T.DoubleSide; m.flatShading = true; return m; }
      pieza("structure", lamina(2 * L - 0.6), manta(), [-A - 0.08, Hh / 2, 0], [-1.65, 0, 0], [0, -Math.PI / 2, 0]);
      pieza("structure", lamina(2 * L - 0.6), manta(), [A + 0.08, Hh / 2, 0], [1.65, 0, 0], [0, Math.PI / 2, 0]);
      pieza("structure", lamina(2 * A - 0.6), manta(), [0, Hh / 2, -L - 0.08], [0, 0, -1.65], [0, Math.PI, 0]);

      // Electrónica: placa principal con sus componentes
      var E = [0, 0.95, 0];
      function elec(geo, m, pos, rot) { return pieza("electronics", geo, m, pos, E, rot); }
      elec(caja(1.36, 0.05, 1.9), mat(PCB, 0.15, 0.5), [-0.58, 0.16, 0]);
      elec(caja(0.42, 0.07, 0.42), mat(NEGRO, 0.3, 0.4), [-0.6, 0.22, 0.12]);
      elec(caja(0.2, 0.06, 0.3), mat(NEGRO, 0.3, 0.4), [-0.15, 0.215, -0.35]);
      elec(caja(0.3, 0.2, 0.34), mat(ALU, 0.95, 0.25), [-0.85, 0.28, -0.78]);
      elec(caja(0.09, 0.15, 1.3), mat(NEGRO, 0.1, 0.6), [-1.16, 0.25, 0.15]);
      elec(caja(0.09, 0.15, 1.3), mat(NEGRO, 0.1, 0.6), [-0.02, 0.25, 0.15]);
      elec(cil(0.085, 0.2), mat(ALU, 0.9, 0.3), [-0.42, 0.28, -0.72]);
      elec(cil(0.085, 0.2), mat(ALU, 0.9, 0.3), [-0.2, 0.28, -0.72]);
      for (var i = 0; i < 8; i++) elec(caja(0.07, 0.04, 0.045, 0.006), mat(i % 3 ? 0xb89b63 : NEGRO, 0.5, 0.4), [-0.92 + (i % 4) * 0.2, 0.205, 0.55 + Math.floor(i / 4) * 0.16]);

      // Sensores: cuerpo interior, bridas y sonda exterior
      var S = [0, 0.1, 1.5], sx = 0.72;
      function sens(geo, m, pos, rot) { return pieza("sensors", geo, m, pos, S, rot); }
      var X = [Math.PI / 2, 0, 0];
      sens(cil(0.2, 0.62), mat(ACERO, 0.9, 0.28), [sx, 0.52, 0.28], X);
      sens(caja(0.62, 0.62, 0.09), mat(ACERO, 0.9, 0.3), [sx, 0.5, 0.64]);
      sens(caja(0.44, 0.44, 0.4), mat(0x2a323d, 0.6, 0.4), [sx, 0.5, 0.9]);
      sens(cil(0.25, 0.09), mat(ACERO, 0.95, 0.22), [sx, 0.5, L + 0.12], X);
      sens(cil(0.255, 0.025), mat(0xffb650, 0.4, 0.35), [sx, 0.5, L + 0.07], X);
      sens(cil(0.058, 1.15), mat(0xdfe6ee, 1, 0.16), [sx, 0.5, L + 0.72], X);
      sens(new T.SphereGeometry(0.058, 24, 16), mat(0xffb650, 0.4, 0.3), [sx, 0.5, L + 1.3]);

      // Telemetría: módulo de almacenamiento
      var M = [0.35, 1.75, -0.2];
      function tele(geo, m, pos) { return pieza("telemetry", geo, m, pos, M); }
      tele(caja(0.95, 0.05, 0.85), mat(PCB2, 0.2, 0.45), [0.72, 0.16, -0.68]);
      tele(caja(0.46, 0.07, 0.42), mat(ALU, 0.95, 0.24), [0.72, 0.22, -0.72]);
      tele(caja(0.32, 0.03, 0.34, 0.008), mat(NEGRO, 0.1, 0.4), [0.72, 0.225, -0.42]);
      tele(caja(0.16, 0.05, 0.16), mat(NEGRO, 0.3, 0.4), [1.04, 0.21, -0.85]);

      // Comunicaciones: conector hacia el satélite y cable plano
      var C = [0, 0.55, -1.75];
      function com(geo, m, pos, rot) { return pieza("comms", geo, m, pos, C, rot); }
      com(caja(0.8, 0.34, 0.24), mat(0x232a34, 0.7, 0.35), [-0.35, 0.6, -L + 0.2]);
      com(caja(0.66, 0.2, 0.2), mat(ALU, 0.95, 0.25), [-0.35, 0.6, -L - 0.02]);
      for (i = 0; i < 7; i++) com(cil(0.018, 0.16, 10), mat(ORO, 1, 0.2), [-0.6 + i * 0.083, 0.6, -L - 0.12], X);
      var curva = new T.CatmullRomCurve3([new T.Vector3(0, 0.55, -L + 0.34), new T.Vector3(0, 0.62, -0.75), new T.Vector3(0, 0.36, -0.42), new T.Vector3(0, 0.3, -0.2)]);
      for (i = 0; i < 6; i++) com(new T.TubeGeometry(curva, 24, 0.021, 8), mat([0xffb650, 0x6cd6ff, 0xdfe6ee, 0x7ba0ee, 0xff9a8a, 0x15181d][i], 0.1, 0.5), [-0.46 + i * 0.044, 0, 0]);

      return {
        grupo: grupo,
        /* e: 0 montado · 1 despiezado; activa: nombre de la parte o null */
        poner: function (e, activa, k) {
          piezas.forEach(function (p) {
            p.o.position.copy(p.casa).addScaledVector(p.sep, e);
            var meta = !activa ? 1 : p.parte === activa ? 1.15 : 0.16;
            p.luz = p.luz ? lerp(p.luz, meta, k) : meta;
            p.o.material.color.copy(p.color).multiplyScalar(p.luz);
            p.o.material.envMapIntensity = Math.min(1, p.luz);
          });
        }
      };
    }

    function iluminarEstudio() {
      gl.toneMapping = T.ACESFilmicToneMapping;
      gl.toneMappingExposure = 1.15;
      var est = new T.Scene();
      est.background = new T.Color(0x05080e);
      function panel(color, fuerza, pos, w, h) {
        var m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(color).multiplyScalar(fuerza), side: T.DoubleSide }));
        m.position.fromArray(pos); m.lookAt(0, 0, 0); est.add(m);
      }
      panel(0xffc681, 9, [6, 5, 4], 5, 5);
      panel(0x7cc4ff, 5, [-7, 2, -3], 3, 9);
      panel(0xffffff, 3.2, [0, 8, 0], 9, 3);
      panel(0xeef2f8, 2.7, [-3, 2.5, 8], 12, 7);
      panel(0xffe2bd, 1.4, [8, 1, 1], 6, 6);
      panel(0x25405f, 1.2, [0, -7, 0], 12, 12);
      var pm = new T.PMREMGenerator(gl);
      scene.environment = pm.fromScene(est, 0.03).texture;
      pm.dispose();
      var sol = new T.DirectionalLight(0xffd9a6, 2.6); sol.position.set(5, 6, 5);
      var borde = new T.DirectionalLight(0x6cbcff, 2.2); borde.position.set(-6, 3, -5);
      scene.add(sol, borde);
    }

    function escenaModulo() {
      iluminarEstudio();
      var estrellas = crearEstrellas(movil ? 280 : 1300, 0.85); scene.add(estrellas);
      var mod = construirModulo(), g = mod.grupo; scene.add(g);
      window.LNA.escena = { gl: gl, T: T, scene: scene, cam: cam, mod: mod, estrellas: estrellas }; // útil para exportar imágenes
      var secciones = [].slice.call(document.querySelectorAll("[data-part]"));
      var poses = {
        hero: { e: 0, yaw: -0.62, inc: 0.52, s: 1, act: null },
        structure: { e: 0.85, yaw: -0.5, inc: 0.5, s: 0.74, act: "structure" },
        electronics: { e: 1, yaw: -0.25, inc: 0.62, s: 0.8, act: "electronics" },
        sensors: { e: 0.8, yaw: -0.95, inc: 0.34, s: 0.68, act: "sensors" },
        telemetry: { e: 1, yaw: -1.2, inc: 0.6, s: 0.8, act: "telemetry" },
        comms: { e: 0.9, yaw: -3.75, inc: 0.42, s: 0.78, act: "comms" },
        away: { e: 0, yaw: -4.6, inc: 0.5, s: 0.7, act: null }
      };
      var est = { e: 0, yaw: -1.6, inc: 0.5, s: 0.9, x: 0.46, y: 0, o: 1 };
      return function (t, dt) {
        var medio = H * 0.55, nombre = "hero";
        secciones.forEach(function (s) { if (s.getBoundingClientRect().top < medio) nombre = s.dataset.part; });
        var q = poses[nombre], fuera = nombre === "away", k = quieto ? 1 : 1 - Math.exp(-dt * 3.2);
        est.e = lerp(est.e, q.e, k); est.yaw = lerp(est.yaw, q.yaw, k); est.inc = lerp(est.inc, q.inc, k); est.s = lerp(est.s, q.s, k);
        est.x = lerp(est.x, vertical ? 0 : fuera ? 1.9 : 0.46, k);
        est.y = lerp(est.y, vertical ? (nombre === "hero" ? -0.42 : 0.42) : -0.04, k);
        est.o = lerp(est.o, fuera ? 0.16 : 1, k);
        mod.poner(est.e, q.act, k);
        var u = vertical ? Math.min(mediaW * 0.4, mediaH * 0.24) : Math.min(mediaW * 0.24, mediaH * 0.37);
        g.scale.setScalar(u * est.s);
        g.rotation.set(est.inc + raton.sy * 0.1, est.yaw + Math.sin(t * 0.25) * 0.14 + raton.sx * 0.28, 0, "XYZ");
        g.position.set(est.x * mediaW, est.y * mediaH + Math.sin(t * 0.6) * 0.03, 0);
        estrellas.position.set(-raton.sx * 0.3, raton.sy * 0.2 + scroll.s * 3, 0);
        opacidad = est.o;
      };
    }

    function escenaPerdida() {
      iluminarEstudio();
      var estrellas = crearEstrellas(movil ? 320 : 1500, 1); scene.add(estrellas);
      var mod = construirModulo(), g = mod.grupo; scene.add(g);
      return function (t) {
        mod.poner(0.28 + Math.sin(t * 0.2) * 0.08, null, 1);
        g.scale.setScalar(mediaH * (vertical ? 0.13 : 0.2));
        g.rotation.set(t * 0.11 + 0.6, t * 0.17 - 0.6, t * 0.07);
        g.position.set(mediaW * (vertical ? 0.25 : 0.5) + Math.sin(t * 0.13) * 0.25 - raton.sx * 0.1, mediaH * (vertical ? 0.6 : 0.12) + Math.sin(t * 0.19) * 0.15, 0);
        estrellas.position.set(-raton.sx * 0.3, raton.sy * 0.2, 0);
      };
    }

    /* =====================  GLOBO DE PUNTOS (Misión, Contacto)  ===================== */
    function crearGlobo(n) {
      var pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), oro = Math.PI * (3 - Math.sqrt(5));
      for (var i = 0; i < n; i++) {
        var y = 1 - (i + 0.5) / n * 2, th = i * oro, lat = Math.asin(y) * 180 / Math.PI, lon = (th * 180 / Math.PI) % 360 - 180;
        enEsfera(lat, lon, 1).toArray(pos, i * 3);
        uv[i * 2] = (lon + 180) / 360; uv[i * 2 + 1] = (lat + 90) / 180;
      }
      var g = new T.BufferGeometry();
      g.setAttribute("position", new T.BufferAttribute(pos, 3));
      g.setAttribute("uv", new T.BufferAttribute(uv, 2));
      var grupo = new T.Group();
      grupo.add(new T.Points(g, new T.ShaderMaterial({
        transparent: true, depthWrite: false,
        uniforms: { mas: { value: textura("earth-mask.webp") }, noche: { value: textura("earth-night-2k.webp") }, tam: { value: dpr * (movil ? 2.1 : 2.3) } },
        vertexShader:
          "uniform sampler2D mas, noche; uniform float tam; varying vec4 vC; void main(){ vec4 w=modelMatrix*vec4(position,1.);" +
          "vec3 N=normalize(mat3(modelMatrix)*position); float f=dot(N,normalize(cameraPosition-w.xyz));" +
          "float tierra=1.-texture2D(mas,uv).r; vec3 n=texture2D(noche,uv).rgb; float c=smoothstep(.25,.8,n.r);" +
          "vec3 col=mix(vec3(.3,.46,.74),vec3(.62,.8,1.),tierra); col=mix(col,vec3(1.,.72,.34),c);" +
          "vC=vec4(col,smoothstep(0.,.35,f)*(.16+tierra*.6+c*.5)); gl_PointSize=tam*(.6+tierra*.55+c*.7); gl_Position=projectionMatrix*viewMatrix*w; }",
        fragmentShader: "varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vC.rgb,vC.a*smoothstep(.5,.3,d)); }"
      })));
      // Esfera oscura que oculta la cara trasera y añade un borde de luz
      var nucleo = new T.Mesh(new T.SphereGeometry(0.985, movil ? 40 : 64, movil ? 28 : 48), new T.ShaderMaterial({
        vertexShader: "varying vec3 vN, vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",
        fragmentShader: "varying vec3 vN, vP; void main(){ vec3 N=normalize(vN); float b=pow(1.-max(dot(N,normalize(cameraPosition-vP)),0.),2.6); gl_FragColor=vec4(vec3(.012,.024,.043)+vec3(.12,.3,.62)*b*(.35+.65*max(dot(N,normalize(vec3(.5,.7,.3))),0.)),1.); }"
      }));
      grupo.add(nucleo);
      return grupo;
    }

    function escenaGlobo(senal) {
      var estrellas = crearEstrellas(movil ? 240 : 900, 0.8); scene.add(estrellas);
      var globo = crearGlobo(movil ? 5000 : 18000), incl = new T.Group(), sistema = new T.Group();
      incl.add(globo); sistema.add(incl); scene.add(sistema);
      var orbitas = senal ? [] : [
        crearOrbita(1.22, 0.5, 0.35, 0.02, 0xffb650, 0.2), crearOrbita(1.42, 0.32, -0.5, -0.013, 0x6cd6ff, 0.16),
        crearOrbita(1.75, 0.42, 0.12, 0.008, 0x7ba0ee, 0.13), crearOrbita(2.2, 0.36, -0.16, -0.005, 0xffffff, 0.08)
      ];
      orbitas.forEach(function (o) { sistema.add(o); });
      var anillos = [], enlace, sat, base = enEsfera(39.97, 0.02, 1);
      if (senal) {
        for (var i = 0; i < 4; i++) {
          var a = new T.Mesh(new T.RingGeometry(0.95, 1, 64), new T.MeshBasicMaterial({ color: 0xffb650, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending }));
          a.position.copy(base).multiplyScalar(1.006); a.lookAt(base.clone().multiplyScalar(3));
          globo.add(a); anillos.push(a);
        }
        var punto = new T.Sprite(new T.SpriteMaterial({ map: halo(), color: 0xffc878, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
        punto.position.copy(base).multiplyScalar(1.01); punto.scale.setScalar(0.17); globo.add(punto);
        sat = enEsfera(66, -30, 1.34);
        var sp = new T.Sprite(new T.SpriteMaterial({ map: halo(), color: 0xffffff, transparent: true, depthWrite: false, blending: T.AdditiveBlending }));
        sp.position.copy(sat); sp.scale.setScalar(0.13); globo.add(sp);
        var N = 60, pp = new Float32Array(N * 3), q = new Float32Array(N);
        for (i = 0; i < N; i++) { base.clone().lerp(sat, i / (N - 1)).toArray(pp, i * 3); q[i] = i / (N - 1); }
        var lg = new T.BufferGeometry();
        lg.setAttribute("position", new T.BufferAttribute(pp, 3)); lg.setAttribute("q", new T.BufferAttribute(q, 1));
        enlace = new T.Line(lg, new T.ShaderMaterial({
          transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { t: { value: 0 } },
          vertexShader: "attribute float q; varying float v; void main(){ v=q; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
          fragmentShader: "uniform float t; varying float v; void main(){ float d=fract(t*.45-v); gl_FragColor=vec4(1.,.8,.45,.14+pow(1.-d,8.)); }"
        }));
        globo.add(enlace);
      }
      return function (t) {
        var r = vertical ? mediaW * 1.05 : mediaH * (senal ? 0.98 : 0.7);
        sistema.scale.setScalar(r);
        if (senal) sistema.position.set(vertical ? mediaW * 0.35 : -mediaW * 0.66, vertical ? mediaH * 0.45 : -mediaH * 0.42, 0);
        else sistema.position.set(vertical ? mediaW * 0.45 : mediaW * 0.6, (vertical ? -0.62 : -0.18) * mediaH + scroll.s * mediaH * 0.5, 0);
        sistema.position.x -= raton.sx * 0.08; sistema.position.y += raton.sy * 0.06;
        incl.rotation.x = (senal ? -0.14 : 0.35) + raton.sy * 0.05;
        globo.rotation.y = (senal ? mirarA(vertical ? -30 : -53) + Math.sin(t * 0.12) * 0.07 : mirarA(0) + t * 0.035 + scroll.s * 1.6) + raton.sx * 0.08;
        orbitas.forEach(function (o) { o.userData.mover(t); });
        anillos.forEach(function (a, i) { var f = (t * 0.16 + i / 4) % 1; a.scale.setScalar(0.01 + f * 0.36); a.material.opacity = Math.pow(1 - f, 2) * 0.8; });
        if (enlace) enlace.material.uniforms.t.value = t;
        estrellas.position.set(-raton.sx * 0.25, raton.sy * 0.2 + scroll.s * 2, 0);
        opacidad = senal ? 0.62 : lerp(1, 0.3, suave(scroll.s * 5));
      };
    }

    /* ---------- destellos ----------
       Cada punto nace en un sitio al azar, brilla, se apaga y renace en otro distinto.
       Todo ocurre en la tarjeta gráfica con una sola llamada de dibujo. Quedan detrás de los planetas. */
    function crearDestellos(n) {
      var sem = new Float32Array(n * 3);
      for (var i = 0; i < n; i++) { sem[i * 3] = Math.random(); sem[i * 3 + 1] = 4.5 + Math.random() * 5.5; sem[i * 3 + 2] = Math.pow(Math.random(), 2.2); }
      var g = new T.BufferGeometry();
      g.setAttribute("position", new T.BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute("sem", new T.BufferAttribute(sem, 3));
      var p = new T.Points(g, new T.ShaderMaterial({
        transparent: true, depthWrite: false, blending: T.AdditiveBlending,
        uniforms: { t: { value: 0 }, dpr: { value: dpr }, asp: { value: 1 }, fuerza: { value: 1 } },
        vertexShader:
          "attribute vec3 sem; uniform float t, dpr, asp; varying float vA, vC;" +
          "float az(float x){ return fract(sin(x)*43758.5453); }" +
          "void main(){ float k=t/sem.y+sem.x*9., c=mod(floor(k),997.), f=fract(k); float s=c*12.99+sem.x*78.23;" +
          "vec2 h=vec2(az(s),az(s+37.7))*2.-1.; vA=smoothstep(0.,.16,f)*(1.-smoothstep(.2,.5,f)); vC=az(s+5.1);" +
          "gl_Position=projectionMatrix*viewMatrix*vec4(h*vec2(asp,1.)*6.4,-14.,1.);" +
          "gl_PointSize=(13.+sem.z*30.)*(.55+.45*vA)*dpr; }",
        fragmentShader:
          "uniform float fuerza; varying float vA, vC; void main(){ vec2 d=abs(gl_PointCoord-.5); float r=dot(d,d);" +
          "float n=exp(-r*420.)*1.5+exp(-r*46.)*.16; float e=(exp(-d.x*95.)*exp(-d.y*11.)+exp(-d.y*95.)*exp(-d.x*11.))*.6;" +
          "float b=smoothstep(.5,.3,max(d.x,d.y)); vec3 c=mix(vec3(.66,.82,1.),vec3(1.,.9,.74),step(.72,vC)); gl_FragColor=vec4(c,(n+e)*b*vA*fuerza); }"
      }));
      p.frustumCulled = false;
      return p;
    }

    /* =====================  DERIVA ENTRE ESTRELLAS (Galería)  ===================== */
    function escenaDeriva() {
      var a = crearEstrellas(movil ? 420 : 1900, 1); scene.add(a);
      var orb = [crearOrbita(5.2, 0.3, 0.22, 0.012, 0xffb650, 0.12), crearOrbita(6.6, 0.24, 0.12, -0.007, 0x7ba0ee, 0.1)];
      orb.forEach(function (o) { o.position.set(2, -1.5, -8); scene.add(o); });
      return function (t) {
        a.material.uniforms.viaje.value = t * 0.35 + scroll.s * 10;
        a.position.set(-raton.sx * 0.35, raton.sy * 0.25, 0);
        a.rotation.z = scroll.s * 0.08;
        orb.forEach(function (o) { o.userData.mover(t); o.position.x = 2 - raton.sx * 0.2; });
      };
    }

    var actualizar = {
      earth: escenaTierra, module: escenaModulo, lost: escenaPerdida, drift: escenaDeriva,
      orbits: function () { return escenaGlobo(false); }, signal: function () { return escenaGlobo(true); }
    }[tipo]();
    var destellos = crearDestellos(movil ? 14 : 26);
    scene.add(destellos);

    /* ---------- tamaño y entrada ---------- */
    function medir() {
      W = box.clientWidth; H = box.clientHeight;
      if (!W || !H) return;
      gl.setPixelRatio(dpr); gl.setSize(W, H, false);
      destellos.material.uniforms.asp.value = W / H; destellos.material.uniforms.dpr.value = dpr;
      cam.aspect = W / H; cam.updateProjectionMatrix();
      mediaH = Math.tan(cam.fov * Math.PI / 360) * cam.position.z; mediaW = mediaH * cam.aspect;
      vertical = W / H < 0.9;
      leerScroll();
    }
    function leerScroll() {
      var m = document.documentElement.scrollHeight - window.innerHeight;
      scroll.p = m > 0 ? clamp01(window.scrollY / m) : 0;
      pendiente = true;
    }
    window.addEventListener("resize", medir);
    window.addEventListener("scroll", leerScroll, { passive: true });
    if (!quieto && matchMedia("(hover: hover)").matches) {
      window.addEventListener("pointermove", function (e) {
        raton.x = e.clientX / window.innerWidth * 2 - 1; raton.y = e.clientY / window.innerHeight * 2 - 1;
      }, { passive: true });
    }

    /* ---------- bucle: se detiene con la pestaña oculta y baja resolución si va lento ---------- */
    var previo = 0, reloj = 0, lentos = 0, cuadros = 0, vivo = false, id = 0;
    /* 60 fotogramas por segundo mientras se usa la página; al dejarla quieta baja a 30 y ahorra batería */
    var uso = performance.now();
    ["scroll", "pointermove", "pointerdown", "touchmove", "keydown"].forEach(function (e) {
      window.addEventListener(e, function () { uso = performance.now(); }, { passive: true });
    });
    function cuadro(ahora) {
      id = requestAnimationFrame(cuadro);
      if (quieto && !pendiente) return;
      var minimo = ahora - uso > (movil ? 1800 : 6000) && (movil || ligero) ? 1000 / 32 : 1000 / 64;
      if (ahora - previo < minimo - 2) return;
      var dt = Math.min(0.05, (ahora - previo) / 1000), real = ahora - previo;
      previo = ahora;
      if (!quieto) reloj += dt;
      var k = quieto ? 1 : 1 - Math.exp(-dt * 5);
      raton.sx = lerp(raton.sx, raton.x, k * 0.6); raton.sy = lerp(raton.sy, raton.y, k * 0.6);
      scroll.s = vivo ? lerp(scroll.s, scroll.p, k) : scroll.p;
      pendiente = false;
      actualizar(quieto ? 6 : reloj, dt);
      destellos.material.uniforms.t.value = quieto ? 6 : reloj;
      destellos.material.uniforms.fuerza.value = Math.min(1.8, 1 / Math.max(0.3, opacidad));
      gl.render(scene, cam);
      if (vivo) canvas.style.opacity = opacidad.toFixed(3);
      if (!vivo) {
        vivo = true; box.classList.add("is-live");
        setTimeout(function () { canvas.style.transition = "none"; pendiente = true; }, 1500);
      }
      cuadros++;
      if (real > minimo + 26 && real < 400) lentos++;
      if (cuadros === 60) {
        if (lentos > 30 && dpr > 0.8) { dpr = Math.max(0.75, dpr - 0.35); medir(); }
        cuadros = lentos = 0;
      }
    }
    document.addEventListener("visibilitychange", function () {
      cancelAnimationFrame(id);
      if (!document.hidden) { previo = performance.now(); id = requestAnimationFrame(cuadro); }
    });
    canvas.addEventListener("webglcontextlost", function () { cancelAnimationFrame(id); box.classList.remove("is-live"); canvas.remove(); });

    medir();
    id = requestAnimationFrame(cuadro);
  }
})();

/* ==========================================================================
   ESFERA TÉRMICA · Tierra de la sección "Del calor al frío" (index.html)
   Un lienzo pequeño, detrás del dibujo de la órbita. Mezcla el mapa real de la
   Tierra con un mapa de calor: ámbar donde da el Sol, azul donde no llega.
   Solo se dibuja mientras está en pantalla. Sin WebGL queda la esfera sencilla.
   ========================================================================== */
(function () {
  "use strict";
  var TEX = document.currentScript.src.replace(/js\/[^\/]*$/, "assets/textures/");
  var c = document.getElementById("sim-globe");
  if (!c) return;
  var quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var tactil = matchMedia("(max-width: 860px), (pointer: coarse)").matches;
  var gl, uT, uR, visible = false, id = 0, previo = 0, giro = 0, listas = 0;

  var VS = "#version 300 es\nin vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }";
  var FS = ["#version 300 es",
    "precision highp float; uniform vec2 R; uniform float t; uniform sampler2D dia, mas, noc; out vec4 o;",
    "float h(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }",
    "float n(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);",
    "  return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),",
    "             mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }",
    "vec2 uv(vec3 p){ return vec2(atan(p.z,-p.x)/6.28318, acos(clamp(p.y,-1.,1.))/3.14159); }",
    // paleta de cámara térmica: noche añil, azul, cian, crema, ámbar y blanco cálido
    "vec3 calor(float k){ vec3 c=mix(vec3(.03,.05,.2),vec3(.04,.2,.56),smoothstep(0.,.3,k)); c=mix(c,vec3(.2,.62,.86),smoothstep(.26,.5,k)); c=mix(c,vec3(.93,.74,.56),smoothstep(.46,.66,k));",
    "  c=mix(c,vec3(1.,.56,.16),smoothstep(.62,.84,k)); return mix(c,vec3(1.,.86,.62),smoothstep(.86,1.,k)); }",
    "void main(){",
    "  vec2 q=(gl_FragCoord.xy/R-.5)*vec2(400.,320.)/137.; float d=length(q), px=400./137./R.x; vec3 S=normalize(vec3(-1.,.12,.36));",
    "  vec3 col=vec3(0); float alfa=0.;",
    // sombra de la Tierra: un cono que se difumina al alejarse
    "  float so=smoothstep(1.02,.45,abs(q.y)+max(q.x-.9,0.)*.5)*smoothstep(-.1,.3,q.x)*(1.-smoothstep(.95,1.44,q.x)); alfa=so*.7;",
    // atmósfera: capa fina brillante y halo ancho, cálidos hacia el Sol y azules hacia la noche
    "  float al=max(d-1.,0.), lado=dot(q/max(d,.001),normalize(S.xy)), sl=smoothstep(-.55,.7,lado);",
    "  vec3 at=mix(vec3(.2,.5,1.),vec3(.62,.82,1.),sl)*exp(-al/.018)*(.1+.95*sl)+mix(vec3(.12,.34,.95),vec3(1.,.66,.34),smoothstep(.2,1.,lado)*.65)*exp(-al/.06)*(.05+.42*sl);",
    "  at*=smoothstep(1.46,1.2,d); col+=at; alfa=max(alfa,clamp(max(at.r,max(at.g,at.b)),0.,1.));",
    "  if(d<1.+px*1.5){ vec2 qq=q/max(1.,d+.0005); vec3 N=vec3(qq,sqrt(max(0.,1.-dot(qq,qq))));",
    "    float a=t, ci=cos(.41),si=sin(.41), cl=cos(.42),sl2=sin(.42); vec3 p=vec3(N.x*ci+N.y*si,-N.x*si+N.y*ci,N.z); vec3 s=vec3(S.x*ci+S.y*si,-S.x*si+S.y*ci,S.z);",
    "    p=vec3(p.x,p.y*cl+p.z*sl2,-p.y*sl2+p.z*cl); s=vec3(s.x,s.y*cl+s.z*sl2,-s.y*sl2+s.z*cl);",
    "    mat2 g=mat2(cos(a),-sin(a),sin(a),cos(a)); p.xz=g*p.xz; s.xz=g*s.xz;",
    // la costura del mapa se evita eligiendo la coordenada con derivada más suave
    "    vec2 u=uv(p); vec2 dx=dFdx(u),dy=dFdy(u); dx.x-=round(dx.x); dy.x-=round(dy.x);",
    "    vec2 v=uv(normalize(p+s*.012));",
    "    vec3 di=textureGrad(dia,u,dx,dy).rgb, di2=textureGrad(dia,v,dx,dy).rgb; float nu=textureGrad(mas,u,dx,dy).g, nu2=textureGrad(mas,uv(normalize(p+s*.03)),dx,dy).g, ci2=textureGrad(noc,u,dx,dy).r;",
    "    float tierra=smoothstep(-.02,.06,max(di.r,di.g)-di.b*.92), fino=n(p*34.)*.6+n(p*71.)*.4;",
    "    float rel=(dot(di,vec3(.333))-dot(di2,vec3(.333)))*2.2*tierra+(fino-.5)*.22*tierra;",
    "    float nl=dot(N,S), luz=smoothstep(-.1,.75,nl+rel*smoothstep(-.1,.3,nl)), nube=smoothstep(.2,.9,nu+(fino-.5)*.25), nv=N.z;",
    "    vec3 sup=(di*1.2/(1.+di*.45))*(1.-smoothstep(.3,.9,nu2)*.35); sup=mix(sup,vec3(.8,.85,.92),nube*.8);",
    // temperatura: manda el Sol; la tierra se calienta más que el mar y las nubes enfrían
    "    float k=smoothstep(-.5,1.,nl)*.86+.05; k+=(tierra-.4)*.13*smoothstep(-.3,.6,nl)-nube*.12+(fino-.5)*.07+rel*.12; k=clamp(k,0.,1.);",
    "    vec3 te=calor(k); float gris=dot(sup,vec3(.3,.59,.11));",
    "    vec3 c=sup*(luz*1.12+.012)*vec3(1.,.97,.92); c=mix(c,te*(.3+gris*1.05)*(.42+luz*.62),.6); c+=te*(.05+.13*smoothstep(.5,-.4,nl));",
    "    vec3 H=normalize(S+vec3(0,0,1)); c+=vec3(1.,.84,.6)*pow(max(dot(N,H),0.),48.)*(1.-tierra)*(1.-nube)*.3*luz;",
    "    c+=vec3(1.,.45,.2)*exp(-pow((nl-.04)/.1,2.))*.05*(.5+nube);",
    "    c+=vec3(1.,.7,.36)*smoothstep(.16,.6,ci2)*(1.-smoothstep(-.2,.04,nl))*(1.-nube*.6)*1.1;",
    "    float fr=pow(1.-nv,2.6); c+=mix(vec3(.16,.42,1.),vec3(.6,.82,1.),sl)*fr*(.14+.7*smoothstep(-.4,.5,nl)); c*=mix(.72,1.,smoothstep(0.,.35,nv));",
    "    float b=1.-smoothstep(1.-px,1.+px*1.5,d); col=mix(col,c,b); alfa=mix(alfa,1.,b); }",
    "  col+=(h(vec3(gl_FragCoord.xy,1.))-.5)/160.*alfa; o=vec4(clamp(col,0.,1.),alfa); }"].join("\n");

  function iniciar() {
    gl = c.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) return false;
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]].forEach(function (x) { var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s); gl.attachShader(p, s); });
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return false;
    gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var a = gl.getAttribLocation(p, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    var aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    uT = gl.getUniformLocation(p, "t"); uR = gl.getUniformLocation(p, "R");
    [["dia", "earth-day.webp"], ["mas", "earth-mask.webp"], ["noc", "earth-night-2k.webp"]].forEach(function (x, i) {
      var im = new Image();
      im.onload = function () {
        gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); if (aniso) gl.texParameteri(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.uniform1i(gl.getUniformLocation(p, x[0]), i);
        if (++listas === 3) { medir(); arrancar(); }
      };
      im.src = TEX + x[1];
    });
    c.addEventListener("webglcontextlost", function () { cancelAnimationFrame(id); listas = 0; c.parentNode.classList.remove("is-live"); });
    new ResizeObserver(medir).observe(c);
    return true;
  }
  function medir() {
    var k = Math.min(window.devicePixelRatio || 1, tactil ? 1.5 : 2), w = Math.round(c.clientWidth * k), h = Math.round(c.clientHeight * k);
    if (!w || !h) return;
    c.width = w; c.height = h; gl.viewport(0, 0, w, h); gl.uniform2f(uR, w, h);
    if (listas === 3) pintar();
  }
  function pintar() { gl.uniform1f(uT, 2.2 - giro); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  function arrancar() {
    if (listas < 3 || !visible) return;
    pintar(); c.parentNode.classList.add("is-live");
    cancelAnimationFrame(id);
    if (!quieto) { previo = performance.now(); id = requestAnimationFrame(cuadro); }
  }
  function cuadro(ahora) {
    if (!visible || listas < 3) return;
    id = requestAnimationFrame(cuadro);
    if (ahora - previo < 31) return; // gira despacio: 30 imágenes por segundo bastan
    giro += Math.min(80, ahora - previo) * 0.00007; previo = ahora; pintar();
  }
  var preparada = false;
  new IntersectionObserver(function (es) { // se prepara un poco antes de llegar
    if (preparada || !es[0].isIntersecting) return;
    preparada = true;
    try { iniciar(); } catch (e) { /* queda la esfera sencilla */ }
  }, { rootMargin: "500px" }).observe(c);
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) arrancar(); }).observe(c);
})();
