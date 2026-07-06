import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { EmojiPicker } from '../components/EmojiPicker'
import { BackgroundPicker } from '../components/BackgroundPicker'
import { useCountdowns } from '../context/CountdownsContext'
import { useSettings } from '../context/SettingsContext'
import { CATEGORIES, DEFAULT_BACKGROUND, type BackgroundConfig, type CountdownCategory } from '../types/countdown'
import { combineDateTime, toDateInputValue, toTimeInputValue } from '../lib/dateInput'

interface CountdownFormScreenProps {
  mode: 'add' | 'edit'
}

export function CountdownFormScreen({ mode }: CountdownFormScreenProps) {
  const navigate = useNavigate()
  const { id } = useParams()
  const { getCountdown, addCountdown, updateCountdown, deleteCountdown, setBackgroundForAll } = useCountdowns()
  const { settings, updateSettings } = useSettings()

  const existing = mode === 'edit' && id ? getCountdown(id) : undefined

  const now = useMemo(() => new Date(), [])
  const [title, setTitle] = useState(existing?.title ?? '')
  const [description, setDescription] = useState(existing?.description ?? '')
  const [emoji, setEmoji] = useState(existing?.emoji ?? '🎉')
  const [category, setCategory] = useState<CountdownCategory>(existing?.category ?? 'Event')
  const [dateStr, setDateStr] = useState(
    existing ? toDateInputValue(new Date(existing.targetDate)) : toDateInputValue(now),
  )
  const [timeStr, setTimeStr] = useState(
    existing ? toTimeInputValue(new Date(existing.targetDate)) : toTimeInputValue(now),
  )
  const [background, setBackground] = useState<BackgroundConfig>(
    existing?.background ?? settings.defaultBackground ?? DEFAULT_BACKGROUND,
  )
  const [saveAsDefault, setSaveAsDefault] = useState(settings.useSameBackgroundForAll)
  const [errors, setErrors] = useState<{ title?: string; date?: string }>({})

  useEffect(() => {
    if (mode === 'edit' && id && !existing) {
      navigate('/', { replace: true })
    }
  }, [mode, id, existing, navigate])

  function validate(): boolean {
    const next: { title?: string; date?: string } = {}
    if (!title.trim()) next.title = 'Give your countdown a title.'
    if (!dateStr) next.date = 'Choose a target date.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return

    const targetDate = combineDateTime(dateStr, timeStr)
    const input = {
      title: title.trim(),
      description: description.trim(),
      emoji,
      category,
      targetDate,
      pinned: existing?.pinned ?? false,
      background,
    }

    let newId: string
    if (mode === 'edit' && existing) {
      updateCountdown(existing.id, input)
      newId = existing.id
    } else {
      newId = addCountdown(input).id
    }

    if (saveAsDefault) {
      updateSettings({ defaultBackground: background, useSameBackgroundForAll: true })
      setBackgroundForAll(background, newId)
    }

    navigate(`/countdown/${newId}`, { replace: true })
  }

  function handleDelete() {
    if (!existing) return
    if (window.confirm(`Delete "${existing.title}"? This can't be undone.`)) {
      deleteCountdown(existing.id)
      navigate('/', { replace: true })
    }
  }

  return (
    <div>
      <PageHeader
        title={mode === 'add' ? 'New Countdown' : 'Edit Countdown'}
        showBack
        action={
          mode === 'edit' ? (
            <button
              type="button"
              onClick={handleDelete}
              aria-label="Delete countdown"
              className="flex h-9 w-9 items-center justify-center rounded-full text-red-500 active:bg-red-50 dark:active:bg-red-500/10"
            >
              <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-8 0 1 13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1l1-13" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ) : undefined
        }
      />

      <form onSubmit={handleSubmit} className="safe-x animate-fade-in space-y-6 px-4 py-5">
        <section className="space-y-3">
          <div>
            <label htmlFor="title" className="mb-1 block text-sm font-medium text-slate-600 dark:text-slate-300">
              Title
            </label>
            <input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Sarah's Wedding"
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 dark:bg-white/5 dark:text-white ${
                errors.title ? 'border-red-400' : 'border-slate-200 dark:border-white/10'
              }`}
            />
            {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
          </div>

          <div>
            <label htmlFor="description" className="mb-1 block text-sm font-medium text-slate-600 dark:text-slate-300">
              Notes <span className="font-normal text-slate-400">(optional)</span>
            </label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add details or a reminder note"
              rows={3}
              className="w-full resize-none rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="date" className="mb-1 block text-sm font-medium text-slate-600 dark:text-slate-300">
                Date
              </label>
              <input
                id="date"
                type="date"
                value={dateStr}
                onChange={(e) => setDateStr(e.target.value)}
                className={`w-full rounded-xl border px-3 py-2.5 text-sm outline-none focus:border-brand-500 dark:bg-white/5 dark:text-white ${
                  errors.date ? 'border-red-400' : 'border-slate-200 dark:border-white/10'
                }`}
              />
              {errors.date && <p className="mt-1 text-xs text-red-500">{errors.date}</p>}
            </div>
            <div>
              <label htmlFor="time" className="mb-1 block text-sm font-medium text-slate-600 dark:text-slate-300">
                Time
              </label>
              <input
                id="time"
                type="time"
                value={timeStr}
                onChange={(e) => setTimeStr(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/10 dark:bg-white/5 dark:text-white"
              />
            </div>
          </div>
        </section>

        <section>
          <h2 className="mb-2 text-sm font-medium text-slate-600 dark:text-slate-300">Category</h2>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium ${
                  category === cat
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-100 text-slate-600 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-2 text-sm font-medium text-slate-600 dark:text-slate-300">Icon</h2>
          <EmojiPicker value={emoji} onChange={setEmoji} />
        </section>

        <section>
          <h2 className="mb-2 text-sm font-medium text-slate-600 dark:text-slate-300">Background</h2>
          <BackgroundPicker value={background} onChange={setBackground} previewTitle={title} previewEmoji={emoji} />
          <label className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <input
              type="checkbox"
              checked={saveAsDefault}
              onChange={(e) => setSaveAsDefault(e.target.checked)}
              className="h-4 w-4 rounded accent-brand-600"
            />
            Use this background for all countdowns
          </label>
        </section>

        <button
          type="submit"
          className="w-full rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/30 active:scale-[0.98]"
        >
          {mode === 'add' ? 'Create Countdown' : 'Save Changes'}
        </button>
      </form>
    </div>
  )
}
