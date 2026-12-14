import { NavLink } from 'react-router-dom'

export default function BarraPestanas() {
  return (
    <nav className={estilos.pestanas} aria-label="Secciones">
      <NavLink to="/" end className={({ isActive }) => (isActive ? estilos.activa : '')}>
        <span aria-hidden="true">🎧</span>Inicio
      </NavLink>
      <NavLink to="/buscar" className={({ isActive }) => (isActive ? estilos.activa : '')}>
        <span aria-hidden="true">🔍</span>Buscar
      </NavLink>
      <NavLink to="/biblioteca" className={({ isActive }) => (isActive ? estilos.activa : '')}>
        <span aria-hidden="true">💜</span>Biblioteca
      </NavLink>
    </nav>
  )
}