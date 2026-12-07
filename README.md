# Nuevo Hotel Río de los Pájaros — Landing Page Oficial

Sitio web estático, moderno y 100% responsivo desarrollado para **Nuevo Hotel Río de los Pájaros** (hotel 3 estrellas ubicado en 25 de Mayo 553 esq. Evita, Colón, Entre Ríos, Argentina).

link: https://kecleon20.github.io/nuevo-hotel-rio-de-los-pajaros/

## Características principales

- **Consulta directa sin intermediarios:** Barra rápida en el Hero y formulario completo que arman automáticamente el mensaje con fechas, tipo de habitación y cantidad de huéspedes para enviarlo directo al WhatsApp oficial del establecimiento.
- **Carga progresiva con Skeleton Loaders:** Efecto *shimmer* animado en todas las fotografías y en el mapa hasta completar la descarga de los recursos locales.
- **Galería interactiva y Lightbox:** Filtrado por categorías (*Piscina y Solárium*, *Parque y Vista Aérea*, *Salón Desayunador*) con vista ampliada modal y cierre por tecla `Escape`.
- **SEO Técnico y Local:** Metadatos Open Graph, datos estructurados `Schema.org` (`@type: Hotel`), `robots.txt` y `sitemap.xml`.
- **Diseño Mobile-First:** Navegación adaptativa con menú hamburguesa, botón flotante de acceso rápido a WhatsApp y grillas fluidas.

## Estructura del proyecto

```text
├── index.html      # Estructura semántica, contenido verificado y Schema.org
├── styles.css      # Estilos responsivos, variables CSS y animaciones skeleton
├── app.js          # Lógica de formularios WhatsApp, galería, lightbox y loaders
├── robots.txt      # Reglas de indexación para buscadores
├── sitemap.xml     # Mapa del sitio XML
└── assets/         # Fotografías locales optimizadas (.webp y .jpg)
