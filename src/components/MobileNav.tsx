import { CheckSquare, Info, Map, NotebookPen, Soup, UtensilsCrossed } from 'lucide-react'

const items = [
  { href: '#itinerary', label: '行程', icon: NotebookPen },
  { href: '#map', label: '地圖', icon: Map },
  { href: '#food', label: '美食', icon: Soup },
  { href: '#souvenirs', label: '手信', icon: UtensilsCrossed },
  { href: '#info', label: '資訊', icon: Info },
  { href: '#checklist', label: '清單', icon: CheckSquare },
]

export function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-line bg-white/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur md:hidden">
      <ul className="mx-auto flex max-w-lg items-center justify-between">
        {items.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <a
              href={href}
              className="flex min-w-[3.25rem] flex-col items-center gap-0.5 rounded-lg px-1 py-1 text-[10px] text-ink-700/80 transition hover:text-moss-600"
            >
              <Icon className="h-4 w-4" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
