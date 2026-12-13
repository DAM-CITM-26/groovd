import { describe, it, expect } from 'vitest'
import { masPopulares } from './contenidos.js'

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