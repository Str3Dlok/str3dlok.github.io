---
title: "Las herramientas básicas para investigar con orden"
date: 2026-03-25 12:00:00 +0100
author: "Alejandro Baeza"
image: /assets/img/posts/2026-12-16-herramientas-investigacion.webp
image_alt: "Esquema en cuatro pasos: buscar en bases de datos, guardar en Zotero, conectar en Obsidian y consultar con NotebookLM"
description: "Buscadores académicos, Zotero, Obsidian y NotebookLM: las herramientas con las que ordeno todo lo que voy descubriendo en la tesis."
resumen: "Investigar no es solo encontrar información, es no perderla. Aquí repaso dónde busco (Web of Science, Scopus, IEEE Xplore, Google Scholar), cómo lo guardo con Zotero, cómo conecto ideas con Obsidian y qué papel le doy a NotebookLM. Todo empieza por una buena frase de búsqueda."
tags: [herramientas, bibliografia, zotero, obsidian, investigacion, metodologia]
---

## Todo empieza por la frase de búsqueda

En la [entrada sobre PRISMA]({{ site.baseurl }}{% post_url 2026-03-15-prisma %}) conté cómo ordenar la revisión bibliográfica. Pero antes de ordenar hay que encontrar, y para eso hace falta la **frase clave**: la cadena de búsqueda que reúne todos los conceptos de la investigación.

No es una frase cualquiera. Se construye juntando los conceptos principales con sus sinónimos (casi siempre en inglés), unidos con operadores como `AND`, `OR` y `NOT`. Un ejemplo genérico sería algo así:

`("cultural heritage" OR "heritage") AND (photogrammetry OR "3D scanning") AND (workflow OR pipeline)`

Esa misma frase se adapta y se lanza en cada buscador, y se apunta siempre con su fecha y el número de resultados. Si la frase está mal pensada, todo lo que venga después cojea.

Documentar así las búsquedas no es manía mía: existe una extensión de PRISMA, PRISMA-S (Rethlefsen et al., 2021), dedicada precisamente a explicar cómo informar de las bases de datos, las cadenas y las fechas para que la búsqueda se pueda reproducir.

## Dónde buscar

No todos los buscadores son iguales. Cada uno cubre una parte distinta de la literatura, así que lo normal es usar varios:

- **Web of Science y Scopus:** las dos grandes bases de datos académicas. Indexan revistas revisadas por pares, permiten filtrar muy bien y exportar los resultados. Suelen ser de pago, pero las universidades dan acceso institucional.
- **IEEE Xplore:** imprescindible si tu tema toca ingeniería, informática o imagen digital.
- **Google Scholar:** gratuito y enorme. Encuentra casi todo, incluidas tesis y documentos que no están en las grandes bases, pero filtra menos, así que hay que revisar con más cuidado lo que devuelve.
- **Repositorios y bases en español**, como Dialnet o los repositorios de las propias universidades, muy útiles para encontrar tesis doctorales.

## Guardar sin perder nada: Zotero

Buscar es la mitad del trabajo. La otra mitad es **no perder lo que encuentras**. Ahí entra un gestor de referencias, y el mío es Zotero, que además es gratuito y de código abierto.

Lo que más valoro de él:

- **Guarda las referencias con todos sus datos**: autores, año, revista, DOI, resumen y el PDF adjunto.
- **Categoriza por tipo de elemento**: artículo, libro, tesis, ponencia, página web, vídeo...
- **Permite añadir notas, etiquetas (tags) y colecciones**, así que puedo organizar las fuentes según las líneas de la tesis.
- **Tiene un conector para el navegador** (Chrome, Firefox, Edge...): con un clic guardas el artículo que estás viendo, con su ficha completa y, si está disponible, el PDF.
- **Genera citas y bibliografía** en el estilo que pidas, lo que ahorra horas al redactar.
- **Admite plugins** que amplían lo que puede hacer.

En resumen: todo lo que descubro va a un único sitio, ordenado y listo para citar.

## Conectar ideas: Obsidian

Si Zotero es la biblioteca, **Obsidian es el segundo cerebro**. Es una aplicación de notas en la que cada idea puede enlazarse con otras, y con el tiempo esos enlaces forman una especie de red neuronal de la investigación.

Lo potente es su **vista de grafo**: de un vistazo ves cuántas conexiones hay dentro del proyecto, qué conceptos son el centro de todo y, sobre todo, **qué líneas están menos relacionadas con el resto**. Esa nota que se queda sola en una esquina del grafo te está avisando de algo: o le falta desarrollo, o no encaja tanto como creías en la tesis.

Zotero y Obsidian se complementan muy bien: en uno guardo las fuentes y en el otro lo que pienso de ellas y cómo se relacionan.

## Consultar tus fuentes: NotebookLM

NotebookLM es una herramienta de Google en la que subes tus propios documentos y le haces preguntas sobre ellos. Responde basándose en esas fuentes e indica de dónde sale cada respuesta, lo que la hace útil para repasar un artículo largo o localizar en qué documento se trataba un tema.

Eso sí, con dos cuidados:

- **No sustituye a la lectura.** Sirve para orientarse, pero cualquier dato que vaya a la tesis hay que comprobarlo en el documento original.
- **Ojo con lo que subes.** Si trabajas con material confidencial o con acuerdos de uso, revisa antes qué puedes compartir en una herramienta en la nube.

## A tener en cuenta

Ninguna herramienta investiga por ti. Lo que hacen es quitarte el caos de encima: dónde estaba aquel artículo, de dónde salía esa cita, qué tenía que ver esto con aquello. El orden es: una buena frase de búsqueda, varios buscadores, un único sitio donde guardar y un espacio donde conectar ideas. Con eso, todo lo que vas descubriendo deja de ser una pila de PDFs y se convierte en conocimiento que puedes usar.

## Bibliografía principal

Rethlefsen, M. L., Kirtley, S., Waffenschmidt, S., Ayala, A. P., Moher, D., Page, M. J., Koffel, J. B., & PRISMA-S Group. (2021). PRISMA-S: An extension to the PRISMA Statement for reporting literature searches in systematic reviews. *Systematic Reviews, 10*, Artículo 39. <https://doi.org/10.1186/s13643-020-01542-z>
