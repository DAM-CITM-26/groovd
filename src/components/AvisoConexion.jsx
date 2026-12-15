import { useEnLinea } from '../hooks/useEnLinea.js'
import estilos from './AvisoConexion.module.css'

export default function AvisoConexion() {
  const enLinea = useEnLinea()
  if (enLinea) return null
  return <p className={estilos.aviso} role="status">Sin conexión. Se actualizará solo cuando vuelva.</p>
}