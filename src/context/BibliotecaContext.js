import { createContext } from 'react'

// El Context de la biblioteca: lo que guarda el usuario, compartido por todas las pantallas.
// Lo rellena BibliotecaProvider y se lee con el hook useBiblioteca.
export const BibliotecaContext = createContext(null)
