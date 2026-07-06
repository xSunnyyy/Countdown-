import { useMemo, useState } from 'react'
import { useCountdowns } from '../context/CountdownsContext'
import { useNow } from '../context/NowContext'
import { CountdownCard } from '../components/CountdownCard'
import { EmptyState } from '../components/EmptyState'
import { CATEGORIES } from '../types/countdown'
import { PageHeader } from '../components/PageHeader'

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth={2.2}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.4-3.4" strokeLinecap="round" />
  </svg>
)

export function HomeScreen() {
  const { countdowns, togglePinned } = useCountdowns()
  const now = useNow()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string>('All')

  const filtered = useMemo(() => {
    return countdowns.filter((c) => {
      const matchesQuery =
        !query.trim() ||
        c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.description.toLowerCase().includes(query.toLowerCase())
      const matchesCategory = category === 'All' || c.category === category
      return matchesQuery && matchesCategory
    })
  }, [countdowns, query, category])

  const upcoming = filtered
    .filter((c) => new Date(c.targetDate).getTime() - now > 0)
    .sort((a, b) => new Date(a.targetDate).getTime() - new Date(b.targetDate).getTime())

  const past = filtered
    .filter((c) => new Date(c.targetDate).getTime() - now <= 0)
    .sort((a, b) => new Date(b.targetDate).getTime() - new Date(a.targetDate).getTime())

  const pinned = upcoming.filter((c) => c.pinned)
  const [featured, ...rest] = upcoming
  const restNonFeatured = rest.filter((c) => !pinned.includes(c) || c.id === featured?.id)

  if (countdowns.length === 0) {
    return (
      <div>
        <PageHeader title="Countdowns" />
        <EmptyState
          title="No countdowns yet"
          description="Create your first countdown to start tracking the moments that matter."
          actionLabel="Create a countdown"
        />
      </div>
    )
  }

  return (
    <div>
      <PageHeader title="Countdowns" />

      <div className="safe-x space-y-4 px-4 pt-4">
        <div className="flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 shadow-sm ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10">
          <SearchIcon />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search countdowns"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-brand-600 text-white'
                  : 'bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-white/5 dark:text-slate-300 dark:ring-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <EmptyState
            title="No matches"
            description="Try a different search term or category filter."
          />
        ) : (
          <div className="space-y-6 pb-4">
            {featured && (
              <section>
                <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Up next
                </h2>
                <CountdownCard countdown={featured} featured onTogglePin={togglePinned} />
              </section>
            )}

            {restNonFeatured.length > 0 && (
              <section>
                <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Upcoming
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {restNonFeatured.map((c) => (
                    <CountdownCard key={c.id} countdown={c} onTogglePin={togglePinned} />
                  ))}
                </div>
              </section>
            )}

            {past.length > 0 && (
              <section>
                <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Completed
                </h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 opacity-70">
                  {past.map((c) => (
                    <CountdownCard key={c.id} countdown={c} onTogglePin={togglePinned} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
