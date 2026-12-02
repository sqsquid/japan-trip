import { Check, Pencil, X } from 'lucide-react'
import { useState } from 'react'

interface Props {
  value: string
  onSave: (value: string) => void
  multiline?: boolean
  className?: string
  inputClassName?: string
  placeholder?: string
  label?: string
}

export function EditableText({
  value,
  onSave,
  multiline = false,
  className = '',
  inputClassName = '',
  placeholder = '輸入內容…',
  label,
}: Props) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)

  const startEdit = () => {
    setDraft(value)
    setEditing(true)
  }

  const cancel = () => {
    setDraft(value)
    setEditing(false)
  }

  const save = () => {
    onSave(draft.trim())
    setEditing(false)
  }

  if (!editing) {
    return (
      <div className={`group flex items-start gap-2 ${className}`}>
        <div className="min-w-0 flex-1">
          {label ? (
            <p className="mb-1 text-[11px] font-medium uppercase tracking-wider text-moss-500">
              {label}
            </p>
          ) : null}
          <p className={`whitespace-pre-wrap text-sm leading-relaxed text-ink-800 ${!value ? 'text-ink-700/50 italic' : ''}`}>
            {value || placeholder}
          </p>
        </div>
        <button
          type="button"
          onClick={startEdit}
          className="mt-0.5 rounded-lg p-1.5 text-moss-500 opacity-70 transition hover:bg-moss-100 hover:opacity-100 group-hover:opacity-100"
          aria-label="編輯"
        >
          <Pencil className="h-3.5 w-3.5" />
        </button>
      </div>
    )
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {label ? (
        <p className="text-[11px] font-medium uppercase tracking-wider text-moss-500">{label}</p>
      ) : null}
      {multiline ? (
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          rows={4}
          className={`w-full rounded-xl border border-stone-line bg-cream-50 px-3 py-2 text-sm text-ink-800 outline-none ring-moss-500/30 focus:ring-2 ${inputClassName}`}
          placeholder={placeholder}
        />
      ) : (
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className={`w-full rounded-xl border border-stone-line bg-cream-50 px-3 py-2 text-sm text-ink-800 outline-none ring-moss-500/30 focus:ring-2 ${inputClassName}`}
          placeholder={placeholder}
        />
      )}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={save}
          className="inline-flex items-center gap-1 rounded-lg bg-moss-500 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-moss-600"
        >
          <Check className="h-3.5 w-3.5" />
          儲存
        </button>
        <button
          type="button"
          onClick={cancel}
          className="inline-flex items-center gap-1 rounded-lg border border-stone-line bg-white px-3 py-1.5 text-xs font-medium text-ink-700 transition hover:bg-cream-100"
        >
          <X className="h-3.5 w-3.5" />
          取消
        </button>
      </div>
    </div>
  )
}
