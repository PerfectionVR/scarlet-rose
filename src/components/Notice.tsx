import Link from 'next/link'
import type { ReactNode } from 'react'

import { Ambient } from './Ambient'
import { Nav } from './Nav'
import { Sigil } from './Sigil'

type NoticeProps = {
  kicker: string
  title: string
  children: ReactNode
  /** Extra controls shown beside the way back. */
  actions?: ReactNode
}

/** A quiet full-page message: a closed door, a missing page. */
export function Notice({ kicker, title, children, actions }: NoticeProps) {
  return (
    <>
      <Ambient />
      <Nav />
      <main
        id="content"
        className="mx-auto flex min-h-svh max-w-2xl flex-col items-center justify-center px-5 py-28 text-center"
      >
        <Sigil className="size-20 opacity-80" />
        <p className="mt-10 text-xs font-medium tracking-[0.35em] text-petal-300/80 uppercase">
          {kicker}
        </p>
        <h1 className="mt-4 font-display text-4xl font-medium text-balance text-petal-50 sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-md text-base/7 text-petal-100/60">{children}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="glass rounded-full px-6 py-3 text-sm font-medium text-petal-50 transition hover:bg-white/10"
          >
            Return to the garden
          </Link>
          {actions}
        </div>
      </main>
    </>
  )
}
