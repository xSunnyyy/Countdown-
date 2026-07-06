import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'

const BackIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth={2.2}>
    <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

interface PageHeaderProps {
  title: string
  showBack?: boolean
  action?: ReactNode
}

export function PageHeader({ title, showBack = false, action }: PageHeaderProps) {
  const navigate = useNavigate()

  return (
    <header className="safe-top safe-x sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur-lg dark:border-white/10 dark:bg-[#0b1020]/80">
      <div className="flex h-14 items-center justify-between px-4">
        <div className="flex w-10 items-center">
          {showBack && (
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="-ml-2 flex h-10 w-10 items-center justify-center rounded-full text-slate-600 active:bg-slate-200/70 dark:text-slate-300 dark:active:bg-white/10"
            >
              <BackIcon />
            </button>
          )}
        </div>
        <h1 className="flex-1 truncate text-center text-base font-semibold">{title}</h1>
        <div className="flex w-10 items-center justify-end">{action}</div>
      </div>
    </header>
  )
}
