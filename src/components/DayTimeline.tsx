import type { TripData } from '../types/trip'

interface Props {
  trip: TripData
}

export function DayTimeline({ trip }: Props) {
  return (
    <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-stone-line bg-white/80 p-5 shadow-[0_8px_30px_rgb(44_42_38_/_0.04)] md:p-6">
        <h2 className="font-serif text-xl font-semibold text-ink-900 md:text-2xl">行程時間軸</h2>
        <p className="mt-1 text-sm text-ink-700/75">四日旅程進度一覽，點擊可跳去當日詳情。</p>

        <div className="relative mt-8">
          <div className="absolute left-3 right-3 top-[18px] hidden h-px bg-stone-line md:block" />
          <ol className="grid gap-4 md:grid-cols-4">
            {trip.days.map((day, index) => (
              <li key={day.id} className="relative">
                <a href={`#day-${day.id}`} className="block rounded-xl p-2 transition hover:bg-cream-50">
                  <div className="mb-3 flex items-center gap-3 md:flex-col md:items-start md:gap-2">
                    <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border-2 border-moss-500 bg-white text-sm font-semibold text-moss-700 shadow-sm">
                      {day.id}
                    </span>
                    <div>
                      <p className="text-xs text-ink-700/65">
                        {day.date.slice(8)} Dec · {day.weekday}
                      </p>
                      <p className="font-medium text-ink-900">{day.locationSummary}</p>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-ink-700/75 md:pl-0">
                    {day.mainPlan}
                  </p>
                  {index < trip.days.length - 1 ? (
                    <div className="mt-3 h-px bg-stone-line md:hidden" />
                  ) : null}
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
