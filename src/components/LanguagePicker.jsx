/**
 * LanguagePicker — a styled custom dropdown for selecting a language.
 * Props:
 *   value       string  current language code
 *   onChange    fn      called with new code
 *   languages   array   [{code, label, nativeLabel, flag}]
 *   accent      'source' | 'target'
 */
import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Check } from 'lucide-react'

export default function LanguagePicker({ value, onChange, languages, accent = 'source' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const current = languages.find(l => l.code === value) || languages[0]

  // Close on outside click
  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const isTarget = accent === 'target'

  return (
    <div ref={ref} className="relative">
      {/* Trigger pill */}
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-2 font-bold text-sm px-4 py-2.5 rounded-2xl transition-all duration-150 active:scale-95 select-none"
        style={
          isTarget
            ? { background: '#D9F36A', color: '#242323' }
            : { background: 'white', color: '#242323', border: '2px solid #E8E3F8' }
        }
      >
        <span className="text-base leading-none">{current.flag}</span>
        <span className="max-w-[90px] truncate">{current.label}</span>
        <ChevronDown
          size={14}
          className="transition-transform duration-200 opacity-50 ml-0.5 shrink-0"
          style={{ transform: open ? 'rotate(180deg)' : 'rotate(0)' }}
        />
      </button>

      {/* Dropdown panel */}
      {open && (
        <div
          className="absolute top-full left-0 mt-2 rounded-2xl overflow-hidden animate-pop"
          style={{
            background: 'white',
            border: '1px solid rgba(0,0,0,0.07)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
            minWidth: '170px',
            zIndex: 200,
          }}
        >
          {languages.map((lang) => {
            const active = lang.code === value
            return (
              <button
                key={lang.code}
                onClick={() => { onChange(lang.code); setOpen(false) }}
                className="w-full flex items-center gap-3 px-4 py-3 text-left text-sm font-semibold transition-colors duration-100"
                style={{
                  background: active ? '#EAE5FF' : 'transparent',
                  color: active ? '#7357E8' : '#242323',
                }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = '#F7F5FF' }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent' }}
              >
                <span className="text-base w-6 text-center">{lang.flag}</span>
                <span className="flex-1">{lang.label}</span>
                {lang.nativeLabel && lang.nativeLabel !== lang.label && (
                  <span className="text-xs opacity-40 font-medium">{lang.nativeLabel}</span>
                )}
                {active && <Check size={14} style={{ color: '#7357E8' }} />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
