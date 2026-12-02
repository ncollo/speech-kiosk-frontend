import React from 'react'
import ReactDOM from 'react-dom/client'
import { useEffect, useState } from 'react'
import App from './App'
import KioskPrototype from './KioskPrototype'
import StaffPortal from './StaffPortal'
import './index.css'

function isAppRoute(h: string): boolean {
  return h === '' || h === '#/' || h.startsWith('#/kiosk') || h.startsWith('#/staff') || h.startsWith('#/admin')
}

function Root() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const syncScroll = (h: string) => {
      if (isAppRoute(h)) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
        return
      }
      const id = h.replace(/^#/, '')
      if (id) {
        requestAnimationFrame(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        })
      }
    }

    const on = () => {
      const next = window.location.hash
      setHash(next)
      syncScroll(next)
    }

    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])

  if (hash.startsWith('#/admin')) return <StaffPortal defaultRole="admin" />
  if (hash.startsWith('#/staff')) return <StaffPortal defaultRole="nurse" />
  if (hash.startsWith('#/kiosk')) return <KioskPrototype />
  return <App />
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)
