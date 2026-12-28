/* ==========================================================================
   LNA SPACE · Traducciones (ES · EN · VA)

   CAMBIAR UN TEXTO: busca la frase y edítala entre comillas en cada idioma.
   AÑADIR UN IDIOMA (por ejemplo francés):
     1. Añade una línea en IDIOMAS:   fr: { html: "fr", detecta: ["fr"] }
     2. Añade  fr: "..."  en cada texto (si falta alguno, sale en español).
     3. Añade <button type="button" data-lang="fr">FR</button> en el selector
        de cada página HTML.
   ========================================================================== */
(function () {
  "use strict";

  var IDIOMAS = {
    es: { html: "es", detecta: ["es"] },
    en: { html: "en", detecta: ["en"] },
    va: { html: "ca-valencia", detecta: ["ca", "va"] }
  };
  var POR_DEFECTO = "es";
  var CLAVE = "lna-idioma";

  var TEXTOS = {
    /* ---------- Títulos y descripciones para buscadores ---------- */
    "meta.home.title": { es: "LNA Space · Proyecto Argos", en: "LNA Space · Project Argos", va: "LNA Space · Projecte Argos" },
    "meta.home.desc": { es: "Equipo de estudiantes del Grau de Castelló que desarrolla Argos, un módulo experimental que mide luz y temperatura para operar en el espacio.", en: "A student team from Grau de Castelló building Argos, an experimental module that measures light and temperature and is designed to work in space.", va: "Equip d'estudiants del Grau de Castelló que desenvolupa Argos, un mòdul experimental que mesura llum i temperatura per a operar a l'espai." },
    "meta.argos.title": { es: "Proyecto Argos · LNA Space", en: "Project Argos · LNA Space", va: "Projecte Argos · LNA Space" },
    "meta.argos.desc": { es: "Cómo funciona Argos: estructura, electrónica, sensores, telemetría y comunicaciones, fases del proyecto y línea temporal.", en: "How Argos works: structure, electronics, sensors, telemetry and communications, project phases and timeline.", va: "Com funciona Argos: estructura, electrònica, sensors, telemetria i comunicacions, fases del projecte i línia temporal." },
    "meta.mision.title": { es: "Misión y equipo · LNA Space", en: "Mission and team · LNA Space", va: "Missió i equip · LNA Space" },
    "meta.mision.desc": { es: "La historia, la visión y el equipo de LNA Space: Izan Trigueros Sanfélix, Nicole Valero Staicu, Daniel Bou Traver, Bianca Císcar Pérez y Javier Sales Caminero.", en: "The story, vision and team of LNA Space: Izan Trigueros Sanfélix, Nicole Valero Staicu, Daniel Bou Traver, Bianca Císcar Pérez and Javier Sales Caminero.", va: "La història, la visió i l'equip de LNA Space: Izan Trigueros Sanfélix, Nicole Valero Staicu, Daniel Bou Traver, Bianca Císcar Pérez i Javier Sales Caminero." },
    "meta.galeria.title": { es: "Novedades y Galería · LNA Space", en: "News and Gallery · LNA Space", va: "Novetats i Galeria · LNA Space" },
    "meta.galeria.desc": { es: "Últimas noticias de LNA Space y el Proyecto Argos, y galería de imágenes en alta calidad para descargar.", en: "The latest news from LNA Space and Project Argos, plus a gallery of high-quality images to download.", va: "Últimes notícies de LNA Space i el Projecte Argos, i galeria d'imatges en alta qualitat per a descarregar." },
    "meta.contacto.title": { es: "Contacto y colaboraciones · LNA Space", en: "Contact and partnerships · LNA Space", va: "Contacte i col·laboracions · LNA Space" },
    "meta.contacto.desc": { es: "Escribe a LNA Space para patrocinar, colaborar, pedir material de prensa o preguntar por Argos.", en: "Write to LNA Space to sponsor, partner, request press material or ask about Argos.", va: "Escriu a LNA Space per a patrocinar, col·laborar, demanar material de premsa o preguntar per Argos." },
    "meta.404.title": { es: "Página no encontrada · LNA Space", en: "Page not found · LNA Space", va: "Pàgina no trobada · LNA Space" },

    /* ---------- Navegación y pie ---------- */
    "nav.skip": { es: "Saltar al contenido", en: "Skip to content", va: "Saltar al contingut" },
    "nav.label": { es: "Navegación principal", en: "Main navigation", va: "Navegació principal" },
    "nav.lang": { es: "Idioma", en: "Language", va: "Idioma" },
    "nav.home": { es: "Inicio", en: "Home", va: "Inici" },
    "nav.word": { es: "Menú", en: "Menu", va: "Menú" },
    "nav.argos": { es: "Argos", en: "Argos", va: "Argos" },
    "nav.mision": { es: "Misión", en: "Mission", va: "Missió" },
    "nav.galeria": { es: "Novedades", en: "News", va: "Novetats" },
    "nav.contacto": { es: "Contacto", en: "Contact", va: "Contacte" },
    "nav.logo": { es: "LNA Space, ir al inicio", en: "LNA Space, go to home page", va: "LNA Space, anar a l'inici" },
    "nav.top": { es: "Volver arriba", en: "Back to top", va: "Tornar a dalt" },
    "foot.text": { es: "Estudiantes del Grau de Castelló rumbo al espacio.", en: "Students from Grau de Castelló, bound for space.", va: "Estudiants del Grau de Castelló rumb a l'espai." },
    "foot.pages": { es: "Páginas", en: "Pages", va: "Pàgines" },
    "foot.social": { es: "Redes", en: "Social media", va: "Xarxes" },
    "foot.credit": { es: "Imágenes de la Tierra: NASA", en: "Earth imagery: NASA", va: "Imatges de la Terra: NASA" },

    /* ---------- Inicio ---------- */
    "home.title": { es: "Del aula al espacio", en: "From the classroom to space", va: "De l'aula a l'espai" },
    "home.lede": { es: "Ciencia real impulsada por la curiosidad.", en: "Real science, driven by curiosity.", va: "Ciència real impulsada per la curiositat." },
    "home.intro": {
      es: "Somos un equipo de estudiantes desarrollando <b>Argos</b>, una carga útil diseñada para integrarse en un satélite en órbita. Nuestro objetivo es estudiar cómo influye la iluminación solar en la temperatura extrema que alcanzan los objetos en el espacio. Desde el aula, diseñamos tecnología real para comprender el entorno orbital.",
      en: "We are a team of students developing <b>Argos</b>, a payload designed to be integrated into a satellite in orbit. Our goal is to study how sunlight influences the extreme temperatures that objects reach in space. From the classroom, we design real technology to understand the orbital environment.",
      va: "Som un equip d'estudiants que desenvolupa <b>Argos</b>, una càrrega útil dissenyada per a integrar-se en un satèl·lit en òrbita. El nostre objectiu és estudiar com influïx la il·luminació solar en la temperatura extrema que assolixen els objectes en l'espai. Des de l'aula, dissenyem tecnologia real per a comprendre l'entorn orbital."
    },
    "home.cta1": { es: "Conoce Argos", en: "Meet Argos", va: "Coneix Argos" },
    "home.cta2": { es: "Colabora", en: "Partner with us", va: "Col·labora" },

    "sim.title": { es: "Del calor al frío en 95 minutos", en: "From heat to cold in 95 minutes", va: "De la calor al fred en 95 minuts" },
    "sim.lede": { es: "Mueve el satélite y cambia su acabado.", en: "Move the satellite and change its finish.", va: "Mou el satèl·lit i canvia el seu acabat." },
    "sim.lede.touch": { es: "Desliza el control y mira cómo cambia.", en: "Slide the control and watch it change.", va: "Llisca el control i mira com canvia." },
    "sim.light": { es: "Luz solar", en: "Sunlight", va: "Llum solar" },
    "sim.temp": { es: "Temperatura", en: "Temperature", va: "Temperatura" },
    "sim.finish": { es: "Acabado", en: "Finish", va: "Acabat" },
    "sim.black": { es: "Pintura negra", en: "Black paint", va: "Pintura negra" },
    "sim.white": { es: "Pintura blanca", en: "White paint", va: "Pintura blanca" },
    "sim.alu": { es: "Aluminio pulido", en: "Polished aluminium", va: "Alumini polit" },
    "sim.scrub": { es: "Minuto de la órbita", en: "Minute of the orbit", va: "Minut de l'òrbita" },
    "sim.day": { es: "Al sol", en: "In sunlight", va: "Al sol" },
    "sim.night": { es: "En sombra", en: "In shadow", va: "En ombra" },
    "sim.minute": { es: "Minuto", en: "Minute", va: "Minut" },
    "sim.note": { es: "Simulación ilustrativa: no son datos de Argos.", en: "Illustrative simulation: this is not Argos data.", va: "Simulació il·lustrativa: no són dades d'Argos." },

    "sum.title": { es: "Luz y temperatura, a la vez", en: "Light and temperature, together", va: "Llum i temperatura, alhora" },
    "sum.p1": { es: "Un módulo autónomo que viaja dentro de un satélite.", en: "A self-running module that rides inside a satellite.", va: "Un mòdul autònom que viatja dins d'un satèl·lit." },
    "sum.link": { es: "Míralo por dentro", en: "See inside", va: "Mira'l per dins" },
    "sum.alt": { es: "Modelo 3D del módulo Argos: caja de aluminio con esquinas azules, placas electrónicas y una sonda que sale del lateral", en: "3D model of the Argos module: an aluminium box with blue corners, circuit boards and a probe coming out of one side", va: "Model 3D del mòdul Argos: caixa d'alumini amb cantons blaus, plaques electròniques i una sonda que ix pel lateral" },

    "met.title": { es: "Probado de verdad", en: "Tested for real", va: "Provat de veritat" },
    "met.temp": { es: "Superados por Argos 2.0.", en: "Exceeded by Argos 2.0.", va: "Superats per Argos 2.0." },
    "met.hours": { es: "Y más, sin parar", en: "And more, non-stop", va: "I més, sense parar" },
    "met.awards": { es: "Segundos premios", en: "Second prizes", va: "Segons premis" },
    "met.vila": { es: "Segundo premio TEC entre 55 proyectos.", en: "Second TEC prize among 55 projects.", va: "Segon premi TEC entre 55 projectes." },
    "met.azoka": { es: "Argos en directo, al aire libre.", en: "Argos running live, outdoors.", va: "Argos en directe, a l'aire lliure." },

    "log.title": { es: "Lo último", en: "The latest", va: "L'últim" },
    "log.all": { es: "Ver todas", en: "See all", va: "Vore totes" },


    "partners.title": { es: "Con el apoyo de", en: "Supported by", va: "Amb el suport de" },
    "partners.collab": { es: "Colaborador", en: "Partner", va: "Col·laborador" },
    "partners.sponsor": { es: "Patrocinador", en: "Sponsor", va: "Patrocinador" },
    "partners.school": { es: "Nuestro instituto", en: "Our school", va: "El nostre institut" },

    "cta.title": { es: "Ayúdanos a llevar Argos al espacio", en: "Help us take Argos to space", va: "Ajuda'ns a portar Argos a l'espai" },
    "cta.text": { es: "Materiales, ensayos, financiación o experiencia: todo suma.", en: "Materials, testing, funding or know-how: it all adds up.", va: "Materials, assajos, finançament o experiència: tot suma." },
    "cta.sponsor": { es: "Quiero patrocinar", en: "Become a sponsor", va: "Vull patrocinar" },
    "cta.mail": { es: "Preguntar", en: "Ask us", va: "Preguntar" },

    /* ---------- Argos ---------- */
    "argos.title": { es: "Un termómetro y un ojo para el espacio", en: "A thermometer and an eye for space", va: "Un termòmetre i un ull per a l'espai" },
    "argos.lede": { es: "Mide la luz que recibe y el calor que provoca.", en: "It measures the light it receives and the heat it causes.", va: "Mesura la llum que rep i la calor que provoca." },
    "argos.fallback": { es: "Tu dispositivo no puede mostrar el modelo 3D, pero toda la información está aquí debajo.", en: "Your device cannot display the 3D model, but all the information is below.", va: "El teu dispositiu no pot mostrar el model 3D, però tota la informació està ací baix." },
    "part.1.t": { es: "Estructura", en: "Structure", va: "Estructura" },
    "part.1.p": { es: "Una caja de aluminio con capas aislantes.", en: "An aluminium box with insulating layers.", va: "Una caixa d'alumini amb capes aïllants." },
    "part.1.a": { es: "<b>Ligera.</b> Ocupa poco dentro del satélite.", en: "<b>Light.</b> Takes up little room in the satellite.", va: "<b>Lleugera.</b> Ocupa poc dins del satèl·lit." },
    "part.1.b": { es: "<b>Verificada.</b> Con maquetas impresas en 3D.", en: "<b>Verified.</b> With 3D-printed mock-ups.", va: "<b>Verificada.</b> Amb maquetes impreses en 3D." },
    "part.2.t": { es: "Electrónica", en: "Electronics", va: "Electrònica" },
    "part.2.p": { es: "Un cerebro basado en Arduino que trabaja solo.", en: "An Arduino-based brain that runs on its own.", va: "Un cervell basat en Arduino que treballa sol." },
    "part.2.a": { es: "<b>Argos 2.0.</b> Más potente y resistente.", en: "<b>Argos 2.0.</b> More powerful and resilient.", va: "<b>Argos 2.0.</b> Més potent i resistent." },
    "part.2.b": { es: "<b>Validada.</b> Pieza a pieza, en abril de 2026.", en: "<b>Validated.</b> Piece by piece, in April 2026.", va: "<b>Validada.</b> Peça a peça, a l'abril de 2026." },
    "part.3.t": { es: "Sensores", en: "Sensors", va: "Sensors" },
    "part.3.p": { es: "Dos lecturas simultáneas para ver cómo una arrastra a la otra.", en: "Two simultaneous readings, to see how one drives the other.", va: "Dos lectures simultànies per a vore com una arrossega l'altra." },
    "part.3.a": { es: "<b>Luz.</b> Cuánta energía llega.", en: "<b>Light.</b> How much energy arrives.", va: "<b>Llum.</b> Quanta energia arriba." },
    "part.3.b": { es: "<b>Temperatura.</b> Hasta más de 250 °C.", en: "<b>Temperature.</b> Up to more than 250 °C.", va: "<b>Temperatura.</b> Fins a més de 250 °C." },
    "part.4.t": { es: "Telemetría", en: "Telemetry", va: "Telemetria" },
    "part.4.p": { es: "Guarda cada dato a bordo y lo analizamos en tierra.", en: "It stores every reading on board and we analyse it on the ground.", va: "Guarda cada dada a bord i l'analitzem en terra." },
    "part.4.a": { es: "<b>24 horas seguidas.</b> El primer ensayo completo.", en: "<b>24 hours non-stop.</b> The first full test.", va: "<b>24 hores seguides.</b> El primer assaig complet." },
    "part.4.b": { es: "<b>Software propio.</b> Hecho por el equipo.", en: "<b>Our own software.</b> Built by the team.", va: "<b>Programari propi.</b> Fet per l'equip." },
    "part.5.t": { es: "Comunicaciones", en: "Communications", va: "Comunicacions" },
    "part.5.p": { es: "El satélite le da energía; un sistema interno conecta sus partes.", en: "The satellite powers it; an internal system links its parts.", va: "El satèl·lit li dona energia; un sistema intern connecta les seues parts." },
    "part.5.a": { es: "<b>Enlace interno.</b> Probado en verano de 2025.", en: "<b>Internal link.</b> Tested in summer 2025.", va: "<b>Enllaç intern.</b> Provat a l'estiu de 2025." },
    "part.5.b": { es: "<b>Modular.</b> Listo para distintos satélites.", en: "<b>Modular.</b> Ready for different satellites.", va: "<b>Modular.</b> Llest per a diferents satèl·lits." },

    "why.title": { es: "Sin aire, el Sol manda", en: "With no air, the Sun rules", va: "Sense aire, el Sol mana" },
    "why.p1": { es: "Lo que mira al Sol se calienta; lo que queda en sombra se enfría. Entenderlo ayuda a diseñar mejores misiones.", en: "Whatever faces the Sun heats up; whatever is in shadow cools down. Understanding it helps to design better missions.", va: "El que mira al Sol es calfa; el que queda en ombra es refreda. Entendre-ho ajuda a dissenyar millors missions." },
    "lab.title": { es: "Argos, en el taller", en: "Argos in the workshop", va: "Argos, al taller" },

    "ph.title": { es: "Del cable suelto al satélite", en: "From loose wires to a satellite", va: "Del cable solt al satèl·lit" },
    "ph.1.t": { es: "Primer prototipo", en: "First prototype", va: "Primer prototip" },
    "ph.1.p": { es: "Maquetas, pruebas y 24 horas de ensayo.", en: "Mock-ups, tests and a 24-hour trial.", va: "Maquetes, proves i 24 hores d'assaig." },
    "ph.2.t": { es: "Argos 2.0", en: "Argos 2.0", va: "Argos 2.0" },
    "ph.2.p": { es: "Electrónica nueva, validada a alta temperatura.", en: "New electronics, validated at high temperature.", va: "Electrònica nova, validada a alta temperatura." },
    "ph.3.t": { es: "Nuevo prototipo", en: "New prototype", va: "Nou prototip" },
    "ph.3.p": { es: "Con todo lo aprendido en las ferias.", en: "With everything we learned at the fairs.", va: "Amb tot el que hem aprés en les fires." },
    "ph.4.t": { es: "Integración en satélite", en: "Satellite integration", va: "Integració en satèl·lit" },
    "ph.4.p": { es: "Tomar datos en órbita.", en: "Taking data in orbit.", va: "Prendre dades en òrbita." },
    "ph.done": { es: "Completada", en: "Completed", va: "Completada" },
    "ph.now": { es: "En curso", en: "In progress", va: "En curs" },
    "ph.goal": { es: "Objetivo", en: "Goal", va: "Objectiu" },

    "tl.title": { es: "Cómo hemos llegado hasta aquí", en: "How we got here", va: "Com hem arribat fins ací" },
    "tl.label": { es: "Línea temporal del proyecto", en: "Project timeline", va: "Línia temporal del projecte" },
    "tl.1.d": { es: "Navidad 2024", en: "Christmas 2024", va: "Nadal 2024" },
    "tl.1.t": { es: "Las primeras piezas", en: "The first pieces", va: "Les primeres peces" },
    "tl.1.p": { es: "Primeras maquetas en 3D y componentes probados uno a uno.", en: "First 3D mock-ups, and components tested one by one.", va: "Primeres maquetes en 3D i components provats un a un." },
    "tl.2.d": { es: "Enero 2025", en: "January 2025", va: "Gener 2025" },
    "tl.2.t": { es: "24 horas sin parar", en: "24 hours non-stop", va: "24 hores sense parar" },
    "tl.2.p": { es: "Corregido el código, Argos registró datos durante más de un día.", en: "With the code fixed, Argos logged data for more than a day.", va: "Corregit el codi, Argos va registrar dades durant més d'un dia." },
    "tl.3.d": { es: "Mayo 2025", en: "May 2025", va: "Maig 2025" },
    "tl.3.t": { es: "Segundo premio en Water Rockets", en: "Second prize at Water Rockets", va: "Segon premi en Water Rockets" },
    "tl.3.p": { es: "Parte del equipo compitió con cohetes de agua en la Universitat Jaume I.", en: "Part of the team competed with water rockets at Universitat Jaume I.", va: "Part de l'equip va competir amb coets d'aigua en la Universitat Jaume I." },
    "tl.4.d": { es: "Verano 2025", en: "Summer 2025", va: "Estiu 2025" },
    "tl.4.t": { es: "Volver a empezar, mejor", en: "Starting over, better", va: "Tornar a començar, millor" },
    "tl.4.p": { es: "Rediseño completo y pruebas de comunicación interna.", en: "A complete redesign and internal communication tests.", va: "Redisseny complet i proves de comunicació interna." },
    "tl.5.d": { es: "Febrero 2026", en: "February 2026", va: "Febrer 2026" },
    "tl.5.t": { es: "Presentamos Argos 2.0", en: "Introducing Argos 2.0", va: "Presentem Argos 2.0" },
    "tl.5.p": { es: "Más potente y resistente. Lo contamos en el instituto.", en: "More powerful and resilient. We presented it at school.", va: "Més potent i resistent. Ho contem en l'institut." },
    "tl.6.d": { es: "Abril 2026", en: "April 2026", va: "Abril 2026" },
    "tl.6.t": { es: "Por encima de 250 grados", en: "Above 250 degrees", va: "Per damunt de 250 graus" },
    "tl.6.p": { es: "Electrónica validada y picos superiores a 250 °C.", en: "Electronics validated and peaks above 250 °C.", va: "Electrònica validada i pics superiors a 250 °C." },
    "tl.7.d": { es: "23–25 abril 2026", en: "23–25 April 2026", va: "23–25 abril 2026" },
    "tl.7.t": { es: "Premio en Vilaciència", en: "Prize at Vilaciència", va: "Premi en Vilaciència" },
    "tl.7.p": { es: "Segundo premio TEC entre 55 proyectos, en Vila-real.", en: "Second TEC prize among 55 projects, in Vila-real.", va: "Segon premi TEC entre 55 projectes, a Vila-real." },
    "tl.8.d": { es: "Mayo 2026", en: "May 2026", va: "Maig 2026" },
    "tl.8.t": { es: "Zientzia Azoka, Bilbao", en: "Zientzia Azoka, Bilbao", va: "Zientzia Azoka, Bilbao" },
    "tl.8.p": { es: "Argos en directo en la feria de Elhuyar, al aire libre.", en: "Argos running live at the Elhuyar fair, outdoors.", va: "Argos en directe en la fira d'Elhuyar, a l'aire lliure." },
    "tl.9.d": { es: "Septiembre 2026", en: "September 2026", va: "Setembre 2026" },
    "tl.9.t": { es: "El siguiente Argos", en: "The next Argos", va: "El següent Argos" },
    "tl.9.p": { es: "Un nuevo prototipo ya está en desarrollo.", en: "A new prototype is already in development.", va: "Un nou prototip ja està en desenvolupament." },

    /* ---------- Misión ---------- */
    "mis.title": { es: "Cinco estudiantes, una misión", en: "Five students, one mission", va: "Cinc estudiants, una missió" },
    "mis.lede": { es: "Nacimos en un instituto del Grau de Castelló.", en: "We started at a high school in Grau de Castelló.", va: "Vam nàixer en un institut del Grau de Castelló." },
    "his.title": { es: "De leer sobre satélites a construir", en: "From reading about satellites to building", va: "De llegir sobre satèl·lits a construir" },
    "his.p1": { es: "El primer prototipo falló. Lo arreglamos, aguantó 24 horas y lo rediseñamos entero. En 2026 ganamos nuestro primer premio con él.", en: "The first prototype failed. We fixed it, it lasted 24 hours and we redesigned it from scratch. In 2026 we won our first prize with it.", va: "El primer prototip va fallar. L'arreglem, va aguantar 24 hores i el redissenyem sencer. En 2026 vam guanyar el nostre primer premi amb ell." },
    "vis.title": { es: "La edad no es un límite", en: "Age is not a limit", va: "L'edat no és un límit" },
    "vis.p": { es: "Con ingenio, esfuerzo y equipo, cualquiera puede hacer avanzar la ciencia.", en: "With ingenuity, effort and teamwork, anyone can move science forward.", va: "Amb enginy, esforç i equip, qualsevol pot fer avançar la ciència." },
    "goal.title": { es: "Qué perseguimos", en: "What we are after", va: "Què perseguim" },
    "goal.1.t": { es: "Entender el calor en órbita", en: "Understand heat in orbit", va: "Entendre la calor en òrbita" },
    "goal.1.p": { es: "Unir luz y temperatura con datos propios.", en: "Link light and temperature with our own data.", va: "Unir llum i temperatura amb dades pròpies." },
    "goal.2.t": { es: "Llevar Argos al espacio", en: "Take Argos to space", va: "Portar Argos a l'espai" },
    "goal.2.p": { es: "Volar en un satélite real.", en: "Fly on a real satellite.", va: "Volar en un satèl·lit real." },
    "goal.3.t": { es: "Contagiar curiosidad", en: "Spread curiosity", va: "Contagiar curiositat" },
    "goal.3.p": { es: "Animar a más gente a construir.", en: "Get more people building.", va: "Animar més gent a construir." },
    "goal.4.t": { es: "Aprender del sector", en: "Learn from the industry", va: "Aprendre del sector" },
    "goal.4.p": { es: "Trabajar junto a empresas espaciales.", en: "Work alongside space companies.", va: "Treballar al costat d'empreses espacials." },
    "road.title": { es: "Hoja de ruta", en: "Roadmap", va: "Full de ruta" },
    "road.1.d": { es: "Ahora", en: "Now", va: "Ara" },
    "road.1.t": { es: "Nuevo prototipo", en: "New prototype", va: "Nou prototip" },
    "road.1.p": { es: "Construir y probar el siguiente Argos.", en: "Build and test the next Argos.", va: "Construir i provar el següent Argos." },
    "road.2.d": { es: "Después", en: "Next", va: "Després" },
    "road.2.t": { es: "Más alianzas", en: "More partnerships", va: "Més aliances" },
    "road.2.p": { es: "Nuevas empresas y nuevas ferias.", en: "New companies and new fairs.", va: "Noves empreses i noves fires." },
    "road.3.d": { es: "La meta", en: "The goal", va: "La meta" },
    "road.3.t": { es: "Datos desde la órbita", en: "Data from orbit", va: "Dades des de l'òrbita" },
    "road.3.p": { es: "Medir dentro de un satélite.", en: "Measure from inside a satellite.", va: "Mesurar dins d'un satèl·lit." },
    "team.title": { es: "El equipo", en: "The team", va: "L'equip" },
    "team.1": { es: "Coordinación y dirección", en: "Coordination and direction", va: "Coordinació i direcció" },
    "team.2": { es: "Diseño 3D y relaciones públicas", en: "3D design and public relations", va: "Disseny 3D i relacions públiques" },
    "team.3": { es: "Electrónica y Arduino", en: "Electronics and Arduino", va: "Electrònica i Arduino" },
    "team.4": { es: "Diseño estructural y administración", en: "Structural design and administration", va: "Disseny estructural i administració" },
    "team.5": { es: "Marketing y diseño audiovisual", en: "Marketing and audiovisual design", va: "Màrqueting i disseny audiovisual" },

    /* ---------- Equipo: méritos que salen al pulsar cada tarjeta ---------- */
    "tm.g1": { es: "Estudios y reconocimientos", en: "Studies and awards", va: "Estudis i reconeixements" },
    "tm.g2": { es: "Experiencia e intereses", en: "Experience and interests", va: "Experiència i interessos" },
    "tm.grant": { es: "Beca de la Fundación Amancio Ortega para Estados Unidos, curso 2026/27", en: "Amancio Ortega Foundation scholarship for the United States, 2026/27", va: "Beca de la Fundació Amancio Ortega per als Estats Units, curs 2026/27" },
    "tm.avgx": { es: "Media de excelente en la ESO", en: "Average grade of “excellent” in secondary school (ESO)", va: "Mitjana d'excel·lent en l'ESO" },
    "tm.avg": { es: "Media de 10 en la ESO", en: "Average grade of 10 out of 10 in secondary school (ESO)", va: "Mitjana de 10 en l'ESO" },
    "tm.cert2": { es: "Certificado de calificaciones excelentes en 2.º de ESO", en: "Certificate for excellent grades in year 2 of ESO", va: "Certificat de qualificacions excel·lents en 2n d'ESO" },
    "tm.dip3": { es: "Diploma de felicitación por resultados académicos excelentes en 3.º de ESO", en: "Diploma of congratulation for excellent academic results in year 3 of ESO", va: "Diploma de felicitació per resultats acadèmics excel·lents en 3r d'ESO" },
    "tm.dip12": { es: "Diplomas de excelencia académica en 1.º y 2.º de ESO", en: "Academic excellence diplomas in years 1 and 2 of ESO", va: "Diplomes d'excel·lència acadèmica en 1r i 2n d'ESO" },
    "tm.dip": { es: "Diplomas de excelencia académica", en: "Academic excellence diplomas", va: "Diplomes d'excel·lència acadèmica" },
    "tm.b2": { es: "Nivel B2 de inglés certificado por Cambridge", en: "Cambridge-certified B2 level in English", va: "Nivell B2 d'anglés certificat per Cambridge" },
    "tm.prim": { es: "Media de excelente en primaria", en: "Average grade of “excellent” in primary school", va: "Mitjana d'excel·lent en primària" },
    "tm.promo": { es: "Reconocimiento a la mejor alumna de la promoción 2013-2022 del CEIP El Pinar", en: "Top student award, class of 2013–2022, CEIP El Pinar primary school", va: "Reconeixement a la millor alumna de la promoció 2013-2022 del CEIP El Pinar" },
    "tm.cv": { es: "Diploma extraordinario de la Comunitat Valenciana", en: "Extraordinary diploma from the Valencian Community", va: "Diploma extraordinari de la Comunitat Valenciana" },
    "tm.hon": { es: "Matrícula de honor en primaria", en: "Honours in primary school", va: "Matrícula d'honor en primària" },
    "tm.exc": { es: "Excelencia académica", en: "Academic excellence", va: "Excel·lència acadèmica" },
    "tm.rockets": { es: "Diseño, montaje y lanzamiento de 2 cohetes, a 100 y 400 metros de altura", en: "Designed, built and launched 2 rockets, to heights of 100 and 400 metres", va: "Disseny, muntatge i llançament de 2 coets, a 100 i 400 metres d'altura" },
    "tm.water": { es: "Participación en un proyecto de cohetes de agua", en: "Took part in a water rocket project", va: "Participació en un projecte de coets d'aigua" },
    "tm.camp": { es: "Space Camp Valencia, ediciones de 2024 y 2025", en: "Space Camp Valencia, 2024 and 2025 editions", va: "Space Camp València, edicions de 2024 i 2025" },
    "tm.robotix": { es: "2 años de robótica en Robotix Castellón", en: "2 years of robotics at Robotix Castellón", va: "2 anys de robòtica en Robotix Castelló" },
    "tm.cangur": { es: "Participación en las pruebas Cangur 2024", en: "Took part in the 2024 Cangur maths competition", va: "Participació en les proves Cangur 2024" },
    "tm.olymp": { es: "Participación en olimpiadas matemáticas 2 años consecutivos", en: "Took part in maths olympiads 2 years in a row", va: "Participació en olimpíades matemàtiques 2 anys consecutius" },
    "tm.space": { es: "Pasión por la exploración espacial", en: "Passion for space exploration", va: "Passió per l'exploració espacial" },
    "tm.aero": { es: "Pasión por la aeronáutica", en: "Passion for aeronautics", va: "Passió per l'aeronàutica" },
    "tm.prog": { es: "Programación, Inteligencia Artificial y Robótica como optativa", en: "Programming, Artificial Intelligence and Robotics as an elective subject", va: "Programació, Intel·ligència Artificial i Robòtica com a optativa" },
    "tm.calc": { es: "Facilidad para las ciencias y el cálculo", en: "Strong at science and calculation", va: "Facilitat per a les ciències i el càlcul" },
    "tm.sci": { es: "Facilidad para las ciencias", en: "Strong at science", va: "Facilitat per a les ciències" },
    "tm.video": { es: "Conocimiento avanzado de edición de vídeo", en: "Advanced video editing skills", va: "Coneixement avançat d'edició de vídeo" },
    "tm.auto": { es: "Creación de automatizaciones", en: "Builds automations", va: "Creació d'automatitzacions" },
    "tm.social": { es: "Experiencia en la gestión de cuentas en redes sociales", en: "Experience managing social media accounts", va: "Experiència en la gestió de comptes en xarxes socials" },
    "tm.ai": { es: "Buen manejo de distintas herramientas de IA", en: "Good command of different AI tools", va: "Bon maneig de diferents ferramentes d'IA" },

    /* ---------- Galería ---------- */
    "gal.title": { es: "Novedades y Galería", en: "News and Gallery", va: "Novetats i Galeria" },
    "gal.lede": { es: "Lo que pasa en LNA Space, en imágenes.", en: "What is happening at LNA Space, in pictures.", va: "El que passa en LNA Space, en imatges." },
    "news.title": { es: "Novedades", en: "News", va: "Novetats" },
    "news.read": { es: "Leer la noticia", en: "Read the story", va: "Llegir la notícia" },
    "news.back": { es: "Todas las novedades", en: "All news", va: "Totes les novetats" },
    "news.more": { es: "Más novedades", en: "More news", va: "Més novetats" },

    /* ---------- Noticias: news.NOMBRE.date · title · sum (resumen) · p1, p2, p3 (párrafos) ---------- */
    "news.proto.date": { es: "Septiembre 2026", en: "September 2026", va: "Setembre 2026" },
    "news.proto.title": { es: "Un nuevo prototipo de Argos, en marcha", en: "A new Argos prototype is under way", va: "Un nou prototip d'Argos, en marxa" },
    "news.proto.sum": { es: "Trabajamos en la siguiente versión del módulo y en colaboraciones con empresas.", en: "We are working on the next version of the module and on partnerships with companies.", va: "Treballem en la següent versió del mòdul i en col·laboracions amb empreses." },
    "news.proto.p1": { es: "Después de un curso de ferias, el equipo ha vuelto al taller. Durante los últimos meses hemos trabajado en un nuevo prototipo de Argos.", en: "After a school year of science fairs, the team is back in the workshop. Over the last few months we have been working on a new Argos prototype.", va: "Després d'un curs de fires, l'equip ha tornat al taller. Durant els últims mesos hem treballat en un nou prototip d'Argos." },
    "news.proto.p2": { es: "Todo lo que aprendimos hablando con el público en Vila-real y en Bilbao nos está ayudando a gestionar mejor el proyecto y a perfeccionarlo.", en: "Everything we learned from talking to visitors in Vila-real and Bilbao is helping us to run the project better and refine it.", va: "Tot el que vam aprendre parlant amb el públic a Vila-real i a Bilbao ens està ajudant a gestionar millor el projecte i a perfeccionar-lo." },
    "news.proto.p3": { es: "Al mismo tiempo avanzamos en colaboraciones con empresas y concretamos nuestras próximas aventuras. Las contaremos aquí.", en: "At the same time, we are moving forward with company partnerships and planning our next adventures. We will share them here.", va: "Al mateix temps avancem en col·laboracions amb empreses i concretem les nostres pròximes aventures. Les contarem ací." },
    "news.azoka.date": { es: "9 mayo 2026", en: "9 May 2026", va: "9 maig 2026" },
    "news.azoka.title": { es: "Argos viaja a Bilbao para Zientzia Azoka", en: "Argos travels to Bilbao for Zientzia Azoka", va: "Argos viatja a Bilbao per a Zientzia Azoka" },
    "news.azoka.sum": { es: "Presentamos el proyecto al aire libre en la feria de ciencias de Elhuyar.", en: "We presented the project outdoors at the Elhuyar science fair.", va: "Presentem el projecte a l'aire lliure en la fira de ciències d'Elhuyar." },
    "news.azoka.p1": { es: "El premio de Vilaciència nos llevó a nuestra segunda feria: Elhuyar Zientzia Azoka, en Bilbao.", en: "The Vilaciència prize took us to our second fair: Elhuyar Zientzia Azoka, in Bilbao.", va: "El premi de Vilaciència ens va portar a la nostra segona fira: Elhuyar Zientzia Azoka, a Bilbao." },
    "news.azoka.p2": { es: "Se celebró al aire libre, con los proyectos en casetas de madera. Hubo muy pocos días entre una feria y otra, así que llevamos el mismo montaje de Vila-real, con Argos funcionando en directo.", en: "It was held outdoors, with projects in wooden booths. There were very few days between the two fairs, so we brought the same set-up from Vila-real, with Argos running live.", va: "Es va celebrar a l'aire lliure, amb els projectes en casetes de fusta. Hi va haver molt pocs dies entre una fira i l'altra, així que vam portar el mateix muntatge de Vila-real, amb Argos funcionant en directe." },
    "news.azoka.p3": { es: "Conseguimos interesar a gran parte del público y volvimos con ideas nuevas para mejorar el proyecto.", en: "We caught the interest of many visitors and came home with new ideas to improve the project.", va: "Vam aconseguir interessar gran part del públic i vam tornar amb idees noves per a millorar el projecte." },
    "news.vila.date": { es: "25 abril 2026", en: "25 April 2026", va: "25 abril 2026" },
    "news.vila.title": { es: "Segundo premio TEC en Vilaciència", en: "Second prize in TEC at Vilaciència", va: "Segon premi TEC en Vilaciència" },
    "news.vila.sum": { es: "Un prototipo a escala real, funcionando en directo, convenció al jurado.", en: "A full-scale prototype running live won over the jury.", va: "Un prototip a escala real, funcionant en directe, va convéncer el jurat." },
    "news.vila.p1": { es: "Del 23 al 25 de abril participamos en Vilaciència, en Vila-real. Fue nuestra primera feria de ciencias, con 55 proyectos seleccionados y más de 140 estudiantes.", en: "From 23 to 25 April we took part in Vilaciència, in Vila-real. It was our first science fair, with 55 selected projects and more than 140 students.", va: "Del 23 al 25 d'abril vam participar en Vilaciència, a Vila-real. Va ser la nostra primera fira de ciències, amb 55 projectes seleccionats i més de 140 estudiants." },
    "news.vila.p2": { es: "Lo preparábamos desde octubre, cuando supimos que nos habían elegido. En nuestro estand se podía ver Argos funcionando en directo con un prototipo a escala real.", en: "We had been preparing since October, when we found out we had been selected. At our stand, visitors could see Argos running live on a full-scale prototype.", va: "Ho preparàvem des d'octubre, quan vam saber que ens havien triat. En el nostre estand es podia vore Argos funcionant en directe amb un prototip a escala real." },
    "news.vila.p3": { es: "Al terminar llegó la sorpresa: segundo premio de la categoría TEC, de tecnología. Con él vino también el viaje a nuestra siguiente feria, en Bilbao.", en: "The surprise came at the end: second prize in the TEC (technology) category. With it came the trip to our next fair, in Bilbao.", va: "En acabar va arribar la sorpresa: segon premi de la categoria TEC, de tecnologia. Amb ell va vindre també el viatge a la nostra següent fira, a Bilbao." },
    "news.calor.date": { es: "4 abril 2026", en: "4 April 2026", va: "4 abril 2026" },
    "news.calor.title": { es: "Argos 2.0 supera los 250 grados", en: "Argos 2.0 goes beyond 250 degrees", va: "Argos 2.0 supera els 250 graus" },
    "news.calor.sum": { es: "Toda la electrónica validada, pieza a pieza y en conjunto.", en: "All the electronics validated, piece by piece and as a whole.", va: "Tota l'electrònica validada, peça a peça i en conjunt." },
    "news.calor.p1": { es: "Tras semanas de pruebas hemos validado cada componente del sistema electrónico de Argos 2.0, desde los ensayos individuales hasta la integración completa.", en: "After weeks of testing we have validated every component of the Argos 2.0 electronics, from individual tests to full integration.", va: "Després de setmanes de proves hem validat cada component del sistema electrònic d'Argos 2.0, des dels assajos individuals fins a la integració completa." },
    "news.calor.p2": { es: "El sistema de medición de temperatura ya trabaja a altas temperaturas y ha registrado picos superiores a 250 °C.", en: "The temperature measurement system now works at high temperatures and has recorded peaks above 250 °C.", va: "El sistema de mesura de temperatura ja treballa a altes temperatures i ha registrat pics superiors a 250 °C." },
    "news.calor.p3": { es: "Es el resultado del rediseño que el departamento de electrónica empezó en el verano de 2025.", en: "This is the result of the redesign that the electronics department began in summer 2025.", va: "És el resultat del redisseny que el departament d'electrònica va començar a l'estiu de 2025." },
    "news.argos2.date": { es: "25 febrero 2026", en: "25 February 2026", va: "25 febrer 2026" },
    "news.argos2.title": { es: "Presentamos Argos 2.0", en: "Introducing Argos 2.0", va: "Presentem Argos 2.0" },
    "news.argos2.sum": { es: "Más potente, más resistente y contado ante todo el claustro.", en: "More powerful, more resilient and presented to all the teaching staff.", va: "Més potent, més resistent i contat davant de tot el claustre." },
    "news.argos2.p1": { es: "Durante meses, el departamento de electrónica se ha volcado en el diseño de Argos 2.0. La nueva versión es más potente y resiste mejor.", en: "For months, the electronics department has been fully focused on designing Argos 2.0. The new version is more powerful and more resilient.", va: "Durant mesos, el departament d'electrònica s'ha bolcat en el disseny d'Argos 2.0. La nova versió és més potent i resistix millor." },
    "news.argos2.p2": { es: "En paralelo, el equipo de relaciones públicas presentó los avances y el estado del proyecto ante el claustro del IES Miquel Peris i Segarra.", en: "In parallel, the public relations team presented the progress and status of the project to the teaching staff of IES Miquel Peris i Segarra.", va: "En paral·lel, l'equip de relacions públiques va presentar els avanços i l'estat del projecte davant del claustre de l'IES Miquel Peris i Segarra." },
    "news.horizontes.date": { es: "7 noviembre 2025", en: "7 November 2025", va: "7 novembre 2025" },
    "news.horizontes.title": { es: "Nuevos horizontes para Argos", en: "New horizons for Argos", va: "Nous horitzons per a Argos" },
    "news.horizontes.sum": { es: "Un premio, primeras colaboraciones y un rediseño completo.", en: "A prize, first partnerships and a complete redesign.", va: "Un premi, primeres col·laboracions i un redisseny complet." },
    "news.horizontes.p1": { es: "En mayo, parte del equipo participó en el concurso Water Rockets 2025 de la Universitat Jaume I y logró el segundo premio junto a sus compañeros.", en: "In May, part of the team took part in the Water Rockets 2025 contest at Universitat Jaume I and won second prize together with their classmates.", va: "Al maig, part de l'equip va participar en el concurs Water Rockets 2025 de la Universitat Jaume I i va aconseguir el segon premi junt amb els seus companys." },
    "news.horizontes.p2": { es: "Después llegaron las primeras colaboraciones con empresas del ámbito espacial. Al acabar el curso, presentamos el proyecto en detalle a todo el profesorado.", en: "Then came our first partnerships with companies in the space sector. At the end of the school year, we presented the project in detail to all the teachers.", va: "Després van arribar les primeres col·laboracions amb empreses de l'àmbit espacial. En acabar el curs, vam presentar el projecte en detall a tot el professorat." },
    "news.horizontes.p3": { es: "En verano, electrónica empezó un rediseño completo de Argos y probó el sistema de comunicación interno.", en: "Over the summer, the electronics team began a complete redesign of Argos and tested the internal communication system.", va: "A l'estiu, electrònica va començar un redisseny complet d'Argos i va provar el sistema de comunicació intern." },
    "news.prueba.date": { es: "26 enero 2025", en: "26 January 2025", va: "26 gener 2025" },
    "news.prueba.title": { es: "Argos funciona: 24 horas de datos", en: "Argos works: 24 hours of data", va: "Argos funciona: 24 hores de dades" },
    "news.prueba.sum": { es: "Corregimos el código y la primera prueba completa salió bien.", en: "We fixed the code and the first full test went well.", va: "Vam corregir el codi i la primera prova completa va eixir bé." },
    "news.prueba.p1": { es: "El primer prototipo no logró integrar todos sus componentes. Tras analizarlo a fondo, encontramos los fallos de código y los corregimos.", en: "The first prototype could not get all its components working together. After a thorough analysis, we found the code errors and fixed them.", va: "El primer prototip no va aconseguir integrar tots els components. Després d'analitzar-lo a fons, vam trobar els errors de codi i els vam corregir." },
    "news.prueba.p2": { es: "Después hicimos una prueba completa en casa de un miembro del equipo: Argos registró y guardó datos de temperatura durante más de 24 horas.", en: "We then ran a full test at a team member's home: Argos recorded and stored temperature data for more than 24 hours.", va: "Després vam fer una prova completa a casa d'un membre de l'equip: Argos va registrar i guardar dades de temperatura durant més de 24 hores." },
    "news.prueba.p3": { es: "Los analizamos con nuestro propio software, una herramienta web diseñada para Argos y apoyada en inteligencia artificial.", en: "We analysed them with our own software, a web tool designed for Argos and supported by artificial intelligence.", va: "Les vam analitzar amb el nostre propi programari, una ferramenta web dissenyada per a Argos i amb suport d'intel·ligència artificial." },
    "news.navidad.date": { es: "5 enero 2025", en: "5 January 2025", va: "5 gener 2025" },
    "news.navidad.title": { es: "Avances navideños en Argos", en: "Christmas progress on Argos", va: "Avanços nadalencs en Argos" },
    "news.navidad.sum": { es: "Primeras maquetas en 3D y primeras pruebas de electrónica.", en: "First 3D mock-ups and first electronics tests.", va: "Primeres maquetes en 3D i primeres proves d'electrònica." },
    "news.navidad.p1": { es: "En diseño estructural refinamos los detalles e imprimimos en 3D las primeras maquetas, para comprobar medidas y hacer ajustes.", en: "In structural design we refined the details and 3D-printed the first mock-ups, to check measurements and make adjustments.", va: "En disseny estructural vam refinar els detalls i vam imprimir en 3D les primeres maquetes, per a comprovar mesures i fer ajustos." },
    "news.navidad.p2": { es: "En electrónica probamos los componentes uno a uno y después juntos. Resolvimos algunos problemas de código, aunque aún quedaban contratiempos.", en: "In electronics we tested the components one by one and then together. We solved some code problems, although some setbacks remained.", va: "En electrònica vam provar els components un a un i després junts. Vam resoldre alguns problemes de codi, encara que quedaven contratemps." },
    "news.navidad.p3": { es: "Relaciones públicas documentó todo el proceso para contarlo en redes.", en: "Public relations documented the whole process to share it on social media.", va: "Relacions públiques va documentar tot el procés per a contar-ho en xarxes." },
    "pics.title": { es: "Galería", en: "Gallery", va: "Galeria" },
    "pics.lede": { es: "Descárgalas y, si las publicas, menciónanos.", en: "Download them and credit us if you publish them.", va: "Descarrega-les i, si les publiques, menciona'ns." },
    "pics.save": { es: "Descargar", en: "Download", va: "Descarregar" },
    "gal.filter": { es: "Filtrar la galería", en: "Filter the gallery", va: "Filtrar la galeria" },
    "gal.all": { es: "Todo", en: "All", va: "Tot" },
    "gal.argos": { es: "Argos", en: "Argos", va: "Argos" },
    "gal.fairs": { es: "Ferias y premios", en: "Fairs and awards", va: "Fires i premis" },
    "gal.lab": { es: "Taller", en: "Workshop", va: "Taller" },
    "gal.talks": { es: "Charlas", en: "Talks", va: "Xarrades" },
    "gal.follow.t": { es: "El día a día, en redes", en: "Day to day, on social media", va: "El dia a dia, en xarxes" },
    "gal.follow.p": { es: "Los avances de Argos, casi en directo.", en: "Argos progress, almost live.", va: "Els avanços d'Argos, quasi en directe." },
    "gal.zoom": { es: "Ampliar foto", en: "Enlarge photo", va: "Ampliar foto" },
    "gal.close": { es: "Cerrar", en: "Close", va: "Tancar" },

    /* ---------- Pies de foto (img.NOMBRE = archivo assets/img/galeria/NOMBRE.jpg) ---------- */
    "img.argos-despiezado": { es: "Argos despiezado", en: "Argos, exploded view", va: "Argos desmuntat" },
    "img.argos-montado": { es: "Argos montado", en: "Argos, assembled", va: "Argos muntat" },
    "img.electronica-prototipo": { es: "Electrónica del primer prototipo", en: "Electronics of the first prototype", va: "Electrònica del primer prototip" },
    "img.soldadura-sensor": { es: "Sensor listo para soldar", en: "Sensor ready for soldering", va: "Sensor llest per a soldar" },
    "img.primer-montaje": { es: "Pruebas en placa", en: "Breadboard tests", va: "Proves en placa" },
    "img.arduino-tarjeta-sd": { es: "Arduino, reloj y tarjeta de memoria", en: "Arduino, clock and memory card", va: "Arduino, rellotge i targeta de memòria" },
    "img.cableado-argos-2": { es: "Electrónica de Argos 2.0", en: "Argos 2.0 electronics", va: "Electrònica d'Argos 2.0" },
    "img.lectura-253-grados": { es: "253 grados en pantalla", en: "253 degrees on screen", va: "253 graus en pantalla" },
    "img.ensayo-termico": { es: "Ensayo a alta temperatura", en: "High-temperature test", va: "Assaig a alta temperatura" },
    "img.prototipo-cableado": { es: "Prototipo cableado", en: "Wired prototype", va: "Prototip cablejat" },
    "img.programando-argos": { es: "Resolviendo fallos de código", en: "Fixing code issues", va: "Resolent errors de codi" },
    "img.grafica-24-horas": { es: "24 horas de datos", en: "24 hours of data", va: "24 hores de dades" },
    "img.midiendo-piezas": { es: "Medir antes de imprimir", en: "Measuring before printing", va: "Mesurar abans d'imprimir" },
    "img.taller-electronica": { es: "Tarde de electrónica", en: "Electronics afternoon", va: "Vesprada d'electrònica" },
    "img.montaje-componentes": { es: "Montaje de componentes", en: "Assembling components", va: "Muntatge de components" },
    "img.diseno-cad": { es: "Diseño 3D de la caja", en: "3D design of the box", va: "Disseny 3D de la caixa" },
    "img.premio-vilaciencia": { es: "Segundo premio TEC en Vilaciència", en: "Second TEC prize at Vilaciència", va: "Segon premi TEC en Vilaciència" },
    "img.stand-vilaciencia": { es: "Nuestro estand en Vilaciència", en: "Our stand at Vilaciència", va: "El nostre estand en Vilaciència" },
    "img.zientzia-azoka-caseta": { es: "Nuestra caseta en Bilbao", en: "Our booth in Bilbao", va: "La nostra caseta a Bilbao" },
    "img.zientzia-azoka-publico": { es: "Argos ante el público, Bilbao", en: "Argos meets the public, Bilbao", va: "Argos davant del públic, Bilbao" },
    "img.medallas-vilaciencia": { es: "Medallas de Vilaciència 2026", en: "Vilaciència 2026 medals", va: "Medalles de Vilaciència 2026" },
    "img.presentacion-micro": { es: "Presentación de Argos 2.0", en: "Presenting Argos 2.0", va: "Presentació d'Argos 2.0" },
    "img.presentacion-pantalla": { es: "Argos 2.0 ante el claustro", en: "Argos 2.0 before the teaching staff", va: "Argos 2.0 davant del claustre" },
    "img.presentacion-web": { es: "Así lo contamos en redes", en: "How we share it online", va: "Així ho contem en xarxes" },
    "img.presentacion-publico": { es: "El público, de cerca", en: "Close to the audience", va: "El públic, de prop" },
    "img.presentacion-auditorio": { es: "Salón de actos lleno", en: "A full assembly hall", va: "Saló d'actes ple" },
    "img.water-rockets-2025": { es: "Lanzamiento en Water Rockets 2025", en: "Launch at Water Rockets 2025", va: "Llançament en Water Rockets 2025" },

    /* ---------- Contacto ---------- */
    "con.title": { es: "Hablemos de Argos", en: "Let's talk about Argos", va: "Parlem d'Argos" },
    "con.lede": { es: "¿Una empresa, un medio, una pregunta? Escríbenos.", en: "A company, a media outlet, a question? Write to us.", va: "Una empresa, un mitjà, una pregunta? Escriu-nos." },
    "con.list": { es: "Nuestros contactos", en: "Our contacts", va: "Els nostres contactes" },
    "con.press": { es: "Prensa", en: "Press", va: "Premsa" },
    "con.pressb": { es: "Pedir material o entrevista", en: "Request material or an interview", va: "Demanar material o entrevista" },
    "con.collab": { es: "Patrocinio y colaboraciones", en: "Sponsorship and partnerships", va: "Patrocini i col·laboracions" },
    "con.collabb": { es: "Proponer una colaboración", en: "Propose a partnership", va: "Proposar una col·laboració" },
    "con.mail": { es: "Correo", en: "Email", va: "Correu" },
    "con.copy": { es: "Copiar correo", en: "Copy email", va: "Copiar correu" },
    "con.copied": { es: "Correo copiado", en: "Email copied", va: "Correu copiat" },
    "con.where": { es: "Dónde estamos", en: "Where we are", va: "On estem" },
    "form.topic": { es: "¿Sobre qué nos escribes?", en: "What are you writing about?", va: "Sobre què ens escrius?" },
    "form.t1": { es: "Patrocinio", en: "Sponsorship", va: "Patrocini" },
    "form.t2": { es: "Colaboración", en: "Partnership", va: "Col·laboració" },
    "form.t3": { es: "Prensa", en: "Press", va: "Premsa" },
    "form.t4": { es: "Otra cosa", en: "Something else", va: "Una altra cosa" },
    "form.name": { es: "Nombre", en: "Name", va: "Nom" },
    "form.mail": { es: "Correo electrónico", en: "Email address", va: "Correu electrònic" },
    "form.org": { es: "Empresa o centro", en: "Company or institution", va: "Empresa o centre" },
    "form.opt": { es: "(opcional)", en: "(optional)", va: "(opcional)" },
    "form.msg": { es: "Mensaje", en: "Message", va: "Missatge" },
    "form.send": { es: "Enviar mensaje", en: "Send message", va: "Enviar missatge" },
    "form.note": { es: "Usaremos tus datos solo para responderte.", en: "We will only use your details to reply to you.", va: "Usarem les teues dades només per a respondre't." },
    "form.e.name": { es: "Escribe tu nombre.", en: "Enter your name.", va: "Escriu el teu nom." },
    "form.e.mail": { es: "Escribe un correo válido, como nombre@ejemplo.com.", en: "Enter a valid email, such as name@example.com.", va: "Escriu un correu vàlid, com nom@exemple.com." },
    "form.e.msg": { es: "Escribe tu mensaje.", en: "Enter your message.", va: "Escriu el teu missatge." },
    "form.sending": { es: "Enviando…", en: "Sending…", va: "Enviant…" },
    "form.ok": { es: "Mensaje enviado. Te responderemos por correo.", en: "Message sent. We will reply by email.", va: "Missatge enviat. Et respondrem per correu." },
    "form.mailto": { es: "Hemos preparado el mensaje en tu aplicación de correo: solo falta pulsar enviar. Si no se ha abierto, escríbenos a lna.space.official@gmail.com.", en: "We have prepared the message in your email app: you just need to press send. If it did not open, write to lna.space.official@gmail.com.", va: "Hem preparat el missatge en la teua aplicació de correu: només falta polsar enviar. Si no s'ha obert, escriu-nos a lna.space.official@gmail.com." },
    "form.fail": { es: "No se ha podido enviar. Prueba otra vez o escríbenos a lna.space.official@gmail.com.", en: "The message could not be sent. Try again or write to lna.space.official@gmail.com.", va: "No s'ha pogut enviar. Prova una altra vegada o escriu-nos a lna.space.official@gmail.com." },

    /* ---------- 404 ---------- */
    "404.title": { es: "Aquí no hay señal", en: "No signal here", va: "Ací no hi ha senyal" },
    "404.text": { es: "La página que buscas no existe o ha cambiado de sitio. Error 404.", en: "The page you are looking for does not exist or has moved. Error 404.", va: "La pàgina que busques no existix o ha canviat de lloc. Error 404." },
    "404.back": { es: "Volver a la órbita principal", en: "Return to main orbit", va: "Tornar a l'òrbita principal" }
  };

  /* ======================= Motor (no hace falta tocarlo) ======================= */
  var root = document.documentElement;

  function guardado() {
    try { return localStorage.getItem(CLAVE); } catch (e) { return null; }
  }
  function detectar() {
    var enUrl = new URLSearchParams(location.search).get("lang");
    if (IDIOMAS[enUrl]) return enUrl;
    var previo = guardado();
    if (IDIOMAS[previo]) return previo;
    var nav = (navigator.language || "").toLowerCase().split("-")[0];
    for (var id in IDIOMAS) if (IDIOMAS[id].detecta.indexOf(nav) > -1) return id;
    return POR_DEFECTO;
  }

  var actual = detectar();

  function t(clave) {
    var fila = TEXTOS[clave];
    if (!fila) return clave;
    return fila[actual] || fila[POR_DEFECTO];
  }

  function aplicar() {
    root.lang = IDIOMAS[actual].html;
    /* data-i18n="clave": texto. Los textos admiten <b> y <br>. */
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n"));
    });
    /* data-i18n-attr="atributo:clave; atributo:clave" */
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (par) {
        var p = par.split(":");
        if (p.length === 2) el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === actual));
    });
    root.classList.remove("i18n-wait");
    document.dispatchEvent(new CustomEvent("lna:idioma", { detail: actual }));
  }

  function cambiar(id) {
    if (!IDIOMAS[id]) return;
    actual = id;
    try { localStorage.setItem(CLAVE, id); } catch (e) { /* modo privado */ }
    aplicar();
  }

  window.LNA = { t: t, cambiarIdioma: cambiar, idioma: function () { return actual; }, TEXTOS: TEXTOS };

  root.classList.remove("no-js");
  root.classList.add("js");
  if (actual !== POR_DEFECTO) root.classList.add("i18n-wait");

  function iniciar() {
    aplicar();
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-lang]");
      if (b) cambiar(b.getAttribute("data-lang"));
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
