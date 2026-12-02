import { Lock, Plane } from 'lucide-react'
import { useMemo, useState, type FormEvent, type ReactNode } from 'react'

const AUTH_KEY = 'japan-trip-access-v1'
/** SHA-256 of the access password (not the plaintext). */
const PASSWORD_HASH =
  '5736fba8d0157f8e6ddf07c505c799b4d8301ba0f5b1f22245eeaac48cd0c78e'

async function sha256(value: string) {
  const data = new TextEncoder().encode(value)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

interface Props {
  children: ReactNode
  expectedHash: string
}

export function PasswordGate({ children, expectedHash }: Props) {
  const initiallyUnlocked = useMemo(() => {
    try {
      return sessionStorage.getItem(AUTH_KEY) === expectedHash
    } catch {
      return false
    }
  }, [expectedHash])

  const [unlocked, setUnlocked] = useState(initiallyUnlocked)
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setSubmitting(true)
    setError(null)
    try {
      const hash = await sha256(password.trim())
      if (hash !== expectedHash) {
        setError('密碼不正確，請再試一次。')
        return
      }
      sessionStorage.setItem(AUTH_KEY, hash)
      setUnlocked(true)
    } catch {
      setError('無法驗證密碼，請稍後再試。')
    } finally {
      setSubmitting(false)
    }
  }

  if (unlocked) return <>{children}</>

  return (
    <div className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-stone-line bg-white/95 shadow-[0_16px_48px_rgb(44_42_38_/_0.1)]">
        <div className="bg-gradient-to-br from-moss-600 to-moss-500 px-6 py-8 text-white">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs tracking-wide">
            <Plane className="h-3.5 w-3.5" />
            Private trip board
          </p>
          <h1 className="font-serif text-3xl font-semibold">日本之旅</h1>
          <p className="mt-2 text-sm text-white/80">Gunma & Tokyo · 9–12 Dec 2026</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-4 px-6 py-6">
          <div className="flex items-start gap-3 rounded-xl bg-cream-50 px-3 py-3 text-sm text-ink-700/80">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-moss-500" />
            <p>呢個行程板設有密碼保護。輸入密碼後，先可以睇完整內容。</p>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-moss-600">
              密碼
            </span>
            <input
              type="password"
              autoFocus
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-stone-line bg-cream-50 px-3 py-2.5 text-sm text-ink-800 outline-none ring-moss-500/30 focus:ring-2"
              placeholder="輸入存取密碼"
            />
          </label>
          {error ? <p className="text-sm text-warn">{error}</p> : null}
          <button
            type="submit"
            disabled={submitting || !password.trim()}
            className="w-full rounded-xl bg-moss-500 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-moss-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? '驗證中…' : '進入行程'}
          </button>
        </form>
      </div>
    </div>
  )
}

export const ACCESS_PASSWORD_HASH = PASSWORD_HASH
