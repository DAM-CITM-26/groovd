# AGENTS.md · Groovd · DAM 2026-27

## Quiénes somos

Somos Paula, Sergi, Adriana y Lucía, cuatro estudiantes de DAM en el CITM. Estamos aprendiendo React y este es nuestro primer proyecto: pasar Groovd a React a partir de una referencia que nos ha dado el profesor en HTML, CSS y JavaScript. Lo hacemos en tres sprints y solo podemos usar lo que ya hemos visto en clase.

Si para hacer algo crees que hace falta una cosa que no está en «Permitido», no la uses. Dinos qué es y busca con nosotros otra manera de hacerlo con lo que sí podemos usar.

## Stack

- React con Vite y JavaScript. Los componentes son ficheros `.jsx`. Nada de TypeScript.
- Los estilos de la referencia están en `src/index.css` (variables y clases que usan varios componentes). Desde el Sprint 3, el estilo propio de cada componente va en su CSS Module (`Componente.module.css`, al lado del `.jsx`). Los colores van en el CSS, no con `style`.
- Los datos vienen de la API de iTunes, que no pide clave y funciona desde el navegador.
- **Los componentes solo pintan.** Cada cosa va en su capa:
  - `src/data/api.js`: las únicas llamadas a `fetch`. Adapta la respuesta de iTunes a nuestros nombres y lanza un error si la respuesta no es correcta
  - `src/data/almacen.js`: las únicas lecturas y escrituras de `localStorage` (`cargar` y `guardar`)
  - `src/context`: el Context de la biblioteca (`BibliotecaContext.js`) y su Provider (`BibliotecaProvider.jsx`), con lo que guarda el usuario
  - `src/hooks`: los custom hooks (`.js`), con el estado, su lógica y los efectos (`useEffect`)
  - `src/utils`: las funciones puras, las que filtran, ordenan o calculan. Cada fichero, con sus pruebas al lado (`.test.js`)
  - `src/components`: los componentes que se reutilizan (átomos, moléculas y organismos). Solo pintan lo que reciben por props. Y el `Layout` con la barra de pestañas
  - `src/pages`: las pantallas, una por fichero
  - `docs`: el modelo de datos (`datos.md`), el mapa de componentes (`componentes.md`) y el árbol de rutas (`rutas.md`)
- No instales ninguna dependencia sin preguntarnos primero. Usamos `react-router-dom` (Sprint 2) y `vitest` (Sprint 3, solo para desarrollo).

## Permitido (hasta el Sprint 3)

Del Sprint 1:

- Componentes de función, JSX, `import` y `export`
- Props, con desestructuración
- Fragment y componer unos componentes con otros
- Listas con `.map()`, y de `key` el id del elemento
- `useState` (con `import { useState } from 'react'`), también con la forma funcional del setter
- Eventos: `onClick`, `onChange`…
- Renderizado condicional, con el ternario, `&&` o `??`
- Subir el estado al padre (lifting state up) y que el hijo avise con un callback
- Componentes controlados: `valor` y `onCambio` en los nuestros, `value` en los campos
- Funciones puras en `src/utils/`, que no cambian lo que reciben (spread, `filter`, `slice`…)
- El CSS de la referencia en `src/index.css`, con `className`
- Cada componente tiene su nivel de Atomic Design: átomo, molécula, organismo o pantalla

Nuevo en el Sprint 2:

- `fetch`, solo desde `src/data/api.js`, con `async`/`await` y `try`/`catch`. Nada de `.then()` ni `.catch()`
- Si `respuesta.ok` es `false`, `api.js` lanza un error con `throw new Error('…')`
- `useEffect`, solo para sincronizar con algo de fuera de React (pedir datos, eventos del navegador, temporizadores), con sus dependencias y su limpieza. La función `async` va dentro del efecto, nunca en el cuerpo del componente
- Los tres estados de los datos: «cargando», error con un botón «Reintentar» y «sin resultados»
- Custom hooks en `src/hooks/` (`usePopulares`, `useBusqueda`, `useContenido(id)`…) que devuelven lo que necesita la pantalla
- Debounce con `setTimeout` y la limpieza del efecto (`clearTimeout`), para no pedir a la API a cada letra
- React Router: `BrowserRouter`, `Routes`, `Route`, `Link` y `NavLink`
- Rutas anidadas con un layout y `Outlet`
- `useParams` y la ruta del detalle (`/contenido/:id`)
- La ruta de «no encontrado» (`path="*"`)
- `useNavigate`, para cambiar de pantalla después de una acción
- `useRef`, para llegar a un elemento (por ejemplo, darle el foco), sin `document.querySelector`

Nuevo en el Sprint 3:

- Context: `createContext` (en un `.js`), el Provider (en un `.jsx` aparte) y `useContext` dentro de un custom hook (`useBiblioteca`), para lo que comparten varias pantallas
- `localStorage`, solo desde `src/data/almacen.js`, con `JSON.stringify` y `JSON.parse`. El Provider lee al empezar (`useState(() => cargar(…))`) y guarda en un `useEffect` cuando cambia
- CSS Modules: `import estilos from './Componente.module.css'` y `className={estilos.clase}`
- Pruebas unitarias con Vitest de las funciones puras de `src/utils/` (`describe`, `it`, `expect`, `toBe` y `toEqual`), con casos normales y límite. Componentes y hooks no se prueban
- `HashRouter` (en lugar de `BrowserRouter`), para poder recargar dentro de la app en GitHub Pages
- Publicar en GitHub Pages con GitHub Actions, la app instalable (manifest e iconos en `public/`) y el service worker en `public/sw.js`, registrado en `main.jsx` solo en producción
- Lighthouse sobre `npm run build` + `npm run preview` o la app publicada, nunca con `npm run dev`

## Prohibido

Esto no se usa nunca:

- `document.querySelector`, `getElementById`, `innerHTML` y `addEventListener` en nuestros componentes
- TypeScript y componentes de clase
- `.then()` y `.catch()` para las promesas: usamos `await` con `try`/`catch`
- Llamar a `fetch` fuera de `src/data/api.js`
- Una API que pida clave

Esto todavía no, porque no lo hemos visto:

- `useReducer`, `useMemo`, `useCallback` y cualquier otro hook que no esté en «Permitido»

Y librerías de fuera (Tailwind, librerías de componentes, axios…), solo si nos lo preguntas antes y te decimos que sí.

## Cómo tiene que responder

Queremos que seas un copiloto, no que nos hagas el trabajo. En la Sprint Review tenemos que explicar el código nosotros, así que lo tenemos que escribir nosotros.

- Antes de nada, danos un plan corto (3-5 líneas), sin código, y dinos qué concepto de clase se usa.
- Vamos pieza a pieza: una fila de `docs/componentes.md` o una función cada vez. Nunca la pantalla entera.
- No nos escribas los componentes, los hooks, el estado ni las funciones de `src/utils/` y `src/data/api.js`. Explícanos cómo se hace, danos pistas y luego revisa lo que hayamos escrito.
- Cuando revises, no nos reescribas el código. Dinos qué línea está mal o se puede mejorar, por qué, y con qué concepto de clase tiene que ver.
- Si nos sale un error, explícanos qué significa y dónde mirar, pero no nos des la solución entera.
- Si ves lógica dentro de un componente (un cálculo, un efecto, una llamada o estado con lógica), avísanos de que va en un hook, en `utils` o en `api.js`.
- Nuestras props van en castellano y no se llaman como las nativas: `onCambio` y no `onChange`, `valor` y no `value`.
- Si te pedimos el mensaje de un commit, hazlo así:
  - Un título corto que empiece por `feat:`, `fix:`, `docs:`, `test:`, `chore:`, `style:` o `refactor:`
  - `Qué:` lo que se ha hecho
  - `Por qué:` para qué sirve
  - `Cómo:` cómo está hecho
  - `Referencia:` la función de la referencia a la que sustituye
  - `Concepto:` el concepto de clase que se usa
  - `IA:` qué ha hecho la IA y qué hemos hecho nosotros
- Respóndenos siempre en castellano.

## Nuestro proyecto

- **App:** Groovd — para descubrir música y podcasts, guardar lo que te gusta y escribir tus reseñas.
- **Referencia:** https://dam-citm-26.github.io/referencias/groovd/ (el código está en https://github.com/DAM-CITM-26/referencias)
- **API:** iTunes, sin clave: el top (`/es/rss/topsongs/…/json`), la búsqueda (`/search`) y el detalle (`/lookup?id=`).
- **App publicada:** https://dam-citm-26.github.io/groovd/ (se publica sola al integrar en `main`)
- **Pantallas del sprint en curso (Sprint 3):**
  - Biblioteca (`/biblioteca`): «me gusta» y «quiero escuchar», que se recuerdan al cerrar la app
  - Reseña, en un panel de la ficha: no se puede guardar sin puntuación
  - La app publicada en GitHub Pages e instalable en el móvil, que abre sin conexión
  - Pruebas con Vitest (al menos una por persona), Lighthouse y la prueba en el móvil
  - Las de los Sprints 1 y 2 siguen: Inicio, Buscar, Ficha y No encontrado
- **Modelo de datos:** `docs/datos.md`
- **Componentes de cada pantalla:** `docs/componentes.md`
- **Rutas:** `docs/rutas.md`

## Lo que hemos aprendido

- 14/11  Los campos de `src/data/` se llaman exactamente como en `docs/datos.md`. Se nos coló `ano` en lugar de `anio`.
- 14/11  Al quitar el ejemplo de Vite, quita también lo que lo usa: el enlace al favicon en `index.html` y el nombre del proyecto en `package.json`.
- 14/11  Los componentes se usan como etiquetas (`<Caratula contenido={contenido} />`), no se llaman como funciones (`Caratula({ contenido })`).
- 14/11  En JSX es `className`, no `class`, y `style` es un objeto (`style={{ background: '…' }}`), no un texto.
- 14/11  La `key` va en el `.map()` y es el `id` del elemento, no la posición.
- 25/11  Feedback del Sprint 1: los colores, en una clase del CSS mejor que con `style`; y una función con nombre claro (`ordenarPorEscuchas`) se lee mejor que un truco (`masEscuchados(lista, lista.length)`).
- 30/11  `addEventListener` solo dentro de un hook, en un `useEffect` y con su `removeEventListener` en la limpieza (como `useEnLinea`); nunca en un componente.
- 30/11  No filtres otra vez lo que ya filtra la API: filtrarPorTexto quitaba resultados buenos (tildes, coincidencias en la descripción).
- 11/12  Feedback del Sprint 2: si varias peticiones no dependen unas de otras, `Promise.all` las lanza a la vez; y `Layout` no es una pantalla, va en `components`.
- 11/12  En GitHub Pages, `base: './'` en Vite (rutas relativas) y `HashRouter`: con `BrowserRouter`, recargar en `/buscar` da 404.
- 11/12  El service worker solo funciona con `npm run build` + `npm run preview` o publicado, nunca con `npm run dev`. Para probar sin conexión, Network → Offline (y quitarlo también en Application → Service workers).
- 11/12  Probad en el móvil de verdad: el aviso sin conexión era blanco sobre blanco (venía de la referencia) y solo se vio en el iPhone.
- 11/12  El Context en un `.js` y el Provider en un `.jsx` aparte: si van juntos, oxlint avisa con `only-export-components`.
- 13/12  Una prueba que solo mira el resultado no ve si la función cambia la lista que recibe: hay que comprobar también la lista original (con `push` o sin la copia antes de `sort`, sale en rojo).