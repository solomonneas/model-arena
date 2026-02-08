import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import VariantPicker from './pages/VariantPicker'
import KeyboardHints from './components/KeyboardHints'
import VariantSettings from './components/VariantSettings'
import { useDefaultVariant } from './hooks/useDefaultVariant'
import V1App from './variants/v1/App'
import V2App from './variants/v2/App'
import V3App from './variants/v3/App'
import V4App from './variants/v4/App'
import V5App from './variants/v5/App'

const APP_ID = 'model-arena'
const VARIANT_NAMES = [
  'Brutalist',
  'Synthwave',
  'Corporate',
  'Glassmorphism',
  'Terminal',
]

function VariantKeyboardNav() {
  const navigate = useNavigate()
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement || t.isContentEditable) return
      const num = parseInt(e.key)
      if (num >= 1 && num <= 5) navigate(`/${num}`)
      else if (e.key === 'Escape' || e.key === '0') navigate('/')
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [navigate])
  return null
}

function DefaultVariantRedirect({ defaultVariant }: { defaultVariant: number | null }) {
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (location.pathname === '/' && defaultVariant) {
      navigate(`/${defaultVariant}`, { replace: true })
    }
  }, [location.pathname, defaultVariant, navigate])

  return null
}

function AppContent() {
  const location = useLocation()
  const { defaultVariant, setDefaultVariant } = useDefaultVariant(APP_ID)
  const variantMatch = location.pathname.match(/^\/([1-5])/)
  const currentVariant = variantMatch ? parseInt(variantMatch[1], 10) : null

  return (
    <>
      <VariantKeyboardNav />
      <DefaultVariantRedirect defaultVariant={defaultVariant} />
      <KeyboardHints />
      <VariantSettings
        currentVariant={currentVariant}
        defaultVariant={defaultVariant}
        onSetDefault={setDefaultVariant}
        variantNames={VARIANT_NAMES}
      />
      <Routes>
        <Route path="/" element={<VariantPicker />} />
        <Route path="/1/*" element={<V1App />} />
        <Route path="/2/*" element={<V2App />} />
        <Route path="/3/*" element={<V3App />} />
        <Route path="/4/*" element={<V4App />} />
        <Route path="/5/*" element={<V5App />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  )
}

export default App
