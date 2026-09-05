import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { SorbProvider, PreviewBanner } from '@sorb/leaf'
import { sorbConfig } from './src/sorbConfig'
import { App } from './src/App'
import { CartProvider } from './src/lib/cart'
import { Toaster } from './src/components/ui/sonner'

import './src/index.css'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SorbProvider config={sorbConfig}>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <CartProvider>
          <App />
          <PreviewBanner />
          <Toaster />
        </CartProvider>
      </BrowserRouter>
    </SorbProvider>
  </React.StrictMode>,
)
