// ALMACÉN · las únicas lecturas y escrituras de localStorage de la app.
// Lo que guarda el usuario se recuerda al cerrar la app (en el móvil, también).
// Cada clave lleva delante «groovd-» para no mezclarse con otras apps de la misma dirección.

// Lo guardado con esa clave o, si no hay nada (o no se puede leer), el valor inicial
export function cargar(clave, inicial) {
  try {
    const guardado = localStorage.getItem(`groovd-${clave}`)
    return guardado ? JSON.parse(guardado) : inicial
  } catch {
    return inicial
  }
}

// Guarda el valor con esa clave (localStorage solo guarda texto: se pasa a JSON)
export function guardar(clave, valor) {
  localStorage.setItem(`groovd-${clave}`, JSON.stringify(valor))
}