import { useEffect, useState } from 'react'
import { pedirBusqueda } from '../data/api.js'
import { useEnLinea } from './useEnLinea.js'

// La búsqueda en iTunes: espera 500 ms desde la última letra (debounce) y avisa de si carga o falla.
export function useBusqueda(texto) {
  const [resultados, setResultados] = useState([])
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState(null)
  const [intento, setIntento] = useState(0)
  const enLinea = useEnLinea()

  useEffect(() => {
    // Sin texto no se busca (la pantalla enseña «Escribe para buscar»).
    // Sin conexión no se pide nada: se espera y se recarga solo cuando vuelve.
    if (texto.trim() === '' || !enLinea) return
    let activo = true

    async function cargar() {
      setCargando(true)
      setError(null)
      try {
        const datos = await pedirBusqueda(texto)
        if (activo) setResultados(datos)
      } catch {
        if (activo) setError('No se ha podido buscar. Comprueba la conexión.')
      } finally {
        if (activo) setCargando(false)
      }
    }

    // Debounce: si se escribe otra letra antes de 500 ms, la limpieza cancela este temporizador
    const temporizador = setTimeout(cargar, 500)

    return () => {
      activo = false
      clearTimeout(temporizador)
    }
  }, [texto, intento, enLinea])

  function reintentar() {
    setIntento((n) => n + 1)
  }

  // Sin conexión y con texto, la búsqueda está esperando: se enseña «Buscando…», no «Sin resultados»
  const esperando = !enLinea && texto.trim() !== ''

  return { resultados, cargando: cargando || esperando, error, reintentar }
}

