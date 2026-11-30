import { useEffect, useRef, useState } from 'react'
import { useBusqueda } from '../hooks/useBusqueda.js'
import Chips from '../components/Chips.jsx'
import ListaContenidos from '../components/ListaContenidos.jsx'
import Vacio from '../components/Vacio.jsx'
import Cargando from '../components/Cargando.jsx'
import ErrorCarga from '../components/ErrorCarga.jsx'
import { filtrarPorTipo, filtrarPorTexto} from '../utils/contenidos.js'

export default function Buscar() {
    const [texto, setTexto] = useState('')
    const [tipo, setTipo] = useState('Todo')

    const { resultados, cargando, error, reintentar } = useBusqueda(texto)

    const campo = useRef(null)

    useEffect(() => {
        campo.current?.focus()
    }, [])

    return (
        <div className="stack">
            <label className="oculto" htmlFor="buscar">Buscar</label>

            <input
                id="buscar"
                ref={campo}
                className="buscador"
                type="search"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                placeholder="🔍  Canciones, álbumes, podcasts"
            />

            <Chips
                opciones={['Todo', 'Canción', 'Álbum', 'Podcast']}
                valor={tipo}
                onCambio={setTipo}
            />

            {texto.trim() === '' ? (
                <Vacio icono="🔍" texto="Escribe para buscar." />
            ) : cargando ? (
                <Cargando texto="Buscando…" />
            ) : error ? (
                <ErrorCarga mensaje={error} onReintentar={reintentar} />
            ) : (
                <ListaContenidos
                    contenidos={filtrarPorTipo(filtrarPorTexto(resultados, texto), tipo)}
                    vacio="Sin resultados."
                />
            )}
        </div>
    )
}