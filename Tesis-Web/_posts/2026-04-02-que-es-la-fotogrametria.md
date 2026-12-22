---
title: "Qué es la fotogrametría (y cómo empezar con buen pie)"
date: 2026-04-02 12:00:00 +0200
author: "Alejandro Baeza"
image: /assets/img/posts/2026-12-16-fotogrametria.webp
image_alt: "Esquema de cámaras rodeando un objeto con solapamiento entre fotos y una tabla con la configuración básica de cámara"
description: "Muchas fotos, muchos ángulos y un software que las alinea: así funciona la fotogrametría, con los consejos y la configuración de cámara para empezar."
resumen: "La fotogrametría convierte un conjunto de fotografías en un modelo 3D. Aquí explico la idea, cómo plantear la captura (solapamiento, vueltas, detalle), qué evitar con la luz y los materiales difíciles, y la configuración de cámara y el equipo mínimo con los que empiezo."
tags: [fotogrametria, captura, camara, flujo-de-trabajo, consejos]
---

## La idea en una frase

La fotogrametría consiste en **hacer muchas fotos de un objeto desde ángulos distintos**, en unas condiciones controladas, y pasarlas a un software que las **alinea**: detecta los mismos puntos en varias imágenes, calcula desde dónde se hizo cada foto y, a partir de ahí, **reconstruye el modelo 3D** con su geometría y su textura.

Dicho así parece magia, pero tiene truco: el software solo puede reconstruir lo que ve, y lo ve tan bien como lo hayamos fotografiado. Por eso **la captura es la parte que más decide la calidad final**.

## Cómo plantear la captura

- **Solapamiento.** Cada foto debe compartir al menos un **60 %** de su contenido con la anterior (y más no sobra). Sin ese solapamiento, el software no encuentra puntos en común y no puede alinear.
- **Vueltas completas.** Hay que rodear el objeto entero, y mejor varias vueltas a distintas alturas, manteniendo un ángulo constante entre foto y foto. Si una zona se queda con pocas fotos, en el modelo aparecerán huecos o zonas pobres.
- **Detalle y vuelta al general.** No hace falta que el objeto salga siempre entero. Podemos acercarnos para sacar una sección de detalle y luego alejarnos poco a poco para seguir con las fotos generales. Así el software "engancha" el detalle con el conjunto y controlamos mucho mejor la calidad de cada zona.
- **Referencias en la escena.** Junto al objeto conviene dejar alguna marca o carta conocida. Sirve para dar **escala real** al modelo y para **comprobar la calidad** que hemos obtenido en la captura.

Farella et al. (2022) analizan uno a uno los pasos clave del flujo fotogramétrico aplicado a piezas de museo, empezando por la captura.

## Luz y materiales difíciles

- **Mejor luz difusa que luz directa.** La luz directa (el sol, un foco duro) genera sombras marcadas que se quedan "pintadas" en la textura y son muy difíciles de eliminar después. En exterior, los días nublados son nuestros aliados; en interior, una iluminación de estudio bien repartida.
- **Transparentes y reflectantes.** El cristal, el metal pulido o el agua son un dolor de cabeza: lo que la cámara ve cambia según el ángulo, y el software no consigue entender su profundidad. Se pueden capturar, pero requieren técnicas específicas.

Lo de las superficies transparentes está bien documentado: Billi et al. (2025) midieron el error que comete la fotogrametría al reconstruir objetos de vidrio y probaron técnicas para mejorar el resultado.

## Configuración de cámara

El equilibrio está entre **ISO, velocidad de obturación, apertura y lente**. Lo básico que dejo siempre configurado:

- **Formato RAW**, para tener la máxima calidad de imagen y poder ajustar después sin perder información.
- **Perfil de imagen (Picture Profile) desactivado**, para que la cámara no aplique ninguna corrección de color y conservemos los colores originales.
- **Enfoque en el punto central**, para que el enfoque sea siempre el mismo y predecible.

Y como punto de partida:

- **Modo manual**
- **ISO 250**
- **Apertura f/8**
- **Velocidad 1/60 s**

A partir de ahí se ajusta según el escenario, la luz y el objeto. No hay una receta única, pero sí un buen sitio desde el que empezar.

## Equipo mínimo

- **Cámara digital.**
- **Objetivo de 35 o 50 mm.**
- **Trípode**, en el mejor de los casos. Ayuda a mantener la nitidez cuando la luz obliga a velocidades más lentas.
- **Filtro polarizador**, si es posible, para reducir brillos y reflejos.
- **Tarjetas de memoria de sobra:** el RAW ocupa mucho y una sesión completa suma cientos de fotos.
- **Carta de color o *checker***, para comprobar el color y la calidad obtenida.

## A tener en cuenta

Un software potente no arregla una mala captura. La fotogrametría se gana delante del objeto: con orden, paciencia y unas condiciones lo más controladas posible. Todo lo que hagamos bien en ese momento nos lo ahorramos después en el ordenador.

## Bibliografía principal

Billi, D., Caroti, G., & Piemonte, A. (2025). Metric error assessment regarding geometric 3D reconstruction of transparent surfaces via SfM enhanced by 2D and 3D Gaussian splatting. *Sensors, 25*(14), Artículo 4410. <https://doi.org/10.3390/s25144410>

Farella, E. M., Morelli, L., Rigon, S., Grilli, E., & Remondino, F. (2022). Analysing key steps of the photogrammetric pipeline for museum artefacts 3D digitisation. *Sustainability, 14*(9), Artículo 5740. <https://doi.org/10.3390/su14095740>
