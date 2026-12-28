/* ==========================================================================
   LNA SPACE · Animación de entrada (solo en index.html)
   La Tierra y Argos en órbita, en 0,9 segundos. Todo se dibuja con un único
   programa de WebGL de unos 5 KB: no descarga librerías, texturas ni modelos,
   así que arranca al instante aunque la conexión sea lenta.

   SALE:    al entrar directamente en Inicio por primera vez y al recargarlo.
   NO SALE: si se llega desde otra página de la web, con atrás/adelante,
            con "reducir movimiento" activado o sin WebGL.
   ========================================================================== */
(function () {
  "use strict";
  var DURACION = 900; // milisegundos
  var raiz = document.documentElement, visto = null, nav = {};
  var listo; window.LNA_INTRO = new Promise(function (r) { listo = r; });

  try { visto = sessionStorage.getItem("lna-visita"); sessionStorage.setItem("lna-visita", "1"); } catch (e) { /* modo privado */ }
  try { nav = performance.getEntriesByType("navigation")[0] || {}; } catch (e) { /* navegador antiguo */ }
  var interna = document.referrer.indexOf(location.origin + "/") === 0;
  var toca = nav.type === "reload" || (nav.type !== "back_forward" && !interna && !visto);
  if (!toca || matchMedia("(prefers-reduced-motion: reduce)").matches) return listo();

  var c = document.createElement("canvas"), gl = c.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return listo();
  c.className = "intro"; c.setAttribute("aria-hidden", "true");

  var FS = [
    "precision highp float; uniform vec2 R; uniform float P;",
    "float h3(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }",
    "float n3(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);",
    "  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),",
    "             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }",
    "float fbm(vec3 p){ return n3(p)*.5+n3(p*2.1+3.)*.27+n3(p*4.3+7.)*.15+n3(p*8.7+1.)*.08; }",
    "mat3 ry(float a){ float s=sin(a),c=cos(a); return mat3(c,0,-s, 0,1,0, s,0,c); }",
    "mat3 rx(float a){ float s=sin(a),c=cos(a); return mat3(1,0,0, 0,c,s, 0,-s,c); }",
    // intersección rayo-caja: devuelve distancia y normal
    "float caja(vec3 o, vec3 d, vec3 b, out vec3 n){ vec3 m=1./d, k=abs(m)*b, a=-m*o-k, z=-m*o+k; float e=max(max(a.x,a.y),a.z), s=min(min(z.x,z.y),z.z);",
    "  if(e>s||s<0.) return 1e5; n=-sign(d)*step(a.yzx,a.xyz)*step(a.zxy,a.xyz); return e; }",
    "void main(){",
    "  vec2 q=(2.*gl_FragCoord.xy-R)/R.y; float as=R.x/R.y, e=1.-pow(1.-P,3.);",
    "  vec3 S=normalize(vec3(.42,.66,-.34)), ro=vec3(0,0,10), rd=normalize(vec3(q*.268,-1.));",
    // La Tierra termina donde empieza la portada, para que el fundido encaje
    "  bool v=as<.9; float f=e*e*(3.-2.*e);",
    "  vec3 C=mix(vec3(0,-.15,0),v?vec3(.35*as,-1.3,0):vec3(.68*as,-.95,0),f)*2.68; float r=mix(v?.42:.8,v?1.12:1.56,f)*2.68*mix(.82,1.,e);",
    "  vec3 col=vec3(.0118,.0235,.043);",
    "  vec2 g=(q+vec2(e*.7,-e*.18))*22.; vec2 id=floor(g); float s1=h3(vec3(id,1.)); vec2 of=(vec2(h3(vec3(id,2.)),h3(vec3(id,3.)))-.5)*.7;",
    "  vec2 dl=fract(g)-.5-of; float est=mix(5.,1.,P); col+=step(.93,s1)*smoothstep(.07,0.,length(dl*vec2(1./est,1.)))*(s1-.78)*4.;",
    "  vec3 oc=ro-C; float b=dot(oc,rd), D=b*b-dot(oc,oc)+r*r, tT=1e5;",
    "  float lim=length(oc-rd*b)/r; vec3 pl=normalize(oc-rd*b); float sl=smoothstep(-.42,.75,dot(pl,S));",
    "  if(D>0.){ tT=-b-sqrt(D); vec3 N=normalize(ro+rd*tT-C); vec3 p=ry(-2.6+e*3.1)*rx(-.35)*N;",
    "    float nl=dot(N,S), t=fbm(p*2.2+1.7), tierra=smoothstep(.5,.56,t), nube=smoothstep(.5,.78,fbm(p*3.4+9.+t));",
    "    float luz=smoothstep(-.06,.42,nl); vec3 su=mix(vec3(.015,.075,.19),mix(vec3(.13,.2,.1),vec3(.4,.32,.2),smoothstep(.56,.72,t)),tierra);",
    "    vec3 sf=mix(su*luz*1.3,vec3(.8,.88,1.)*luz*.92,nube*.8);",
    "    float ciu=tierra*smoothstep(.6,.9,n3(p*95.))*smoothstep(.45,.75,n3(p*13.+4.))*(1.-nube);",
    "    sf+=(1.-smoothstep(-.16,.06,nl))*(vec3(1.,.66,.3)*ciu*2.6+su*vec3(.1,.14,.22));",
    "    sf+=vec3(.24,.56,1.)*pow(1.-max(-dot(N,rd),0.),3.2)*(smoothstep(-.35,.45,nl)+.07); col=sf; }",
    "  else { float al=lim-1.; col+=vec3(.42,.74,1.)*exp(-al/.0085)*(sl*1.25+.05)+vec3(.12,.36,.95)*exp(-al/.042)*sl*.62; }",
    // Argos en órbita: pasa por detrás y cruza por delante de la cámara
    "  float w=mix(v?3.:3.75,v?.8:.55,mix(P,1.-pow(1.-P,2.),.35)); mat3 O=rx(v?-1.15:-.36); float ro2=r*(v?1.2:1.42);",
    "  for(int i=0;i<44;i++){ float u=float(i)/44., wi=w+u*1.4; vec3 X=C+O*vec3(cos(wi)*ro2,0.,sin(wi)*ro2); vec3 L=X-ro; float z=dot(L,rd); if(z>0.&&z<tT){ float d2=length(L-rd*z); col+=vec3(1.,.72,.34)*.0011/(d2*d2+.0034)*pow(1.-u,2.)*(1.-P*.6)*1.3; } }",
    "  vec3 A=C+O*vec3(cos(w)*ro2,0.,sin(w)*ro2); mat3 M=rx(.55+P*.9)*ry(.8+P*2.6); vec3 o=(ro-A)*M, d=rd*M; float k=(v?.2:.3); o/=k; vec3 n,n2,n3b; float tA=1e5; vec3 mc=vec3(0),mn=vec3(0);",
    "  float a1=caja(o,d,vec3(1.,.42,.9),n); if(a1<1e4){ vec3 p=o+d*a1; tA=a1; mn=n; vec2 bo=abs(p.xz)/vec2(1.,.9); float esq=step(.8,bo.x)*step(.8,bo.y);",
    "    mc=vec3(.7,.75,.82); if(abs(n.x)>.5) mc=vec3(.95,.66,.26)*(.65+.6*n3(p*9.)); if(n.y>.5&&esq<.5&&max(bo.x,bo.y)<.9) mc=mix(vec3(.03,.36,.18),vec3(.05,.06,.08),step(.55,n3(floor(p*5.)*1.7))); if(esq>.5) mc=vec3(.08,.48,.92); }",
    "  float a2=caja(o,d,vec3(3.3,.035,.62),n2); if(a2<tA){ vec3 p=o+d*a2; tA=a2; mn=n2; vec2 ce=fract(p.xz*vec2(2.6,3.2)); mc=mix(vec3(.05,.13,.36),vec3(.5,.68,.95),max(step(.92,ce.x),step(.9,ce.y))); }",
    "  float a3=caja(o-vec3(.4,0.,1.5),d,vec3(.06,.06,.7),n3b); if(a3<tA){ tA=a3; mn=n3b; mc=vec3(1.,.8,.5); }",
    "  if(tA<1e4&&tA*k<tT){ vec3 N=M*mn; float lu=max(dot(N,normalize(vec3(.5,.7,.6))),0.); col=mc*(.24+1.05*lu)+vec3(.35,.6,1.)*.22*max(dot(N,vec3(-.8,.1,.3)),0.)+pow(max(dot(reflect(rd,N),normalize(vec3(.5,.7,.6))),0.),24.)*.8; }",
    "  gl_FragColor=vec4(pow(clamp(col,0.,1.),vec3(.94)),1.);",
    "}"].join("\n");

  function compilar(tipo, src) { var s = gl.createShader(tipo); gl.shaderSource(s, src); gl.compileShader(s); return s; }
  var p = gl.createProgram();
  gl.attachShader(p, compilar(gl.VERTEX_SHADER, "attribute vec2 a; void main(){ gl_Position=vec4(a,0.,1.); }"));
  gl.attachShader(p, compilar(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return listo();
  gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(gl.getAttribLocation(p, "a"), 2, gl.FLOAT, false, 0, 0);

  // Resolución contenida: a esta velocidad no se nota y garantiza fluidez
  var esc = Math.min(1, Math.sqrt(1.1e6 / (innerWidth * innerHeight))) * Math.min(1.25, window.devicePixelRatio || 1);
  c.width = Math.round(innerWidth * esc); c.height = Math.round(innerHeight * esc);
  gl.viewport(0, 0, c.width, c.height);
  gl.uniform2f(gl.getUniformLocation(p, "R"), c.width, c.height);
  var uP = gl.getUniformLocation(p, "P"), ini = 0, fin = false;

  function acabar() {
    if (fin) return; fin = true;
    c.remove(); raiz.classList.remove("con-intro"); listo();
    var ext = gl.getExtension("WEBGL_lose_context"); if (ext) ext.loseContext();
  }
  raiz.classList.add("con-intro");
  raiz.appendChild(c);
  gl.uniform1f(uP, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);

  requestAnimationFrame(function cuadro(t) {
    if (fin) return;
    if (!ini) ini = t;
    var k = Math.min(1, (t - ini) / DURACION);
    gl.uniform1f(uP, k); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (k > 0.68) { // el fundido forma parte de los 0,9 s
      raiz.classList.remove("con-intro");
      c.style.opacity = (1 - k) / 0.32;
    }
    if (k < 1) requestAnimationFrame(cuadro); else acabar();
  });
  setTimeout(acabar, DURACION + 900); // seguro por si el dispositivo se atasca
})();
