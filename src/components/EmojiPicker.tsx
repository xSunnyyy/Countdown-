const EMOJIS = [
  '🎉', '🎂', '🎁', '💍', '💒', '🎓', '✈️', '🏖️', '🗓️', '⏰',
  '🎄', '🎃', '🎆', '❤️', '👶', '🏡', '💼', '💰', '🚀', '🏆',
  '🎯', '📅', '🌟', '🎶', '🏋️', '📚', '🧳', '🐾', '🎮', '🍾',
]

interface EmojiPickerProps {
  value: string
  onChange: (emoji: string) => void
}

export function EmojiPicker({ value, onChange }: EmojiPickerProps) {
  return (
    <div className="grid grid-cols-6 gap-2">
      {EMOJIS.map((emoji) => (
        <button
          key={emoji}
          type="button"
          onClick={() => onChange(emoji)}
          className={`flex h-11 items-center justify-center rounded-xl text-xl ring-2 transition-transform active:scale-90 ${
            value === emoji
              ? 'bg-brand-100 ring-brand-500 dark:bg-brand-900/40'
              : 'bg-slate-100 ring-transparent dark:bg-white/5'
          }`}
        >
          {emoji}
        </button>
      ))}
    </div>
  )
}
