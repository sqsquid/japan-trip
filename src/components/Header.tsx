import { MapPinned, Plane } from 'lucide-react'
import type { TripData } from '../types/trip'

interface Props {
  trip: TripData
  saving: boolean
}

const navItems = [
  { href: '#overview', label: '概覽' },
  { href: '#itinerary', label: '行程' },
  { href: '#map', label: '地圖' },
  { href: '#food', label: '美食' },
  { href: '#souvenirs', label: '手信' },
  { href: '#shopping', label: '原宿' },
  { href: '#info', label: '資訊' },
  { href: '#checklist', label: '清單' },
]

export function Header({ trip, saving }: Props) {
  return (
    <header className="relative isolate overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={trip.heroImage}
          alt="日本旅行封面"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/55 via-ink-900/45 to-cream-50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_transparent_20%,_rgb(250_248_244_/_0.35)_100%)]" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col px-4 pb-16 pt-5 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/10 px-3 py-2 backdrop-blur-md">
          <div className="flex items-center gap-2 text-white">
            <MapPinned className="h-4 w-4" />
            <span className="text-xs font-medium tracking-wide sm:text-sm">Trip Board</span>
          </div>
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-2.5 py-1.5 text-xs text-white/85 transition hover:bg-white/15 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="text-[11px] text-white/80">
            {saving ? '儲存中…' : '已自動儲存'}
          </div>
        </nav>

        <div className="mt-16 max-w-3xl animate-fade-up text-white sm:mt-20">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs tracking-wide backdrop-blur">
            <Plane className="h-3.5 w-3.5" />
            {trip.dateRange}
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            {trip.title}
          </h1>
          <p className="mt-3 text-base text-white/85 sm:text-lg">{trip.titleEn}</p>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
            群馬溫泉、榛名山朝聖、陶藝體驗，再到原宿逛街——四日行程一站式管理。
          </p>
        </div>
      </div>
    </header>
  )
}
