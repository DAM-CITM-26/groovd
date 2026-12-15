import { Outlet } from 'react-router-dom'
import BarraPestanas from './BarraPestanas.jsx'
import AvisoConexion from './AvisoConexion.jsx'
import estilos from './Layout.module.css'
import logo from '../assets/groovd.svg'

export default function Layout() {
  return (
    <>
      <header className={estilos.cabecera}>
        <h1>
          <img className={estilos.logo} src={logo} alt="Groovd" />
        </h1>
      </header>
      <main>
        <Outlet />
      </main>
      <AvisoConexion />
      <BarraPestanas />
    </>
  )
}