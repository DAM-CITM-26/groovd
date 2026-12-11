import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import BibliotecaProvider from './context/BibliotecaProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <BibliotecaProvider>
        <App />
      </BibliotecaProvider>
    </HashRouter>
  </StrictMode>,
)
// El service worker solo en la app publicada (con npm run dev daría problemas al recargar)
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`)
}
