import { Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import BottomNav from './components/BottomNav'
import Toast from './components/Toast'
import Translator from './pages/Translator'
import History from './pages/History'
import Favourites from './pages/Favourites'
import About from './pages/About'
import { AppProvider } from './context/AppContext'

export default function App() {
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'success') => {
    setToast({ message, type, id: Date.now() })
  }

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3000)
    return () => clearTimeout(timer)
  }, [toast])

  return (
    <AppProvider showToast={showToast}>
      <div className="min-h-screen bg-cream flex flex-col">
        <Navbar />
        <main className="flex-1 pb-28 md:pb-6">
          <Routes>
            <Route path="/"           element={<Translator />} />
            <Route path="/history"    element={<History />} />
            <Route path="/favourites" element={<Favourites />} />
            <Route path="/about"      element={<About />} />
          </Routes>
        </main>
        <BottomNav />
        {toast && <Toast key={toast.id} toast={toast} onClose={() => setToast(null)} />}
      </div>
    </AppProvider>
  )
}
