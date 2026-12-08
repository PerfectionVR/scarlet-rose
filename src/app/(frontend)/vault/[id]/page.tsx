import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Ambient } from '@/components/Ambient'
import { Nav } from '@/components/Nav'
import { RarityMark } from '@/components/RarityMark'
import { clearanceForVisibility, KINDS, VISIBILITIES } from '@/content/vault'
import { getViewer } from '@/lib/session'
import { getVaultItem, keeperIdOf } from '@/lib/vault'

type Props = { params: Promise<{ id: string }> }

const labelOf = (options: readonly { value: string; label: string }[], value: unknown) =>
  options.find((option) => option.value === value)?.label

/** The item, or null when it does not exist or the viewer may not look upon it. */
async function getVisibleItem(params: Props['params']) {
  const [{ id }, viewer] = await Promise.all([params, getViewer()])
  const item = await getVaultItem(Number(id))
  if (!item || clearanceForVisibility(item.visibility) > viewer.clearance) return null
  return { item, viewer }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getVisibleItem(params)
  if (!found) return { title: 'Nothing Grows Here' }
  return {
    title: found.item.name,
    // Only what is on display is described to the outside world.
    description:
      found.item.visibility === 'public' ? found.item.description.slice(0, 160) : undefined,
    robots: found.item.visibility === 'public' ? undefined : { index: false },
  }
}

export default async function VaultItemPage({ params }: Props) {
  // Same answer for "does not exist" and "not for you", so nothing leaks.
  const found = await getVisibleItem(params)
  if (!found) notFound()

  const { item, viewer } = found
  const image = typeof item.image === 'object' ? item.image : null
  const keeper = typeof item.keeper === 'object' ? item.keeper : null
  const denied = item.fate === 'denied'
  const eyebrow = [labelOf(KINDS, item.kind), item.origin].filter(Boolean).join(' · ')
  const mayAmend =
    viewer.member !== null &&
    viewer.clearance >= 1 &&
    (viewer.clearance === 2 || keeperIdOf(item) === viewer.member.id)

  return (
    <>
      <Ambient />
      <Nav />

      <main id="content" className="mx-auto max-w-4xl px-5 pt-32 pb-24 sm:px-8 sm:pb-32">
        <Link
          href="/vault"
          className="text-xs tracking-[0.25em] text-petal-300/70 uppercase transition hover:text-petal-50"
        >
          ← The Vault
        </Link>

        <article className="glass mt-6 overflow-hidden rounded-[2rem]">
          {image?.url && image.width && image.height ? (
            <Image
              src={image.url}
              alt={image.alt}
              width={image.width}
              height={image.height}
              unoptimized
              priority
              className={`w-full ${denied ? 'opacity-40 grayscale' : ''}`}
            />
          ) : null}

          <div className="px-7 py-10 sm:px-14 sm:py-14">
            {eyebrow ? (
              <p className="text-xs tracking-[0.3em] text-petal-300/80 uppercase">{eyebrow}</p>
            ) : null}
            <h1
              className={`mt-4 font-display text-4xl font-medium text-balance text-petal-50 sm:text-6xl ${
                denied ? 'line-through decoration-petal-300/40' : ''
              }`}
            >
              {item.name}
            </h1>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] tracking-[0.2em] uppercase">
              <RarityMark rarity={item.rarity} />
              <span className="rounded-full border border-petal-300/20 px-2.5 py-0.5 text-petal-200/80">
                {labelOf(VISIBILITIES, item.visibility)}
              </span>
              {denied ? (
                <span className="rounded-full border border-ember/30 px-2.5 py-0.5 text-ember/70">
                  Denied
                </span>
              ) : null}
            </div>

            <div className="hairline mt-10" />

            <p className="mt-10 font-display text-2xl/relaxed whitespace-pre-line text-petal-50/90 sm:text-3xl/relaxed">
              {item.description}
            </p>

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 text-xs text-petal-100/40">
              <p>
                {keeper ? `Recorded by ${keeper.displayName}` : 'Recorded by a hand unnamed'}
                {denied ? '. It could not be kept, so it was unmade.' : ''}
              </p>
              {mayAmend ? (
                <Link
                  href={`/vault/${item.id}/edit`}
                  className="rounded-full border border-white/10 px-4 py-2 text-petal-100/70 transition hover:bg-white/5 hover:text-petal-50"
                >
                  Amend this entry
                </Link>
              ) : null}
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
