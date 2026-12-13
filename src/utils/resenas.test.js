import { describe, it, expect } from 'vitest'
import { resenaValida } from './resenas.js'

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