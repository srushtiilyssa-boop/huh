import { ArrowRight, Zap, Globe, Heart, Clock, Smartphone, Languages } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { LANGUAGES } from '../utils/constants'

const targetLangs = LANGUAGES.filter(l => l.code !== 'auto')

const FEATURES = [
  { icon: Zap,       title: 'Instant',       desc: 'Get accurate translations in seconds.',       bg: '#D9F36A', color: '#242323' },
  { icon: Globe,     title: 'Multilingual',   desc: '6 languages and growing.',                    bg: '#7357E8', color: '#FAF8F2' },
  { icon: Heart,     title: 'Favourites',     desc: 'Bookmark translations for instant access.',   bg: '#EAE5FF', color: '#7357E8' },
  { icon: Clock,     title: 'History',        desc: 'Every translation auto-saved locally.',       bg: '#D9F36A', color: '#242323' },
  { icon: Smartphone,title: 'Mobile-first',   desc: 'Feels like a native app on any screen.',      bg: '#EAE5FF', color: '#7357E8' },
  { icon: Languages, title: 'Smart detect',   desc: 'Auto-detects your source language.',          bg: '#7357E8', color: '#FAF8F2' },
]

export default function About() {
  const navigate = useNavigate()

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-fade-up">

      {/* ── Hero ─────────────────────────────────── */}
      <div className="text-center mb-16">
        <div className="inline-flex items-baseline gap-0.5 mb-5 select-none">
          <span className="text-7xl font-black text-ink">huh</span>
          <span className="text-7xl font-black" style={{ color: '#7357E8' }}>?</span>
        </div>
        <p className="text-xl font-bold text-gray-400 mb-6 tracking-widest uppercase">
          Say it. Get it. Anywhere.
        </p>
        <p className="text-base text-gray-500 leading-relaxed max-w-xl mx-auto font-medium">
          <strong className="text-ink">huh?</strong> is a modern, multilingual translation app designed to feel as
          natural as asking a question. No clutter, no noise — just your words, understood.
        </p>
      </div>

      {/* ── Supported languages ───────────────────── */}
      <section className="mb-16">
        <h2 className="text-xs font-black uppercase tracking-widest text-gray-300 text-center mb-5">
          Supported Languages
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {targetLangs.map(lang => (
            <div
              key={lang.code}
              className="flex items-center gap-2.5 px-5 py-3 rounded-2xl font-semibold text-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card cursor-default"
              style={{ background: '#EAE5FF', color: '#7357E8' }}
            >
              <span className="text-xl">{lang.flag}</span>
              <div>
                <p>{lang.label}</p>
                {lang.nativeLabel !== lang.label && (
                  <p className="text-xs opacity-60 font-medium">{lang.nativeLabel}</p>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-xs text-gray-300 font-medium mt-4">
          More languages coming in future updates.
        </p>
      </section>

      {/* ── Feature grid ─────────────────────────── */}
      <section className="mb-16">
        <h2 className="text-xs font-black uppercase tracking-widest text-gray-300 text-center mb-5">
          Why huh?
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc, bg, color }) => (
            <div
              key={title}
              className="p-6 rounded-3xl transition-all duration-200 hover:-translate-y-1 cursor-default"
              style={{ background: bg, color }}
            >
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: 'rgba(0,0,0,0.08)' }}
              >
                <Icon size={20} />
              </div>
              <h3 className="font-bold text-base mb-1">{title}</h3>
              <p className="text-sm opacity-75 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Architecture note ─────────────────────── */}
      <section className="mb-16">
        <div className="p-7 rounded-3xl" style={{ background: '#EAE5FF' }}>
          <h2 className="text-lg font-black mb-3 flex items-center gap-2" style={{ color: '#7357E8' }}>
            <Languages size={20} />
            Built to scale
          </h2>
          <p className="text-sm font-medium text-gray-500 leading-relaxed mb-5">
            huh? is architected with a <strong className="text-ink">React + Vite</strong> frontend,
            a <strong className="text-ink">FastAPI</strong> backend in Phase 2,
            and a <strong className="text-ink">Capacitor</strong> Android wrapper in Phase 3.
            No API keys ever live in the browser.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            {[
              { phase: 'Phase 1', label: 'Frontend · Now', active: true },
              { phase: 'Phase 2', label: 'FastAPI backend', active: false },
              { phase: 'Phase 3', label: 'Android app', active: false },
            ].map(({ phase, label, active }) => (
              <div
                key={phase}
                className="flex items-center gap-3 px-4 py-3 rounded-2xl flex-1"
                style={{ background: active ? '#7357E8' : 'rgba(255,255,255,0.5)' }}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: active ? '#D9F36A' : '#C5BFD6' }}
                />
                <div>
                  <p className="text-xs font-black" style={{ color: active ? '#D9F36A' : '#9CA3AF' }}>{phase}</p>
                  <p className="text-sm font-semibold" style={{ color: active ? '#FAF8F2' : '#6B7280' }}>{label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <div className="text-center">
        <button
          onClick={() => navigate('/')}
          className="btn-primary text-base px-10 py-4 rounded-3xl"
        >
          Start Translating
          <ArrowRight size={18} />
        </button>
        <p className="mt-4 text-xs text-gray-300 font-medium">Free · Fast · No sign-up</p>
      </div>
    </div>
  )
}
