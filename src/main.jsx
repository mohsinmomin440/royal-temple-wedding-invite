import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MotionGlobalConfig } from 'framer-motion'

// ?scene=n&still renders a frozen frame with every animation finished (for previews)
if (new URLSearchParams(location.search).has('still')) MotionGlobalConfig.skipAnimations = true

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
