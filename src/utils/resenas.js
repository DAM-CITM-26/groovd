export function resenaValida(borrador) {
    return borrador.puntuacion >= 1 && borrador.puntuacion <= 5
}
 
export function guardarResena(resenas, resena) {
    return [...resenas.filter((resenaGuardada) => resenaGuardada.contenidoId !== resena.contenidoId), resena]
}

export function estrellas(puntuacion) {
  return '★'.repeat(puntuacion) + '☆'.repeat(5 - puntuacion)
}