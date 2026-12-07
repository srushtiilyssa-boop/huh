/**
 * MyMemory Translation API — free, no API key required.
 * Docs: https://mymemory.translated.net/doc/spec.php
 *
 * Rate limit: 10,000 words/day for anonymous use.
 * For 'auto-detect', we pass 'autodetect' as the source language.
 */

const BASE_URL = 'https://api.mymemory.translated.net/get'

/**
 * Translates text using the MyMemory API.
 * @param {string} text - The text to translate.
 * @param {string} sourceLangCode - e.g. 'en', 'hi', 'auto'
 * @param {string} targetLangCode - e.g. 'hi', 'kn'
 * @returns {Promise<{ translated: string, detectedLang: string|null }>}
 */
export async function translateText(text, sourceLangCode, targetLangCode) {
  if (!text.trim()) throw new Error('No text to translate.')

  const src = sourceLangCode === 'auto' ? 'autodetect' : sourceLangCode
  const langpair = `${src}|${targetLangCode}`

  const url = new URL(BASE_URL)
  url.searchParams.set('q', text)
  url.searchParams.set('langpair', langpair)

  const response = await fetch(url.toString())

  if (!response.ok) {
    throw new Error(`Translation service error: ${response.status}`)
  }

  const data = await response.json()

  if (data.responseStatus !== 200) {
    throw new Error(data.responseDetails || 'Translation failed.')
  }

  const translated = data.responseData.translatedText

  // MyMemory returns AUTODETECT info in matches
  let detectedLang = null
  if (sourceLangCode === 'auto' && data.matches?.length > 0) {
    detectedLang = data.matches[0]?.['from'] || null
  }

  return { translated, detectedLang }
}
