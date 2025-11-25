import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './i18n/index.ts'
import { initAnalytics } from './lib/firebase'
import { applySavedTheme } from './lib/theme'
import { initReveal } from './lib/animate'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

initAnalytics()
applySavedTheme()
initReveal()
