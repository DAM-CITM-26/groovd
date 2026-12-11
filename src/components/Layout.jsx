import { Outlet } from 'react-router-dom'
import BarraPestanas from './BarraPestanas.jsx'
import AvisoConexion from './AvisoConexion.jsx'

export default function Layout() {
  return (
    <>
      <header className="cabecera">
        <h1>Groovd</h1>
      </header>
      <main>
        <Outlet />
      </main>
      <AvisoConexion />
      <BarraPestanas />
    </>
  )
}