import estilos from './EtiquetaTipo.module.css'
import { ICONO_TIPO } from '../data/iconos.js'

export default function EtiquetaTipo({ tipo }) {
  return <span className={estilos.tag}>{ICONO_TIPO[tipo]} {tipo}</span>
}