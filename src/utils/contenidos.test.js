import { describe, it, expect } from 'vitest'
import { masPopulares, filtrarPorTipo } from './contenidos.js'

// Los datos de prueba: fijos, escritos aquí, con solo lo que mira la función (el puesto)
const tercero = { id: 'a', puesto: 3 }
const primero = { id: 'b', puesto: 1 }
const segundo = { id: 'c', puesto: 2 }

describe('masPopulares', () => {
  // Caso normal: ordena por puesto y se queda con las n primeras
  it('ordena por puesto y devuelve las n primeras', () => {
    expect(masPopulares([tercero, primero, segundo], 2)).toEqual([primero, segundo])
  })

  // Caso límite: sin n, las devuelve todas (así la usa la lista de Inicio)
  it('sin n devuelve todas, ordenadas', () => {
    expect(masPopulares([tercero, primero, segundo])).toEqual([primero, segundo, tercero])
  })

  // Casos límite: pedir más de las que hay y la lista vacía
  it('con n mayor que la lista devuelve todas, y con la lista vacía, una lista vacía', () => {
    expect(masPopulares([tercero, primero], 5)).toEqual([primero, tercero])
    expect(masPopulares([], 5)).toEqual([])
  })

  // La más importante: sort cambia el array original, por eso la función hace una copia antes
  it('no cambia el orden de la lista que recibe', () => {
    const lista = [tercero, primero, segundo]
    masPopulares(lista, 2)
    expect(lista).toEqual([tercero, primero, segundo])
  })
})


// Los datos de prueba de filtrarPorTipo: solo lo que mira la función (el tipo)
const cancion = { id: '1', tipo: 'Canción' }
const album = { id: '2', tipo: 'Álbum' }
const podcast = { id: '3', tipo: 'Podcast' }

describe('filtrarPorTipo', () => {
  // Caso normal: deja solo los del tipo elegido
  it('deja solo los contenidos del tipo elegido', () => {
    expect(filtrarPorTipo([cancion, album, podcast], 'Podcast')).toEqual([podcast])
  })

  // Caso límite: «Todo» es el chip que no filtra
  it('con «Todo» no filtra', () => {
    expect(filtrarPorTipo([cancion, album, podcast], 'Todo')).toEqual([cancion, album, podcast])
  })

  // Casos límite: la lista vacía y un tipo del que no hay ninguno
  it('con la lista vacía, o si no hay ninguno de ese tipo, devuelve una lista vacía', () => {
    expect(filtrarPorTipo([], 'Canción')).toEqual([])
    expect(filtrarPorTipo([cancion, album], 'Podcast')).toEqual([])
  })
})