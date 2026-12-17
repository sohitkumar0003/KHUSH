import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/big-shoulders-display/900'
import '@fontsource/geist/400'
import '@fontsource/geist/500'
import '@fontsource/geist/600'
import './index.css'
import './pages.css'
import App from './App.jsx'
import { StoreProvider } from './store'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>
  </StrictMode>,
)
