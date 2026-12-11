import { useEffect, useState } from 'react'
import { BibliotecaContext } from './BibliotecaContext.js'
import { cargar, guardar } from '../data/almacen.js'
import { alternar, estaGuardado } from '../utils/biblioteca.js'

// Guarda «me gusta» y «quiero escuchar» para toda la app y los recuerda en localStorage.
export default function BibliotecaProvider({ children }) {
  // Al abrir la app, empieza con lo que había guardado (o con la lista vacía)
  const [meGusta, setMeGusta] = useState(() => cargar('megusta', []))
  const [pendientes, setPendientes] = useState(() => cargar('pendientes', []))

  // Cada vez que cambia una lista, se guarda en localStorage
  useEffect(() => {
    guardar('megusta', meGusta)
  }, [meGusta])

  useEffect(() => {
    guardar('pendientes', pendientes)
  }, [pendientes])

  function alternarMeGusta(contenido) {
    setMeGusta((lista) => alternar(lista, contenido))
  }

  function alternarPendiente(contenido) {
    setPendientes((lista) => alternar(lista, contenido))
  }

  const valor = {
    meGusta,
    pendientes,
    alternarMeGusta,
    alternarPendiente,
    leGusta: (id) => estaGuardado(meGusta, id),
    estaPendiente: (id) => estaGuardado(pendientes, id),
  }

  return <BibliotecaContext.Provider value={valor}>{children}</BibliotecaContext.Provider>
}
