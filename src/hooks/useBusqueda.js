import { useEffect, useState } from 'react'
import { pedirBusqueda } from '../data/api.js'

export function useBusqueda(texto) {
    const [resultados, setResultados] = useState([])
    const [cargando, setCargando] = useState(false)
    const [error, setError] = useState(null)
    const [intento, setIntento] = useState(0)

    useEffect(() => {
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
    }, [texto, intento])

    function reintentar() {
        setIntento((n) => n + 1)
    }

    return { resultados, cargando, error, reintentar }
}