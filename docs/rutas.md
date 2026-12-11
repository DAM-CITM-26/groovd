# Rutas

La app usa React Router. Todas las rutas están dentro de una ruta padre con el `Layout`, que pinta lo que se repite en todas las pantallas (la cabecera y la barra de pestañas) y, en su `<Outlet />`, la pantalla de la dirección.

Usamos `HashRouter`: las direcciones llevan `#` (`/groovd/#/buscar`). Así se puede recargar en cualquier pantalla de GitHub Pages, porque el servidor solo ve `/groovd/` y siempre devuelve `index.html`; la parte de detrás del `#` la lee React Router.

## Árbol de rutas

```
<HashRouter>                            main.jsx
└── <Routes>                            App.jsx
    └── <Route element={<Layout />}>    cabecera + <Outlet /> + BarraPestanas
        ├── index            →  Inicio         /
        ├── buscar           →  Buscar         /buscar
        ├── biblioteca       →  Biblioteca     /biblioteca
        ├── contenido/:id    →  Contenido      /contenido/6819148825
        └── *                →  NoEncontrado   cualquier otra dirección
```


## Cada ruta

| Dirección | Pantalla | Pestaña marcada | Qué hace |
|---|---|---|---|
| `/` | `pages/Inicio.jsx` | Inicio | Lo más popular y la lista por tipo |
| `/buscar` | `pages/Buscar.jsx` | Buscar | Buscador con debounce y chips por tipo |
| `/biblioteca` | `pages/Biblioteca.jsx` | Biblioteca | Lo que has guardado: chips «Me gusta» y «Quiero escuchar» (Sprint 3) |
| `/contenido/:id` | `pages/Contenido.jsx` | — | Ficha de un contenido; el `id` se lee con `useParams` (llega como texto). Los datos llegan con useContenido(id); si el id no existe, enseña NoEncontrado |
| `*` | `pages/NoEncontrado.jsx` | — | «Esta página no existe.» y enlace para volver al inicio |

## Cómo se navega

- **Barra de pestañas** (`components/BarraPestanas.jsx`): un `NavLink` por sección. `NavLink` da `isActive` y se usa para poner la clase `activa` del CSS. Inicio lleva `end` para no marcarse en las demás direcciones.
- **Enlaces dentro de la app:** `Link` (por ejemplo, «Volver al inicio»). Cambian de pantalla sin recargar.
- **En la referencia** las direcciones también llevaban `#` (`#/buscar`), pero `app.js` elegía la pantalla a mano; aquí lo hace React Router con `HashRouter`.
- **A la ficha:** cada tarjeta del carrusel (`TarjetaPopular`) y cada fila de las listas (`FilaContenido`, en Inicio y en Buscar) es un `Link` a `/contenido/:id`.