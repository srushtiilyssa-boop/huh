import { NavLink } from 'react-router-dom'
import { Languages, Clock, Heart, Info } from 'lucide-react'

const NAV = [
  { to: '/', icon: Languages, label: 'Translate', end: true },
  { to: '/history', icon: Clock, label: 'History' },
  { to: '/favourites', icon: Heart, label: 'Saves' },
  { to: '/about', icon: Info, label: 'About' },
]

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 md:hidden z-40 select-none pointer-events-none">
      <div
        className="mx-3 mb-3 pointer-events-auto flex items-center justify-around rounded-3xl border border-white/60 px-2 py-2.5"
        style={{
          background: 'rgba(250,248,242,0.92)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 -1px 0 rgba(0,0,0,0.05), 0 8px 32px rgba(0,0,0,0.12)',
          marginBottom: 'max(0.75rem, env(safe-area-inset-bottom, 0px))',
        }}
      >
        {NAV.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className="flex flex-col items-center gap-1 px-4 py-1 rounded-2xl transition-all duration-200"
          >
            {({ isActive }) => (
              <>
                <span
                  className="flex items-center justify-center w-10 h-6 rounded-xl transition-all duration-200"
                  style={isActive ? { background: '#EAE5FF' } : {}}
                >
                  <Icon
                    size={18}
                    style={{ color: isActive ? '#7357E8' : '#9CA3AF' }}
                  />
                </span>
                <span
                  className="text-xs font-semibold"
                  style={{ color: isActive ? '#7357E8' : '#9CA3AF' }}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
