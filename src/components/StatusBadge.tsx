import type { ConfirmationStatus } from '../types/trip'

interface Props {
  status: ConfirmationStatus
  className?: string
  /** When set, the badge becomes a toggle button. */
  onToggle?: () => void
}

export function StatusBadge({ status, className = '', onToggle }: Props) {
  const isConfirmed = status === 'confirmed'
  const label = isConfirmed ? '已確認' : '待確認'
  const tone = isConfirmed ? 'bg-ok-bg text-ok ring-ok/20' : 'bg-warn-bg text-warn ring-warn/20'
  const shared = `inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium tracking-wide ${tone} ${className}`

  if (!onToggle) {
    return <span className={shared}>{label}</span>
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        onToggle()
      }}
      aria-pressed={isConfirmed}
      title="撳一下切換確認狀態"
      className={`${shared} shrink-0 ring-1 transition active:scale-[0.98] hover:brightness-[0.97]`}
    >
      <span
        className={`mr-1.5 inline-block h-2 w-2 rounded-full ${
          isConfirmed ? 'bg-ok' : 'bg-warn'
        }`}
      />
      {label}
    </button>
  )
}

export function nextStatus(status: ConfirmationStatus): ConfirmationStatus {
  return status === 'confirmed' ? 'unconfirmed' : 'confirmed'
}
