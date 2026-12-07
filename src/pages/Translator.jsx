import { useState, useRef, useCallback } from 'react'
import {
  ArrowLeftRight, Copy, Trash2, Loader2,
  Heart, AlertCircle, Sparkles, Check, ArrowRight,
} from 'lucide-react'
import { LANGUAGES, TARGET_LANGUAGES, MAX_CHARS } from '../utils/constants'
import { useApp } from '../context/AppContext'
import { translateText } from '../utils/translateApi'
import LanguagePicker from '../components/LanguagePicker'

/* ── tiny helpers ──────────────────────────────────────────────── */
function CharArc({ value, max }) {
  const pct = Math.min(value / max, 1)
  const r = 14, circ = 2 * Math.PI * r
  const color = pct > 0.9 ? '#EF4444' : pct > 0.7 ? '#F59E0B' : '#7357E8'
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" className="rotate-[-90deg]">
      <circle cx="18" cy="18" r={r} fill="none" stroke="#E8E3F8" strokeWidth="2.5" />
      <circle
        cx="18" cy="18" r={r} fill="none"
        stroke={color} strokeWidth="2.5"
        strokeDasharray={circ}
        strokeDashoffset={circ * (1 - pct)}
        strokeLinecap="round"
        style={{ transition: 'stroke-dashoffset 0.3s ease, stroke 0.3s ease' }}
      />
    </svg>
  )
}

function CopyButton({ text, showToast }) {
  const [copied, setCopied] = useState(false)
  const handle = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      showToast('Copied!', 'success')
      setTimeout(() => setCopied(false), 2000)
    })
  }
  return (
    <button
      onClick={handle}
      className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all duration-200"
      style={copied
        ? { background: '#D9F36A', color: '#242323' }
        : { background: 'rgba(255,255,255,0.7)', color: '#242323' }
      }
      title="Copy translation"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  )
}

/* ── Page ──────────────────────────────────────────────────────── */
export default function Translator() {
  const { addToHistory, toggleFavourite, showToast } = useApp()

  const [sourceText, setSourceText]       = useState('')
  const [translatedText, setTranslatedText] = useState('')
  const [sourceLang, setSourceLang]       = useState('auto')
  const [targetLang, setTargetLang]       = useState('hi')
  const [isLoading, setIsLoading]         = useState(false)
  const [error, setError]                 = useState(null)
  const [lastSavedId, setLastSavedId]     = useState(null)
  const [isSaved, setIsSaved]             = useState(false)
  const [detectedLang, setDetectedLang]   = useState(null)
  const [swapping, setSwapping]           = useState(false)
  const [justTranslated, setJustTranslated] = useState(false)

  const textAreaRef = useRef(null)
  const sourceLangObj = LANGUAGES.find(l => l.code === sourceLang)
  const targetLangObj = TARGET_LANGUAGES.find(l => l.code === targetLang)

  /* ── swap ── */
  const handleSwap = useCallback(() => {
    if (sourceLang === 'auto' || isLoading) return
    setSwapping(true)
    setTimeout(() => setSwapping(false), 500)
    setSourceLang(targetLang)
    setTargetLang(sourceLang)
    setSourceText(translatedText)
    setTranslatedText(sourceText)
  }, [sourceLang, targetLang, sourceText, translatedText, isLoading])

  /* ── translate ── */
  const handleTranslate = useCallback(async () => {
    if (!sourceText.trim() || isLoading) return
    setIsLoading(true)
    setError(null)
    setDetectedLang(null)
    setJustTranslated(false)

    try {
      const { translated, detectedLang: detected } = await translateText(
        sourceText.trim(), sourceLang, targetLang,
      )
      setTranslatedText(translated)
      if (detected) setDetectedLang(detected)
      setJustTranslated(true)

      const id = addToHistory({
        sourceText: sourceText.trim(),
        translatedText: translated,
        sourceLang: sourceLangObj?.label || 'Auto',
        targetLang: targetLangObj?.label,
      })
      setLastSavedId(id)
      setIsSaved(false)
    } catch (err) {
      setError(err.message || 'Translation failed. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [sourceText, sourceLang, targetLang, sourceLangObj, targetLangObj, addToHistory])

  /* ── save ── */
  const handleSave = useCallback(() => {
    if (!lastSavedId) return
    toggleFavourite(lastSavedId)
    setIsSaved(p => !p)
    showToast(isSaved ? 'Removed from favourites' : '❤️ Saved!', isSaved ? 'info' : 'success')
  }, [lastSavedId, toggleFavourite, isSaved, showToast])

  /* ── clear ── */
  const handleClear = () => {
    setSourceText('')
    setTranslatedText('')
    setDetectedLang(null)
    setLastSavedId(null)
    setIsSaved(false)
    setJustTranslated(false)
    textAreaRef.current?.focus()
  }

  const handleKey = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') handleTranslate()
  }

  const hasOutput = !isLoading && translatedText

  return (
    <div className="max-w-5xl mx-auto px-4 pt-10 pb-10">

      {/* ── Hero ─────────────────────────────────────── */}
      <div className="text-center mb-10 animate-fade-up">
        <div className="inline-flex items-center justify-center gap-0.5 mb-3 select-none">
          <span className="text-6xl md:text-7xl font-black tracking-tight text-ink">huh</span>
          <span className="relative text-6xl md:text-7xl font-black" style={{ color: '#7357E8' }}>
            ?
            <span
              className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full"
              style={{ background: '#D9F36A', boxShadow: '0 0 0 3px #FAF8F2' }}
            />
          </span>
        </div>
        <p className="text-base text-gray-400 font-semibold tracking-widest uppercase">
          Say it. Get it. Anywhere.
        </p>
      </div>

      {/* ── Language bar ─────────────────────────────── */}
      <div className="relative z-10 flex items-center justify-center gap-3 mb-5 animate-fade-up delay-100">
        <LanguagePicker
          value={sourceLang}
          onChange={(code) => { setSourceLang(code); setDetectedLang(null) }}
          languages={LANGUAGES}
          accent="source"
        />

        {/* Swap button */}
        <button
          onClick={handleSwap}
          disabled={sourceLang === 'auto' || isLoading}
          title={sourceLang === 'auto' ? 'Select a source language to swap' : 'Swap languages'}
          className="p-2.5 rounded-2xl transition-all duration-200 active:scale-90 disabled:opacity-25 disabled:cursor-not-allowed"
          style={{ background: '#7357E8', color: '#FAF8F2' }}
        >
          <ArrowLeftRight
            size={18}
            className={swapping ? 'animate-swap' : ''}
          />
        </button>

        <LanguagePicker
          value={targetLang}
          onChange={setTargetLang}
          languages={TARGET_LANGUAGES}
          accent="target"
        />

        {/* Detected badge */}
        {detectedLang && (
          <span
            className="text-xs font-bold px-3 py-1.5 rounded-xl animate-pop hidden sm:inline-flex items-center gap-1"
            style={{ background: '#EAE5FF', color: '#7357E8' }}
          >
            ✦ Detected: {detectedLang.toUpperCase()}
          </span>
        )}
      </div>

      {/* ── Main panels ──────────────────────────────── */}
      <div className="grid md:grid-cols-2 gap-4 animate-fade-up delay-150" style={{ isolation: 'isolate' }}>

        {/* Input panel */}
        <div
          className="bg-white rounded-3xl border-2 flex flex-col min-h-64 transition-all duration-200 group"
          style={{ borderColor: sourceText ? '#7357E8' : '#EDE9F8' }}
        >
          {/* Panel header */}
          <div className="flex items-center justify-between px-5 pt-4 pb-2">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
              {sourceLangObj?.label || 'Source'}
            </span>
            {sourceText && (
              <button
                onClick={handleClear}
                className="p-1.5 rounded-lg text-gray-300 hover:text-red-400 hover:bg-red-50 transition-all duration-150"
                title="Clear"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>

          {/* Textarea */}
          <textarea
            ref={textAreaRef}
            value={sourceText}
            onChange={e => e.target.value.length <= MAX_CHARS && setSourceText(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Type something to translate…"
            className="textarea-clean flex-1 px-5 py-2 min-h-40"
            aria-label="Source text"
          />

          {/* Footer */}
          <div className="flex items-center justify-between px-5 pb-4 pt-2 border-t border-gray-50">
            <span className="text-xs text-gray-300 font-medium">
              {sourceText.length > 0
                ? `${sourceText.trim().split(/\s+/).filter(Boolean).length} words`
                : 'Ctrl+Enter to translate'}
            </span>
            <div className="flex items-center gap-2">
              {sourceText.length > MAX_CHARS * 0.6 && (
                <span
                  className="text-xs font-semibold"
                  style={{ color: sourceText.length > MAX_CHARS * 0.9 ? '#EF4444' : '#9CA3AF' }}
                >
                  {sourceText.length}/{MAX_CHARS}
                </span>
              )}
              <CharArc value={sourceText.length} max={MAX_CHARS} />
            </div>
          </div>
        </div>

        {/* Output panel */}
        <div
          className="rounded-3xl flex flex-col min-h-64 relative overflow-hidden"
          style={{ background: '#EAE5FF' }}
        >
          {/* Panel header */}
          <div className="flex items-center justify-between px-5 pt-4 pb-2">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: '#7357E8' }}
            >
              {targetLangObj?.label || 'Translation'}
            </span>
            {/* Detected mobile badge */}
            {detectedLang && (
              <span
                className="text-xs font-bold px-2.5 py-1 rounded-xl sm:hidden animate-pop"
                style={{ background: '#D9F36A', color: '#242323' }}
              >
                ✦ {detectedLang.toUpperCase()}
              </span>
            )}
          </div>

          {/* Body */}
          <div className="flex-1 px-5 py-2 min-h-40 flex items-start">
            {isLoading ? (
              <div className="flex flex-col gap-3 w-full mt-4">
                <div className="h-5 rounded-xl animate-shimmer w-3/4" />
                <div className="h-5 rounded-xl animate-shimmer w-1/2 delay-100" />
                <div className="h-5 rounded-xl animate-shimmer w-5/6 delay-200" />
              </div>
            ) : translatedText ? (
              <p
                className="text-xl font-semibold text-ink leading-relaxed animate-fade-up"
                key={translatedText}
              >
                {translatedText}
              </p>
            ) : (
              <p className="text-purple-DEFAULT/40 font-medium mt-6 text-base select-none" style={{ color: '#B0A4E8' }}>
                Translation appears here…
              </p>
            )}
          </div>

          {/* Footer actions */}
          {hasOutput && (
            <div
              className="flex items-center gap-2 px-5 pb-4 pt-2 flex-wrap animate-fade-in"
              style={{ borderTop: '1px solid rgba(115,87,232,0.1)' }}
            >
              <CopyButton text={translatedText} showToast={showToast} />

              <button
                onClick={handleSave}
                className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl transition-all duration-200"
                style={isSaved
                  ? { background: '#FFE4E6', color: '#E11D48' }
                  : { background: 'rgba(255,255,255,0.7)', color: '#242323' }
                }
              >
                <Heart size={12} fill={isSaved ? 'currentColor' : 'none'} />
                {isSaved ? 'Saved' : 'Save'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Error banner ──────────────────────────────── */}
      {error && (
        <div
          className="mt-4 flex items-start gap-3 p-4 rounded-2xl text-sm font-medium animate-fade-up"
          style={{ background: '#FEF2F2', color: '#B91C1C' }}
        >
          <AlertCircle size={18} className="shrink-0 mt-0.5" />
          <p className="flex-1">{error}</p>
          <button onClick={() => setError(null)} className="text-xs underline opacity-60 shrink-0">Dismiss</button>
        </div>
      )}

      {/* ── Translate button ──────────────────────────── */}
      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={handleTranslate}
          disabled={!sourceText.trim() || isLoading}
          className="btn-primary text-base px-10 py-4 rounded-3xl"
          style={!sourceText.trim() || isLoading ? {} : { animation: 'pulsePurple 2.5s ease-in-out infinite' }}
        >
          {isLoading
            ? <Loader2 size={20} className="animate-spin" />
            : <Sparkles size={20} />}
          {isLoading ? 'Translating…' : 'Translate'}
          {!isLoading && (
            <ArrowRight size={16} className="opacity-60" />
          )}
        </button>
      </div>

      {/* ── Keyboard hint ─────────────────────────────── */}
      <p className="text-center text-xs text-gray-300 font-medium mt-3">
        Press <kbd className="px-1.5 py-0.5 rounded-md text-gray-400 font-mono" style={{ background: 'white', border: '1px solid #E5E7EB' }}>Ctrl</kbd>
        {' '}+{' '}
        <kbd className="px-1.5 py-0.5 rounded-md text-gray-400 font-mono" style={{ background: 'white', border: '1px solid #E5E7EB' }}>↵</kbd>
        {' '}to translate instantly
      </p>
    </div>
  )
}
