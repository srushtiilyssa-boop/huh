import { useState, useMemo } from 'react'
import { Clock, Trash2, Search, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import TranslationCard from '../components/TranslationCard'
import EmptyState from '../components/EmptyState'

function groupByDate(items) {
  const groups = {}
  const now = new Date()
  items.forEach(item => {
    const d = new Date(item.timestamp)
    const diffDays = Math.floor((now - d) / 86400000)
    let label
    if (diffDays === 0) label = 'Today'
    else if (diffDays === 1) label = 'Yesterday'
    else if (diffDays < 7) label = 'This week'
    else label = 'Older'
    if (!groups[label]) groups[label] = []
    groups[label].push(item)
  })
  return groups
}

export default function History() {
  const { history, toggleFavourite, deleteHistory, clearHistory, showToast } = useApp()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (!query.trim()) return history
    const q = query.toLowerCase()
    return history.filter(h =>
      h.sourceText.toLowerCase().includes(q) ||
      h.translatedText.toLowerCase().includes(q) ||
      h.sourceLang.toLowerCase().includes(q) ||
      h.targetLang.toLowerCase().includes(q)
    )
  }, [history, query])

  const groups = useMemo(() => groupByDate(filtered), [filtered])
  const ORDER = ['Today', 'Yesterday', 'This week', 'Older']

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-black text-ink">History</h1>
          {history.length > 0 && (
            <p className="text-sm text-gray-400 font-medium mt-0.5">
              {history.length} translation{history.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>
        {history.length > 0 && (
          <button
            onClick={clearHistory}
            className="btn-ghost text-xs text-red-400 hover:text-red-500"
            style={{ color: '#F87171' }}
          >
            <Trash2 size={14} />
            Clear all
          </button>
        )}
      </div>

      {/* Search bar */}
      {history.length > 2 && (
        <div
          className="flex items-center gap-3 px-4 py-3 rounded-2xl mb-6 border border-gray-100 bg-white"
        >
          <Search size={16} className="text-gray-300 shrink-0" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search translations…"
            className="flex-1 bg-transparent text-sm font-medium text-ink placeholder-gray-300 outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-gray-300 hover:text-gray-500">
              <X size={15} />
            </button>
          )}
        </div>
      )}

      {/* Empty state */}
      {history.length === 0 ? (
        <EmptyState
          icon={Clock}
          title="No translations yet"
          description="Your translations will appear here. Start by translating something!"
          action={
            <button onClick={() => navigate('/')} className="btn-primary">
              Start translating
            </button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={Search}
          title="No results"
          description={`Nothing matched "${query}". Try a different search.`}
          action={
            <button onClick={() => setQuery('')} className="btn-ghost" style={{ background: '#EAE5FF', color: '#7357E8' }}>
              Clear search
            </button>
          }
        />
      ) : (
        <div className="space-y-8">
          {ORDER.filter(k => groups[k]).map(label => (
            <section key={label}>
              <h2 className="text-xs font-black uppercase tracking-widest text-gray-300 mb-3 pl-1">
                {label}
              </h2>
              <div className="space-y-3">
                {groups[label].map(item => (
                  <TranslationCard
                    key={item.id}
                    item={item}
                    onToggleFavourite={toggleFavourite}
                    onDelete={deleteHistory}
                    showReuse
                    showToast={showToast}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}
