import {
  ChevronDown,
  GripVertical,
  Plus,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'
import type {
  Activity,
  DayPlan,
  TimeOfDay,
  TripData,
  TripUpdater,
} from '../types/trip'
import { EditableText } from './EditableText'
import { StatusBadge } from './StatusBadge'

interface Props {
  day: DayPlan
  updateTrip: (updater: TripUpdater) => void
  defaultOpen?: boolean
}

const TIME_ORDER: TimeOfDay[] = ['morning', 'noon', 'afternoon', 'evening']

function createId() {
  return `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

export function DayCard({ day, updateTrip, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen)

  const updateDay = (mutator: (d: DayPlan) => DayPlan) => {
    updateTrip((prev: TripData) => ({
      ...prev,
      days: prev.days.map((d) => (d.id === day.id ? mutator(d) : d)),
    }))
  }

  const updateActivity = (
    timeOfDay: TimeOfDay,
    activityId: string,
    patch: Partial<Activity>,
  ) => {
    updateDay((d) => ({
      ...d,
      sections: d.sections.map((section) =>
        section.timeOfDay !== timeOfDay
          ? section
          : {
              ...section,
              activities: section.activities.map((a) =>
                a.id === activityId ? { ...a, ...patch } : a,
              ),
            },
      ),
    }))
  }

  const addActivity = (timeOfDay: TimeOfDay) => {
    const activity: Activity = {
      id: createId(),
      title: '新活動',
      description: '',
      notes: '',
      status: 'unconfirmed',
    }
    updateDay((d) => ({
      ...d,
      sections: d.sections.map((section) =>
        section.timeOfDay !== timeOfDay
          ? section
          : { ...section, activities: [...section.activities, activity] },
      ),
    }))
  }

  const deleteActivity = (timeOfDay: TimeOfDay, activityId: string) => {
    updateDay((d) => ({
      ...d,
      sections: d.sections.map((section) =>
        section.timeOfDay !== timeOfDay
          ? section
          : {
              ...section,
              activities: section.activities.filter((a) => a.id !== activityId),
            },
      ),
    }))
  }

  const moveActivity = (
    timeOfDay: TimeOfDay,
    activityId: string,
    direction: -1 | 1,
  ) => {
    updateDay((d) => ({
      ...d,
      sections: d.sections.map((section) => {
        if (section.timeOfDay !== timeOfDay) return section
        const index = section.activities.findIndex((a) => a.id === activityId)
        const target = index + direction
        if (index < 0 || target < 0 || target >= section.activities.length) {
          return section
        }
        const next = [...section.activities]
        const [item] = next.splice(index, 1)
        next.splice(target, 0, item)
        return { ...section, activities: next }
      }),
    }))
  }

  const sortedSections = [...day.sections].sort(
    (a, b) => TIME_ORDER.indexOf(a.timeOfDay) - TIME_ORDER.indexOf(b.timeOfDay),
  )

  return (
    <article
      id={`day-${day.id}`}
      className="scroll-mt-24 overflow-hidden rounded-2xl border border-stone-line bg-white/95 shadow-[0_8px_30px_rgb(44_42_38_/_0.05)]"
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full flex-col gap-4 p-4 text-left sm:flex-row sm:items-center sm:p-5"
      >
        <div className="relative h-28 w-full overflow-hidden rounded-xl sm:h-24 sm:w-40 sm:shrink-0">
          <img src={day.coverImage} alt="" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/40 to-transparent" />
          <span className="absolute bottom-2 left-2 rounded-md bg-white/90 px-2 py-0.5 text-[11px] font-semibold text-moss-700">
            Day {day.id}
          </span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-ink-700/70">
            {day.date.replaceAll('-', '/')} · {day.weekday}
          </p>
          <h3 className="mt-1 font-serif text-xl font-semibold text-ink-900">{day.title}</h3>
          <p className="mt-1 text-sm text-ink-700/80">{day.subtitle}</p>
          <p className="mt-2 text-xs text-moss-600">{day.route}</p>
        </div>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-moss-500 transition ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open ? (
        <div className="border-t border-stone-line px-4 pb-5 pt-2 sm:px-5">
          <div className="mb-5 rounded-xl bg-cream-50 p-3">
            <EditableText
              label="當日備註"
              value={day.notes}
              multiline
              onSave={(notes) => updateDay((d) => ({ ...d, notes }))}
              placeholder="加入當日注意事項…"
            />
          </div>

          <div className="space-y-5">
            {sortedSections.map((section) => (
              <div key={section.timeOfDay}>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h4 className="font-serif text-lg font-semibold text-ink-900">
                    {section.label}
                  </h4>
                  <button
                    type="button"
                    onClick={() => addActivity(section.timeOfDay)}
                    className="inline-flex items-center gap-1 rounded-lg border border-stone-line bg-white px-2.5 py-1.5 text-xs font-medium text-moss-700 transition hover:bg-moss-50"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    新增活動
                  </button>
                </div>

                <ul className="space-y-3">
                  {section.activities.map((activity, index) => (
                    <li
                      key={activity.id}
                      className="rounded-xl border border-stone-line bg-cream-50/70 p-3"
                    >
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <div className="flex items-center gap-1 text-moss-500">
                          <GripVertical className="h-4 w-4" />
                          <button
                            type="button"
                            className="rounded px-1.5 py-0.5 text-[11px] hover:bg-white"
                            onClick={() => moveActivity(section.timeOfDay, activity.id, -1)}
                            disabled={index === 0}
                          >
                            上移
                          </button>
                          <button
                            type="button"
                            className="rounded px-1.5 py-0.5 text-[11px] hover:bg-white"
                            onClick={() => moveActivity(section.timeOfDay, activity.id, 1)}
                            disabled={index === section.activities.length - 1}
                          >
                            下移
                          </button>
                        </div>
                        <StatusBadge status={activity.status} />
                        <button
                          type="button"
                          onClick={() =>
                            updateActivity(section.timeOfDay, activity.id, {
                              status:
                                activity.status === 'confirmed'
                                  ? 'unconfirmed'
                                  : 'confirmed',
                            })
                          }
                          className="rounded-md px-2 py-0.5 text-[11px] text-ink-700/70 hover:bg-white"
                        >
                          切換狀態
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteActivity(section.timeOfDay, activity.id)}
                          className="ml-auto rounded-lg p-1.5 text-ink-700/50 transition hover:bg-white hover:text-red-700"
                          aria-label="刪除活動"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <EditableText
                        value={activity.title}
                        onSave={(title) =>
                          updateActivity(section.timeOfDay, activity.id, { title })
                        }
                        className="mb-2 font-medium"
                        inputClassName="font-medium"
                      />
                      {activity.timeHint ? (
                        <p className="mb-2 text-xs text-moss-600">時間：{activity.timeHint}</p>
                      ) : null}
                      <EditableText
                        label="說明"
                        value={activity.description}
                        multiline
                        onSave={(description) =>
                          updateActivity(section.timeOfDay, activity.id, { description })
                        }
                        className="mb-2"
                      />
                      <EditableText
                        label="備註"
                        value={activity.notes}
                        multiline
                        onSave={(notes) =>
                          updateActivity(section.timeOfDay, activity.id, { notes })
                        }
                        placeholder="可選備註…"
                      />
                    </li>
                  ))}
                  {section.activities.length === 0 ? (
                    <li className="rounded-xl border border-dashed border-stone-line px-3 py-6 text-center text-sm text-ink-700/50">
                      尚未有活動，撳上面「新增活動」開始。
                    </li>
                  ) : null}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </article>
  )
}
