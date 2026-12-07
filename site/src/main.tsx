import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Expand every collapsible source/method note when printing, then restore.
let reopened: HTMLDetailsElement[] = []
window.addEventListener('beforeprint', () => {
  reopened = Array.from(document.querySelectorAll('details:not([open])'))
  reopened.forEach((d) => (d.open = true))
})
window.addEventListener('afterprint', () => {
  reopened.forEach((d) => (d.open = false))
  reopened = []
})
