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
    "foot.text": { es: "Un equipo de estudiantes del Grau de Castelló que construye un experimento para el espacio.", en: "A student team from Grau de Castelló building an experiment for space.", va: "Un equip d'estudiants del Grau de Castelló que construeix un experiment per a l'espai." },
    "foot.pages": { es: "Páginas", en: "Pages", va: "Pàgines" },
    "foot.social": { es: "Redes", en: "Social media", va: "Xarxes" },
    "foot.credit": { es: "Imágenes de la Tierra: NASA", en: "Earth imagery: NASA", va: "Imatges de la Terra: NASA" },

    /* ---------- Inicio ---------- */
    "home.title": { es: "Del instituto al espacio", en: "From high school to space", va: "De l'institut a l'espai" },
    "home.lede": { es: "Somos un equipo de estudiantes del Grau de Castelló y construimos Argos, un módulo diseñado para viajar en un satélite y descubrir cómo la luz del Sol cambia la temperatura en órbita.", en: "We are a student team from Grau de Castelló building Argos, a module designed to travel on a satellite and find out how sunlight changes temperature in orbit.", va: "Som un equip d'estudiants del Grau de Castelló i construïm Argos, un mòdul dissenyat per a viatjar en un satèl·lit i descobrir com la llum del Sol canvia la temperatura en òrbita." },
    "home.cta1": { es: "Conoce Argos", en: "Meet Argos", va: "Coneix Argos" },
    "home.cta2": { es: "Colabora con nosotros", en: "Work with us", va: "Col·labora amb nosaltres" },
    "home.sun": { es: "Ahora el Sol cae en vertical sobre", en: "Right now the Sun is directly above", va: "Ara el Sol cau en vertical sobre" },

    "sim.title": { es: "En una órbita, el día dura una hora", en: "In orbit, a day lasts about an hour", va: "En òrbita, el dia dura una hora" },
    "sim.lede": { es: "Un satélite en órbita baja pasa del Sol a la sombra de la Tierra unas quince veces al día. Cada vez se calienta y se enfría. Mueve el satélite y prueba distintos acabados.", en: "A satellite in low orbit moves from sunlight into Earth's shadow about fifteen times a day. Each time, it heats up and cools down. Move the satellite and try different finishes.", va: "Un satèl·lit en òrbita baixa passa del Sol a l'ombra de la Terra unes quinze vegades al dia. Cada vegada es calfa i es refreda. Mou el satèl·lit i prova diferents acabats." },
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
    "sim.note": { es: "Simulación simplificada de una placa de aluminio de 2 mm, solo para ilustrar la idea. No son datos de Argos: medir la realidad es justo su trabajo.", en: "Simplified simulation of a 2 mm aluminium plate, only to illustrate the idea. This is not Argos data: measuring the real thing is exactly its job.", va: "Simulació simplificada d'una placa d'alumini de 2 mm, només per a il·lustrar la idea. No són dades d'Argos: mesurar la realitat és justament la seua faena." },

    "sum.title": { es: "Argos registra las dos cosas a la vez", en: "Argos records both at once", va: "Argos registra les dos coses alhora" },
    "sum.p1": { es: "Es un módulo experimental basado en Arduino. Anota de forma autónoma cuánta luz recibe y a qué temperatura está, y guarda cada lectura en su propia memoria.", en: "It is an experimental module based on Arduino. On its own, it logs how much light it receives and how hot it gets, and stores every reading in its own memory.", va: "És un mòdul experimental basat en Arduino. Anota de manera autònoma quanta llum rep i a quina temperatura està, i guarda cada lectura en la seua pròpia memòria." },
    "sum.p2": { es: "Es compacto y modular: se integra dentro de un satélite, que le da energía y estabilidad. La versión 2.0 es más potente y más resistente que la primera.", en: "It is compact and modular: it fits inside a satellite, which gives it power and stability. Version 2.0 is more powerful and more resilient than the first one.", va: "És compacte i modular: s'integra dins d'un satèl·lit, que li dona energia i estabilitat. La versió 2.0 és més potent i més resistent que la primera." },
    "sum.link": { es: "Mira Argos por dentro", en: "Look inside Argos", va: "Mira Argos per dins" },
    "sum.alt": { es: "Modelo 3D del módulo Argos: caja de aluminio con esquinas azules, placas electrónicas y una sonda que sale del lateral", en: "3D model of the Argos module: an aluminium box with blue corners, circuit boards and a probe coming out of one side", va: "Model 3D del mòdul Argos: caixa d'alumini amb cantons blaus, plaques electròniques i una sonda que ix pel lateral" },

    "met.title": { es: "Lo que ya hemos comprobado", en: "What we have already proven", va: "El que ja hem comprovat" },
    "met.temp": { es: "Picos superiores a 250 °C registrados por el sistema de medición de Argos 2.0.", en: "Peaks above 250 °C recorded by the Argos 2.0 measurement system.", va: "Pics superiors a 250 °C registrats pel sistema de mesura d'Argos 2.0." },
    "met.hours": { es: "Más de 24 horas seguidas registrando datos sin intervención.", en: "More than 24 hours of continuous, unattended data logging.", va: "Més de 24 hores seguides registrant dades sense intervenció." },
    "met.awards": { es: "Segundos premios: Water Rockets 2025 y Vilaciència TEC 2026.", en: "Second prizes: Water Rockets 2025 and Vilaciència TEC 2026.", va: "Segons premis: Water Rockets 2025 i Vilaciència TEC 2026." },
    "met.azoka": { es: "Llevamos Argos a la feria de ciencias de Elhuyar.", en: "We took Argos to the Elhuyar science fair.", va: "Portem Argos a la fira de ciències d'Elhuyar." },

    "log.title": { es: "Últimos avances", en: "Latest progress", va: "Últims avanços" },

    "routes.title": { es: "Sigue explorando", en: "Keep exploring", va: "Continua explorant" },
    "routes.argos.t": { es: "Proyecto Argos", en: "Project Argos", va: "Projecte Argos" },
    "routes.argos.p": { es: "El módulo pieza a pieza, las fases y la línea temporal.", en: "The module piece by piece, the phases and the timeline.", va: "El mòdul peça a peça, les fases i la línia temporal." },
    "routes.mision.t": { es: "Misión y equipo", en: "Mission and team", va: "Missió i equip" },
    "routes.mision.p": { es: "De dónde venimos, qué buscamos y quiénes somos.", en: "Where we come from, what we are after and who we are.", va: "D'on venim, què busquem i qui som." },
    "routes.galeria.t": { es: "Novedades y Galería", en: "News and Gallery", va: "Novetats i Galeria" },
    "routes.galeria.p": { es: "Lo último de Argos y fotos para descargar.", en: "The latest on Argos and photos to download.", va: "L'últim d'Argos i fotos per a descarregar." },

    "partners.title": { es: "Con el apoyo de", en: "Supported by", va: "Amb el suport de" },
    "partners.collab": { es: "Colaborador", en: "Partner", va: "Col·laborador" },
    "partners.sponsor": { es: "Patrocinador", en: "Sponsor", va: "Patrocinador" },
    "partners.school": { es: "Nuestro instituto", en: "Our school", va: "El nostre institut" },

    "cta.title": { es: "Ayúdanos a llevar Argos al espacio", en: "Help us take Argos to space", va: "Ajuda'ns a portar Argos a l'espai" },
    "cta.text": { es: "Buscamos empresas, centros y personas que quieran aportar componentes, ensayos, financiación o experiencia.", en: "We are looking for companies, institutions and people who can offer components, testing, funding or experience.", va: "Busquem empreses, centres i persones que vulguen aportar components, assajos, finançament o experiència." },
    "cta.sponsor": { es: "Quiero patrocinar", en: "Become a sponsor", va: "Vull patrocinar" },
    "cta.mail": { es: "Hacer una pregunta", en: "Ask a question", va: "Fer una pregunta" },

    /* ---------- Argos ---------- */
    "argos.title": { es: "Un termómetro y un ojo para el espacio", en: "A thermometer and an eye for space", va: "Un termòmetre i un ull per a l'espai" },
    "argos.lede": { es: "Argos mide la relación entre la luz solar que recibe un objeto en órbita y los cambios de temperatura que sufre. Baja para abrirlo pieza a pieza.", en: "Argos measures the relationship between the sunlight an object in orbit receives and how its temperature changes. Scroll to open it up piece by piece.", va: "Argos mesura la relació entre la llum solar que rep un objecte en òrbita i els canvis de temperatura que pateix. Baixa per a obrir-lo peça a peça." },
    "argos.fallback": { es: "Tu dispositivo no puede mostrar el modelo 3D, pero toda la información está aquí debajo.", en: "Your device cannot display the 3D model, but all the information is below.", va: "El teu dispositiu no pot mostrar el model 3D, però tota la informació està ací baix." },
    "part.1.t": { es: "Estructura", en: "Structure", va: "Estructura" },
    "part.1.p": { es: "Una caja de aluminio recubierta de capas aislantes protege la electrónica de las condiciones extremas del espacio.", en: "An aluminium box covered with insulating layers protects the electronics from the extreme conditions of space.", va: "Una caixa d'alumini recoberta de capes aïllants protegix l'electrònica de les condicions extremes de l'espai." },
    "part.1.a": { es: "<b>Ligera y compacta.</b> Pensada para ocupar poco dentro de un satélite.", en: "<b>Light and compact.</b> Made to take up little room inside a satellite.", va: "<b>Lleugera i compacta.</b> Pensada per a ocupar poc dins d'un satèl·lit." },
    "part.1.b": { es: "<b>Probada en 3D.</b> Las primeras maquetas impresas sirvieron para verificar medidas.", en: "<b>Tested in 3D print.</b> The first printed mock-ups were used to check dimensions.", va: "<b>Provada en 3D.</b> Les primeres maquetes impreses van servir per a verificar mides." },
    "part.2.t": { es: "Electrónica", en: "Electronics", va: "Electrònica" },
    "part.2.p": { es: "El cerebro de Argos está basado en Arduino. Lee los sensores, ordena los datos y funciona sin que nadie lo maneje.", en: "The brain of Argos is based on Arduino. It reads the sensors, organises the data and runs with nobody at the controls.", va: "El cervell d'Argos està basat en Arduino. Llig els sensors, ordena les dades i funciona sense que ningú el maneje." },
    "part.2.a": { es: "<b>Rediseñada en Argos 2.0.</b> Más potente y más resistente que la primera versión.", en: "<b>Redesigned for Argos 2.0.</b> More powerful and more resilient than the first version.", va: "<b>Redissenyada en Argos 2.0.</b> Més potent i més resistent que la primera versió." },
    "part.2.b": { es: "<b>Validada en abril de 2026.</b> Primero cada componente, después el conjunto.", en: "<b>Validated in April 2026.</b> First each component, then the whole system.", va: "<b>Validada a l'abril de 2026.</b> Primer cada component, després el conjunt." },
    "part.3.t": { es: "Sensores", en: "Sensors", va: "Sensors" },
    "part.3.p": { es: "Argos observa dos variables al mismo tiempo: la intensidad de la luz y la temperatura. Lo interesante es cómo una arrastra a la otra.", en: "Argos watches two variables at the same time: light intensity and temperature. The interesting part is how one drives the other.", va: "Argos observa dos variables al mateix temps: la intensitat de la llum i la temperatura. L'interessant és com una arrossega l'altra." },
    "part.3.a": { es: "<b>Luz.</b> Cuánta energía solar llega al objeto.", en: "<b>Light.</b> How much solar energy reaches the object.", va: "<b>Llum.</b> Quanta energia solar arriba a l'objecte." },
    "part.3.b": { es: "<b>Temperatura.</b> Con picos registrados por encima de 250 °C.", en: "<b>Temperature.</b> With recorded peaks above 250 °C.", va: "<b>Temperatura.</b> Amb pics registrats per damunt de 250 °C." },
    "part.4.t": { es: "Telemetría", en: "Telemetry", va: "Telemetria" },
    "part.4.p": { es: "Cada lectura se guarda en un módulo de almacenamiento a bordo. Al recuperarlo en tierra, analizamos los datos en busca de patrones.", en: "Every reading is saved to an onboard storage module. Once it is recovered on the ground, we analyse the data to look for patterns.", va: "Cada lectura es guarda en un mòdul d'emmagatzematge a bord. En recuperar-lo en terra, analitzem les dades a la recerca de patrons." },
    "part.4.a": { es: "<b>Más de 24 horas seguidas.</b> Así fue el primer ensayo completo, en enero de 2025.", en: "<b>More than 24 hours straight.</b> That was the first full test, in January 2025.", va: "<b>Més de 24 hores seguides.</b> Així va ser el primer assaig complet, al gener de 2025." },
    "part.4.b": { es: "<b>Software propio.</b> Una herramienta web hecha por el equipo para leer los datos de Argos.", en: "<b>Our own software.</b> A web tool built by the team to read Argos data.", va: "<b>Programari propi.</b> Una ferramenta web feta per l'equip per a llegir les dades d'Argos." },
    "part.5.t": { es: "Comunicaciones", en: "Communications", va: "Comunicacions" },
    "part.5.p": { es: "Argos no vuela solo: va dentro de un satélite que le da energía y estabilidad. Un sistema interno conecta las partes del experimento.", en: "Argos does not fly alone: it travels inside a satellite that provides power and stability. An internal system links the parts of the experiment.", va: "Argos no vola sol: va dins d'un satèl·lit que li dona energia i estabilitat. Un sistema intern connecta les parts de l'experiment." },
    "part.5.a": { es: "<b>Enlace interno.</b> Probado durante el verano de 2025.", en: "<b>Internal link.</b> Tested during summer 2025.", va: "<b>Enllaç intern.</b> Provat durant l'estiu de 2025." },
    "part.5.b": { es: "<b>Diseño modular.</b> Preparado para integrarse en distintos satélites.", en: "<b>Modular design.</b> Ready to be fitted into different satellites.", va: "<b>Disseny modular.</b> Preparat per a integrar-se en diferents satèl·lits." },

    "why.title": { es: "Para qué sirve saberlo", en: "Why it matters", va: "Per a què servix saber-ho" },
    "why.p1": { es: "En el espacio no hay aire que reparta el calor. Lo que mira al Sol se calienta y lo que queda en sombra se enfría, y ese cambio se repite en cada órbita.", en: "In space there is no air to spread heat around. Whatever faces the Sun heats up, whatever is in shadow cools down, and that change repeats on every orbit.", va: "A l'espai no hi ha aire que repartisca la calor. El que mira al Sol es calfa i el que queda en ombra es refreda, i eixe canvi es repetix en cada òrbita." },
    "why.p2": { es: "Relacionar la luz recibida con la temperatura alcanzada ayuda a encontrar patrones útiles para futuras aplicaciones y misiones.", en: "Linking the light received to the temperature reached helps to find patterns that are useful for future applications and missions.", va: "Relacionar la llum rebuda amb la temperatura assolida ajuda a trobar patrons útils per a futures aplicacions i missions." },

    "ph.title": { es: "Del cable suelto al satélite", en: "From loose wires to a satellite", va: "Del cable solt al satèl·lit" },
    "ph.1.t": { es: "Primer prototipo", en: "First prototype", va: "Primer prototip" },
    "ph.1.p": { es: "Maquetas impresas, componentes probados uno a uno y un ensayo de más de 24 horas.", en: "Printed mock-ups, components tested one by one and a test of more than 24 hours.", va: "Maquetes impreses, components provats un a un i un assaig de més de 24 hores." },
    "ph.2.t": { es: "Argos 2.0", en: "Argos 2.0", va: "Argos 2.0" },
    "ph.2.p": { es: "Rediseño completo de la electrónica, validación del conjunto y mediciones a alta temperatura.", en: "Complete redesign of the electronics, full system validation and high-temperature measurements.", va: "Redisseny complet de l'electrònica, validació del conjunt i mesures a alta temperatura." },
    "ph.3.t": { es: "Nuevo prototipo", en: "New prototype", va: "Nou prototip" },
    "ph.3.p": { es: "Incorporamos lo aprendido en las ferias y en las conversaciones con empresas.", en: "We are building in what we learned at the fairs and in conversations with companies.", va: "Incorporem el que hem aprés en les fires i en les converses amb empreses." },
    "ph.4.t": { es: "Integración en satélite", en: "Satellite integration", va: "Integració en satèl·lit" },
    "ph.4.p": { es: "La meta: que Argos tome datos en el entorno para el que fue creado.", en: "The goal: for Argos to take data in the environment it was created for.", va: "La meta: que Argos prenga dades en l'entorn per al qual va ser creat." },
    "ph.done": { es: "Completada", en: "Completed", va: "Completada" },
    "ph.now": { es: "En curso", en: "In progress", va: "En curs" },
    "ph.goal": { es: "Objetivo", en: "Goal", va: "Objectiu" },

    "tl.title": { es: "Cómo hemos llegado hasta aquí", en: "How we got here", va: "Com hem arribat fins ací" },
    "tl.label": { es: "Línea temporal del proyecto", en: "Project timeline", va: "Línia temporal del projecte" },
    "tl.1.d": { es: "Navidad 2024", en: "Christmas 2024", va: "Nadal 2024" },
    "tl.1.t": { es: "Las primeras piezas", en: "The first pieces", va: "Les primeres peces" },
    "tl.1.p": { es: "Imprimimos en 3D las primeras maquetas y probamos cada componente por separado. Al juntarlos, no todo funcionó.", en: "We 3D-printed the first mock-ups and tested each component separately. When we put them together, not everything worked.", va: "Imprimim en 3D les primeres maquetes i provem cada component per separat. En ajuntar-los, no tot va funcionar." },
    "tl.2.d": { es: "Enero 2025", en: "January 2025", va: "Gener 2025" },
    "tl.2.t": { es: "24 horas sin parar", en: "24 hours non-stop", va: "24 hores sense parar" },
    "tl.2.p": { es: "Corregidos los fallos de código, Argos registró y guardó datos de temperatura durante más de un día entero en casa de un miembro del equipo.", en: "With the code bugs fixed, Argos recorded and stored temperature data for more than a full day at a team member's home.", va: "Corregides les errades de codi, Argos va registrar i guardar dades de temperatura durant més d'un dia sencer a casa d'un membre de l'equip." },
    "tl.3.d": { es: "Mayo 2025", en: "May 2025", va: "Maig 2025" },
    "tl.3.t": { es: "Segundo premio en Water Rockets", en: "Second prize at Water Rockets", va: "Segon premi en Water Rockets" },
    "tl.3.p": { es: "Parte del equipo compitió con cohetes de agua en la Universitat Jaume I. Después empezaron las primeras colaboraciones con empresas del sector espacial.", en: "Part of the team competed with water rockets at Universitat Jaume I. The first partnerships with space companies came soon after.", va: "Part de l'equip va competir amb coets d'aigua en la Universitat Jaume I. Després van començar les primeres col·laboracions amb empreses del sector espacial." },
    "tl.4.d": { es: "Verano 2025", en: "Summer 2025", va: "Estiu 2025" },
    "tl.4.t": { es: "Volver a empezar, mejor", en: "Starting over, better", va: "Tornar a començar, millor" },
    "tl.4.p": { es: "El departamento de electrónica inició un rediseño completo de Argos y probó su sistema de comunicación interno.", en: "The electronics department began a complete redesign of Argos and tested its internal communication system.", va: "El departament d'electrònica va iniciar un redisseny complet d'Argos i va provar el seu sistema de comunicació intern." },
    "tl.5.d": { es: "Febrero 2026", en: "February 2026", va: "Febrer 2026" },
    "tl.5.t": { es: "Presentamos Argos 2.0", en: "Introducing Argos 2.0", va: "Presentem Argos 2.0" },
    "tl.5.p": { es: "Más potente y más resistente. Lo presentamos ante el claustro del instituto.", en: "More powerful and more resilient. We presented it to our school's teaching staff.", va: "Més potent i més resistent. El presentem davant del claustre de l'institut." },
    "tl.6.d": { es: "Abril 2026", en: "April 2026", va: "Abril 2026" },
    "tl.6.t": { es: "Por encima de 250 grados", en: "Above 250 degrees", va: "Per damunt de 250 graus" },
    "tl.6.p": { es: "Tras semanas de pruebas validamos toda la electrónica. El sistema de medición registró picos superiores a 250 °C.", en: "After weeks of testing we validated all the electronics. The measurement system recorded peaks above 250 °C.", va: "Després de setmanes de proves validem tota l'electrònica. El sistema de mesura va registrar pics superiors a 250 °C." },
    "tl.7.d": { es: "23–25 abril 2026", en: "23–25 April 2026", va: "23–25 abril 2026" },
    "tl.7.t": { es: "Premio en Vilaciència", en: "Prize at Vilaciència", va: "Premi en Vilaciència" },
    "tl.7.p": { es: "En Vila-real, entre 55 proyectos seleccionados y más de 140 estudiantes, Argos ganó el segundo premio de la categoría TEC.", en: "In Vila-real, among 55 selected projects and more than 140 students, Argos won second prize in the TEC category.", va: "A Vila-real, entre 55 projectes seleccionats i més de 140 estudiants, Argos va guanyar el segon premi de la categoria TEC." },
    "tl.8.d": { es: "Mayo 2026", en: "May 2026", va: "Maig 2026" },
    "tl.8.t": { es: "Zientzia Azoka, Bilbao", en: "Zientzia Azoka, Bilbao", va: "Zientzia Azoka, Bilbao" },
    "tl.8.p": { es: "El premio nos llevó a la feria de Elhuyar, al aire libre. Volvimos con muchas ideas para mejorar el proyecto.", en: "The prize took us to the Elhuyar fair, held outdoors. We came back with plenty of ideas to improve the project.", va: "El premi ens va portar a la fira d'Elhuyar, a l'aire lliure. Vam tornar amb moltes idees per a millorar el projecte." },
    "tl.9.d": { es: "Septiembre 2026", en: "September 2026", va: "Setembre 2026" },
    "tl.9.t": { es: "El siguiente Argos", en: "The next Argos", va: "El següent Argos" },
    "tl.9.p": { es: "Un nuevo prototipo está en desarrollo mientras concretamos las próximas aventuras.", en: "A new prototype is in development while we plan our next adventures.", va: "Un nou prototip està en desenvolupament mentre concretem les pròximes aventures." },

    /* ---------- Misión ---------- */
    "mis.title": { es: "Cinco estudiantes, una misión", en: "Five students, one mission", va: "Cinc estudiants, una missió" },
    "mis.lede": { es: "LNA Space nació en el IES Miquel Peris i Segarra, en el Grau de Castelló. Un grupo de estudiantes, una pregunta sobre satélites y muchas horas de trabajo.", en: "LNA Space was born at IES Miquel Peris i Segarra, in Grau de Castelló. A group of students, a question about satellites and many hours of work.", va: "LNA Space va nàixer en l'IES Miquel Peris i Segarra, al Grau de Castelló. Un grup d'estudiants, una pregunta sobre satèl·lits i moltes hores de treball." },
    "his.title": { es: "Nuestra historia", en: "Our story", va: "La nostra història" },
    "his.p1": { es: "Empezamos porque nos apasionan la exploración espacial, la ciencia y la tecnología. Queríamos dejar de leer sobre satélites y construir algo que pudiera viajar en uno.", en: "We started because we love space exploration, science and technology. We wanted to stop just reading about satellites and build something that could travel on one.", va: "Vam començar perquè ens apassionen l'exploració espacial, la ciència i la tecnologia. Volíem deixar de llegir sobre satèl·lits i construir alguna cosa que poguera viatjar en un." },
    "his.p2": { es: "El primer prototipo falló antes de funcionar. Encontramos los errores, los corregimos y Argos aguantó más de 24 horas registrando datos. Desde entonces lo hemos rediseñado entero.", en: "The first prototype failed before it worked. We found the bugs, fixed them, and Argos ran for more than 24 hours logging data. Since then we have redesigned it completely.", va: "El primer prototip va fallar abans de funcionar. Vam trobar els errors, els vam corregir i Argos va aguantar més de 24 hores registrant dades. Des d'aleshores l'hem redissenyat sencer." },
    "his.p3": { es: "En 2026 lo enseñamos por primera vez fuera del instituto. Volvimos de Vilaciència con un segundo premio y un billete a Bilbao.", en: "In 2026 we showed it outside our school for the first time. We came home from Vilaciència with a second prize and a ticket to Bilbao.", va: "En 2026 el vam ensenyar per primera vegada fora de l'institut. Vam tornar de Vilaciència amb un segon premi i un bitllet a Bilbao." },
    "vis.title": { es: "Nuestra visión", en: "Our vision", va: "La nostra visió" },
    "vis.p": { es: "Cualquier persona, tenga la edad que tenga, puede lograr cosas increíbles con esfuerzo y dedicación. Queremos demostrar que el ingenio y el trabajo en equipo también hacen avanzar la ciencia.", en: "Anyone, at any age, can achieve incredible things with effort and dedication. We want to show that ingenuity and teamwork move science forward too.", va: "Qualsevol persona, tinga l'edat que tinga, pot aconseguir coses increïbles amb esforç i dedicació. Volem demostrar que l'enginy i el treball en equip també fan avançar la ciència." },
    "goal.title": { es: "Qué perseguimos", en: "What we are after", va: "Què perseguim" },
    "goal.1.t": { es: "Entender el calor en órbita", en: "Understand heat in orbit", va: "Entendre la calor en òrbita" },
    "goal.1.p": { es: "Relacionar con datos propios la luz que recibe un satélite y la temperatura que alcanza.", en: "Use our own data to link the light a satellite receives to the temperature it reaches.", va: "Relacionar amb dades pròpies la llum que rep un satèl·lit i la temperatura que assolix." },
    "goal.2.t": { es: "Llevar Argos al espacio", en: "Take Argos to space", va: "Portar Argos a l'espai" },
    "goal.2.p": { es: "Integrar el módulo en un satélite real y recuperar sus mediciones.", en: "Fit the module into a real satellite and recover its measurements.", va: "Integrar el mòdul en un satèl·lit real i recuperar les seues mesures." },
    "goal.3.t": { es: "Contagiar curiosidad", en: "Spread curiosity", va: "Contagiar curiositat" },
    "goal.3.p": { es: "Contar lo que hacemos en ferias, institutos y redes para que más gente se anime a construir.", en: "Share what we do at fairs, schools and online so more people feel like building.", va: "Contar el que fem en fires, instituts i xarxes perquè més gent s'anime a construir." },
    "goal.4.t": { es: "Aprender del sector", en: "Learn from the industry", va: "Aprendre del sector" },
    "goal.4.p": { es: "Colaborar con empresas espaciales para trabajar cada vez más como ellas.", en: "Partner with space companies so we can work more and more like they do.", va: "Col·laborar amb empreses espacials per a treballar cada vegada més com elles." },
    "phi.title": { es: "Cómo trabajamos", en: "How we work", va: "Com treballem" },
    "phi.p1": { es: "Probamos cada pieza por separado, después juntas y después durante horas. Cuando algo falla, lo contamos y lo arreglamos.", en: "We test each part on its own, then together, then for hours. When something fails, we say so and fix it.", va: "Provem cada peça per separat, després juntes i després durant hores. Quan alguna cosa falla, ho contem i ho arreglem." },
    "phi.p2": { es: "Nos organizamos como un equipo aeroespacial en pequeño: electrónica, estructura, diseño 3D y comunicación, cada área con una persona responsable.", en: "We are organised like a small aerospace team: electronics, structure, 3D design and communication, each area with someone in charge.", va: "Ens organitzem com un equip aeroespacial en menut: electrònica, estructura, disseny 3D i comunicació, cada àrea amb una persona responsable." },
    "road.title": { es: "Hoja de ruta", en: "Roadmap", va: "Full de ruta" },
    "road.1.d": { es: "Ahora", en: "Now", va: "Ara" },
    "road.1.t": { es: "Nuevo prototipo", en: "New prototype", va: "Nou prototip" },
    "road.1.p": { es: "Construir y probar la siguiente versión de Argos.", en: "Build and test the next version of Argos.", va: "Construir i provar la següent versió d'Argos." },
    "road.2.d": { es: "Después", en: "Next", va: "Després" },
    "road.2.t": { es: "Más alianzas", en: "More partnerships", va: "Més aliances" },
    "road.2.p": { es: "Cerrar colaboraciones con empresas y volver a enseñar Argos en público.", en: "Close partnerships with companies and show Argos in public again.", va: "Tancar col·laboracions amb empreses i tornar a ensenyar Argos en públic." },
    "road.3.d": { es: "La meta", en: "The goal", va: "La meta" },
    "road.3.t": { es: "Datos desde la órbita", en: "Data from orbit", va: "Dades des de l'òrbita" },
    "road.3.p": { es: "Volar dentro de un satélite y comparar lo medido con lo que esperábamos.", en: "Fly inside a satellite and compare what we measure with what we expected.", va: "Volar dins d'un satèl·lit i comparar el que mesurem amb el que esperàvem." },
    "team.title": { es: "El equipo", en: "The team", va: "L'equip" },
    "team.1": { es: "Coordinación y dirección", en: "Coordination and direction", va: "Coordinació i direcció" },
    "team.2": { es: "Diseño 3D y relaciones públicas", en: "3D design and public relations", va: "Disseny 3D i relacions públiques" },
    "team.3": { es: "Electrónica y Arduino", en: "Electronics and Arduino", va: "Electrònica i Arduino" },
    "team.4": { es: "Diseño estructural y administración", en: "Structural design and administration", va: "Disseny estructural i administració" },
    "team.5": { es: "Marketing y diseño audiovisual", en: "Marketing and audiovisual design", va: "Màrqueting i disseny audiovisual" },

    /* ---------- Equipo: méritos que salen al pulsar cada tarjeta ---------- */
    "tm.open": { es: "Ver perfil", en: "View profile", va: "Vore perfil" },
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
    "gal.lede": { es: "Lo que está pasando en LNA Space, y las imágenes para contarlo.", en: "What is happening at LNA Space, and the images to tell the story.", va: "El que està passant en LNA Space, i les imatges per a contar-ho." },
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
    "news.azoka.date": { es: "Mayo 2026", en: "May 2026", va: "Maig 2026" },
    "news.azoka.title": { es: "Argos viaja a Bilbao para Zientzia Azoka", en: "Argos travels to Bilbao for Zientzia Azoka", va: "Argos viatja a Bilbao per a Zientzia Azoka" },
    "news.azoka.sum": { es: "Presentamos el proyecto al aire libre en la feria de ciencias de Elhuyar.", en: "We presented the project outdoors at the Elhuyar science fair.", va: "Presentem el projecte a l'aire lliure en la fira de ciències d'Elhuyar." },
    "news.azoka.p1": { es: "El premio de Vilaciència nos llevó a nuestra segunda feria: Elhuyar Zientzia Azoka, en Bilbao.", en: "The Vilaciència prize took us to our second fair: Elhuyar Zientzia Azoka, in Bilbao.", va: "El premi de Vilaciència ens va portar a la nostra segona fira: Elhuyar Zientzia Azoka, a Bilbao." },
    "news.azoka.p2": { es: "Se celebró al aire libre, con los proyectos en casetas de madera. Hubo muy pocos días entre una feria y otra, así que llevamos el mismo montaje de Vila-real, con Argos funcionando en directo.", en: "It was held outdoors, with projects in wooden booths. There were very few days between the two fairs, so we brought the same set-up from Vila-real, with Argos running live.", va: "Es va celebrar a l'aire lliure, amb els projectes en casetes de fusta. Hi va haver molt pocs dies entre una fira i l'altra, així que vam portar el mateix muntatge de Vila-real, amb Argos funcionant en directe." },
    "news.azoka.p3": { es: "Conseguimos interesar a gran parte del público y volvimos con ideas nuevas para mejorar el proyecto.", en: "We caught the interest of many visitors and came home with new ideas to improve the project.", va: "Vam aconseguir interessar gran part del públic i vam tornar amb idees noves per a millorar el projecte." },
    "news.vila.date": { es: "Abril 2026", en: "April 2026", va: "Abril 2026" },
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
    "pics.title": { es: "Galería", en: "Gallery", va: "Galeria" },
    "pics.lede": { es: "Descarga las imágenes en alta calidad. Si las publicas, menciona a LNA Space.", en: "Download the images in high quality. If you publish them, please credit LNA Space.", va: "Descarrega les imatges en alta qualitat. Si les publiques, menciona LNA Space." },
    "pics.save": { es: "Descargar", en: "Download", va: "Descarregar" },
    "gal.space": { es: "Espacio", en: "Space", va: "Espai" },
    "gal.filter": { es: "Filtrar la galería", en: "Filter the gallery", va: "Filtrar la galeria" },
    "gal.all": { es: "Todo", en: "All", va: "Tot" },
    "gal.argos": { es: "Argos", en: "Argos", va: "Argos" },
    "gal.fairs": { es: "Ferias y premios", en: "Fairs and awards", va: "Fires i premis" },
    "gal.rockets": { es: "Cohetes", en: "Rockets", va: "Coets" },
    "gal.soon": { es: "Foto pendiente", en: "Photo coming soon", va: "Foto pendent" },
    "gal.1": { es: "Argos despiezado", en: "Argos, exploded view", va: "Argos desmuntat" },
    "gal.2": { es: "Medallas de Vilaciència 2026", en: "Vilaciència 2026 medals", va: "Medalles de Vilaciència 2026" },
    "gal.3": { es: "Ensayo a alta temperatura", en: "High-temperature test", va: "Assaig a alta temperatura" },
    "gal.4": { es: "Electrónica del primer prototipo", en: "Electronics of the first prototype", va: "Electrònica del primer prototip" },
    "gal.5": { es: "Argos en Zientzia Azoka, Bilbao", en: "Argos at Zientzia Azoka, Bilbao", va: "Argos en Zientzia Azoka, Bilbao" },
    "gal.6": { es: "Water Rockets 2025", en: "Water Rockets 2025", va: "Water Rockets 2025" },
    "gal.7": { es: "Argos funcionando en directo", en: "Argos running live", va: "Argos funcionant en directe" },
    "gal.8": { es: "Argos montado", en: "Argos, assembled", va: "Argos muntat" },
    "gal.9": { es: "Europa de noche", en: "Europe at night", va: "Europa de nit" },
    "gal.follow.t": { es: "El día a día, en redes", en: "Day to day, on social media", va: "El dia a dia, en xarxes" },
    "gal.follow.p": { es: "Publicamos los avances de Argos en Instagram, YouTube y TikTok.", en: "We post Argos progress on Instagram, YouTube and TikTok.", va: "Publiquem els avanços d'Argos en Instagram, YouTube i TikTok." },
    "gal.zoom": { es: "Ampliar foto", en: "Enlarge photo", va: "Ampliar foto" },
    "gal.close": { es: "Cerrar", en: "Close", va: "Tancar" },

    /* ---------- Contacto ---------- */
    "con.title": { es: "Hablemos de Argos", en: "Let's talk about Argos", va: "Parlem d'Argos" },
    "con.lede": { es: "Si tienes una empresa, un laboratorio, un medio o simplemente una pregunta, escríbenos.", en: "Whether you have a company, a lab, a media outlet or simply a question, write to us.", va: "Si tens una empresa, un laboratori, un mitjà o simplement una pregunta, escriu-nos." },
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
