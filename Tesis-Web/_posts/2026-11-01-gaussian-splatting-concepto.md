---
title: "Gaussian Splatting (I): qué es y por qué está cambiando las reglas"
date: 2026-11-01 12:00:00 +0100
author: "Alejandro Baeza"
image: /assets/img/posts/2026-12-16-gaussian-splatting-1.webp
image_alt: "Una figura formada por miles de elipsoides semitransparentes de tonos dorados y grises, vista desde dos cámaras en ángulos distintos"
description: "Primera parte sobre Gaussian Splatting: qué es, para qué sirve, en qué se diferencia de la fotogrametría tradicional y por qué es una tecnología disruptiva."
resumen: "El Gaussian Splatting representa una escena con millones de elipsoides que guardan color e información que cambia según el ángulo de la cámara. El resultado parece casi una fotografía, pero se puede recorrer en 3D y en tiempo real. En esta primera parte explico el concepto; en la segunda llegarán las pruebas y las conclusiones."
tags: [gaussian-splatting, 3dgs, fotogrametria, blender, tiempo-real]
---

## ¿Qué es Gaussian Splatting?

El **Gaussian Splatting** (o 3DGS) es una forma de representar una escena en 3D a partir de fotos o de un vídeo. En lugar de construir una malla de polígonos, la escena se describe con **millones de pequeños elipsoides semitransparentes**, las "gaussianas".

Cada uno guarda su posición, su tamaño, su orientación, su opacidad y su **color**, y ese color **cambia según el ángulo desde el que lo miramos**. Así se recogen también los brillos, los reflejos y la iluminación de la escena tal y como estaban en la captura. Al dibujarlos todos juntos, el resultado parece **casi una fotografía**, pero en realidad es una especie de nube de puntos con representación visual, que podemos recorrer en 3D.

## ¿Para qué sirve?

Sobre todo, para **ver**. Es capaz de mostrar una escena con un realismo muy alto e incluso nos permite **movernos fuera de los puntos de vista originales** y seguir teniendo información: lo que se conoce como generar nuevas vistas. Además, lo hace **en tiempo real**, lo que lo hace ideal para visitas virtuales, presentaciones o experiencias interactivas.

## ¿Qué lo diferencia de la fotogrametría tradicional?

- **La fotogrametría** reconstruye una **superficie**: una malla con vértices, aristas y caras, cubierta con una textura. Sobre ella se puede medir.
- **El Gaussian Splatting** no reconstruye una superficie. El proceso ajusta los elipsoides, paso a paso, hasta que las imágenes que genera se parecen a las fotos originales. **Busca que se vea bien, no que la forma sea exacta.**

Esa diferencia explica sus puntos fuertes y sus límites. Resuelve muy bien lo que a la fotogrametría le cuesta: reflejos, pelo, vegetación o detalles finos. Pero, como no tiene caras ni aristas, no es un modelo 3D "clásico" sobre el que medir directamente. Las comparativas en patrimonio apuntan justo en esa dirección: más realismo y visualización en tiempo real, pero menos precisión geométrica que la fotogrametría (Li et al., 2026).

## ¿Cómo se obtiene?

A grandes rasgos, el flujo que he estado probando es este:

1. **Captura**: un vídeo o un conjunto de fotos, que se puede hacer incluso con un móvil.
2. **Posiciones de cámara**: un programa como COLMAP calcula desde dónde se tomó cada imagen.
3. **Entrenamiento**: un programa como Brush ajusta los elipsoides hasta que el resultado se parece a las fotos, y lo guarda en un archivo **PLY**.
4. **Visualización y edición** en Blender.

Todo con **software gratuito y de código abierto**.

## ¿Cuáles son los resultados?

A nivel visual, muy convincentes: la escena se ve casi como en la realidad y responde con fluidez. Lo que se puede y no se puede hacer con ese resultado (medir, convertirlo en geometría, qué márgenes de error tiene) lo dejo para la segunda parte, donde contaré las pruebas y las conclusiones.

## ¿Por qué es disruptivo?

Porque junta tres cosas que antes no iban juntas:

- **Fotorrealismo en tiempo real**. El trabajo original que presentó la técnica logró, por primera vez, visualizar este tipo de escenas con alta calidad y a una velocidad de tiempo real (Kerbl et al., 2023).
- **Captura accesible**, con un vídeo de móvil.
- **Herramientas abiertas** que ya están llegando a los programas de siempre.

Y aunque es una tecnología muy reciente, ya está lo bastante madura como para que **las últimas versiones de Blender puedan importar de forma nativa los archivos PLY** que forman estos splats, sin depender solo de add-ons.

## A tener en cuenta

El Gaussian Splatting no viene a sustituir a la fotogrametría, sino a abrir otra puerta: la de **ver** el patrimonio con un realismo y una inmediatez que hasta hace poco no eran posibles. En la próxima entrada veremos hasta dónde llega cuando, además de ver, queremos medir.

## Bibliografía principal

Kerbl, B., Kopanas, G., Leimkühler, T., & Drettakis, G. (2023). 3D Gaussian splatting for real-time radiance field rendering. *ACM Transactions on Graphics, 42*(4), Artículo 139. <https://doi.org/10.1145/3592433>

Li, X., Martino, A., Chiabrando, F., & Li, X. (2026). Photogrammetry and 3D Gaussian splatting for cultural heritage. Pros, cons and main differences. *The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences, XLIX-B2-2026*, 451–458. <https://doi.org/10.5194/isprs-archives-XLIX-B2-2026-451-2026>
