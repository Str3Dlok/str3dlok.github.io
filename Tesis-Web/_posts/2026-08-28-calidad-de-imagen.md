---
title: "Calidad de imagen en fotogrametría: del USAF 1951 a la ISO 19264"
date: 2026-08-28 12:00:00 +0200
author: "Alejandro Baeza"
image: /assets/img/posts/2026-12-16-calidad-imagen.webp
image_alt: "Elementos de una carta de resolución USAF 1951, una textura de ajedrez y una carta de color, enmarcados como una única prueba de calidad"
description: "Por qué la calidad de imagen decide la calidad del modelo 3D, qué es la carta USAF 1951, para qué sirven los checkers y por qué la ISO 19264-1 es la referencia."
resumen: "En fotogrametría, el modelo 3D solo puede ser tan bueno como las fotos de las que sale. Aquí explico la carta de resolución USAF 1951, su origen y su uso, otras referencias como los checkers y las cartas de color, y por qué la ISO 19264-1 es la guía de referencia para controlar la calidad de imagen en patrimonio."
tags: [calidad-de-imagen, usaf-1951, iso-19264, validacion, fotogrametria]
---

## La calidad empieza en la foto

En fotogrametría, el modelo 3D sale de la nube de puntos, y la nube de puntos sale de las fotografías. Así que **la calidad del modelo depende directamente de la calidad de la imagen**. Si las fotos no recogen el detalle, el modelo tampoco lo tendrá. Por eso necesitamos formas objetivas de comprobar esa calidad, y no fiarlo todo al ojo.

## La carta USAF 1951

Una de las herramientas más conocidas es la **carta de resolución USAF 1951**. Su origen es militar: la definió la Fuerza Aérea de Estados Unidos en la norma MIL-STD-150A de 1951 para evaluar sistemas ópticos. Hoy se sigue usando en laboratorios para validar microscopios, cámaras y escáneres.

Cómo funciona, a grandes rasgos:

- Está formada por **grupos** de **elementos**, y cada elemento son tres barras horizontales y tres verticales.
- Las barras se van haciendo cada vez más pequeñas siguiendo una escala fija.
- Se fotografía la carta y se busca **el elemento más pequeño en el que todavía se distinguen las tres barras**. Ese elemento indica la resolución del sistema, en **pares de líneas por milímetro**.

En el caso con el que estoy trabajando, la carta USAF llegó junto con el escaneo de una de las piezas de museo, como prueba para comprobar que la captura se había hecho bien.

## No es la única referencia

- **El checker de los videojuegos.** Es una textura en forma de tablero de ajedrez que se aplica sobre un modelo 3D. Ojo, porque no mide la calidad de la foto: sirve para comprobar si las UV están bien hechas, es decir, si la textura se deforma o si la densidad de píxeles es uniforme en todo el modelo.
- **Las cartas de color físicas.** Se colocan en la escena, junto a la pieza que se fotografía o escanea, para tener una referencia real de color y de calidad con la que corregir y comparar después.

Medir con objetos de prueba conocidos no es algo nuevo en patrimonio: ya hace años se diseñaron objetos de prueba portátiles pensados para museos, precisamente porque no había estándares comunes para evaluar la calidad de la documentación 3D (Hess y Robson, 2012).

## ISO 19264-1: la guía de referencia

Si hablamos de control de calidad de imagen en patrimonio cultural, la referencia es la **ISO 19264-1** (ISO, 2021). Es una norma internacional que establece un marco común para que cualquiera pueda validar una calibración o calcular la calidad de un sistema de captura de forma comparable.

Lo más interesante es su enfoque: **analiza varias características de calidad a partir de una sola imagen** de una carta de prueba concreta. Es decir, en lugar de hacer muchas pruebas por separado, una única captura da mucha información.

## Lo que busco: una prueba que lo unifique

La carta USAF es una de las pruebas que tengo, pero será a partir del análisis de esta ISO cuando pueda concluir **qué valores técnicos dan más información, son más fáciles de usar** pensando en un público general y **se pueden procesar y analizar rápido** a partir de unos resultados concretos.

¿Por qué importa tanto? Porque la comprobación sirve para asegurarnos de que el proceso se ha hecho bien. Si la prueba es rápida, podemos **repetirla muchas más veces**. En cambio, si además de la USAF usamos cuatro o cinco verificadores más, el proceso se complica y volvemos al problema de siempre: un procedimiento tan técnico que no termina siendo **replicable** por el resto.

## A tener en cuenta

Medir la calidad no debería ser un obstáculo, sino un paso rápido y claro dentro del flujo. Si conseguimos una prueba que reúna lo esencial, ganamos tiempo, podemos iterar más y acercamos el control de calidad a cualquier persona que quiera digitalizar patrimonio con rigor.

## Bibliografía principal

Hess, M., & Robson, S. (2012). 3D imaging for museum artefacts: A portable test object for heritage and museum documentation of small objects. *The International Archives of the Photogrammetry, Remote Sensing and Spatial Information Sciences, XXXIX-B5*, 103–108. <https://doi.org/10.5194/isprsarchives-XXXIX-B5-103-2012>

International Organization for Standardization. (2021). *Photography — Archiving systems — Imaging systems quality analysis — Part 1: Reflective originals* (ISO Standard No. 19264-1:2021). <https://committee.iso.org/standard/79172.html>
