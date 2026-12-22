---
title: "Optimizar modelos 3D con técnicas de videojuegos: un caso real"
date: 2026-10-22 12:00:00 +0200
author: "Alejandro Baeza"
image: /assets/img/posts/2026-12-16-optimizacion-videojuegos.webp
image_alt: "Tres esferas en malla con cada vez menos polígonos (LOD0, LOD1, LOD2) junto a los tres canales de una textura ORM"
description: "Cómo optimizamos 250 modelos que no estaban pensados para tiempo real: LOD, trim sheets, material instances y texturas ORM, con Blender y Unreal Engine."
resumen: "Una actualización práctica: recibimos los modelos de un futuro gemelo digital de un edificio real, pero no estaban pensados para tiempo real. Aquí cuento cómo detectamos el problema, qué técnicas de videojuegos probamos, cómo reorganizamos y optimizamos 250 modelos y por qué todo esto servirá después para el patrimonio."
tags: [optimizacion, videojuegos, lod, blender, unreal]
---

## Puesta en contexto

Esta entrada es una actualización práctica. Estoy trabajando en una experiencia interactiva que, en el futuro, será el **gemelo digital de un edificio real**. La primera fase del modelado la hizo otra empresa, y a nuestro equipo nos llegó ese resultado con un objetivo claro: convertirlo en una experiencia en tiempo real.

## Modelos recibidos

Muy pronto detectamos el problema: muchos de los modelos **ni estaban optimizados para videojuegos ni se diseñaron para usarse en ellos**. Tenían más geometría de la necesaria y texturas que ocupaban mucho más espacio del que aportaban.

Hacía falta un **pase técnico**: reducir la geometría sin perder las formas y mejorar las texturas comprimiendo su espacio sin perder calidad. Es el mismo reto que aparece en patrimonio, donde los modelos obtenidos por escaneo o fotogrametría pesan tanto que obligan a aplicar estrategias de reducción de la malla para poder usarlos en museos virtuales o en cualquier visualización interactiva (Díaz Alemán, 2023).

## Pruebas de concepto y rendimiento

Antes de tocar todo el proyecto, hicimos pruebas con técnicas del mundo de los videojuegos que mejoran el rendimiento en tiempo real:

- **Niveles de detalle (LOD)**: varias versiones del mismo modelo con menos polígonos, que el motor va cambiando según la distancia a la cámara.
- **Trim sheets**: texturas reutilizables con franjas de detalle (molduras, bordes, juntas) que comparten muchos objetos, en lugar de una textura única para cada uno.
- **Material instances**: variaciones de un mismo material base que cambian parámetros como el color o la rugosidad sin tener que compilar un shader nuevo cada vez.
- **Texturas ORM**: una sola textura en la que cada canal guarda un dato distinto: oclusión ambiental (rojo), rugosidad (verde) y metálico (azul). Tres mapas en uno.

## Organización

Con las conclusiones de esas pruebas, pasamos a reorganizar el proyecto con un equipo de **artistas, diseñadores y programadores**. Diseñamos nuevas funciones, las programamos, implementamos assets nuevos, optimizamos texturizados y generamos animaciones.

Para que todo eso no se convirtiera en un caos, trabajamos con la metodología **Kanban** y herramientas como **Trello**, para asignar tareas y saber en todo momento en qué estado estaba cada una.

## Optimización y recreación

El resultado fue la **reorganización y optimización de 250 modelos**, su reimplementación y la creación de un **nuevo espacio virtual optimizado**. Además, ganamos un mejor control de los assets y una galería más amplia, ajustada a lo que pedía el proyecto.

Todo se hizo en **Blender**: es software libre, es muy capaz y permite crear **add-ons y scripts propios** para necesidades concretas, además de aprovechar herramientas de la comunidad (exportadores múltiples, compresión de texturas o reducción semiautomática de polígonos). La idea es que el artista se vuelva más técnico y dedique menos horas al trabajo manual, interviniendo solo cuando una herramienta falla en algún punto. En patrimonio ya se está trabajando en esa línea; por ejemplo, Vázquez-Durán y Gil-Docampo (2026) comparan distintas herramientas de retopología, Blender entre ellas, para optimizar modelos de obras de arte de un museo.

El destino final es **Unreal Engine**, que ofrece una configuración muy buena para el hiperrealismo y los materiales PBR con muy poco ajuste. Eso sí, pide control técnico para no perder rendimiento en funciones que no se están usando. Y la próxima versión, la 5.9, promete integrar más herramientas de programación y automatización dentro del propio motor, algo muy útil para hacer pruebas de rendimiento, mejorar flujos de trabajo y probar funciones experimentales.

## A tener en cuenta

Todo esto no se queda en los videojuegos. El día de mañana, cuando trabajemos con piezas reales capturadas a máxima calidad para equipos de restauración, estos flujos semiautomatizados permitirán generar **distintos niveles de calidad para distintos usos**:

- Un modelo muy denso con texturas de muy alta resolución, para un ordenador potente.
- Una versión mucho más ligera, con menos polígonos y texturas más pequeñas, para una web o una aplicación móvil, donde los tiempos de carga y el consumo de batería empeoran mucho la experiencia si el modelo pesa demasiado.

## Bibliografía principal

Díaz Alemán, M. D. (2023). Retopología de mallas aplicada a modelos 3D de patrimonio cultural para la mejora de la visualización interactiva en realidad virtual y realidad aumentada. *Ge-Conservación, 24*(1), 87–98. <https://doi.org/10.37558/gec.v24i1.1147>

Vázquez-Durán, J. A., & Gil-Docampo, M. (2026). Optimisation of 3D models for artworks from the Cathedral of Santiago de Compostela Museum. *Virtual Archaeology Review, 17*(35), Artículo 25621. <https://doi.org/10.4995/var.2024.25621>
