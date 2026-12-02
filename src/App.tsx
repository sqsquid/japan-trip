import { DayCard } from './components/DayCard'
import { DayTimeline } from './components/DayTimeline'
import { FoodGuide } from './components/FoodGuide'
import { HarajukuGuide } from './components/HarajukuGuide'
import { Header } from './components/Header'
import { ImportantInfo } from './components/ImportantInfo'
import { InteractiveMap } from './components/InteractiveMap'
import { MobileNav } from './components/MobileNav'
import { ACCESS_PASSWORD_HASH, PasswordGate } from './components/PasswordGate'
import { SectionHeading } from './components/SectionHeading'
import { SouvenirChecklist } from './components/SouvenirChecklist'
import { TravelChecklist } from './components/TravelChecklist'
import { TripOverview } from './components/TripOverview'
import { useTripData } from './hooks/useTripData'

function TripApp() {
  const { data, loading, error, saving, updateTrip, resetTrip } = useTripData()

  if (loading) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-4">
        <div className="rounded-2xl border border-stone-line bg-white/90 px-6 py-8 text-center shadow-sm">
          <div className="mx-auto mb-3 h-8 w-8 animate-pulse rounded-full bg-moss-200" />
          <p className="font-serif text-lg text-ink-900">載入行程中…</p>
          <p className="mt-1 text-sm text-ink-700/70">Japan Trip — Gunma & Tokyo</p>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="flex min-h-dvh items-center justify-center px-4">
        <div className="max-w-md rounded-2xl border border-stone-line bg-white px-6 py-8 text-center">
          <p className="font-serif text-xl text-ink-900">載入失敗</p>
          <p className="mt-2 text-sm text-ink-700/80">{error ?? '未知錯誤'}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded-xl bg-moss-500 px-4 py-2 text-sm font-medium text-white"
          >
            重新整理
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="pb-20 md:pb-8">
      <Header trip={data} saving={saving} />
      <TripOverview trip={data} />
      <DayTimeline trip={data} />

      <section
        id="itinerary"
        className="mx-auto mt-14 max-w-6xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
      >
        <SectionHeading
          eyebrow="Detailed Itinerary"
          title="詳細行程"
          description="展開每日卡片，可編輯活動、新增刪除、調換次序，同埋標示確認狀態。"
        />
        <div className="space-y-4">
          {data.days.map((day, index) => (
            <DayCard
              key={day.id}
              day={day}
              updateTrip={updateTrip}
              defaultOpen={index === 0}
            />
          ))}
        </div>
      </section>

      <InteractiveMap trip={data} updateTrip={updateTrip} />
      <FoodGuide trip={data} updateTrip={updateTrip} />
      <SouvenirChecklist trip={data} updateTrip={updateTrip} />
      <HarajukuGuide trip={data} />
      <ImportantInfo trip={data} updateTrip={updateTrip} />
      <TravelChecklist
        trip={data}
        updateTrip={updateTrip}
        onReset={() => {
          if (window.confirm('確定要重設所有本機編輯資料？')) {
            void resetTrip()
          }
        }}
      />

      <footer className="border-t border-stone-line/80 bg-white/50 py-8 text-center">
        <p className="font-serif text-lg text-ink-900">{data.title}</p>
        <p className="mt-1 text-sm text-ink-700/70">{data.dateRange}</p>
        <p className="mt-3 text-xs text-ink-700/50">
          資料以本機儲存 · 未核實項目已標示「待確認」
        </p>
      </footer>

      <MobileNav />
    </div>
  )
}

export default function App() {
  return (
    <PasswordGate expectedHash={ACCESS_PASSWORD_HASH}>
      <TripApp />
    </PasswordGate>
  )
}
