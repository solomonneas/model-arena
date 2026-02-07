import { useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import VariantPicker from './pages/VariantPicker'
import KeyboardHints from './components/KeyboardHints'
import V1App from './variants/v1/App'
import V2App from './variants/v2/App'
import V3App from './variants/v3/App'
import V4App from './variants/v4/App'
import V5App from './variants/v5/App'

function VariantKeyboardNav() {
  const navigate = useNavigate()
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      const num = parseInt(e.key)
      if (num >= 1 && num <= 5) navigate(`/${num}`)
      else if (e.key === 'Escape' || e.key === '0') navigate('/')
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [navigate])
  return null
}

function App() {
  return (
    <Router>
      <VariantKeyboardNav />
      <KeyboardHints />
      <Routes>
        <Route path="/" element={<VariantPicker />} />
        <Route path="/1/*" element={<V1App />} />
        <Route path="/2/*" element={<V2App />} />
        <Route path="/3/*" element={<V3App />} />
        <Route path="/4/*" element={<V4App />} />
        <Route path="/5/*" element={<V5App />} />
      </Routes>
    </Router>
  )
}

export default App
