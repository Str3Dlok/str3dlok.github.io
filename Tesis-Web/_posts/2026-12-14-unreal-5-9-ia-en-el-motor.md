---
title: "Unreal Engine 5.9: un videojuego completo con agentes de IA (y lo que todavía no entienden)"
date: 2026-12-14 12:00:00 +0100
author: "Alejandro Baeza"
image: /assets/img/posts/2026-12-16-unreal-5-9.webp
image_alt: "Ventana del editor de Unreal con un panel de asistente a la derecha, conectada a cuatro cajas: diseño, programación, arte técnico e interfaz"
description: "Primeros días con Unreal Engine 5.9 y su asistente de IA integrado: un experimento para generar un flujo de videojuego completo con agentes, y las conclusiones sobre su potencial y sus límites."
resumen: "Unreal Engine 5.9 permite trabajar con agentes como Claude Code dentro del propio editor. En sus primeros días lo usé para generar, a partir de un documento de diseño y varios agentes por departamento, una experiencia de juego completa. La hipótesis se cumplió, pero con matices: sin conocimiento técnico, control de tokens y revisión humana, la IA no entiende de rendimiento, de diseño ni de buenas prácticas."
tags: [unreal, ia, agentes, videojuegos, mcp, claude-code, diseno-de-videojuegos]
---

## Qué trae Unreal Engine 5.9

La nueva versión de Unreal Engine apuesta fuerte por la inteligencia artificial dentro del editor. Las dos piezas clave son:

- **Unreal MCP** (experimental): un servidor que se ejecuta dentro del propio editor y permite que un agente de IA lo controle. Puede ver capturas del viewport, montar niveles, editar materiales y Blueprints, perfilar el rendimiento o probar la jugabilidad.
- **Unreal Assistant**: un panel dentro del editor desde el que se trabaja con agentes como **Claude Code**, Codex, Cursor u OpenCode, con acceso a las herramientas y al contexto de la escena.

Dicho de otra forma: el agente ya no está fuera, en una ventana de chat, sino trabajando **dentro del motor**.

## El experimento

Durante los primeros días tras el lanzamiento quise poner a prueba una hipótesis: **¿se puede generar un flujo de videojuego completo a partir de inteligencia artificial?**

El punto de partida fue un **GDD** (*Game Design Document*): el documento que recoge todo lo que necesita un juego, desde la idea y el motivo del juego hasta la narrativa, los personajes, los concepts, los diseños y las funcionalidades.

A partir de él configuré **varios agentes con un rol cada uno, como si fueran departamentos** de un estudio. Después vinieron muchas iteraciones y mucho feedback. Al cabo de **tres días**, y con un consumo de tokens alto pese a intentar controlarlo, se llegó a una experiencia completa:

- Pantalla principal y área de juego.
- Condiciones de victoria y derrota.
- Desbloqueo de niveles y sistema de guardado.
- Interfaces, pantalla de créditos y menú de opciones con teclas configurables.
- Una experiencia de usuario entretenida, con un **core loop** claro y sencillo.

## La hipótesis se cumple… con matices

Sí, una IA conectada al motor **puede generar una experiencia de juego completa**. Pero hay varios matices importantes:

- **Control de tokens.** El consumo es muy alto, y sin una estrategia para controlarlo el coste se dispara.
- **Conocimiento técnico.** La participación humana sigue siendo **necesaria y obligatoria**: hay que editar parámetros a mano y saber explicarle a la IA cómo funcionan las cosas. Una automatización completa, hoy, es imposible.
- **Diseño de videojuegos.** La IA sigue sin entender qué es una buena fluidez en la experiencia de usuario o un core loop atractivo.
- **Interfaces y diseño visual.** Los resultados son muy básicos o mezclan conceptos que no son compatibles entre sí.

## Depende de quién la use

Los resultados dependen mucho de la persona que esté al mando. Claude Code está muy centrado en el desarrollo y la programación, así que funciona mejor que otras herramientas menos enfocadas a ello. Aun así, hace falta iterar constantemente con **conocimientos profesionales de diseño, de programación y de arte técnico**.

Sin ese control, la IA **no entiende de rendimiento, no entiende de diseño y no entiende de buenas prácticas de programación de videojuegos**. Y aunque existe mucho contenido público sobre todo ello, si no le indicamos que lo consulte y se prepare antes, los resultados serán pobres o sin ninguna profundidad.

Es la misma idea que ya apareció en [IA y agentes]({{ site.baseurl }}{% post_url 2026-05-15-ia-y-agentes %}) y en [IA generativa y fidelidad]({{ site.baseurl }}{% post_url 2026-05-25-ia-generativa-y-fidelidad %}): la IA produce resultados **plausibles**, pero la fiabilidad la sigue poniendo el experto. En patrimonio se ha visto algo parecido: la IA generativa consigue visualizaciones convincentes, pero comete errores serios cuando falta el criterio y los datos de alguien que conozca el objeto (Fiz et al., 2026).

## Conclusiones

1. **Unreal Engine 5.9 es una herramienta muy capaz** para diseñar y desarrollar videojuegos con ayuda de agentes de IA.
2. **El resultado depende de quién la use**: de cómo prepare los agentes, del contexto que les dé y de su criterio para corregirlos.
3. **El consumo de tokens es alto** y hay que planificarlo.
4. **La revisión humana es obligatoria**: rendimiento, experiencia de usuario, diseño visual y buenas prácticas no salen solos.
5. **Para la tesis**, abre una vía interesante para acelerar la creación de experiencias virtuales de patrimonio, siempre que el flujo esté guiado y validado por alguien con conocimiento técnico.

## Bibliografía principal

Fiz, I., Martín, P. M., Hofman, V. Y., Puente, G., Moruno, C., & Mallafrè, C. (2026). Can generative AI be a tool for geometric documentation of lost heritage? *Virtual Archaeology Review, 17*(35). <https://doi.org/10.4995/var.2026.25581>

## Fuente oficial

Epic Games. (2026). *Unreal Engine 5.9 is now available*. <https://www.unrealengine.com/news/unreal-engine-5-9-is-now-available>
