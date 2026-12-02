import {
  DndContext,
  PointerSensor,
  TouchSensor,
  closestCenter,
  type DragEndEvent,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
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
import { StatusBadge, nextStatus } from './StatusBadge'

interface Props {
  day: DayPlan
  updateTrip: (updater: TripUpdater) => void
  defaultOpen?: boolean
}

const TIME_ORDER: TimeOfDay[] = ['morning', 'noon', 'afternoon', 'evening']

function createId() {
  return `act-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

interface SortableActivityProps {
  activity: Activity
  timeOfDay: TimeOfDay
  onUpdate: (patch: Partial<Activity>) => void
  onDelete: () => void
}

function SortableActivityCard({
  activity,
  onUpdate,
  onDelete,
}: SortableActivityProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: activity.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={`rounded-xl border border-stone-line bg-cream-50/70 p-3 touch-manipulation ${
        isDragging
          ? 'z-20 scale-[1.01] border-moss-300 bg-white shadow-[0_12px_28px_rgb(44_42_38_/_0.14)]'
          : ''
      }`}
    >
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <button
          type="button"
          className="inline-flex cursor-grab items-center gap-1 rounded-lg border border-stone-line bg-white px-2 py-1.5 text-moss-600 active:cursor-grabbing touch-none"
          aria-label="拖曳排序"
          title="按住拖曳排序"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" />
          <span className="text-[11px] font-medium">拖曳</span>
        </button>
        <StatusBadge
          status={activity.status}
          onToggle={() => onUpdate({ status: nextStatus(activity.status) })}
        />
        <button
          type="button"
          onClick={onDelete}
          className="ml-auto rounded-lg p-1.5 text-ink-700/50 transition hover:bg-white hover:text-red-700"
          aria-label="刪除活動"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <EditableText
        value={activity.title}
        onSave={(title) => onUpdate({ title })}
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
        onSave={(description) => onUpdate({ description })}
        className="mb-2"
      />
      <EditableText
        label="備註"
        value={activity.notes}
        multiline
        onSave={(notes) => onUpdate({ notes })}
        placeholder="可選備註…"
      />
    </li>
  )
}

export function DayCard({ day, updateTrip, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 180, tolerance: 8 },
    }),
  )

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

  const reorderActivities = (
    timeOfDay: TimeOfDay,
    activeId: string,
    overId: string,
  ) => {
    updateDay((d) => ({
      ...d,
      sections: d.sections.map((section) => {
        if (section.timeOfDay !== timeOfDay) return section
        const oldIndex = section.activities.findIndex((a) => a.id === activeId)
        const newIndex = section.activities.findIndex((a) => a.id === overId)
        if (oldIndex < 0 || newIndex < 0 || oldIndex === newIndex) return section
        return {
          ...section,
          activities: arrayMove(section.activities, oldIndex, newIndex),
        }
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
            {sortedSections.map((section) => {
              const onDragEnd = (event: DragEndEvent) => {
                const { active, over } = event
                if (!over || active.id === over.id) return
                reorderActivities(
                  section.timeOfDay,
                  String(active.id),
                  String(over.id),
                )
              }

              return (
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

                  {section.activities.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-stone-line px-3 py-6 text-center text-sm text-ink-700/50">
                      尚未有活動，撳上面「新增活動」開始。
                    </div>
                  ) : (
                    <DndContext
                      sensors={sensors}
                      collisionDetection={closestCenter}
                      onDragEnd={onDragEnd}
                    >
                      <SortableContext
                        items={section.activities.map((a) => a.id)}
                        strategy={verticalListSortingStrategy}
                      >
                        <ul className="space-y-3">
                          {section.activities.map((activity) => (
                            <SortableActivityCard
                              key={activity.id}
                              activity={activity}
                              timeOfDay={section.timeOfDay}
                              onUpdate={(patch) =>
                                updateActivity(
                                  section.timeOfDay,
                                  activity.id,
                                  patch,
                                )
                              }
                              onDelete={() =>
                                deleteActivity(section.timeOfDay, activity.id)
                              }
                            />
                          ))}
                        </ul>
                      </SortableContext>
                    </DndContext>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ) : null}
    </article>
  )
}
