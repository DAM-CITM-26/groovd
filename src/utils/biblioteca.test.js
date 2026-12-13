import { describe, it, expect } from 'vitest'
import { alternar, estaGuardado } from './biblioteca.js'

// Los datos de prueba: fijos, escritos aquí, con solo lo que miran las funciones (el id)
const cancion = { id: '1', titulo: 'Canción A' }
const podcast = { id: '2', titulo: 'Podcast B' }

describe('alternar', () => {
  // Caso normal: añadir
  it('añade el contenido al final si no estaba', () => {
    expect(alternar([cancion], podcast)).toEqual([cancion, podcast])
  })

  // Caso normal: quitar, aunque llegue otro objeto con el mismo id (como pasa al volver a pedirlo a iTunes)
  it('quita el contenido si ya estaba, comparando por id', () => {
    expect(alternar([cancion, podcast], { id: '1', titulo: 'Canción A' })).toEqual([podcast])
  })

  // Caso límite: la lista vacía
  it('con la lista vacía devuelve una lista con el contenido', () => {
    expect(alternar([], cancion)).toEqual([cancion])
  })

  // La más importante en React: la lista que recibe no cambia
  it('no cambia la lista que recibe', () => {
    const lista = [cancion]
    alternar(lista, podcast)
    alternar(lista, cancion)
    expect(lista).toEqual([cancion])
  })
})

describe('estaGuardado', () => {
  it('encuentra un contenido por su id', () => {
    expect(estaGuardado([cancion, podcast], '2')).toBe(true)
  })

  // Caso límite: un id que no está y la lista vacía
  it('da false si el id no está o la lista está vacía', () => {
    expect(estaGuardado([cancion], '2')).toBe(false)
    expect(estaGuardado([], '1')).toBe(false)
  })
})
