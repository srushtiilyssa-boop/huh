// No audio. No mic. Text only.
export function useSpeech() {
  return {
    isSupported: false,
    isTTSSupported: false,
    isListening: false,
    isSpeaking: false,
    transcript: '',
    error: null,
    startListening: () => {},
    stopListening: () => {},
    speak: () => {},
    stopSpeaking: () => {},
    clearError: () => {},
  }
}
