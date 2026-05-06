import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('twh-consent')
    if (!consent) {
      setVisible(true)
    }
  }, [])

  function accept() {
    localStorage.setItem('twh-consent', 'all')
    setVisible(false)
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
      })
    }
  }

  function necessaryOnly() {
    localStorage.setItem('twh-consent', 'necessary')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-ink text-white border-t-4 border-yellow">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <p className="text-sm flex-1">
          We use cookies to understand how you use our site and improve your experience.{' '}
          <Link to="/legal" className="underline text-yellow">
            Privacy & Terms
          </Link>
        </p>
        <div className="flex gap-2">
          <button
            onClick={accept}
            className="bg-red text-white px-4 py-2 font-bold text-sm border-2 border-white hover:bg-red-hover transition-colors duration-150"
          >
            Accept All
          </button>
          <button
            onClick={necessaryOnly}
            className="bg-transparent text-white px-4 py-2 font-bold text-sm border-2 border-white hover:bg-white/10 transition-colors duration-150"
          >
            Necessary Only
          </button>
        </div>
      </div>
    </div>
  )
}

declare global {
  interface Window {
    gtag: (...args: unknown[]) => void
  }
}
