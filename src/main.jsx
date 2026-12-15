import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import AppProviders from './context/AppProviders'
import './styles/global.css'

// BASE_URL is "/" locally; on GitHub Pages it is "/<repo-name>/" (set in vite.config.js `base`).
const ROUTER_FUTURE = { v7_startTransition: true, v7_relativeSplatPath: true }
const basename = import.meta.env.BASE_URL.replace(/\/$/, '')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProviders>
      <BrowserRouter basename={basename} future={ROUTER_FUTURE}>
        <App />
      </BrowserRouter>
    </AppProviders>
  </StrictMode>,
)
