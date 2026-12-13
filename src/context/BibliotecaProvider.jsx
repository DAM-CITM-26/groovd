import { useEffect, useState } from 'react'
import { BibliotecaContext } from './BibliotecaContext.js'
import { cargar, guardar } from '../data/almacen.js'
import { alternar, estaGuardado } from '../utils/biblioteca.js'
import { guardarResena } from '../utils/resenas.js'

// Guarda «me gusta» y «quiero escuchar»  y las reseñas para toda la app y los recuerda en localStorage.
export default function BibliotecaProvider({ children }) {
  // Al abrir la app, empieza con lo que había guardado (o con la lista vacía)
  const [meGusta, setMeGusta] = useState(() => cargar('megusta', []))
  const [pendientes, setPendientes] = useState(() => cargar('pendientes', []))
  const [resenas, setResenas] = useState(() => cargar('resenas', []))
 
  // Cada vez que cambia una lista, se guarda en localStorage
  useEffect(() => {
    guardar('megusta', meGusta)
  }, [meGusta])

  useEffect(() => {
    guardar('pendientes', pendientes)
  }, [pendientes])

  useEffect(() => {
    guardar('resenas', resenas)
  }, [resenas])

  function alternarMeGusta(contenido) {
    setMeGusta((lista) => alternar(lista, contenido))
  }

  function alternarPendiente(contenido) {
    setPendientes((lista) => alternar(lista, contenido))
  }

  function publicarResena(resena) {
    setResenas((lista) => guardarResena(lista, resena))
  }

  const valor = {
    meGusta,
    pendientes,
    resenas,
    alternarMeGusta,
    alternarPendiente,
    publicarResena,
    leGusta: (id) => estaGuardado(meGusta, id),
    estaPendiente: (id) => estaGuardado(pendientes, id),
    resenaDe: (id) => resenas.find((resena) => resena.contenidoId === id),
  }

  return <BibliotecaContext.Provider value={valor}>{children}</BibliotecaContext.Provider>
}
