import { useNavigate } from 'react-router-dom'

interface EmptyStateProps {
  title: string
  description: string
  actionLabel?: string
  onAction?: () => void
}

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  const navigate = useNavigate()

  return (
    <div className="animate-fade-in flex flex-col items-center justify-center px-8 py-20 text-center">
      <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-brand-100 to-brand-200 text-4xl dark:from-brand-900/40 dark:to-brand-800/30">
        ⏳
      </div>
      <h2 className="text-lg font-semibold">{title}</h2>
      <p className="mt-1.5 max-w-xs text-sm text-slate-500 dark:text-slate-400">{description}</p>
      {actionLabel && (
        <button
          type="button"
          onClick={onAction ?? (() => navigate('/add'))}
          className="mt-6 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-600/30 active:scale-95"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
