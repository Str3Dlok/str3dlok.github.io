# Tesis-Web

Web y bitácora de la tesis doctoral de Alejandro Baeza (Str3Dlok), hecha con Jekyll. Dirección: https://str3dlok.github.io/Tesis-Web/

Las direcciones de las otras webs y del visor de CHOPT están en `_config.yml` (`web_principal`, `web_zona_cero`, `visor_url`).

## Enlaces internos
La web cuelga de `/Tesis-Web/`, así que en las entradas no valen las rutas que empiezan por `/`. Para enlazar otra entrada: `[texto]({{ site.baseurl }}{% post_url AAAA-MM-DD-titulo %})`; para otra página: `[texto]({{ '/bitacora/' | relative_url }})`.

## Si se renombra la carpeta
Hay que actualizar `baseurl` y `author.url` en `_config.yml` y `url` en `_data/authors.yml`.

## Estructura
- `index.html`: página de inicio.
- `bitacora.html`: archivo de entradas con filtro por hashtag (se generan solos a partir de las entradas). Admite `?tag=nombre`.
- `visor.html`: acceso al visor web mientras está en desarrollo.
- `contacto.html`: perfil y redes.
- `_posts/`: una entrada por archivo, con el nombre `AAAA-MM-DD-titulo.md`.
- `_plantillas/entrada.md`: plantilla con todos los campos de una entrada (no se publica).
- `assets/`: estilos, scripts (`site.js` común, `bitacora.js` filtro) e imágenes. Las imágenes de las entradas van en `assets/img/posts/`.

## Campos de cada entrada
`title`, `date`, `author`, `image`, `description` (corta, se ve en la bitácora), `resumen` (amplia, dentro de la entrada) y `tags` (hashtags). Opcionales: `youtube` y `sketchfab`. La declaración de uso de IA va en el pie de todas las páginas.

## Interfaz
Tres temas (Oscuro, Claro y Neón) que se guardan en el navegador. Incluye una rejilla que se ilumina bajo el cursor, un botón flotante para ir arriba o abajo, desplazamiento suave en los enlaces internos, migas de pan y navegación anterior/siguiente (también con las flechas del teclado).

## Normas de contenido
La bitácora es pública. No incluye resultados concretos, tablas, parámetros, herramientas propias ni nombres de personas, entidades, obras o colaboradores.
