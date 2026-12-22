---
title: "Por qué Blender: software libre, Python y flujos de trabajo a medida"
date: 2026-07-25 12:00:00 +0200
author: "Alejandro Baeza"
image: /assets/img/posts/2026-12-18-por-que-blender.webp
image_alt: "Esquema de una malla 3D conectada a un panel de comprobaciones automáticas: número de polígonos, caras abiertas, vértices duplicados y canales de color"
description: "Qué es Blender, por qué llevo más de diez años especializándome en él y cómo su código abierto y Python permiten automatizar y estandarizar el flujo de trabajo."
resumen: "Blender es la herramienta de modelado 3D libre por excelencia y mi favorita desde hace más de una década. Aquí explico qué es, por qué ser software libre y programable en Python lo cambia todo, y cómo sus herramientas y scripts permiten controlar, validar y automatizar el flujo de trabajo, incluso en una tesis como esta."
tags: [blender, open-source, python, automatizacion, flujo-de-trabajo]
---

## Qué es Blender

**Blender** es un programa de creación 3D completo: modelado, escultura, texturizado, animación, render, simulación y hasta edición de vídeo, todo en el mismo sitio. Nació como herramienta de modelado 3D tradicional y, con los años, se ha convertido en **el software libre de modelado 3D más avanzado**, el que se nombra primero cuando alguien pregunta por una alternativa abierta a los grandes programas comerciales.

Lo mejor de todo: es **gratuito y de código abierto**. Cualquiera puede descargarlo, usarlo para lo que quiera (también en trabajos profesionales), ver cómo está hecho por dentro y modificarlo.

## Más de diez años juntos

Llevo **más de diez años** especializándome en Blender. Empecé cuando di el salto de los caballos a la tecnología y, desde entonces, ha estado presente en prácticamente todo: proyectos personales, encargos, el canal de YouTube y, ahora, la tesis. Hemos pasado por muchas versiones juntos (y por algún que otro cierre inesperado sin guardar, que también forma el carácter).

## La clave: software libre y Python

Lo que hace a Blender especial no es solo lo que trae de serie, sino **lo que permite construir encima**. Al ser software libre y estar preparado para programarse con **Python**, se puede:

- **Estandarizar el flujo de trabajo** con las herramientas que ya vienen dentro del programa, para que cada modelo pase por los mismos pasos y con los mismos criterios.
- **Crear herramientas propias o scripts** que automaticen tareas repetitivas y adapten el programa a cada necesidad.
- **Añadir capas de control y validación** para comprobar que un modelo está bien antes de darlo por bueno.

Por ejemplo, con unas pocas líneas se puede montar una comprobación que diga cuántos polígonos tiene un modelo:

```python
import bpy

obj = bpy.context.active_object
print(f"{obj.name}: {len(obj.data.polygons)} polígonos")
```

Y a partir de ahí, la cosa crece.

## Herramientas que trabajan por ti

Con scripting se pueden crear componentes sencillos pero muy útiles, como:

- **Contar polígonos**, vértices y caras para saber si un modelo es viable en tiempo real.
- **Detectar caras abiertas** o geometría que no está cerrada correctamente.
- **Encontrar vértices duplicados** que ensucian la malla.
- **Mostrar información técnica** del modelo de un vistazo.
- **Visualizar canales de color** por separado para revisar texturas y mapas.

Y esto es solo el principio: **las posibilidades son prácticamente infinitas**.

Lo interesante es que estas herramientas **guardan dentro todas las fórmulas y cálculos**. Quien las usa no necesita saber cómo funcionan por dentro ni desglosar ninguna fórmula: pulsa un botón y obtiene el resultado. Eso hace el proceso **más rápido, más fiable y accesible para personas sin conocimientos técnicos**, que es justo lo que se busca cuando un modelo tiene que pasar por manos muy distintas (técnicos, restauradores o conservadores).

## A tener en cuenta

Blender sigue siendo **la herramienta por excelencia y mi elección favorita**, y por eso me especialicé en ella. El concepto de software libre y la programación en Python abren un mundo de posibilidades que, incluso en una investigación como esta tesis, tiene cabida y mucho sentido: permite construir un flujo de trabajo propio, transparente y repetible, sin depender de licencias.

Así que ya lo sabéis: ¡que viva Blender y que viva el open source!

## Para saber más

Blender Foundation. (s. f.). *About Blender*. <https://www.blender.org/about/>

Blender Foundation. (s. f.). *Blender Python API Documentation*. <https://docs.blender.org/api/current/>
