import { Check } from 'lucide-react'
import type { TripData, TripUpdater } from '../types/trip'
import { ImageEditor } from './ImageEditor'
import { SectionHeading } from './SectionHeading'
import { StatusBadge } from './StatusBadge'

interface Props {
  trip: TripData
  updateTrip: (updater: TripUpdater) => void
}

export function SouvenirChecklist({ trip, updateTrip }: Props) {
  const toggle = (id: string) => {
    updateTrip((prev) => ({
      ...prev,
      souvenirsBought: {
        ...prev.souvenirsBought,
        [id]: !prev.souvenirsBought[id],
      },
    }))
  }

  const updateImage = (id: string, image: string) => {
    updateTrip((prev) => ({
      ...prev,
      souvenirs: prev.souvenirs.map((item) =>
        item.id === id ? { ...item, image } : item,
      ),
    }))
  }

  const boughtCount = trip.souvenirs.filter((s) => trip.souvenirsBought[s.id]).length

  return (
    <section
      id="souvenirs"
      className="mx-auto mt-14 max-w-6xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Souvenir Checklist"
        title="四万温泉手信清單"
        description={`勾選已購買項目，狀態會自動儲存。進度：${boughtCount}/${trip.souvenirs.length}。可撳「換圖」更新圖片。`}
      />

      <div className="mb-4 rounded-xl border border-dashed border-stone-line bg-warn-bg/60 px-4 py-3 text-sm text-warn">
        商店位置、營業時間同貨品供應請現場核實。髙田屋菓子舗、松葉屋等資料標示為待確認，未有可靠座標前唔會亂標地圖。
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {trip.souvenirs.map((item) => {
          const bought = Boolean(trip.souvenirsBought[item.id])
          return (
            <div
              key={item.id}
              className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-[0_8px_24px_rgb(44_42_38_/_0.04)] transition ${
                bought ? 'border-moss-300 ring-1 ring-moss-200' : 'border-stone-line'
              }`}
            >
              <div className="relative h-36">
                <img
                  src={item.image}
                  alt={item.nameZh}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute left-3 top-3 z-10">
                  <StatusBadge status={item.verified ? 'confirmed' : 'unconfirmed'} />
                </div>
                <ImageEditor
                  imageUrl={item.image}
                  onSave={(image) => updateImage(item.id, image)}
                  className="absolute right-3 top-3 z-10"
                />
              </div>
              <label className="flex flex-1 cursor-pointer flex-col gap-2 p-4">
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                      bought
                        ? 'border-moss-500 bg-moss-500 text-white'
                        : 'border-stone-line bg-cream-50'
                    }`}
                  >
                    {bought ? <Check className="h-3.5 w-3.5" /> : null}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-ink-900">
                      {item.nameZh}
                    </h3>
                    <p className="text-xs text-ink-700/65">{item.nameJa}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed text-ink-700/85">{item.description}</p>
                <p className="mt-auto text-xs text-moss-600">
                  候補店：{item.shopHints.join('、')}
                </p>
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={bought}
                  onChange={() => toggle(item.id)}
                />
              </label>
            </div>
          )
        })}
      </div>
    </section>
  )
}
