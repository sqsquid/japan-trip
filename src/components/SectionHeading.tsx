interface Props {
  eyebrow?: string
  title: string
  description?: string
  id?: string
}

export function SectionHeading({ eyebrow, title, description, id }: Props) {
  return (
    <div id={id} className="mb-6 scroll-mt-24">
      {eyebrow ? (
        <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-moss-500">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-serif text-2xl font-semibold text-ink-900 md:text-3xl">{title}</h2>
      {description ? (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-700/80 md:text-base">
          {description}
        </p>
      ) : null}
    </div>
  )
}
