export const LANGUAGES = [
  { code: 'auto', label: 'Detect', nativeLabel: 'Detect Language', flag: '✦' },
  { code: 'en',   label: 'English',  nativeLabel: 'English',   flag: '🇬🇧' },
  { code: 'hi',   label: 'Hindi',    nativeLabel: 'हिन्दी',       flag: '🇮🇳' },
  { code: 'kn',   label: 'Kannada',  nativeLabel: 'ಕನ್ನಡ',      flag: '🇮🇳' },
  { code: 'ta',   label: 'Tamil',    nativeLabel: 'தமிழ்',       flag: '🇮🇳' },
  { code: 'te',   label: 'Telugu',   nativeLabel: 'తెలుగు',      flag: '🇮🇳' },
  { code: 'es',   label: 'Spanish',  nativeLabel: 'Español',   flag: '🇪🇸' },
]

export const TARGET_LANGUAGES = LANGUAGES.filter(l => l.code !== 'auto')

export const MAX_CHARS = 1000

// Language accent colours — used in cards
export const LANG_COLORS = {
  en: { bg: '#E8F4FD', dot: '#3B82F6' },
  hi: { bg: '#FEF3C7', dot: '#F59E0B' },
  kn: { bg: '#F0FDF4', dot: '#22C55E' },
  ta: { bg: '#FDF2F8', dot: '#D946EF' },
  te: { bg: '#FFF7ED', dot: '#F97316' },
  es: { bg: '#FEF9EC', dot: '#EAB308' },
  auto: { bg: '#EAE5FF', dot: '#7357E8' },
}
