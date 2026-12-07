// Clean seed data for context
import { createContext, useContext, useState, useCallback } from 'react'

const AppContext = createContext(null)

const SEED = [
  {
    id: 1,
    sourceText: 'The world is a book, and those who do not travel read only one page.',
    translatedText: '(Connect backend for real translations)',
    sourceLang: 'English',
    targetLang: 'Hindi',
    timestamp: new Date(Date.now() - 1800000).toISOString(),
    isFavourite: true,
  },
  {
    id: 2,
    sourceText: 'Good morning!',
    translatedText: '(Connect backend for real translations)',
    sourceLang: 'English',
    targetLang: 'Kannada',
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    isFavourite: false,
  },
]

export function AppProvider({ children, showToast }) {
  const [history, setHistory] = useState(SEED)

  const addToHistory = useCallback((entry) => {
    const newEntry = {
      ...entry,
      id: Date.now(),
      timestamp: new Date().toISOString(),
      isFavourite: false,
    }
    setHistory(prev => [newEntry, ...prev].slice(0, 100))
    return newEntry.id
  }, [])

  const toggleFavourite = useCallback((id) => {
    setHistory(prev =>
      prev.map(item => item.id === id ? { ...item, isFavourite: !item.isFavourite } : item)
    )
  }, [])

  const deleteHistory = useCallback((id) => {
    setHistory(prev => prev.filter(item => item.id !== id))
    showToast('Removed', 'info')
  }, [showToast])

  const clearHistory = useCallback(() => {
    setHistory([])
    showToast('History cleared', 'info')
  }, [showToast])

  const favourites = history.filter(h => h.isFavourite)

  return (
    <AppContext.Provider value={{
      history,
      favourites,
      addToHistory,
      toggleFavourite,
      deleteHistory,
      clearHistory,
      showToast,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
