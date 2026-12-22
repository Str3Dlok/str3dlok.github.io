---
title: "Escáneres 3D frente a fotogrametría: todo depende del margen de error"
date: 2026-07-04 12:00:00 +0200
author: "Alejandro Baeza"
image: /assets/img/posts/2026-12-16-escaneres-3d.webp
image_alt: "Comparación visual del margen de error de distintos tipos de escáner: metrología, profesional, entrada y móvil"
description: "Un repaso al mercado de escáneres 3D y a lo que de verdad marca su precio y su calidad: el margen de error. Y cómo quedan frente a la fotogrametría."
resumen: "He revisado el mercado de escáneres 3D, muchos pensados para impresión 3D, para compararlos con la fotogrametría. La conclusión: la precisión es lo que marca el precio, la calidad y los resultados. Aquí explico cómo leer ese dato, qué ofrecen distintos equipos y cuándo compensa un escáner o la fotogrametría."
tags: [escaner-3d, precision, fotogrametria, mercado, equipos]
---

## Un mercado muy amplio

Muchos escáneres 3D se venden pensando en la impresión 3D o la ingeniería, pero también son una vía para digitalizar patrimonio. Por eso he querido mirar el mercado y compararlo con la fotogrametría. Entre los equipos que he revisado están el **Revopoint INSPIRE**, el **Shining 3D Einstar Vega**, el **EinScan SP V2** (de sobremesa, con plataforma giratoria), el **Scantech iReal 2E**, el **Revopoint MetroX Pro**, el **Creaform HandySCAN BLACK**, el **Creaform MetraSCAN 3D** y el **ZEISS T-SCAN hawk 2**, entre muchos otros.

Y la conclusión de la investigación es clara: **lo que marca el precio, la calidad y los resultados es el margen de error**. Cuanto menor sea, mejor será el resultado.

## Cómo "ve" un escáner

Un escáner no hace fotos como tal. Proyecta luz sobre el objeto (un patrón de luz estructurada o líneas láser) y sus cámaras observan cómo se deforma al chocar con la superficie. Con esa información calcula por triangulación dónde está cada punto y lo coloca en el espacio 3D. De ahí sale la **nube de puntos** con la que luego se construye el modelo y su textura.

Existe otra forma de medir, el **tiempo de vuelo**: el sensor lanza un pulso de luz y mide lo que tarda en volver. Es la que usan los escáneres láser de largo alcance o el LiDAR de algunos móviles, pero los escáneres de mano para objetos pequeños y medianos trabajan casi siempre por triangulación.

## Qué es el margen de error

Cada punto que el escáner registra tiene un **margen de error**: la diferencia entre dónde está ese punto en la realidad y dónde lo coloca el modelo. Al comparar equipos conviene mirar tres datos:

- **Precisión de un solo fotograma** (*single-frame accuracy*): el error de cada captura individual. Es el dato que más destacan los fabricantes.
- **Precisión volumétrica**: cuánto error se acumula a medida que el objeto es más grande (se expresa en milímetros por metro). En piezas grandes es tan importante como el anterior.
- **Resolución o distancia entre puntos**: lo juntos que están los puntos. No es lo mismo que la precisión: un escáner puede tomar muchos puntos y aun así colocarlos con error.

## Lo que dicen las fichas técnicas

Según los propios fabricantes, el rango es muy amplio:

- **Gama de entrada:** el Revopoint INSPIRE anuncia hasta 0,2 mm por fotograma. El Einstar Vega anuncia una resolución de hasta 0,05 mm, aunque en su ficha no aparece una precisión como tal. El EinScan SP V2 anuncia hasta 0,05 mm.
- **Gama profesional:** el Scantech iReal 2E anuncia hasta 0,1 mm, con 0,3 mm por metro de precisión volumétrica.
- **Gama metrológica:** el Creaform HandySCAN BLACK y el MetraSCAN 3D llegan a 0,025 mm en sus versiones Elite, el Revopoint MetroX Pro anuncia hasta 0,02 mm y el ZEISS T-SCAN hawk 2 juega en esa misma liga.

Dos matices importantes. Primero: son cifras de fabricante, medidas en condiciones de laboratorio; en el día a día influyen la calibración, el entorno, la superficie y la forma de escanear. Segundo: el precio sube con la precisión. Los equipos de entrada están entre unos cientos y un par de miles de euros, mientras que los metrológicos se mueven en otra escala de presupuesto.

## El tamaño de la pieza lo cambia todo

El margen de error importa **en relación con el tamaño** de lo que digitalizamos. Un error de un centímetro en un edificio de varias decenas de metros puede ser aceptable. En una pintura o una escultura pequeña, ese mismo centímetro, o incluso unas décimas de milímetro, puede ser la diferencia entre un modelo útil y uno que pierde información.

Con un móvil de gama media y una aplicación de escaneo, mi experiencia es que el error se acerca al centímetro. Para un público general puede valer, pero para un equipo de restauración que trabaja con piezas pequeñas vuelve a invalidar el modelo. Hay estudios que han analizado con detalle hasta dónde llega el LiDAR de los dispositivos de Apple en patrimonio y cuáles son sus límites (Teppati Losè et al., 2022).

Y algo clave: **es mucho más fácil ir de más a menos**. Si empezamos con el máximo detalle real, siempre podemos optimizar y reducir geometría después. Al revés, la información que no se capturó ya no se puede recuperar.

## Escáner o fotogrametría

Comparar ambas técnicas sobre la misma pieza ya se ha hecho en patrimonio; por ejemplo, Melendreras Ruiz et al. (2022) compararon fotogrametría, escáner láser terrestre y escáner de luz estructurada sobre una imagen religiosa, con sus ventajas e inconvenientes. En resumen:

- **Escáner:** muy preciso y bastante automático. Nos movemos alrededor de la pieza y el propio software avisa si falta información o si vamos demasiado rápido. Algunos incluyen iluminación propia y ayudan con la escala. Pero es **caro**.
- **Fotogrametría:** mucho más **asequible** y muy estandarizada desde hace años, y puede bajar del centímetro de error. A cambio, exige **más conocimiento técnico**, una preparación más cuidadosa y unas condiciones de captura mucho más controladas.

## A tener en cuenta

Si necesitamos muchísima precisión, hay dos caminos: dominar la fotogrametría y tener el equipo adecuado, que sale más barato pero requiere una experiencia que se construye durante años, o contar con presupuesto para un buen escáner, que incluso puede mejorar nuestros flujos de trabajo.

Eso sí, ningún escáner hace todo el trabajo. Lo que nos da es una nube de puntos muy precisa, pero el procesado que viene después (la malla, la optimización, las texturas de alta calidad) sigue siendo un paso técnico. Así que, con escáner o sin él, sigue haciendo falta un perfil técnico detrás.

## Bibliografía principal

Melendreras Ruiz, R., Marín Torres, M. T., & Sánchez Allegue, P. (2022). Comparative analysis between the main 3D scanning techniques: Photogrammetry, terrestrial laser scanner, and structured light scanner in religious imagery: The case of the Holy Christ of the Blood. *Journal on Computing and Cultural Heritage, 15*(1), Artículo 18. <https://doi.org/10.1145/3469126>

Teppati Losè, L., Spreafico, A., Chiabrando, F., & Giulio Tonolo, F. (2022). Apple LiDAR sensor for 3D surveying: Tests and results in the cultural heritage domain. *Remote Sensing, 14*(17), Artículo 4157. <https://doi.org/10.3390/rs14174157>
