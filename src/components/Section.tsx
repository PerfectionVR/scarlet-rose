import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  kicker: string
  title: string
  intro?: string
  children: ReactNode
}

export function Section({ id, kicker, title, intro, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium tracking-[0.35em] text-petal-300/80 uppercase">
          {kicker}
        </p>
        <h2
          id={`${id}-title`}
          className="mt-4 font-display text-4xl font-medium text-petal-50 sm:text-5xl"
        >
          {title}
        </h2>
        {intro ? <p className="mt-5 text-base/7 text-petal-100/60">{intro}</p> : null}
      </div>
      <div className="mt-14 sm:mt-16">{children}</div>
    </section>
  )
}
