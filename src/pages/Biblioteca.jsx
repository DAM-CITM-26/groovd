import { useState } from 'react'
import { useBiblioteca } from '../hooks/useBiblioteca.js'
import Chips from '../components/Chips.jsx'
import ListaContenidos from '../components/ListaContenidos.jsx'

export default function Biblioteca() {
  const [vista, setVista] = useState('Me gusta')
  const { meGusta, pendientes } = useBiblioteca()

  return (
    <div className="stack">
      <h2>Tu biblioteca</h2>
      <Chips opciones={['Me gusta', 'Quiero escuchar']} valor={vista} onCambio={setVista} />
      <ListaContenidos
        contenidos={vista === 'Me gusta' ? meGusta : pendientes}
        vacio="Todavía no hay nada aquí. Añádelo desde la ficha."
      />
    </div>
  )
}
