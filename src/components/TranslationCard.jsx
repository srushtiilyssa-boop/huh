import { useState } from 'react'
import { Heart, Trash2, Copy, RotateCcw, Check } from 'lucide-react'
import { formatTimeAgo, formatFullDate } from '../utils/helpers'
import { LANG_COLORS, TARGET_LANGUAGES } from '../utils/constants'

function getLangColor(langLabel) {
  const lang = TARGET_LANGUAGES.find(l => l.label === langLabel)
  return lang ? (LANG_COLORS[lang.code] || LANG_COLORS.auto) : LANG_COLORS.auto
}

function CopyBtn({ text, showToast }) {
  const [copied, setCopied] = useState(false)
  const handle = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      showToast?.('Copied!', 'success')
      setTimeout(() => setCopied(false), 2000)
    })
  }
  return (
    <button
      onClick={handle}
      className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all duration-200"
      style={copied
        ? { background: '#D9F36A', color: '#242323' }
        : { background: '#F4F3FA', color: '#6B7280' }
      }
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

export default function TranslationCard({
  item,
  onToggleFavourite,
  onDelete,
  onReuse,
  showReuse = false,
  showToast,
}) {
  const targetColor = getLangColor(item.targetLang)

  return (
    <div className="bg-white rounded-3xl border border-gray-100 p-5 transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5 group animate-fade-up">

      {/* Top row: language route + time */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          {/* Source lang */}
          <span className="text-xs font-bold px-2.5 py-1 rounded-xl" style={{ background: '#F4F3FA', color: '#6B7280' }}>
            {item.sourceLang}
          </span>
          <span className="text-gray-200 text-xs">→</span>
          {/* Target lang with color accent */}
          <span
            className="text-xs font-bold px-2.5 py-1 rounded-xl flex items-center gap-1.5"
            style={{ background: targetColor.bg, color: '#242323' }}
          >
            <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: targetColor.dot }} />
            {item.targetLang}
          </span>
        </div>
        <span
          className="text-xs text-gray-300 font-medium"
          title={formatFullDate(item.timestamp)}
        >
          {formatTimeAgo(item.timestamp)}
        </span>
      </div>

      {/* Texts */}
      <p className="text-sm text-gray-400 font-medium leading-relaxed line-clamp-2 mb-1.5">
        {item.sourceText}
      </p>
      <p className="text-base font-semibold text-ink leading-relaxed line-clamp-3 mb-4">
        {item.translatedText}
      </p>

      {/* Action row */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => onToggleFavourite(item.id)}
          className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all duration-200"
          style={item.isFavourite
            ? { background: '#FFE4E6', color: '#E11D48' }
            : { background: '#F4F3FA', color: '#6B7280' }
          }
        >
          <Heart size={12} fill={item.isFavourite ? 'currentColor' : 'none'} />
          {item.isFavourite ? 'Saved' : 'Save'}
        </button>

        <CopyBtn text={item.translatedText} showToast={showToast} />

        {showReuse && onReuse && (
          <button
            onClick={() => onReuse(item)}
            className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all duration-200"
            style={{ background: '#EAE5FF', color: '#7357E8' }}
          >
            <RotateCcw size={12} />
            Reuse
          </button>
        )}

        <button
          onClick={() => onDelete(item.id)}
          className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all duration-200 ml-auto opacity-0 group-hover:opacity-100"
          style={{ background: '#FEF2F2', color: '#B91C1C' }}
        >
          <Trash2 size={12} />
          Delete
        </button>
      </div>
    </div>
  )
}
