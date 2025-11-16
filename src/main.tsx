import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css'        // <- IMPORTANTE
import 'bootstrap/dist/js/bootstrap.bundle.min.js'   // <- SIN ESTO NO HAY CAROUSEL

import './index.css'
import Web from './webInstituto/componentes/Web'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Web />
    </BrowserRouter>
  </StrictMode>
)
