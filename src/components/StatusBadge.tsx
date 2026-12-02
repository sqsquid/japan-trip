import type { ConfirmationStatus } from '../types/trip'

interface Props {
  status: ConfirmationStatus
  className?: string
}

export function StatusBadge({ status, className = '' }: Props) {
  const isConfirmed = status === 'confirmed'
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium tracking-wide ${
        isConfirmed
          ? 'bg-ok-bg text-ok'
          : 'bg-warn-bg text-warn'
      } ${className}`}
    >
      {isConfirmed ? '已確認' : '待確認'}
    </span>
  )
}
