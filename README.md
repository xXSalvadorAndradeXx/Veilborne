# Mario Castillo | Usulután Oeste

Abra index.html tras extraer la carpeta. Los recursos se incluyen localmente.

El mapa es un esquema orientativo basado en la imagen proporcionada. Seleccione Usulután Oeste y luego el distrito. También puede entrar desde la banda azul de la portada.

En proyectos.js, ideas contiene ocho ejemplos ficticios. Revise el contenido con el candidato antes de publicar. Para agregar una obra documentada a obras, use una fila por registro con el formato siguiente.

    [índiceDeDistrito, "Categoría", "Nombre", "Descripción", "Fecha y referencia verificable"]

Los índices son 0 para Jiquilisco, 1 para Puerto El Triunfo, 2 para San Agustín y 3 para San Francisco Javier. Al añadir registros, la vista inicial mostrará obras realizadas. El video de Mi historia no tiene un distrito identificado.

La bienvenida se reproduce al abrir la página, recargarla o volver desde otra página. Dura 2,1 segundos y se puede omitir con un toque o con Escape. Se desactiva con la preferencia de movimiento reducido.

## Actividad registrada: Isla Madre Sal

- Distrito: Puerto El Triunfo, municipio de Usulután Oeste (Bahía de Jiquilisco, departamento de Usulután).
- Categoría: Desarrollo comunitario.
- Información y registro audiovisual: suministrados por el usuario. Fecha y cantidad de asistentes no indicadas.
- Referencia geográfica: [Diario El Salvador / planta de Isla Madresal](https://cms.diarioelsalvador.com/depais/verifican-el-funcionamiento-de-planta-en-isla-madresal-usulutan/345670).
- La galería conserva las cinco fotografías originales; solo la presentación web utiliza recortes adaptativos para miniaturas. El video original se reproduce con controles, sin reproducción automática.
- Antes de publicar, verificar que existan permisos de difusión de las personas identificables, especialmente de menores, y confirmar la fecha si se desea agregarla.

El sexto elemento de una fila de actividad es opcional: `{ location, cover, photos: [{src,alt}], video: {src,duration} }`. `cover` es el índice de la fotografía de portada (comienza en 0).

## Interacción del mapa y archivo multimedia

La selección del distrito utiliza el color amarillo sin el contorno rectangular nativo del SVG. El foco por teclado sigue siendo visible sobre el perímetro de cada distrito.
La ficha de una actividad tiene controles independientes para fotografías y vídeo; al salir del vídeo se pausa la reproducción. En pantallas táctiles se puede cambiar de foto con un deslizamiento horizontal, además de las flechas y miniaturas.

## Pie de página e información ciudadana

El pie contiene navegación directa por distrito, identificación del partido con la imagen suministrada, enlace al Tribunal Supremo Electoral y año dinámico.
Las redes sociales se configuran en `redes.js`: complemente las URL oficiales (Facebook, Instagram, TikTok, YouTube y X). Solo se muestran las redes con una URL HTTPS válida; el diseño no presenta enlaces vacíos ni inventados.
