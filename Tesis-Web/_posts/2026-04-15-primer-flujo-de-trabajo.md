---
title: "Mi primer flujo de trabajo: de las fotos al tiempo real"
date: 2026-04-15 12:00:00 +0200
author: "Alejandro Baeza"
image: /assets/img/posts/2026-12-16-primer-flujo.webp
image_alt: "Esquema del flujo de trabajo: Metashape, ZBrush, Blender y Unreal Engine, con una fase de validación mediante carta USAF 1951 e ImageJ"
description: "Tras semanas de pruebas, conseguí montar un flujo propio con Metashape, ZBrush, Blender y Unreal, validado con una carta USAF y ImageJ."
resumen: "Partiendo de otros estudios, monté un primer flujo de trabajo completo: de las fotos en alta calidad a un modelo optimizado que se visualiza en tiempo real. Aquí cuento qué hace cada programa, cómo comprobé la calidad y por qué, aunque todavía no es un flujo replicable, el resultado fue muy prometedor."
tags: [flujo-de-trabajo, fotogrametria, optimizacion, validacion, tiempo-real, lod]
---

## Unas semanas de pruebas

Después de unas semanas probando, y apoyándome en lo que ya habían hecho otros estudios, conseguí montar un **primer flujo de trabajo propio** que va desde las fotografías hasta la visualización en tiempo real. Combina cuatro programas, cada uno en el paso donde mejor rinde: **Agisoft Metashape, ZBrush, Blender y Unreal Engine**. Además, añadí una comprobación de calidad con una **carta USAF 1951** analizada en **ImageJ**.

## Paso a paso

**1. Metashape: de las fotos a la malla.** Todo empieza al recibir y añadir las fotos en alta calidad. Primero se hace un muestreo y un filtrado para quedarse con las imágenes útiles. Después, el software **alinea todas las cámaras**, genera la **nube de puntos** y, a partir de ella, el **modelo 3D**. En este mismo paso se puede optimizar la malla para mejorar su calidad y ajustar el número de polígonos.

**2. ZBrush: control y división en secciones.** El modelo pasa a ZBrush para importar la geometría, editarla, revisarla y **separarla en secciones**. ¿Por qué separarla? Porque quería conservar el máximo detalle posible, y eso significaba darle a **cada sección su propia textura de 16K**. Con una sola textura para todo el modelo, el detalle fino se habría perdido.

**3. Blender: última comprobación.** Antes del salto al motor, una revisión final en Blender para confirmar que el modelo estaba correcto.

**4. Unreal Engine: visualización en tiempo real.** Por último, el modelo optimizado entra en un entorno de Unreal Engine. Ahí creé un **prototipo de visor** en el que se pueden ver los modelos, inspeccionar su geometría, cambiar la iluminación y explorar el resultado con libertad.

Optimizar modelos fotogramétricos de alta resolución con técnicas de la industria del videojuego, sin perder su valor métrico, ya lo planteaba Donadio (2018) en su tesis doctoral.

## ¿Cómo sé que está bien?

Que un modelo "se vea bien" no basta. Para comprobar la calidad real usé una **carta USAF 1951**, un patrón de líneas cada vez más finas pensado para medir la resolución. Analizándola con **ImageJ** se puede ver hasta qué nivel de detalle llega la captura y, sobre todo, si ese detalle se mantiene en el modelo final.

Usar cartas de resolución para medir el detalle real de un sistema de imagen es una práctica asentada; Orych (2015) revisa los métodos y cartas de prueba más habituales para determinar la resolución espacial.

## El resultado

La conclusión fue muy favorable. El resultado es un modelo 3D con **cinco niveles de detalle**. En el más alto, el modelo está dividido en **ocho secciones con una textura de 16K cada una**, y así conserva el detalle más fino. Los niveles inferiores son mucho más ligeros. Así, cada uso tiene su versión: la máxima calidad para quien necesita examinar la obra al milímetro y versiones más ligeras para mostrarla con fluidez.

Esto permitió obtener **modelos útiles para todo tipo de públicos**, expertos y no expertos.

## A tener en cuenta

No todo es perfecto. Aunque apunté gran parte del proceso, fue realmente una **fase de pruebas**, así que todavía **no es un flujo completamente replicable**. Y ese es justo el reto de la tesis: convertir lo que funcionó en un proceso documentado, ordenado y repetible por cualquier persona. El primer paso ya está dado.

## Bibliografía principal

Donadio, E. (2018). *3D photogrammetric data modeling and optimization for multipurpose analysis and representation of cultural heritage assets* [Tesis doctoral, Politecnico di Torino]. IRIS. <https://iris.polito.it/handle/11583/2712721>

Orych, A. (2015). Review of methods for determining the spatial resolution of UAV sensors. *The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences, XL-1/W4*, 391–395. <https://doi.org/10.5194/isprsarchives-XL-1-W4-391-2015>

