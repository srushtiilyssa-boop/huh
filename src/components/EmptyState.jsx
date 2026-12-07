export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-up">
      <div
        className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5 shadow-sm"
        style={{ background: '#EAE5FF' }}
      >
        <Icon size={34} style={{ color: '#7357E8' }} />
      </div>
      <h3 className="text-xl font-bold text-ink mb-2">{title}</h3>
      <p className="text-gray-400 font-medium max-w-xs mb-7 leading-relaxed text-sm">
        {description}
      </p>
      {action}
    </div>
  )
}
