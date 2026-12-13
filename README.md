# Groovd

Descubre música y podcasts, guarda lo que te gusta y escribe tus reseñas. Groovd es una app para registrar, valorar y compartir lo que escuchas (canciones, álbumes y podcasts), y descubrir contenido nuevo a partir de lo más escuchado y de las opiniones de otras personas.

Proyecto de React (Vite + JavaScript) de la asignatura Desarrollo de Aplicaciones Móviles (DAM · CITM), curso 2026-27.

## Equipo

- Paula Garcia (@paulagv05)
- Sergi Font (@sergifonte)
- Adriana Solís (@adriana-solis)
- Lucía Curiel (@luciacuriel)

## Cómo arrancarla

```bash
npm install
npm run dev
npm test`: pasa las pruebas unitarias (Vitest) de `src/utils/
```

Y abrir http://localhost:5173 (en Chrome, modo móvil con F12 y Ctrl+Shift+M).

Después de cada `git pull`, volver a hacer `npm install` por si hay dependencias nuevas (por ejemplo, `react-router-dom`).

## Qué hace (Sprint 2)

| Dirección | Pantalla |
|---|---|
| `/` | Inicio: lo más popular de la semana en iTunes (canciones, álbumes y podcasts), con chips por tipo |
| `/buscar` | Buscar: búsqueda en iTunes con debounce y chips por tipo |
| `/contenido/:id` | Ficha de una canción, un álbum o un podcast |
| cualquier otra | «Esta página no existe» |

Todas comparten la cabecera, el aviso de sin conexión y la barra de pestañas (React Router, rutas anidadas con `Outlet`). El árbol de rutas está en `docs/rutas.md`.

## De dónde vienen los datos

De la API de iTunes, que no pide clave y funciona desde el navegador:

- Los tops: `https://itunes.apple.com/es/rss/topsongs/limit=10/json` (y `topalbums`, `toppodcasts`)
- Un contenido por su id: `https://itunes.apple.com/lookup?id=…&country=es`
- La búsqueda: `https://itunes.apple.com/search?term=…&country=es`

Todas las llamadas están en `src/data/api.js`, que adapta la respuesta a nuestro modelo (`docs/datos.md`). iTunes no da el número de escuchas: por eso enseñamos el puesto en el top, el género y el año.

## Los estados de los datos (y cómo provocarlos)

- **Cargando:** F12 → Network → «Slow 4G».
- **Error con «Reintentar»:** F12 → Network → clic derecho en la petición a iTunes → «Block request URL» → recargar. Al desbloquear y pulsar «Reintentar», carga.
- **Sin resultados:** buscar algo que no existe (por ejemplo, «zzzzqqq»).
- **Sin conexión:** F12 → Network → «Offline». Sale un aviso; al volver la conexión, los datos se recargan solos.

## Enlaces

- Trello: https://trello.com/b/e3QB9uqg/dam-adriana-lucia-paula-sergi
- Referencia: https://dam-citm-26.github.io/referencias/groovd/

## Carpetas

- `src/data/api.js`: las únicas llamadas a la API (iTunes); adapta los datos a nuestros nombres
- `src/data/almacen.js`: las únicas lecturas y escrituras de `localStorage` (lo que guarda el usuario)
- `src/context`: el Context de la biblioteca (me gusta y quiero escuchar) y su Provider
- `src/hooks`: custom hooks con el estado y los efectos (`usePopulares`, `useContenido`, `useBusqueda`, `useEnLinea`, `useBiblioteca`)
- `src/utils`: funciones puras (ordenar y filtrar) cada una con sus pruebas en un .test.js al lado
- `src/components`: componentes reutilizables (átomos, moléculas y organismos), que solo pintan, y el `Layout` común a todas las pantallas
- `src/pages`: una pantalla por fichero
- `docs`: modelo de datos (`datos.md`), componentes de cada pantalla (`componentes.md`) y árbol de rutas (`rutas.md`)
