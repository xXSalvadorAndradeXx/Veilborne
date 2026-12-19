# Configuración SEO

El HTML incorpora título y descripción, identificación de Mario Castillo y PCN, datos estructurados de persona y página, etiquetas de redes sociales y enlaces estáticos a los distritos. Se conserva la portada, la bienvenida y el mapa. El sitio no contiene páginas repetidas para variantes de búsqueda ni listas artificiales de palabras clave.

## Antes de publicar

1. Confirma el nombre del partido y la candidatura con el responsable del sitio. Revisa las ideas ilustrativas antes de anunciarlas como propuestas reales.
2. Ejecuta `node tools/configurar-seo.mjs https://TU-DOMINIO-REAL/` sustituyendo la dirección por el dominio HTTPS definitivo (con o sin www, según corresponda). Node.js 18 o superior.
3. El comando genera el sitemap.xml, añade su dirección a robots.txt y configura la URL canónica, los datos estructurados y las imágenes para redes sociales. Es repetible.
4. Publica index.html, estilos.css, bienvenida.js, proyectos.js, robots.txt, sitemap.xml, fonts/ y media/ en la raíz del alojamiento. Los documentos de instrucciones y tools/ son archivos locales de trabajo y no necesitan publicarse.
5. Comprueba que la web abre con HTTPS y que robots.txt y sitemap.xml responden correctamente. Redirige las variantes alternativas del dominio y /index.html a la URL pública principal.
6. En Google Search Console (https://search.google.com/search-console/), verifica la propiedad del dominio, envía sitemap.xml e inspecciona la URL principal para solicitar indexación. La verificación requiere acceso autorizado al dominio o alojamiento.
7. Comprueba periódicamente el informe de indexación y el rendimiento de búsquedas. No hay garantía de primera posición ni de fecha de indexación.

Google Search Central: https://developers.google.com/search/docs/fundamentals/seo-starter-guide
