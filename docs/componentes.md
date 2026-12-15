## Inicio (Sprint 1, con la API en el Sprint 2)

La pantalla principal: el carrusel «Popular this week» con los 5 contenidos más populares y «Todo lo de la semana», con chips por tipo y la lista filtrada. Desde el Sprint 2, los datos llegan de iTunes con el hook `usePopulares`.

| En la referencia (js/componentes.js)     | En React                           | Nivel     | Props en React                       |
|------------------------------------------|------------------------------------|-----------|--------------------------------------|
| EtiquetaTipo({ tipo })                   | components/EtiquetaTipo.jsx        | Átomo     | tipo                                 |
| Caratula({ contenido })                  | components/Caratula.jsx            | Átomo     | contenido (enseña `contenido.imagen`) |
| Vacio({ icono, texto })                  | components/Vacio.jsx               | Átomo     | icono, texto                         |
| TarjetaPopular({ contenido, puesto })    | components/TarjetaPopular.jsx      | Molécula  | contenido (enseña su puesto en el top y su tipo) |
| FilaContenido({ contenido })             | components/FilaContenido.jsx       | Molécula  | contenido (artista · género · año)   |
| Chips({ nombre, opciones, valor })       | components/Chips.jsx               | Molécula  | opciones, valor, onCambio            |
| CarruselPopular({ contenidos })          | components/CarruselPopular.jsx     | Organismo | contenidos                           |
| ListaContenidos({ contenidos, vacio })   | components/ListaContenidos.jsx     | Organismo | contenidos, vacio                    |
| PantallaInicio({ estado })               | pages/Inicio.jsx                   | Pantalla  | —                                    |
| estado.tipo                              | useState en Inicio ('Todo')        | Estado    | baja a Chips como valor + onCambio   |
| CONTENIDOS y su carga                    | hooks/usePopulares.js              | Hook      | devuelve { contenidos, cargando, error, reintentar } |
| masEscuchados, filtrarPorTipo (js/logica.js) | utils/contenidos.js: masPopulares, filtrarPorTipo | Lógica | — |
| CONTENIDOS (js/datos.js)                 | data/api.js · pedirPopulares()     | Datos     | —                                    |
| ICONO_TIPO (js/componentes.js)           | data/iconos.js                     | Datos     | —                                    |

## Cómo encajan

- Inicio (pantalla, guarda el estado `tipo` y llama a `usePopulares()`)
  - si carga → Cargando (átomo)
  - si falla → ErrorCarga (molécula), con Reintentar
  - si no:
    - CarruselPopular (organismo) → TarjetaPopular (molécula) → Caratula (átomo)
    - Chips (molécula, controlado: recibe `valor` y avisa con `onCambio`)
    - ListaContenidos (organismo) → FilaContenido (molécula) → EtiquetaTipo (átomo)
      - Vacio (átomo), si no hay contenidos de ese tipo


- Buscar (pantalla, guarda el estado `texto` y `tipo`, y llama a `useBusqueda(texto)`)
  - useBusqueda (hook) → pide los datos a `pedirBusqueda()` en api.js
  - filtrarPorTipo (lógica) → filtra los resultados por el chip elegido
  - Chips (molécula) → permite cambiar el tipo
  - ListaContenidos (organismo) → muestra FilaContenido (molécula)
  - Vacio, Cargando y ErrorCarga → muestran los estados correspondientes


## Orden de construcción

1. Lógica: `utils/contenidos.js`
2. Átomos: EtiquetaTipo, Caratula, Vacio
3. Moléculas: TarjetaPopular, FilaContenido, Chips
4. Organismos: CarruselPopular, ListaContenidos
5. Pantalla: Inicio, con la lista y después el estado

## Navegación (Sprint 2)

Lo que comparten todas las pantallas. El árbol de rutas está en `docs/rutas.md`.

| En la referencia                          | En React                          | Nivel     | Props en React |
|-------------------------------------------|-----------------------------------|-----------|----------------|
| `<nav class="pestanas">` (index.html)     | components/BarraPestanas.jsx      | Organismo | —              |
| cabecera + `<main id="app">` (index.html) | components/Layout.jsx             | Organismo | —              |
| PantallaBuscar({ estado }) | pages/Buscar.jsx | Pantalla                  | — |
| PantallaContenido({ estado, id })         | pages/Contenido.jsx               | Pantalla  | — (el id, con useParams) |
| PantallaNoEncontrada()                    | pages/NoEncontrado.jsx            | Pantalla  | —              |
| RUTAS y el `#` de la dirección (app.js)   | App.jsx con Routes y Route        | Rutas     | —              |

- Layout (cabecera + Outlet + BarraPestanas)
  - BarraPestanas (organismo): NavLink a Inicio y Buscar
  - Outlet: Inicio, Buscar, Contenido o NoEncontrado, según la dirección
- NoEncontrado reutiliza Vacio (átomo) y un Link para volver al inicio

## Estados de carga (Sprint 2)

Los tres estados de los datos, iguales en todas las pantallas que piden a la API:

| Estado | Componente | Nivel | Props |
|---|---|---|---|
| Cargando | components/Cargando.jsx | Átomo | texto (opcional) |
| Error | components/ErrorCarga.jsx | Molécula | mensaje, onReintentar |
| Sin resultados | components/Vacio.jsx (ya existía) | Átomo | icono, texto |

## Ficha del contenido (Sprint 2)

| En la referencia | En React | Nivel | Qué hace |
|---|---|---|---|
| `CONTENIDOS.find(…)` en PantallaContenido | hooks/useContenido.js | Hook | Pide el contenido con `pedirContenido(id)` y devuelve `{ contenido, cargando, error, reintentar }` |
| PantallaContenido({ estado, id }) | pages/Contenido.jsx | Pantalla | Solo pinta: Cargando, ErrorCarga, NoEncontrado o la ficha |

- Contenido (pantalla): lee el id con `useParams` y llama a `useContenido(id)`
  - si carga → Cargando (átomo)
  - si falla → ErrorCarga (molécula), con Reintentar
  - si no existe → NoEncontrado (pantalla, reutilizada)
  - si no → título, Caratula (átomo), EtiquetaTipo (átomo), artista · año y género


## Buscar (Sprint 2)

La pantalla Buscar permite consultar canciones, álbumes y podcasts en iTunes. Utiliza un hook propio para gestionar las peticiones y sus estados.

| En la referencia | En React | Nivel | Qué hace |
|---|---|---|---|
| Búsqueda de contenidos | data/api.js: `pedirBusqueda(texto)` | Datos | Consulta canciones, álbumes y podcasts en iTunes y adapta los resultados |
| — | hooks/useBusqueda.js | Hook | Gestiona la búsqueda, el debounce de 500 ms y los estados `{ resultados, cargando, error, reintentar }` |
| PantallaBuscar({ estado }) | pages/Buscar.jsx | Pantalla | Controla el texto y el tipo seleccionado, y muestra los resultados |
| Filtrar por tipo | utils/contenidos.js: `filtrarPorTipo` | Lógica | Filtra los resultados según el tipo seleccionado |

- Buscar (pantalla): utiliza un input controlado para guardar el texto y `useRef` para enfocar automáticamente el campo de búsqueda al entrar en la pantalla.
  - Si el campo está vacío → Vacio: «Escribe para buscar».
  - Si está buscando → Cargando: «Buscando…».
  - Si falla la petición → ErrorCarga, con la opción de Reintentar.
  - Si hay resultados → Chips para filtrar por tipo y ListaContenidos para mostrarlos.
  - Si no hay coincidencias → Vacio: «Sin resultados».

**Componentes reutilizados:**
- Chips (molécula): permite seleccionar Todo, Canción, Álbum o Podcast.
- ListaContenidos (organismo): muestra los resultados mediante FilaContenido.
- Vacio, Cargando y ErrorCarga: muestran los diferentes estados de la pantalla.

**Funcionamiento del hook `useBusqueda(texto)`:**
- Espera 500 ms desde que se deja de escribir antes de realizar la petición (debounce).
- Cancela el temporizador anterior si el usuario sigue escribiendo.
- No realiza ninguna petición si el texto está vacío.
- Devuelve los resultados y los estados de carga y error, además de la función `reintentar`.
## Conexión (Sprint 2)

Si se va la conexión, la app lo avisa y, cuando vuelve, recarga sola los datos (sin pulsar «Reintentar»).

| En la referencia | En React | Nivel | Qué hace |
|---|---|---|---|
| — (ejemplo `useEnLinea` de la clase de API) | hooks/useEnLinea.js | Hook | Escucha los eventos `online` y `offline` del navegador en un `useEffect` (con su limpieza) y devuelve `true` o `false` |
| — (ejemplo `AvisoConexion` de la clase de API) | components/AvisoConexion.jsx | Átomo | Solo pinta: si no hay conexión, «Sin conexión. Se actualizará solo cuando vuelva.» (clase `aviso`, `role="status"`) |

- Layout (organismo): pinta AvisoConexion debajo del `<main>`, así sale en todas las pantallas.
- usePopulares, useContenido y useBusqueda usan `useEnLinea()`:
  - sin conexión, el efecto no pide nada (`if (!enLinea) return`) y se conservan los datos que ya se veían;
  - `enLinea` es una dependencia del efecto: al volver la conexión, el efecto se repite y los datos se recargan solos.
- «Reintentar» se mantiene para cuando hay conexión pero la API falla (por ejemplo, al bloquear la petición en Network).


## Guardados (Sprint 3)

Lo que guarda el usuario se comparte entre pantallas con un Context y se recuerda con `localStorage`.

| En la referencia | En React | Nivel | Qué hace |
|---|---|---|---|
| `alternar(lista, id)` (js/logica.js) | utils/biblioteca.js: `alternar`, `estaGuardado` | Lógica | `alternar` devuelve una lista nueva con el contenido añadido o quitado; `estaGuardado` dice si un id está en la lista |
| `cargar()` y `guardar()` (js/app.js) | data/almacen.js | Datos | Las únicas lecturas y escrituras de `localStorage` (con JSON) |
| `estado.meGusta` y `estado.pendientes` (js/app.js) | context/BibliotecaContext.js + context/BibliotecaProvider.jsx | Context | El Provider guarda las dos listas, las carga al abrir la app y las guarda cuando cambian (`useEffect`) |
| — | hooks/useBiblioteca.js | Hook | `useContext(BibliotecaContext)`: devuelve `meGusta`, `pendientes`, `leGusta(id)`, `estaPendiente(id)`, `alternarMeGusta` y `alternarPendiente` |
| Botones `me-gusta` y `pendiente` de PantallaContenido | components/BotonesGuardar.jsx | Molécula | Solo pinta: recibe `leGusta`, `pendiente`, `onMeGusta` y `onPendiente` (con `aria-pressed`) |

- `main.jsx` envuelve `App` con `BibliotecaProvider`: todas las pantallas pueden usar `useBiblioteca()`.
- Contenido (pantalla): la sección «Lo tuyo» con BotonesGuardar. Llama a `useBiblioteca()` antes de los `return` de cargando, error y no encontrado (regla de los hooks).
- El Context va en un `.js` y el Provider en un `.jsx` aparte, para que el `.jsx` solo exporte un componente (regla `only-export-components` de oxlint).


## Biblioteca (Sprint 3)

| En la referencia | En React | Nivel | Qué hace |
|---|---|---|---|
| PantallaBiblioteca({ estado }) | pages/Biblioteca.jsx | Pantalla | Chips «Me gusta» / «Quiero escuchar» y la lista de lo guardado |
| estado.vistaBiblioteca | useState en Biblioteca ('Me gusta') | Estado | Baja a Chips como valor + onCambio |
| estado.meGusta y estado.pendientes | useBiblioteca() (Context) | Context | Las listas guardadas, con el contenido entero |
| Enlace `#/biblioteca` de la barra | NavLink en BarraPestanas | Organismo | La tercera pestaña |

- Biblioteca (pantalla) reutiliza Chips (molécula) y ListaContenidos (organismo) → FilaContenido → Link a la ficha. Si la lista está vacía, Vacio: «Todavía no hay nada aquí. Añádelo desde la ficha.».
- No tiene estados de carga ni de error: no pide nada a la API, lee lo guardado. Funciona sin conexión.

## Reseña (Sprint 3)

| En la referencia | En React | Nivel | Props o qué hace |
|---|---|---|---|
| EstrellasPulsables | components/EstrellasPulsables.jsx | Molécula | valor, onCambio (controlado) |
| Capas + Panel (la reseña) | components/PanelResena.jsx | Organismo | titulo, borrador, onCambio, onPublicar, onCerrar (solo pinta) |
| estado.capa y estado.borrador | useState en pages/Contenido.jsx | Estado | abierto y borrador `{ puntuacion, texto }` |
| estado.resenas | context/BibliotecaProvider.jsx | Context | resenas, publicarResena, resenaDe |
| resenaValida (js/logica.js) y publicar-resena (js/app.js) | utils/resenas.js | Lógica | resenaValida, guardarResena, estrellas |

- Contenido (pantalla): guarda `abierto` y `borrador`, y lee y publica la reseña con `useBiblioteca`
  - si hay reseña → sus estrellas (`estrellas`) y su texto
  - botón «✍️ Escribir reseña» o «Editar reseña» → abre el panel
  - si está abierto → PanelResena (organismo)
    - EstrellasPulsables (molécula)
    - el textarea, dentro de su label
    - el aviso si no hay puntuación, y Publicar (desactivado si no es válida) y Cancelar


## CSS Modules (Sprint 3)

Cada componente con estilo propio tiene su CSS Module al lado (`Componente.module.css`). Se importa con `import estilos from './Componente.module.css'` y se usa con `className={estilos.clase}`; Vite le cambia el nombre a cada clase para que no choque con otra igual de otro componente.

| Componente | CSS Module | Clases |
|---|---|---|
| Chips | Chips.module.css | `chips`, `chip`, `activo` |
| EtiquetaTipo | EtiquetaTipo.module.css | `tag` |
| Caratula | Caratula.module.css | `portada` (+ la global `fondo-primario`) |
| BarraPestanas | BarraPestanas.module.css | `pestanas`, `activa` |
| Layout | Layout.module.css | `cabecera`, `logo` |
| AvisoConexion | AvisoConexion.module.css | `aviso` |
| CarruselPopular | CarruselPopular.module.css | `carrusel` |
| TarjetaPopular | TarjetaPopular.module.css | `cuerpo` (la tarjeta sigue con la global `card`) |
| ListaContenidos | ListaContenidos.module.css | `list` |
| FilaContenido | FilaContenido.module.css | `avatar`, `enlace` |
| Vacio, Cargando y ErrorCarga | Vacio.module.css (compartido) | `vacio`, `icono` |
| EstrellasPulsables | EstrellasPulsables.module.css | `estrellas` |
| PanelResena | PanelResena.module.css | `fondo`, `panel` (+ la global `stack`) |

- En `src/index.css` se queda lo común: las variables del Style Guide (`:root`), `body`, `main`, los títulos y las clases que usan varios componentes o pantallas (`stack`, `row`, `seccion`, `card`, `card-meta`, `btn`, `btn-secundario`, `field`, `buscador`, `formulario`, `oculto`, `centrado`, `enlace-btn`, `fondo-primario`).
- `TarjetaPopular` usa `.cuerpo > :last-child` para la etiqueta del tipo: la regla de antes (`.card-cuerpo .tag`) miraba la clase de otro componente, y con CSS Modules ya no la encontraría.
- `Cargando` y `ErrorCarga` importan el módulo de `Vacio` porque pintan el mismo «estado vacío».