import { useContext } from 'react'
import { BibliotecaContext } from '../context/BibliotecaContext.js'

// Lo que guarda el usuario (me gusta y quiero escuchar) y las funciones para cambiarlo.
export function useBiblioteca() {
  return useContext(BibliotecaContext)
}
