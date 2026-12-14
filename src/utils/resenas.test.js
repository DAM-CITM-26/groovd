import { describe, it, expect } from 'vitest'
import { resenaValida, guardarResena } from './resenas.js'

describe('resenaValida', () => {
  it('con 3 estrellas es válida', () => {
    expect(resenaValida({ puntuacion: 3, texto: '' })).toBe(true)
  })
    it('sin estrellas no es válida', () => {
    expect(resenaValida({ puntuacion: 0, texto: '' })).toBe(false)
  })

  it('con 1 estrella es válida', () => {
    expect(resenaValida({ puntuacion: 1, texto: '' })).toBe(true)
  })

  it('con 5 estrellas es válida', () => {
    expect(resenaValida({ puntuacion: 5, texto: '' })).toBe(true)
  })

  it('con 6 estrellas no es válida', () => {
    expect(resenaValida({ puntuacion: 6, texto: '' })).toBe(false)
  })
})

describe('guardarResena', () => {
  it('añade una reseña nueva', () => {
    const resenas = [{ contenidoId: '1', puntuacion: 3, texto: '' }]
    const nueva = { contenidoId: '2', puntuacion: 5, texto: '' }
    expect(guardarResena(resenas, nueva)).toEqual([
      { contenidoId: '1', puntuacion: 3, texto: '' },
      { contenidoId: '2', puntuacion: 5, texto: '' },
    ])
  })

  it('sustituye la reseña del mismo contenido sin duplicarla', () => {
    const resenas = [{ contenidoId: '1', puntuacion: 2, texto: 'Normal' }]
    const nueva = { contenidoId: '1', puntuacion: 5, texto: 'Me encanta' }
    expect(guardarResena(resenas, nueva)).toEqual([
      { contenidoId: '1', puntuacion: 5, texto: 'Me encanta' },
    ])
  })

  it('no cambia la lista que recibe', () => {
    const resenas = [{ contenidoId: '1', puntuacion: 2, texto: '' }]
    guardarResena(resenas, { contenidoId: '1', puntuacion: 5, texto: '' })
    expect(resenas).toEqual([{ contenidoId: '1', puntuacion: 2, texto: '' }])
  })
})