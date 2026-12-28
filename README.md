# LNA Space

Web oficial de LNA Space y el Proyecto Argos: [www.lnaspace.com](https://www.lnaspace.com)

HTML, CSS y JavaScript sin compilación. Los textos, en diez idiomas, están en `js/i18n.js`.

- [Publicar la web paso a paso](DEPLOY_GUIDE.md)
- [Publicar una noticia](noticias/COMO_PUBLICAR_NOTICIAS.md): basta con el texto y las fotos
- [Sistema de diseño completo](LNA_DESIGN_SYSTEM.md)
- [Guía de estilo y cómo añadir fotos](STYLE_GUIDE.md)

Para Claude hay dos skills en `.claude/skills/`: `lna-space-style` (identidad y estándares) y `lna-publicar-noticia`.

Antes de subir cambios: `python3 herramientas/revisar_web.py`.

Para verla en tu ordenador: `python3 -m http.server` dentro de la carpeta y abre `http://localhost:8000`.
