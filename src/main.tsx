import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Menu from './component/common/menu.tsx'
import AppRouting from './routes.tsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <StrictMode>
      <Menu />
      <AppRouting />
    </StrictMode>
  </BrowserRouter>
)
