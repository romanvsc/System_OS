import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router'
import { LazyMotion, domAnimation } from 'motion/react'
import '@fontsource-variable/geist'
import '@fontsource-variable/jetbrains-mono'
import './styles/index.css'
import { queryClient } from './lib/api.ts'
import { App } from './app/App.tsx'
import { STATIC } from './lib/api.ts'
import { useUi, type Theme } from './lib/store.ts'

// El tema se aplica antes del primer render (el store ya leyó localStorage) y sigue a la configuración.
const applyTheme = (t: Theme) => (document.documentElement.dataset.theme = t === 'claro' ? 'light' : 'dark')
applyTheme(useUi.getState().theme)
// Al cambiar de tema, el nuevo entra en diagonal (view transition); sin soporte o con movimiento reducido, cambia directo.
useUi.subscribe((s, prev) => {
  if (s.theme === prev.theme) return
  const root = document.documentElement
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return applyTheme(s.theme)
  root.classList.add('theme-wipe')
  document.startViewTransition(() => applyTheme(s.theme)).finished.finally(() => root.classList.remove('theme-wipe'))
})

// Solo la versión publicada funciona sin conexión; en local no se registra (evita service workers en localhost).
if (STATIC && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => void navigator.serviceWorker.register('/sw.js').catch(() => {}))
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <LazyMotion features={domAnimation} strict>
          <App />
        </LazyMotion>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
)
