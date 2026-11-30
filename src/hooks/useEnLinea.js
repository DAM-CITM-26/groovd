import { useEffect, useState } from 'react'

// ¿Hay conexión? Escucha al navegador y devuelve true o false.
export function useEnLinea() {
  const [enLinea, setEnLinea] = useState(navigator.onLine)
  useEffect(() => {
    function alConectar() { setEnLinea(true) }
    function alDesconectar() { setEnLinea(false) }
    window.addEventListener('online', alConectar)
    window.addEventListener('offline', alDesconectar)
    return () => {
      window.removeEventListener('online', alConectar)
      window.removeEventListener('offline', alDesconectar)
    }
  }, [])
  return enLinea
}