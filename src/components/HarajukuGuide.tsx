import type { TripData } from '../types/trip'
import { SectionHeading } from './SectionHeading'

interface Props {
  trip: TripData
}

export function HarajukuGuide({ trip }: Props) {
  return (
    <section
      id="shopping"
      className="mx-auto mt-14 max-w-6xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Harajuku Shopping"
        title="原宿購物指南"
        description="Day 3 下午：竹下通、Cat Street、表参道。適合時裝、生活雜貨同 café。"
      />

      <div className="grid gap-4 md:grid-cols-3">
        {trip.shoppingSpots.map((spot) => (
          <article
            key={spot.id}
            className="group overflow-hidden rounded-2xl border border-stone-line bg-white shadow-[0_8px_30px_rgb(44_42_38_/_0.05)]"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={spot.image}
                alt={spot.nameZh}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/55 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <h3 className="font-serif text-xl font-semibold">{spot.nameZh}</h3>
                <p className="text-xs text-white/80">
                  {[spot.nameJa, spot.nameEn].filter(Boolean).join(' · ')}
                </p>
              </div>
            </div>
            <p className="p-4 text-sm leading-relaxed text-ink-700/85">{spot.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
