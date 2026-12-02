import { Check } from 'lucide-react'
import type { TripData, TripUpdater } from '../types/trip'
import { ImageEditor } from './ImageEditor'
import { SectionHeading } from './SectionHeading'
import { StatusBadge } from './StatusBadge'

interface Props {
  trip: TripData
  updateTrip: (updater: TripUpdater) => void
}

export function FoodGuide({ trip, updateTrip }: Props) {
  const toggle = (id: string) => {
    updateTrip((prev) => ({
      ...prev,
      foodTried: { ...prev.foodTried, [id]: !prev.foodTried[id] },
    }))
  }

  const updateImage = (id: string, image: string) => {
    updateTrip((prev) => ({
      ...prev,
      foods: prev.foods.map((food) => (food.id === id ? { ...food, image } : food)),
    }))
  }

  return (
    <section id="food" className="mx-auto mt-14 max-w-6xl scroll-mt-24 px-4 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Shima Onsen Food"
        title="四万温泉美食指南"
        description="推薦品嚐清單。商店同營業資訊如未核實，會標示「待確認」。可撳「換圖」更新卡片圖片。"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {trip.foods.map((food) => {
          const tried = Boolean(trip.foodTried[food.id])
          return (
            <article
              key={food.id}
              className="overflow-hidden rounded-2xl border border-stone-line bg-white shadow-[0_8px_30px_rgb(44_42_38_/_0.05)]"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={food.image}
                  alt={food.nameZh}
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
                <ImageEditor
                  imageUrl={food.image}
                  onSave={(image) => updateImage(food.id, image)}
                  className="absolute right-3 top-3 z-10"
                />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h3 className="font-serif text-xl font-semibold">{food.nameZh}</h3>
                  <p className="text-xs text-white/80">
                    {food.nameJa} · {food.nameEn}
                  </p>
                </div>
              </div>
              <div className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <StatusBadge status={food.shopVerified ? 'confirmed' : 'unconfirmed'} />
                  <button
                    type="button"
                    onClick={() => toggle(food.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition ${
                      tried
                        ? 'bg-ok-bg text-ok'
                        : 'border border-stone-line bg-cream-50 text-ink-700 hover:bg-moss-50'
                    }`}
                  >
                    <span
                      className={`flex h-4 w-4 items-center justify-center rounded border ${
                        tried ? 'border-ok bg-ok text-white' : 'border-stone-line bg-white'
                      }`}
                    >
                      {tried ? <Check className="h-3 w-3" /> : null}
                    </span>
                    {tried ? '已試過' : '想試'}
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-ink-800">{food.description}</p>
                <p className="text-xs leading-relaxed text-moss-600">{food.tip}</p>
                {food.shopHint ? (
                  <p className="rounded-lg bg-cream-50 px-3 py-2 text-xs text-ink-700/75">
                    {food.shopHint}
                  </p>
                ) : null}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
