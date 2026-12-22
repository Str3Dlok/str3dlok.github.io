# Zona Cero

Web estática de Zona Cero, hecha con Jekyll para GitHub Pages. Sin base de datos, cuentas, formularios, cookies ni scripts externos. La venta se hace en Gumroad y las suscripciones en Patreon.

## Dónde se cambia cada cosa
| Qué | Dónde |
|---|---|
| Productos de la tienda | `_data/productos.yml` e imagen en `assets/img/tienda/` (WebP 960x540) |
| Cursos | `_data/cursos.yml` (vacío = mensaje "Estoy cocinando…") |
| Niveles de Patreon | `_data/packs.yml`; el enlace está en `_config.yml` (`patreon`) |
| Cifras, opiniones y preguntas | `_data/cifras.yml`, `opiniones.yml`, `faq.yml` |
| Datos del titular | `_data/legal.yml` |
| Perfil y contacto | `contacto.html`; el enlace a la página principal está en `_config.yml` (`web_principal`) |
| Colores y diseño | `assets/css/style.css` |

El precio de la ficha es informativo: si lo cambias en Gumroad, cámbialo también en `productos.yml`.

## Publicar en zona-cero.es sin cortar la web actual
Dirección final: `https://zona-cero.es`. Hasta que llegue ese día se publica en https://str3dlok.github.io/Zona-Cero-Web/.

1. Haz copia de seguridad del WordPress y de su base de datos.
2. Verifica el dominio en GitHub: *Settings* de tu cuenta > *Pages* > *Add a domain* (pide un registro TXT; no lo borres después).
3. Copia esta carpeta a la raíz de un repositorio propio (un dominio solo puede apuntar a un repositorio entero), pon en `_config.yml` `url: "https://zona-cero.es"` y `baseurl: ""`, y cambia su dirección en las otras tres webs. En ese repositorio, *Settings > Pages*: publica la rama `main` y escribe `zona-cero.es` en *Custom domain*. Con el plan gratuito, el repositorio tiene que ser público.
4. En el panel del dominio, cambia los registros A a `185.199.108.153`, `185.199.109.153`, `185.199.110.153` y `185.199.111.153`, y el CNAME de `www` a `str3dlok.github.io`. No toques los MX (correo).
5. Cuando GitHub lo permita, activa *Enforce HTTPS* y envía `sitemap.xml` en Google Search Console.

El NIF no se guarda en el repositorio: el aviso legal indica que se facilita por correo.

Las direcciones antiguas (`/blog-portfolio/`, `/producto/...`, `/mi-cuenta/`...) redirigen solas a las nuevas.

## Seguridad
La CSP solo permite archivos propios. Si modificas el script de tema del `<head>`, recalcula su hash SHA-256; si no, el navegador lo bloqueará (la consola muestra el hash correcto).
