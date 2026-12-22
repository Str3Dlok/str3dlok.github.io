# str3dlok.github.io

Todas las webs de Alejandro Baeza (Str3Dlok) en un solo repositorio. **Cada carpeta es una web completa e independiente**, con su propia configuración, su diseño y sus imágenes.

| Carpeta | Web | Dirección |
|---|---|---|
| `Str3Dlok-Web/` | Personal, la principal | https://str3dlok.github.io/ |
| `Tesis-Web/` | Tesis doctoral y bitácora | https://str3dlok.github.io/Tesis-Web/ |
| `CHOPT-Web/` | Aplicación CHOPT, archivo 3D (prototipo) | https://str3dlok.github.io/CHOPT-Web/ |
| `Zona-Cero-Web/` | Tienda y cursos | https://str3dlok.github.io/Zona-Cero-Web/ |

## Cómo se publica
Cada cambio en `main` lanza `.github/workflows/publicar.yml`: construye las cuatro webs, crea las redirecciones de las direcciones antiguas y comprueba los enlaces. Si hay alguno roto, no se publica nada y sigue en línea la versión anterior.

## Sacar una web a su propio repositorio
1. Copia el contenido de su carpeta a la raíz de un repositorio nuevo.
2. Si el repositorio **se llama igual que la carpeta** y es de esta misma cuenta, la dirección no cambia. Activa *Settings > Pages > Deploy from a branch > main*.
3. Si cambia de nombre o usa un dominio propio, corrige `url` y `baseurl` en su `_config.yml`.
4. Borra aquí la carpeta y su paso en `publicar.yml`.

## Dónde se cambian las direcciones entre webs
- `Str3Dlok-Web/_data/mundos.yml`
- `Tesis-Web/_config.yml` (`web_principal`, `web_zona_cero`, `visor_url`)
- `Zona-Cero-Web/_config.yml` (`web_principal`, `web_tesis`, `web_chopt`)
- `CHOPT-Web/index.html` (pie de la galería)

## Seguridad
El repositorio es público: aquí no van claves, credenciales ni documentos internos. El servidor de CHOPT, cuando exista, irá en un repositorio privado aparte.
