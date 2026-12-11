// LÓGICA de la biblioteca: funciones puras (reciben datos y devuelven datos).
// Las listas guardan el contenido entero, no solo su id, para poder pintar la biblioteca sin pedir nada a iTunes.

// ¿Está este contenido en la lista? Compara por id
export function estaGuardado(lista, id) {
  return lista.some((contenido) => contenido.id === id)
}

// Devuelve una lista NUEVA: quita el contenido si estaba y lo añade al final si no
export function alternar(lista, contenido) {
  if (estaGuardado(lista, contenido.id)) {
    return lista.filter((guardado) => guardado.id !== contenido.id)
  }
  return [...lista, contenido]
}