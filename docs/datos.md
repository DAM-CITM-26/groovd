# Modelo de datos

## Contenido

Una canción, un álbum o un podcast. Es lo que muestra la pantalla de Inicio (en el carrusel y en la lista). En el Sprint 2, la API devuelve elementos con estos campos.

| Campo           | Tipo   | Ejemplo          | Para qué                      |
|-----------------|--------|------------------|-------------------------------------------------------|
| id              | texto | "6810810195"        | Identifica el contenido; es la `key` de las listas    |
| titulo          | texto  | "Bonito, Bonito"  | Nombre de la canción, álbum o podcast |
| artista         | texto  | "Thiago Navarro Music"   | Quién lo hace        |
| tipo            | texto  | "Canción"        | Canción, Álbum o Podcast |
| anio            | número | 2026             | Año de publicación           |
| genero          | texto | "Pop en español"  | Género musical   |
| imagen          | texto (URL) | "https://…"  | Carátula del contenido   |
| puesto          | número | 1  | Posición en el top de iTunes; solo en los populares  |

### Ejemplo en JSON

```json
{
  "id": "6810810195",
  "titulo": "Bonito, Bonito",
  "artista": "Thiago Navarro Music",
  "tipo": "Canción",
  "anio": 2026,
  "genero": "Pop en español",
  "imagen": "https://…/170x170bb.png",
  "puesto": 1
}
```

## Iconos por tipo

Cada tipo de contenido tiene su emoji, que se usa en la carátula, en la fila y en la etiqueta.

| tipo     | icono |
|----------|-------|
| Canción  | 🎵    |
| Álbum    | 💿    |
| Podcast  | 🎙️    |

## De dónde vienen los datos (Sprint 2)

Desde el Sprint 2 los contenidos ya no están escritos en el código: se piden a la API de iTunes (sin clave y con CORS abierto) desde `src/data/api.js`, que los adapta a nuestros nombres.

| Para qué | Dirección |
|---|---|
| Canciones más escuchadas | `https://itunes.apple.com/es/rss/topsongs/limit=10/json` |
| Álbumes más escuchados | `https://itunes.apple.com/es/rss/topalbums/limit=10/json` |
| Podcasts más escuchados | `https://itunes.apple.com/es/rss/toppodcasts/limit=10/json` |

La lista está en `feed.entry`. Cada elemento se adapta así:

| Nuestro campo | Tipo | De dónde sale en iTunes | Ejemplo |
|---|---|---|---|
| id | texto | `entry.id.attributes['im:id']` | "6810810195" |
| titulo | texto | `entry['im:name'].label` | "Bonito, Bonito" |
| artista | texto | `entry['im:artist'].label` | "Thiago Navarro Music" |
| tipo | texto | según el top que se pide | "Canción", "Álbum" o "Podcast" |
| anio | número | los 4 primeros caracteres de `entry['im:releaseDate'].label` | 2026 |
| genero | texto | `entry.category.attributes.label` | "Pop en español" |
| imagen | texto (URL) | la última de `entry['im:image']` (170×170) | "https://is1-ssl.mzstatic.com/…/170x170bb.png" |
| puesto | número | la posición en el top (1 a 10) | 1 |

**Cambios respecto al Sprint 1:**
- `escuchasSemana` desaparece: iTunes no da las escuchas. En su lugar, `puesto` (para ordenar lo más popular) y `genero`.
- `id` pasa a ser texto, como el que llega en la dirección con `useParams`.
- Nuevo `imagen`: la carátula de verdad.

## Un contenido por su id (Sprint 2, la ficha)

La ficha `/contenido/:id` pide un solo contenido con `pedirContenido(id)`:

`https://itunes.apple.com/lookup?id=6819148825&country=es`

Responde `{ resultCount, results: [ … ] }`. Los ids del top sirven tal cual. `adaptarDeItunes` pasa `results[0]` a nuestro modelo (es la misma forma que responde la búsqueda, `/search`):

| Nuestro campo | Canción | Álbum | Podcast |
|---|---|---|---|
| tipo (cómo se reconoce) | `kind: 'song'` | `collectionType: 'Album'` | `kind: 'podcast'` |
| id (texto) | `trackId` | `collectionId` | `trackId` |
| titulo | `trackName` | `collectionName` | `trackName` |
| artista | `artistName` | `artistName` | `artistName` |
| anio | 4 primeros de `releaseDate` | igual | igual |
| genero | `primaryGenreName` | igual | igual |
| imagen | `artworkUrl100` | igual | igual |

En la ficha no hay `puesto`: solo existe en el top.

**Casos:**
- El id existe → el contenido adaptado.
- El id no existe (`resultCount: 0`) o no es un número (`abc`) → `null` → la pantalla enseña «no encontrado». Si no es un número, ni siquiera se llama a la API.
- iTunes falla o no hay conexión → `pedirContenido` lanza un `Error` → el hook enseña el error con «Reintentar».


## Buscar contenidos (Sprint 2)

La pantalla Buscar utiliza `pedirBusqueda(texto)` para consultar canciones, álbumes y podcasts en iTunes.

Se realizan tres peticiones a `/search`, con un máximo de 10 resultados por tipo:

| Tipo | Parámetros de búsqueda |
|---|---|
| Canciones | `media=music&entity=song` |
| Álbumes | `media=music&entity=album` |
| Podcasts | `media=podcast` |

Ejemplo de dirección:

`https://itunes.apple.com/search?term=rosal%C3%ADa&media=music&entity=song&limit=10&country=es`

El texto se codifica con `encodeURIComponent(texto)` para que las búsquedas con espacios o caracteres especiales funcionen correctamente.

Las respuestas se adaptan con `adaptarDeItunes`, igual que en la ficha. Finalmente, `pedirBusqueda` devuelve un único array con los resultados de las tres búsquedas.

**Importante:** los resultados de búsqueda no tienen `puesto`, ya que no proceden de los tops de iTunes.

Si la petición falla, `pedirBusqueda` lanza un `Error` y el hook `useBusqueda` gestiona el mensaje de error y la opción de reintentar.


## Lo que guarda el usuario (Sprint 3)

«Me gusta» y «quiero escuchar» se guardan en el navegador con `localStorage`, así se recuerdan al cerrar la app (también instalada en el móvil). Solo `src/data/almacen.js` lee y escribe en `localStorage`.

| Clave en localStorage | Qué guarda | Valor inicial |
|---|---|---|
| `groovd-megusta` | Los contenidos que te gustan | `[]` |
| `groovd-pendientes` | Los contenidos de «quiero escuchar» | `[]` |

Cada lista guarda **el contenido entero** (con los campos del modelo de arriba), no solo su `id`:

```json
[
  {
    "id": "6812477273",
    "titulo": "Flower In A Hurricane",
    "artista": "…",
    "tipo": "Canción",
    "anio": 2026,
    "genero": "Pop",
    "imagen": "https://…/170x170bb.png",
    "puesto": 1
  }
]
```

**Decisión:** en la referencia se guardaban solo los ids y la biblioteca los buscaba en `CONTENIDOS`. Nosotros no tenemos esa lista (los datos vienen de iTunes), así que había dos opciones:
- Guardar solo los ids: la biblioteca tendría que pedir cada contenido a `/lookup`, y sin conexión no se vería nada.
- **Guardar el contenido entero (elegida):** la biblioteca se pinta al momento, sin pedir nada a iTunes, también sin conexión.

`localStorage` solo guarda texto: `guardar` lo pasa a JSON (`JSON.stringify`) y `cargar` lo lee (`JSON.parse`). Si no hay nada guardado o no se puede leer, `cargar` devuelve la lista vacía.

## Reseña (Sprint 3)

Las reseñas las escribe el usuario en la ficha y se guardan en `localStorage` con la clave `groovd-resenas`, a través de `src/data/almacen.js`. Hay una sola reseña por contenido: si ya había una, la nueva la sustituye.

| Campo | Tipo | Ejemplo | Qué es |
|---|---|---|---|
| `contenidoId` | texto | `'6810810195'` | El `id` del contenido reseñado |
| `puntuacion` | número | `4` | Las estrellas, de 1 a 5 |
| `texto` | texto | `'Me encanta'` | Lo que escribe el usuario (puede ir vacío) |

```json
{ "contenidoId": "6810810195", "puntuacion": 4, "texto": "Me encanta" }
```