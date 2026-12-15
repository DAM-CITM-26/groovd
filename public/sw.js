// SERVICE WORKER · guarda los ficheros de la app para que se pueda abrir sin conexión.
// Las peticiones a iTunes no se guardan: sin conexión, la app enseña su aviso.
// Si cambia algo de este fichero, se sube la versión para que el móvil descargue la nueva.
const VERSION = 'groovd-v3'
const FICHEROS = ['./', 'manifest.webmanifest', 'icono.svg', 'icono-192.png', 'icono-512.png']

async function guardarFicheros() {
  const cache = await caches.open(VERSION)
  await cache.addAll(FICHEROS)
  // El JavaScript y el CSS del build cambian de nombre en cada build (index-B7Wd….js): se leen de index.html
  const html = await (await fetch('./')).text()
  await cache.addAll(html.match(/assets\/[^"]+/g) ?? [])
}

async function borrarVersionesViejas() {
  const claves = await caches.keys()
  await Promise.all(claves.filter((clave) => clave !== VERSION).map((clave) => caches.delete(clave)))
}

// Primero la red (así siempre se ve la última versión) y, sin conexión, lo guardado
async function responder(peticion) {
  try {
    const respuesta = await fetch(peticion)
    const cache = await caches.open(VERSION)
    cache.put(peticion, respuesta.clone())
    return respuesta
  } catch {
    // ignoreVary: la copia sirve aunque la petición lleve otras cabeceras
    const guardado = await caches.match(peticion, { ignoreVary: true })
    // Si no está guardado y es una pantalla de la app, index.html (nunca para un CSS o un JS)
    if (!guardado && peticion.mode === 'navigate') return caches.match('./')
    return guardado
  }
}

self.addEventListener('install', (evento) => {
  evento.waitUntil(guardarFicheros())
  self.skipWaiting()
})

self.addEventListener('activate', (evento) => {
  evento.waitUntil(borrarVersionesViejas())
  self.clients.claim()
})

self.addEventListener('fetch', (evento) => {
  const url = new URL(evento.request.url)
  // Solo los ficheros de la app; iTunes va siempre a la red
  if (evento.request.method !== 'GET' || url.origin !== self.location.origin) return
  evento.respondWith(responder(evento.request))
})
