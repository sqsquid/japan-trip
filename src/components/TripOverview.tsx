import {
  Building2,
  CalendarDays,
  CarFront,
  ChevronRight,
  PlaneTakeoff,
} from 'lucide-react'
import type { TripData, TripUpdater } from '../types/trip'
import { StatusBadge, nextStatus } from './StatusBadge'

interface Props {
  trip: TripData
  updateTrip: (updater: TripUpdater) => void
}

export function TripOverview({ trip, updateTrip }: Props) {
  return (
    <section id="overview" className="mx-auto max-w-6xl scroll-mt-8 px-4 sm:px-6 lg:px-8">
      <div className="-mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {trip.days.map((day, index) => (
          <a
            key={day.id}
            href={`#day-${day.id}`}
            className={`group animate-fade-up rounded-2xl border border-stone-line bg-white/90 p-4 shadow-[0_8px_30px_rgb(44_42_38_/_0.06)] backdrop-blur transition hover:-translate-y-0.5 hover:border-moss-200 hover:shadow-[0_12px_36px_rgb(44_42_38_/_0.1)] stagger-${index + 1}`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="rounded-lg bg-moss-100 px-2 py-1 text-[11px] font-semibold text-moss-700">
                Day {day.id}
              </span>
              <ChevronRight className="h-4 w-4 text-moss-500 opacity-0 transition group-hover:opacity-100" />
            </div>
            <p className="text-xs text-ink-700/70">
              {day.date.slice(5).replace('-', '/')} · {day.weekday}
            </p>
            <h3 className="mt-1 font-serif text-lg font-semibold text-ink-900">
              {day.locationSummary}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-700/80">{day.mainPlan}</p>
          </a>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <article className="rounded-2xl border border-stone-line bg-white/90 p-5 shadow-[0_8px_30px_rgb(44_42_38_/_0.05)]">
          <div className="mb-3 flex items-center gap-2 text-moss-600">
            <Building2 className="h-4 w-4" />
            <h3 className="font-serif text-lg font-semibold text-ink-900">住宿</h3>
          </div>
          <ul className="space-y-3">
            {trip.accommodations.map((acc) => (
              <li key={acc.id} className="rounded-xl bg-cream-50 p-3">
                <div className="mb-1 flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-ink-900">{acc.nameZh}</p>
                  <StatusBadge
                    status={acc.status}
                    onToggle={() =>
                      updateTrip((prev) => ({
                        ...prev,
                        accommodations: prev.accommodations.map((item) =>
                          item.id === acc.id
                            ? { ...item, status: nextStatus(item.status) }
                            : item,
                        ),
                      }))
                    }
                  />
                </div>
                <p className="text-xs text-ink-700/70">{acc.nights}</p>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-stone-line bg-white/90 p-5 shadow-[0_8px_30px_rgb(44_42_38_/_0.05)]">
          <div className="mb-3 flex items-center gap-2 text-moss-600">
            <CarFront className="h-4 w-4" />
            <h3 className="font-serif text-lg font-semibold text-ink-900">交通重點</h3>
          </div>
          <ul className="space-y-3">
            {trip.transport.map((item) => (
              <li key={item.id} className="rounded-xl bg-cream-50 p-3">
                <div className="mb-1 flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-ink-900">{item.title}</p>
                  <StatusBadge
                    status={item.status}
                    onToggle={() =>
                      updateTrip((prev) => ({
                        ...prev,
                        transport: prev.transport.map((row) =>
                          row.id === item.id
                            ? { ...row, status: nextStatus(row.status) }
                            : row,
                        ),
                      }))
                    }
                  />
                </div>
                <p className="text-xs leading-relaxed text-ink-700/75">{item.details}</p>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-2xl border border-stone-line bg-white/90 p-5 shadow-[0_8px_30px_rgb(44_42_38_/_0.05)]">
          <div className="mb-3 flex items-center gap-2 text-moss-600">
            <PlaneTakeoff className="h-4 w-4" />
            <h3 className="font-serif text-lg font-semibold text-ink-900">航班</h3>
          </div>
          <div className="rounded-xl bg-cream-50 p-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-sm font-medium text-ink-900">回程 · 12月12日</p>
              <StatusBadge
                status={trip.flight.status}
                onToggle={() =>
                  updateTrip((prev) => ({
                    ...prev,
                    flight: {
                      ...prev.flight,
                      status: nextStatus(prev.flight.status),
                    },
                  }))
                }
              />
            </div>
            <p className="text-sm text-ink-800">
              {trip.flight.departureTime} ｜ {trip.flight.terminal}
            </p>
            <p className="mt-1 text-xs text-ink-700/75">
              {trip.flight.airport} → {trip.flight.destination}
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-xs text-ink-700/70">
              <CalendarDays className="h-3.5 w-3.5" />
              Roy 抵埗：{trip.flight.arrivalTime}
            </p>
          </div>
        </article>
      </div>
    </section>
  )
}
