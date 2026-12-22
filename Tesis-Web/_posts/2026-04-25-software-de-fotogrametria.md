---
title: "Software de fotogrametría: del estándar de pago al código abierto"
date: 2026-04-25 12:00:00 +0200
author: "Alejandro Baeza"
image: /assets/img/posts/2026-12-16-software-fotogrametria.webp
image_alt: "Línea que va del software con licencia de pago al de código abierto: Metashape, Pix4D, Polycam, RealityScan, Unreal, Blender, Meshroom, COLMAP y OpenMVS"
description: "Qué programas de fotogrametría he probado, qué tienen en común y por qué busco un flujo que cualquiera pueda repetir en casa sin pagar licencias."
resumen: "Después de mi primer flujo de trabajo, toca mirar el panorama: Metashape, Pix4D, Polycam, RealityScan, Meshroom, COLMAP, OpenMVS, Blender y Unreal. Comparándolos aparecen los pasos y parámetros comunes, y con ellos las vías libres y abiertas para automatizar la comprobación de calidad."
tags: [software, fotogrametria, open-source, replicabilidad, flujo-de-trabajo]
---

## De dónde parto

En la [entrada anterior]({{ site.baseurl }}{% post_url 2026-04-15-primer-flujo-de-trabajo %}) conté mi primer flujo completo. Funcionó, pero tenía un problema de fondo: depende de programas con licencia de pago. Si el objetivo es que **cualquiera pueda repetir el proceso en su casa**, no puede empezar por "primero compra esto". Así que me puse a probar y comparar el software que hay ahora mismo.

## El panorama

No todo el software es igual en cuanto a licencia. A grandes rasgos, lo he ordenado así:

- **Estándares de pago.** **Agisoft Metashape** es una referencia en patrimonio y la que usé en mi primer flujo, con licencia perpetua de pago. **Pix4D** es muy fuerte en topografía y drones, con suscripción.
- **Móvil y accesible.** **Polycam** acerca la captura a cualquiera con un teléfono, con una versión gratuita limitada y funciones de pago.
- **Gratuito con condiciones.** **RealityScan** (el antiguo **RealityCapture**, que Epic Games renombró en su versión 2.0) es gratuito para estudiantes, centros educativos y particulares o empresas por debajo de un millón de dólares de ingresos anuales. **Unreal Engine** sigue una lógica parecida.
- **Libre y abierto.** **Meshroom** (basado en AliceVision), **COLMAP** y **OpenMVS** son de código abierto, igual que **Blender**, que ya forma parte de mi flujo para revisar y preparar los modelos.

Las revisiones recientes confirman esta variedad: Xing et al. (2025) repasan cómo se está usando la fotogrametría, junto con los drones, para documentar el patrimonio construido.

## Lo que tienen en común

Al comparar todos estos programas aparece algo interesante: **por dentro, el flujo es casi siempre el mismo**. Cambian los nombres de los botones, pero los pasos se repiten:

1. **Importar y filtrar las fotos**, descartando las borrosas o repetidas.
2. **Detectar y emparejar puntos** entre imágenes.
3. **Alinear las cámaras** y obtener una primera nube de puntos.
4. **Densificar** esa nube.
5. **Generar la malla** y **simplificarla**.
6. **Texturizar**.
7. **Exportar** el modelo.

Y también se repiten muchos de los **parámetros**: la calidad del alineado, el número de puntos de enlace, el error de reproyección, la densidad de la nube, el número de polígonos o la resolución de la textura. Si esos parámetros son comunes, se pueden **documentar y comparar** con independencia del programa que se use. Para un flujo replicable, eso es oro.

## Por qué me importa el código abierto

No es solo una cuestión de dinero. El código abierto me da dos cosas más:

- **Transparencia.** Se puede saber qué hace cada paso, algo importante cuando el resultado tiene que ser válido para personas expertas.
- **Libertad para construir encima.** Si el programa es abierto o tiene una interfaz por línea de comandos o *scripting*, puedo **programar herramientas** que automaticen la parte técnica. La idea es que el usuario final no tenga que pelearse con cientos de parámetros, que es justo donde mucha gente se pierde.

Y se puede hacer con software libre: Páez-Cuervo et al. (2020) documentaron un monumento urbano mediante fotogrametría SfM trabajando con programas gratuitos como Regard3D y MeshLab.

## A tener en cuenta

Gracias a esta comparación se ve con más claridad cuál es el flujo de trabajo común y dónde están las vías libres y abiertas. Con ellas se puede **automatizar la comprobación de calidad y la validación de la optimización**. No se trata de elegir un único programa "ganador", sino de entender qué piezas encajan para que el proceso sea fiable, asequible y repetible por cualquiera.

## Bibliografía principal

Páez-Cuervo, A., Gonzales-Hernández, J. D., & Upegui, E. (2020). Fotogrametría SfM como herramienta para la preservación del patrimonio cultural de Bogotá (Colombia): caso de estudio La Rebeca. *UD y la Geomática*, (15), 40–49. <https://revistas.udistrital.edu.co/index.php/UDGeo/article/view/15252>

Xing, Y., Yang, S., Fahy, C., Harwood, T., & Shell, J. (2025). Capturing the past, shaping the future: A scoping review of photogrammetry in cultural building heritage. *Electronics, 14*(18), Artículo 3666. <https://doi.org/10.3390/electronics14183666>
