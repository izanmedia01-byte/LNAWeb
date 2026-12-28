---
name: lna-publicar-noticia
description: Publica una noticia en la web de LNA Space a partir del texto y las fotos que envíe el usuario. Úsala cuando pida añadir, subir o publicar una noticia, novedad, entrada, evento, premio o avance en la web, o cuando mande un texto con fotos para Novedades o la galería.
---

# Publicar una noticia

El usuario solo aporta texto y fotos. Todo lo demás es tu trabajo. El formato completo está en `noticias/COMO_PUBLICAR_NOTICIAS.md`: léelo antes de empezar.

1. **Mira las fotos** una por una. Sabrás qué enseñan, cuál es la mejor para portada y si hace falta `encuadre`.
2. **Comprueba si falta algo.** Imprescindible: qué pasó, cuándo y al menos una foto. Pregunta solo lo que no puedas deducir. No inventes datos, nombres ni cifras.
3. **Respeta el texto del usuario** en español. Corrige solo faltas evidentes y dile cuáles. Si es un esquema, redáctalo breve y con su tono.
4. **Traduce** a los otros nueve idiomas con naturalidad. Repasa cómo se dicen ahí Argos, Vilaciència o los premios en las noticias ya publicadas en `js/i18n.js`.
5. **Escribe el JSON** y deja las fotos en una carpeta temporal, **fuera del repositorio**. Las originales pueden llevar la ubicación.
6. Ejecuta:
   ```
   python3 herramientas/publicar_noticia.py /ruta/noticia.json --comprobar
   python3 herramientas/publicar_noticia.py /ruta/noticia.json
   python3 herramientas/revisar_web.py
   ```
7. **Míralo en un navegador:** la noticia, `galeria.html` e Inicio, en ordenador y móvil, y al menos en español, alemán y japonés. Fíjate en caras cortadas y títulos largos.
8. **Súbelo.** Si el usuario ha pedido publicarla, llévalo a `main`: la web se actualiza en unos minutos. Si no está claro que quiera publicarla ya, enséñasela antes.
9. Responde breve y sin tecnicismos, con el enlace a la noticia.

Si hay que corregir una noticia ya publicada, cambia el texto en los diez idiomas de `js/i18n.js` y el español también en el HTML (la propia noticia y, si cambia el título o la fecha, `galeria.html`, `index.html` y las tarjetas de otras noticias). Después, `--versiones` y `revisar_web.py`.
