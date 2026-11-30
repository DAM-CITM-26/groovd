// LÓGICA: funciones puras (reciben datos y devuelven datos).
// No tienen useState ni JSX y nunca modifican lo que reciben.

// Copia ordenada por el puesto en el top (del 1 al 10), y solo las n primeras.
// Sin n, devuelve todas.
export function masPopulares(contenidos, n) {
  return [...contenidos].sort((a, b) => a.puesto - b.puesto).slice(0, n)
}

// 'Todo' no filtra
export function filtrarPorTipo(contenidos, tipo) {
  if (tipo === 'Todo') return contenidos
  return contenidos.filter((contenido) => contenido.tipo === tipo)
}