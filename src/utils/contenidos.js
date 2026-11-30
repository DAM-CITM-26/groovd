// LÓGICA de la pantalla de Inicio: funciones puras (reciben datos y devuelven datos).
// No tienen useState ni JSX y nunca modifican lo que reciben.
// Vienen de js/logica.js de la referencia.

// Copia ordenada de más a menos escuchas, y solo las n primeras

export function masPopulares(contenidos, n) {
  return [...contenidos].sort((a, b) => a.puesto - b.puesto).slice(0, n)
}

// 'Todo' no filtra
export function filtrarPorTipo(contenidos, tipo) {
  if (tipo === 'Todo') return contenidos
  return contenidos.filter((contenido) => contenido.tipo === tipo)
}

// Filtra los resultados que coinciden con el texto buscado
export function filtrarPorTexto(contenidos, texto) {
  const busqueda = texto.trim().toLowerCase()

  return contenidos.filter((contenido) =>
    `${contenido.titulo} ${contenido.artista}`.toLowerCase().includes(busqueda)
  )
}