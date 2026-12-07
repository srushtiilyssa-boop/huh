import { useEffect, useState } from 'react'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'

const CONFIG = {
  success: { Icon: CheckCircle, bg: '#D9F36A',  color: '#242323' },
  error:   { Icon: AlertCircle, bg: '#FEE2E2',  color: '#B91C1C' },
  info:    { Icon: Info,        bg: '#EAE5FF',  color: '#7357E8' },
}

export default function Toast({ toast, onClose }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true))
    return () => cancelAnimationFrame(t)
  }, [])

  const { Icon, bg, color } = CONFIG[toast.type] || CONFIG.success

  return (
    <div
      className="fixed bottom-28 md:bottom-8 left-1/2 z-50 transition-all duration-300"
      style={{
        transform: visible
          ? 'translateX(-50%) translateY(0) scale(1)'
          : 'translateX(-50%) translateY(12px) scale(0.95)',
        opacity: visible ? 1 : 0,
      }}
    >
      <div
        className="flex items-center gap-3 px-5 py-3.5 rounded-2xl text-sm font-semibold"
        style={{
          background: bg,
          color,
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
        }}
      >
        <Icon size={16} />
        <span>{toast.message}</span>
        <button
          onClick={onClose}
          className="ml-2 opacity-50 hover:opacity-100 transition-opacity"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  )
}
