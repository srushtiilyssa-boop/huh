import { Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import TranslationCard from '../components/TranslationCard'
import EmptyState from '../components/EmptyState'

export default function Favourites() {
  const { favourites, toggleFavourite, deleteHistory, showToast } = useApp()
  const navigate = useNavigate()

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-up">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-black text-ink">Favourites</h1>
        {favourites.length > 0 && (
          <p className="text-sm text-gray-400 font-medium mt-0.5">
            {favourites.length} saved translation{favourites.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>

      {favourites.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Nothing saved yet"
          description="Tap the ❤ on any translation to save it here for quick access."
          action={
            <button onClick={() => navigate('/')} className="btn-primary">
              Start translating
            </button>
          }
        />
      ) : (
        <>
          {/* Pinned grid on desktop */}
          <div className="grid sm:grid-cols-2 gap-3">
            {favourites.map(item => (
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
        </>
      )}
    </div>
  )
}
