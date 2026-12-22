# CHOPT-Web

Prototipo de la aplicación web de CHOPT (*Cultural Heritage Optimization*): archivo 3D de patrimonio con visor, medidas, versiones y notas. Dirección: https://str3dlok.github.io/CHOPT-Web/

- Un único archivo, `index.html`, sin servidor ni base de datos. Las piezas y las personas son inventadas.
- Usa Three.js 0.170.0 desde jsDelivr y la tipografía Schibsted Grotesk desde Google Fonts.

## Demostración de solo lectura
Subir, descargar, proponer y aprobar cambios **no existe en esta versión**: el código se ha quitado, no está oculto. Las notas de quien visita se guardan en `sessionStorage` (solo en su pestaña, hasta que la cierra) y la política CSP impide que la página envíe datos.

No añadir aquí un acceso "solo para mí" con contraseña: en una web sin servidor cualquiera puede leer el código y saltárselo. El acceso privado necesita servidor y cuentas.

**Este repositorio es público.** El código del servidor, las claves y las credenciales de la aplicación real irán en otro repositorio privado, nunca aquí.
