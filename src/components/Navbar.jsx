import { NavLink } from 'react-router-dom'
import { Languages, Clock, Heart, Info } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-cream/80 backdrop-blur-xl border-b border-black/5">
      <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">

        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-1 select-none no-underline group">
          <span className="text-2xl font-black tracking-tight text-ink">huh</span>
          <span
            className="relative text-2xl font-black"
            style={{ color: '#7357E8' }}
          >
            ?
            <span
              className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full"
              style={{ background: '#D9F36A' }}
            />
          </span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-2xl bg-white/70 border border-black/5 shadow-sm">
          {[
            { to: '/', icon: Languages, label: 'Translate', end: true },
            { to: '/history', icon: Clock, label: 'History' },
            { to: '/favourites', icon: Heart, label: 'Favourites' },
            { to: '/about', icon: Info, label: 'About' },
          ].map(({ to, icon: Icon, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'text-white shadow-purple'
                    : 'text-gray-500 hover:text-ink hover:bg-white/60'
                }`
              }
              style={({ isActive }) => isActive ? { background: '#7357E8' } : {}}
            >
              <Icon size={15} />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
