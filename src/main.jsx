import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/marketing/variables.css'

window.addEventListener('error', (e) => {
  const message = e?.message || ''

  const isChunkError =
    message.includes('Failed to fetch dynamically imported module') ||
    message.includes('error loading dynamically imported module') ||
    message.includes('ChunkLoadError') ||
    message.includes('Loading chunk')

  if (isChunkError) {
    const hasReloaded = sessionStorage.getItem('chunk_error_reload')
    if (!hasReloaded) {
      sessionStorage.setItem('chunk_error_reload', 'true')
      window.location.reload()
    }
  }
}, true)

window.addEventListener('unhandledrejection', (e) => {
  const message = e.reason?.message || e.reason?.toString?.() || ''

  const isChunkError =
    message.includes('Failed to fetch dynamically imported module') ||
    message.includes('error loading dynamically imported module') ||
    message.includes('ChunkLoadError') ||
    message.includes('Loading chunk')

  if (isChunkError) {
    const hasReloaded = sessionStorage.getItem('chunk_error_reload')
    if (!hasReloaded) {
      sessionStorage.setItem('chunk_error_reload', 'true')
      window.location.reload()
    }
  }
})

if (typeof window !== 'undefined') {
  sessionStorage.removeItem('chunk_error_reload')

  const root = ReactDOM.createRoot(document.getElementById('root'))
  root.render(
    <React.StrictMode>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  )
}
