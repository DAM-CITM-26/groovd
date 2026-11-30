import { useEffect, useState } from 'react'
import { pedirBusqueda } from '../data/api.js'
import { useEnLinea } from './useEnLinea.js'

export function useBusqueda(texto) {
    const [resultados, setResultados] = useState([])
    const [cargando, setCargando] = useState(false)
    const [error, setError] = useState(null)
    const [intento, setIntento] = useState(0)
    const enLinea = useEnLinea()

    useEffect(() => {
        // Sin conexión no se pide nada: se espera y se recarga solo cuando vuelve
        if (!enLinea) return
        let activo = true

        async function cargar() {
            setCargando(true)
            setError(null)

            try {
                const datos = await pedirBusqueda(texto)
                if (activo) setResultados(datos)
            } catch (e) {
                if (activo) setError('No se ha podido buscar. Comprueba la conexión.')
            } finally {
                if (activo) setCargando(false)
            }
        }

        if (texto.trim() === '') {
            setResultados([])
            setCargando(false)
            setError(null)
            return
        }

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