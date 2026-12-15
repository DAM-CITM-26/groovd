# Groovd

Descubre música y podcasts, guarda lo que te gusta y escribe tus reseñas. Groovd es una app para registrar, valorar y compartir lo que escuchas (canciones, álbumes y podcasts), y descubrir contenido nuevo a partir de lo más escuchado.

Proyecto de React (Vite + JavaScript) de la asignatura Desarrollo de Aplicaciones Móviles (DAM · CITM), curso 2026-27.

**App publicada:** https://dam-citm-26.github.io/groovd/

## Equipo

- Paula Garcia (@paulagv05)
- Sergi Font (@sergifonte)
- Adriana Solís (@adriana-solis)
- Lucía Curiel (@luciacuriel)

## Instalarla en el móvil

La app es instalable y abre sin conexión (manifest y service worker).

- **iPhone:** abrir la dirección en Safari → Compartir → «Añadir a pantalla de inicio».
- **Android:** abrir la dirección en Chrome → ⋮ → «Instalar aplicación».

Se abre desde su icono, sin la barra del navegador. Ábrela una vez con conexión: después también abre en modo avión, con el aviso de sin conexión.

## Cómo arrancarla

```bash
npm install
npm run dev
```

Y abrir http://localhost:5173 (en Chrome, modo móvil con F12 y Ctrl+Shift+M). Después de cada `git pull`, volver a hacer `npm install` por si hay dependencias nuevas.

| Comando | Para qué |
|---|---|
| `npm run dev` | La app en desarrollo, se actualiza sola al guardar |
| `npm test` | Pasa las pruebas unitarias (Vitest) de `src/utils/` |
| `npm run lint` | Revisa el código con oxlint |
| `npm run build` | Crea `dist`, la app lista para publicar |
| `npm run preview` | Abre `dist` en el ordenador, como quedará publicada (aquí funciona el service worker) |

Cada vez que algo entra en `main`, GitHub Actions (`.github/workflows/deploy.yml`) hace el build y la publica en GitHub Pages.

## Qué hace

| Dirección | Pantalla |
|---|---|
| `#/` | Inicio: lo más popular de la semana en iTunes (canciones, álbumes y podcasts), con chips por tipo |
| `#/buscar` | Buscar: búsqueda en iTunes con debounce y chips por tipo |
| `#/contenido/:id` | Ficha de una canción, un álbum o un podcast: «Me gusta», «Quiero escuchar» y tu reseña con estrellas (Sprint 3) |
| `#/biblioteca` | Biblioteca: lo que te gusta y lo que quieres escuchar (Sprint 3) |
| cualquier otra | «Esta página no existe» |

Todas comparten la cabecera, el aviso de sin conexión y la barra de pestañas (React Router con `HashRouter`, rutas anidadas con `Outlet`). El árbol de rutas está en `docs/rutas.md`.

Lo que guardas («me gusta», «quiero escuchar» y las reseñas) se comparte entre pantallas con un Context y se recuerda al cerrar la app (`localStorage`).

## De dónde vienen los datos

De la API de iTunes, que no pide clave y funciona desde el navegador:

- Los tops: `https://itunes.apple.com/es/rss/topsongs/limit=10/json` (y `topalbums`, `toppodcasts`)
- Un contenido por su id: `https://itunes.apple.com/lookup?id=…&country=es`
- La búsqueda: `https://itunes.apple.com/search?term=…&country=es`

Todas las llamadas están en `src/data/api.js`, que adapta la respuesta a nuestro modelo (`docs/datos.md`) y lanza las tres peticiones a la vez con `Promise.all`. iTunes no da el número de escuchas: por eso enseñamos el puesto en el top, el género y el año.

## Los estados de los datos (y cómo provocarlos)

- **Cargando:** F12 → Network → «Slow 4G».
- **Error con «Reintentar»:** F12 → Network → clic derecho en la petición a iTunes → «Block request URL» → recargar. Al desbloquear y pulsar «Reintentar», carga.
- **Sin resultados:** buscar algo que no existe (por ejemplo, «zzzzqqq»).
- **Sin conexión:** F12 → Network → «Offline». Sale un aviso; al volver la conexión, los datos se recargan solos.

## Pruebas

21 pruebas unitarias con Vitest, en `src/utils/` (al menos una por persona):

| Fichero | Funciones | Quién |
|---|---|---|
| `biblioteca.test.js` | `alternar`, `estaGuardado` | Sergi |
| `contenidos.test.js` | `masPopulares` | Adriana |
| `contenidos.test.js` | `filtrarPorTipo` | Paula |
| `resenas.test.js` | `resenaValida`, `guardarResena` | Lucía |

## Enlaces

- App publicada: https://dam-citm-26.github.io/groovd/
- Trello: https://trello.com/b/e3QB9uqg/dam-adriana-lucia-paula-sergi
- Referencia: https://dam-citm-26.github.io/referencias/groovd/

## Carpetas

- `src/data/api.js`: las únicas llamadas a la API (iTunes); adapta los datos a nuestros nombres
- `src/data/almacen.js`: las únicas lecturas y escrituras de `localStorage` (lo que guarda el usuario)
- `src/context`: el Context de la biblioteca (me gusta, quiero escuchar y reseñas) y su Provider
- `src/hooks`: custom hooks con el estado y los efectos (`usePopulares`, `useContenido`, `useBusqueda`, `useEnLinea`, `useBiblioteca`)
- `src/utils`: funciones puras (ordenar, filtrar, guardar), cada fichero con sus pruebas en un `.test.js` al lado
- `src/components`: componentes reutilizables (átomos, moléculas y organismos), que solo pintan, y el `Layout` común a todas las pantallas. Cada uno con su estilo en su CSS Module (`Componente.module.css`)
- `src/assets`: las imágenes que importa un componente (el logo de la cabecera)
- `src/pages`: una pantalla por fichero
- `src/index.css`: las variables del Style Guide y las clases que comparten varios componentes
- `public/`: el manifest, los iconos y el service worker (`sw.js`), que se copian tal cual al publicar
- `docs`: modelo de datos (`datos.md`), componentes de cada pantalla (`componentes.md`) y árbol de rutas (`rutas.md`)

