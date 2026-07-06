import { NavLink, useNavigate } from 'react-router-dom'

const HomeIcon = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth={active ? 2.4 : 2}>
    <path d="M3 11.5 12 4l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M5.5 10v9a1 1 0 0 0 1 1H10v-5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V20h3.5a1 1 0 0 0 1-1v-9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const SettingsIcon = ({ active }: { active: boolean }) => (
  <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth={active ? 2.4 : 2}>
    <circle cx="12" cy="12" r="3.2" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M19.4 13a7.6 7.6 0 0 0 0-2l2-1.5-2-3.4-2.3.8a7.7 7.7 0 0 0-1.7-1L15 3.5h-6l-.4 2.4a7.7 7.7 0 0 0-1.7 1l-2.3-.8-2 3.4L4.6 11a7.6 7.6 0 0 0 0 2l-2 1.5 2 3.4 2.3-.8a7.7 7.7 0 0 0 1.7 1l.4 2.4h6l.4-2.4a7.7 7.7 0 0 0 1.7-1l2.3.8 2-3.4-2-1.5Z"
    />
  </svg>
)

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth={2.4}>
    <path d="M12 5v14M5 12h14" strokeLinecap="round" />
  </svg>
)

export function Navigation() {
  const navigate = useNavigate()

  return (
    <nav className="safe-bottom safe-x fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/70 bg-white/85 backdrop-blur-lg dark:border-white/10 dark:bg-[#0b1020]/85">
      <div className="mx-auto flex max-w-md items-center justify-between px-8 py-2">
        <NavLink
          to="/"
          end
          className="flex flex-col items-center gap-0.5 px-4 py-1 text-xs font-medium"
        >
          {({ isActive }) => (
            <span className={isActive ? 'text-brand-600 dark:text-brand-300' : 'text-slate-400 dark:text-slate-500'}>
              <HomeIcon active={isActive} />
              <span className="mt-0.5 block">Home</span>
            </span>
          )}
        </NavLink>

        <button
          type="button"
          onClick={() => navigate('/add')}
          aria-label="Add countdown"
          className="-mt-8 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-600/40 transition-transform active:scale-90"
        >
          <PlusIcon />
        </button>

        <NavLink
          to="/settings"
          className="flex flex-col items-center gap-0.5 px-4 py-1 text-xs font-medium"
        >
          {({ isActive }) => (
            <span className={isActive ? 'text-brand-600 dark:text-brand-300' : 'text-slate-400 dark:text-slate-500'}>
              <SettingsIcon active={isActive} />
              <span className="mt-0.5 block">Settings</span>
            </span>
          )}
        </NavLink>
      </div>
    </nav>
  )
}
