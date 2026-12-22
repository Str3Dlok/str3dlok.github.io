---
title: "Gaussian Splatting (II): ver no es medir"
date: 2026-11-15 12:00:00 +0100
author: "Alejandro Baeza"
image: /assets/img/posts/2026-12-16-gaussian-splatting-2.webp
image_alt: "A la izquierda, una figura formada por elipsoides dorados; a la derecha, la misma figura convertida en una malla de tramos rectos, unidas por una flecha con la palabra interpretación"
description: "Segunda parte sobre Gaussian Splatting: un experimento para comprobar si un escaneo con móvil sirve para tomar medidas de patronaje, y por qué el paso a geometría sigue siendo el gran problema."
resumen: "Probé si un Gaussian Splatting hecho con un móvil sirve para tomar medidas fiables de una persona y hacer patronaje. El splat se obtiene rápido y se ve muy bien, pero convertirlo en geometría exige que el ordenador interprete lo que no sabe, y los márgenes de error no llegan a lo que pide el patronaje. Para ver, sí; para medir, la fotogrametría sigue por delante."
tags: [gaussian-splatting, 3dgs, fotogrametria, patronaje, medidas, malla]
---

En la [primera parte]({{ site.baseurl }}{% post_url 2026-11-01-gaussian-splatting-concepto %}) expliqué qué es el Gaussian Splatting y por qué es una tecnología tan llamativa. Ahora toca lo importante: **¿sirve para algo más que para ver?**

## Puesta en contexto: el caso de uso

La pregunta de partida era muy concreta: **¿se puede usar un Gaussian Splatting, hecho a partir de fotos o de un vídeo de móvil, para tomar medidas reales y hacer patronaje?**

El escenario sería este: un diseñador de moda visita a la persona que va a ser su modelo y, en lugar de tomar las medidas a mano y apuntarlas, la escanea en 3D. Así tiene toda la información en un objeto 3D al que puede volver siempre que lo necesite. Y si no puede volver a ver a esa persona (o al objeto escaneado) una segunda vez, el escaneo le sirve como referencia permanente.

## El experimento

El flujo fue, a grandes rasgos, el mismo que conté en la primera parte:

1. **Captura** con móvil, en foto o en vídeo.
2. **Generación del splat** con herramientas gratuitas y abiertas.
3. **Importación en Blender** para revisarlo y tomar referencias.
4. **Intento de convertir el splat en geometría** (una malla) sobre la que medir.
5. **Comparación** con lo que ofrece la fotogrametría clásica.

## Lo que funciona

**Hacer un Gaussian Splatting de una persona es posible, rápido y con un resultado visual muy bueno.** Con una captura sencilla y un equipo con una buena tarjeta gráfica, en poco tiempo se tiene una representación muy realista que se puede recorrer en 3D.

## Dónde está el problema: de la nube de puntos a la malla

La parte tediosa llega después. Un splat es una nube de puntos con elipsoides que guardan color y opacidad, pero **no tiene información real de esquinas, aristas, profundidad ni formas clave**. Son representaciones de puntos "en el aire".

Para convertirlo en una malla, el ordenador tiene que **interpretar** qué hay entre esos puntos. Si decide que de un punto a otro hay una línea recta cuando en realidad había una curva, ese error se puede repetir a lo largo de todo el modelo. Por eso, **si pedimos una generación de malla automática a partir de una nube de puntos, es muy difícil llegar a una fidelidad del 100 %**.

La investigación está atacando justo este punto. Métodos como el 2D Gaussian Splatting cambian la forma de entrenar el splat para que los elipsoides se alineen con la superficie y se pueda extraer una geometría más precisa (Huang et al., 2024). Aun así, la superficie sigue siendo una estimación.

Otro hallazgo que ayuda a entenderlo: en evaluaciones con dron, **que un splat se vea mejor no significa que su geometría sea más precisa**; calidad visual y precisión geométrica no van de la mano (Fadilah et al., 2026).

## Órdenes de magnitud

Sin entrar en cifras concretas de las pruebas, la tendencia general es clara:

- **Escenas grandes con dron**: los márgenes de error pueden acercarse a entre **medio metro y un metro**.
- **Escalas pequeñas, como una persona**: las diferencias siguen siendo de **al menos un centímetro**.

Para patronaje, **un centímetro no es una medida válida**. Esto invalida el Gaussian Splatting como método de captura fiel para tomar medidas.

Se puede hacer una aproximación y, según el nivel de detalle, la calidad de la captura y el tiempo de procesamiento, el margen puede bajar de centímetros a milímetros. Pero siempre será una estimación.

## La comparación con la fotogrametría

La fotogrametría, sumada a una **tarjeta de referencia escaneada junto a la persona** que indique escala y color, sigue ofreciendo una **fidelidad mucho más clara**, que puede llegar al milímetro si la captura está bien planteada. Requiere cierto conocimiento técnico, pero hoy es **mucho más viable** que el Gaussian Splatting para este fin.

## Un mercado entero para un solo paso

La distancia entre las nubes de puntos y la geometría es tan grande que ya hay **empresas que se dedican exclusivamente a ese paso**: convertir capturas o splats en mallas de la forma más fiel y automática posible.

Que existan empresas centradas solo en esa tarea dice mucho: **no es un paso sencillo que se pueda automatizar rápido ni resolver con un algoritmo de IA cualquiera**. Hay que distinguir dos casos:

- Las herramientas que **reconstruyen a partir de la captura real** parten de datos del objeto, pero la superficie sigue siendo una interpretación.
- Las que **generan con IA** lo que no se capturó se inventan la forma. Y volvemos a lo que comenté en [IA generativa y fidelidad]({{ site.baseurl }}{% post_url 2026-05-25-ia-generativa-y-fidelidad %}): **IA generativa implica datos que no son reales**.

## Conclusiones

1. **Es viable** hacer un Gaussian Splatting de una persona en poco tiempo y con un resultado visual muy bueno.
2. **No es un modelo 3D con geometría**: no tiene caras ni aristas sobre las que medir.
3. **Convertirlo en malla es una interpretación**, y un error de interpretación se propaga por todo el modelo.
4. **Los márgenes de error no son válidos para patronaje**: al menos un centímetro a escala humana.
5. **La fotogrametría con tarjeta de referencia** sigue siendo la opción fiel para medir.
6. **El Gaussian Splatting sirve para ver, no para medir.** Es una herramienta excelente de representación visual, pero no de documentación métrica.

## Bibliografía principal

Fadilah, W. A., Murtiyoso, A., Landes, T., & Grussenmeyer, P. (2026). Metric assessment of 3D Gaussian splatting for UAV-based urban heritage reconstruction. *The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences, XLVIII-2/W12-2026*, 143–150. <https://doi.org/10.5194/isprs-archives-XLVIII-2-W12-2026-143-2026>

Huang, B., Yu, Z., Chen, A., Geiger, A., & Gao, S. (2024). 2D Gaussian splatting for geometrically accurate radiance fields. En *ACM SIGGRAPH 2024 Conference Papers* (Artículo 32, pp. 1–11). ACM. <https://doi.org/10.1145/3641519.3657428>
