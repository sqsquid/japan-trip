import { Check, ImagePlus, X } from 'lucide-react'
import { useRef, useState, type ChangeEvent, type MouseEvent } from 'react'

interface Props {
  imageUrl: string
  onSave: (url: string) => void
  className?: string
}

export function ImageEditor({ imageUrl, onSave, className = '' }: Props) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState(imageUrl)
  const [error, setError] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const openEditor = (event: MouseEvent) => {
    event.preventDefault()
    event.stopPropagation()
    setDraft(imageUrl)
    setError(null)
    setOpen(true)
  }

  const close = (event?: MouseEvent) => {
    event?.preventDefault()
    event?.stopPropagation()
    setOpen(false)
    setError(null)
  }

  const saveUrl = (event?: MouseEvent) => {
    event?.preventDefault()
    event?.stopPropagation()
    const next = draft.trim()
    if (!next) {
      setError('請輸入圖片網址。')
      return
    }
    onSave(next)
    setOpen(false)
  }

  const onPickFile = (event: ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation()
    const file = event.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('請選擇圖片檔案。')
      return
    }
    // Keep localStorage usable — reject very large uploads.
    if (file.size > 1.5 * 1024 * 1024) {
      setError('圖片太大（上限約 1.5MB），請壓縮後再試，或改用圖片網址。')
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const result = String(reader.result || '')
      if (!result) {
        setError('無法讀取圖片。')
        return
      }
      setDraft(result)
      onSave(result)
      setOpen(false)
      setError(null)
    }
    reader.onerror = () => setError('讀取圖片失敗。')
    reader.readAsDataURL(file)
    event.target.value = ''
  }

  return (
    <div className={className} onClick={(e) => e.stopPropagation()}>
      <button
        type="button"
        onClick={openEditor}
        className="inline-flex items-center gap-1 rounded-xl border border-white/40 bg-ink-900/55 px-2.5 py-1.5 text-[11px] font-medium text-white backdrop-blur transition hover:bg-ink-900/70"
        aria-label="更換圖片"
      >
        <ImagePlus className="h-3.5 w-3.5" />
        換圖
      </button>

      {open ? (
        <div className="absolute inset-x-3 top-12 z-20 rounded-xl border border-stone-line bg-white p-3 shadow-[0_12px_32px_rgb(44_42_38_/_0.18)]">
          <p className="mb-2 text-xs font-medium text-moss-600">更換圖片</p>
          <input
            value={draft.startsWith('data:') ? '' : draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="貼上圖片網址（https://…）"
            className="w-full rounded-lg border border-stone-line bg-cream-50 px-2.5 py-2 text-xs text-ink-800 outline-none ring-moss-500/30 focus:ring-2"
          />
          {draft.startsWith('data:') ? (
            <p className="mt-1 text-[11px] text-ink-700/60">目前使用本機上傳圖片。</p>
          ) : null}
          {error ? <p className="mt-1 text-[11px] text-warn">{error}</p> : null}
          <div className="mt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={saveUrl}
              className="inline-flex items-center gap-1 rounded-lg bg-moss-500 px-2.5 py-1.5 text-[11px] font-medium text-white"
            >
              <Check className="h-3 w-3" />
              儲存網址
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-line bg-cream-50 px-2.5 py-1.5 text-[11px] font-medium text-ink-800"
            >
              <ImagePlus className="h-3 w-3" />
              上載相片
            </button>
            <button
              type="button"
              onClick={close}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] text-ink-700/70"
            >
              <X className="h-3 w-3" />
              取消
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={onPickFile}
          />
        </div>
      ) : null}
    </div>
  )
}
