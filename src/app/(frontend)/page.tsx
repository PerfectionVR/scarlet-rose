import Image from 'next/image'
import Link from 'next/link'
import type { CSSProperties } from 'react'

import { Ambient } from '@/components/Ambient'
import { Nav } from '@/components/Nav'
import { Section } from '@/components/Section'
import { Sigil } from '@/components/Sigil'
import { getLore } from '@/lib/getLore'
import { getDisplayed } from '@/lib/vault'

// Re-render at most once a minute; edits in the admin also revalidate instantly.
export const revalidate = 60

const NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X']

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` })

export default async function HomePage() {
  const [lore, displayed] = await Promise.all([getLore(), getDisplayed(3)])
  const { hero, creed, hierarchy, reach, closing, recruitment } = lore

  return (
    <>
      <Ambient />
      <Nav />

      <main id="content" className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero */}
        <section
          id="top"
          className="flex min-h-svh flex-col items-center justify-center pt-28 pb-16 text-center"
        >
          <div className="group relative motion-safe:animate-rise">
            <Sigil
              animated
              className="size-36 drop-shadow-[0_0_40px_rgb(194_42_75/0.35)] transition duration-700 group-hover:scale-[1.03] sm:size-44"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 font-display text-xs whitespace-nowrap text-ember/0 italic transition duration-1000 group-hover:text-ember/60"
            >
              ember beneath the petals
            </span>
          </div>

          <p
            className="mt-14 text-xs font-medium tracking-[0.4em] text-petal-300/80 uppercase motion-safe:animate-rise"
            style={delay(150)}
          >
            {hero.eyebrow}
          </p>

          <h1
            className="mt-6 max-w-4xl font-display text-5xl/[1.05] font-medium text-balance text-petal-50 motion-safe:animate-rise sm:text-7xl/[1.02] lg:text-8xl/[1]"
            style={delay(300)}
          >
            {hero.title}
          </h1>

          <p
            className="mt-8 max-w-xl text-lg/8 text-pretty text-petal-100/65 motion-safe:animate-rise"
            style={delay(450)}
          >
            {hero.tagline}
          </p>

          <div
            className="mt-12 flex flex-wrap items-center justify-center gap-3 motion-safe:animate-rise"
            style={delay(600)}
          >
            <a
              href="#creed"
              className="glass rounded-full px-6 py-3 text-sm font-medium text-petal-50 transition hover:bg-white/10"
            >
              Read the Creed
            </a>
            <a
              href="#join"
              className="rounded-full bg-linear-to-b from-petal-400 to-petal-600 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_40px_-12px_rgb(194_42_75/0.8)] transition hover:brightness-110"
            >
              Seek the Rose
            </a>
          </div>
        </section>

        <div className="hairline" />

        {/* Creed */}
        <Section
          id="creed"
          kicker="The Creed"
          title="What the Rose Believes"
          intro="Four tenets, spoken at every vigil and never written in full outside the garden."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {creed.map((item, index) => (
              <article
                key={`${item.title}-${index}`}
                className="glass group rounded-3xl p-7 transition duration-500 hover:-translate-y-0.5 hover:border-petal-300/25 sm:p-9"
              >
                <span className="font-display text-sm tracking-[0.3em] text-petal-300/70">
                  {NUMERALS[index] ?? index + 1}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium text-petal-50 sm:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-4 text-[15px]/7 text-petal-100/60">{item.text}</p>
              </article>
            ))}
          </div>
        </Section>

        <div className="hairline" />

        {/* Hierarchy */}
        <Section
          id="order"
          kicker="The Order"
          title="Wardens of the Garden"
          intro="Every member serves a part of the garden. Only one has seen who planted it."
        >
          <ol className="mx-auto flex max-w-3xl flex-col gap-3">
            {hierarchy.map((rank, index) => (
              <li
                key={`${rank.title}-${index}`}
                className={`glass flex flex-col gap-3 rounded-2xl p-6 sm:flex-row sm:items-center sm:gap-8 sm:p-7 ${
                  index === 0 ? 'border-petal-300/25 bg-petal-600/10' : ''
                }`}
              >
                <div className="sm:w-48 sm:shrink-0">
                  <h3 className="font-display text-2xl font-medium text-petal-50">{rank.title}</h3>
                  <span className="mt-1 inline-block rounded-full border border-petal-300/20 px-2.5 py-0.5 text-[11px] tracking-[0.2em] text-petal-200/80 uppercase">
                    {rank.role}
                  </span>
                </div>
                <p className="text-[15px]/7 text-petal-100/60">{rank.description}</p>
              </li>
            ))}
          </ol>
        </Section>

        <div className="hairline" />

        {/* Reach */}
        <Section
          id="reach"
          kicker="The Reach"
          title="Where the Rose Grows"
          intro="Openly scarlet in Lordaeron. Elsewhere, something lovelier and far harder to name."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reach.map((branch, index) => (
              <article
                key={`${branch.name}-${index}`}
                className="glass flex flex-col rounded-3xl p-7 transition duration-500 hover:-translate-y-0.5 hover:border-petal-300/25"
              >
                <p className="text-[11px] tracking-[0.25em] text-petal-300/70 uppercase">
                  {branch.region}
                </p>
                <h3 className="mt-3 font-display text-2xl font-medium text-petal-50">
                  {branch.name}
                </h3>
                <p className="mt-4 text-sm/6 text-petal-100/55">{branch.description}</p>
              </article>
            ))}
          </div>
        </Section>

        {/* A little of the vault */}
        {displayed.length > 0 ? (
          <>
            <div className="hairline" />
            <Section
              id="kept"
              kicker="The Vault"
              title="A Little of What Is Kept"
              intro="These may be looked upon. Most may not."
            >
              <div className="grid gap-4 sm:grid-cols-3">
                {displayed.map((item) => {
                  const image = typeof item.image === 'object' ? item.image : null
                  return (
                    <Link
                      key={item.id}
                      href={`/vault/${item.id}`}
                      className="glass group flex flex-col overflow-hidden rounded-3xl transition duration-500 hover:-translate-y-0.5 hover:border-petal-300/25"
                    >
                      {image?.url && image.width && image.height ? (
                        <Image
                          src={image.url}
                          alt=""
                          width={image.width}
                          height={image.height}
                          unoptimized
                          className="h-44 w-full object-cover"
                        />
                      ) : null}
                      <div className="p-7">
                        {item.origin ? (
                          <p className="text-[11px] tracking-[0.25em] text-petal-300/70 uppercase">
                            {item.origin}
                          </p>
                        ) : null}
                        <h3 className="mt-3 font-display text-2xl font-medium text-petal-50">
                          {item.name}
                        </h3>
                        <p className="mt-4 line-clamp-3 text-sm/6 text-petal-100/55">
                          {item.description}
                        </p>
                      </div>
                    </Link>
                  )
                })}
              </div>
              <div className="mt-10 text-center">
                <Link
                  href="/vault"
                  className="glass inline-block rounded-full px-6 py-3 text-sm font-medium text-petal-50 transition hover:bg-white/10"
                >
                  Enter the vault
                </Link>
              </div>
            </Section>
          </>
        ) : null}

        {/* Closing quote */}
        <figure className="mx-auto max-w-3xl py-24 text-center sm:py-32">
          <div className="hairline mx-auto w-40" />
          <blockquote className="mt-12 font-display text-3xl/snug font-normal text-balance text-petal-50 italic sm:text-5xl/tight">
            “{closing.quote}”
          </blockquote>
          <figcaption className="mt-8 text-xs tracking-[0.35em] text-petal-300/70 uppercase">
            {closing.attribution}
          </figcaption>
          <div className="hairline mx-auto mt-12 w-40" />
        </figure>

        {/* Recruitment */}
        <section id="join" aria-labelledby="join-title" className="scroll-mt-28 pb-24 sm:pb-32">
          <div className="glass relative overflow-hidden rounded-[2rem] px-7 py-14 text-center sm:px-16 sm:py-20">
            <div
              aria-hidden
              className="absolute -top-24 left-1/2 size-80 -translate-x-1/2 rounded-full bg-petal-500/20 blur-[100px]"
            />
            <Sigil className="relative mx-auto size-14 opacity-90" />
            <h2
              id="join-title"
              className="relative mt-6 font-display text-4xl font-medium text-petal-50 sm:text-5xl"
            >
              {recruitment.heading}
            </h2>
            <p className="relative mx-auto mt-5 max-w-xl text-base/7 text-petal-100/65">
              {recruitment.text}
            </p>
            <div className="relative mt-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-black/30 px-5 py-2.5 text-sm">
              <span className="text-petal-300/70">{recruitment.contactLabel}</span>
              <span className="h-4 w-px bg-white/15" />
              <span className="font-medium text-petal-50">{recruitment.contactValue}</span>
            </div>
            <div className="relative mt-6">
              <Link
                href="/petition"
                className="text-sm text-petal-200/80 underline-offset-4 transition hover:text-petal-50 hover:underline"
              >
                Or petition the Rose in writing
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-xs text-petal-100/40 sm:flex-row sm:px-8">
          <p>
            A player-run roleplay order on{' '}
            <span className="text-petal-100/60">World of Warcraft: Forever</span>.
          </p>
          <p>Fan-made. Not affiliated with or endorsed by Blizzard Entertainment.</p>
        </div>
      </footer>
    </>
  )
}
