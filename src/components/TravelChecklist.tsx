import { Check, RotateCcw } from 'lucide-react'
import type { TripData, TripUpdater } from '../types/trip'
import { EditableText } from './EditableText'
import { SectionHeading } from './SectionHeading'
import { StatusBadge } from './StatusBadge'

interface Props {
  trip: TripData
  updateTrip: (updater: TripUpdater) => void
  onReset: () => void
}

export function TravelChecklist({ trip, updateTrip, onReset }: Props) {
  const categories = [...new Set(trip.checklist.map((item) => item.category))]
  const doneCount = trip.checklist.filter((item) => trip.checklistDone[item.id]).length

  const toggle = (id: string) => {
    updateTrip((prev) => ({
      ...prev,
      checklistDone: {
        ...prev.checklistDone,
        [id]: !prev.checklistDone[id],
      },
    }))
  }

  return (
    <section
      id="checklist"
      className="mx-auto mt-14 max-w-6xl scroll-mt-24 px-4 pb-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Checklist & Notes"
        title="旅行清單同筆記"
        description={`出發前檢查清單。已完成 ${doneCount}/${trip.checklist.length} 項。`}
      />

      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <div className="space-y-4">
          {categories.map((category) => (
            <article
              key={category}
              className="rounded-2xl border border-stone-line bg-white p-4 shadow-[0_8px_30px_rgb(44_42_38_/_0.04)]"
            >
              <h3 className="mb-3 font-serif text-lg font-semibold text-ink-900">{category}</h3>
              <ul className="space-y-2">
                {trip.checklist
                  .filter((item) => item.category === category)
                  .map((item) => {
                    const done = Boolean(trip.checklistDone[item.id])
                    return (
                      <li key={item.id}>
                        <label className="flex cursor-pointer items-start gap-3 rounded-xl px-2 py-2 transition hover:bg-cream-50">
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                              done
                                ? 'border-moss-500 bg-moss-500 text-white'
                                : 'border-stone-line bg-white'
                            }`}
                          >
                            {done ? <Check className="h-3.5 w-3.5" /> : null}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span
                              className={`block text-sm ${done ? 'text-ink-700/50 line-through' : 'text-ink-900'}`}
                            >
                              {item.label}
                            </span>
                            <StatusBadge status={item.status} className="mt-1" />
                          </span>
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={done}
                            onChange={() => toggle(item.id)}
                          />
                        </label>
                      </li>
                    )
                  })}
              </ul>
            </article>
          ))}
        </div>

        <div className="space-y-4">
          <article className="rounded-2xl border border-stone-line bg-white p-5 shadow-[0_8px_30px_rgb(44_42_38_/_0.04)]">
            <h3 className="mb-3 font-serif text-lg font-semibold text-ink-900">整體旅行筆記</h3>
            <EditableText
              value={trip.generalNotes}
              multiline
              onSave={(generalNotes) => updateTrip((prev) => ({ ...prev, generalNotes }))}
              placeholder="寫低想補充嘅事項…"
            />
          </article>

          <article className="rounded-2xl border border-stone-line bg-cream-50 p-5">
            <h3 className="font-serif text-lg font-semibold text-ink-900">資料重設</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-700/75">
              如果想清除本機編輯內容，可以重設返最初行程資料。此操作只影響呢部裝置嘅
              localStorage。
            </p>
            <button
              type="button"
              onClick={onReset}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-stone-line bg-white px-3 py-2 text-sm font-medium text-ink-800 transition hover:bg-white/80"
            >
              <RotateCcw className="h-4 w-4" />
              重設所有本機資料
            </button>
          </article>
        </div>
      </div>
    </section>
  )
}
