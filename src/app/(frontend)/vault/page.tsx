import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Ambient } from '@/components/Ambient'
import { NameForm } from '@/components/NameForm'
import { Nav } from '@/components/Nav'
import { Section } from '@/components/Section'
import { RarityMark } from '@/components/RarityMark'
import { VaultFilters } from '@/components/VaultFilters'
import { isKind, isRarity, KINDS, RANK_TITLES, VISIBILITIES } from '@/content/vault'
import { getViewer } from '@/lib/session'
import { getVault, keeperIdOf } from '@/lib/vault'
import type { VaultItem } from '@/payload-types'

import { signOut } from './actions'

export const metadata: Metadata = {
  title: 'The Vault',
  description: 'What is precious is kept. A little of it may be looked upon.',
}

const GATE_MESSAGES: Record<string, string> = {
  unbuilt: 'The gate is not yet built. Return another day.',
  refused: 'You turned back at the gate.',
  failed: 'The gate did not answer. Try again.',
}

const labelOf = (options: readonly { value: string; label: string }[], value: unknown) =>
  options.find((option) => option.value === value)?.label

const hiddenLine = (hidden: number): string =>
  hidden === 1
    ? 'One more lies behind a door that does not open for you.'
    : `${hidden} more lie behind doors that do not open for you.`

const BUTTON =
  'rounded-full bg-linear-to-b from-petal-400 to-petal-600 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_40px_-12px_rgb(194_42_75/0.8)] transition hover:brightness-110'
const QUIET_BUTTON =
  'cursor-pointer rounded-full px-5 py-3 text-sm text-petal-100/60 transition hover:bg-white/5 hover:text-petal-50'

type Query = string | string[] | undefined
type Props = { searchParams: Promise<{ gate?: Query; rarity?: Query; kind?: Query }> }

export default async function VaultPage({ searchParams }: Props) {
  const [{ member, clearance }, query] = await Promise.all([getViewer(), searchParams])
  const { gate } = query
  const { items, hidden } = await getVault(clearance)

  const rarity = isRarity(query.rarity) ? query.rarity : null
  const kind = isKind(query.kind) ? query.kind : null
  const shown = items.filter(
    (item) => (!rarity || item.rarity === rarity) && (!kind || item.kind === kind),
  )
  const gateMessage = typeof gate === 'string' ? GATE_MESSAGES[gate] : undefined

  return (
    <>
      <Ambient />
      <Nav />

      <main id="content" className="mx-auto max-w-6xl px-5 pt-10 sm:px-8">
        <Section
          id="vault"
          kicker="The Vault"
          title="What the Rose Keeps"
          intro="What is precious is kept. A little of it may be looked upon."
        >
          {/* Who is looking */}
          <div className="glass mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-3xl p-7 text-center sm:flex-row sm:justify-between sm:text-left">
            {member ? (
              <>
                <div>
                  <p className="font-display text-2xl text-petal-50">{member.displayName}</p>
                  <p className="mt-1 text-[11px] tracking-[0.25em] text-petal-300/70 uppercase">
                    {RANK_TITLES[member.rank]}
                  </p>
                  {clearance < 1 ? (
                    <p className="mt-3 max-w-md text-sm/6 text-petal-100/60">
                      You are known to the Rose. You are not yet of it. A warder will weigh you in
                      time.{' '}
                      <Link href="/petition" className="text-petal-200 underline-offset-4 hover:underline">
                        Or petition the Rose.
                      </Link>
                    </p>
                  ) : null}
                  <NameForm name={member.displayName} />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {clearance >= 1 ? (
                    <Link href="/vault/new" className={BUTTON}>
                      Record an acquisition
                    </Link>
                  ) : null}
                  <form action={signOut}>
                    <button type="submit" className={QUIET_BUTTON}>
                      Withdraw
                    </button>
                  </form>
                </div>
              </>
            ) : (
              <>
                <p className="max-w-md text-sm/6 text-petal-100/60">
                  The galleries are open to all. The deeper rooms answer only to those the Rose has
                  named.
                </p>
                <div className="flex flex-col items-center gap-2">
                  {/* A route handler that redirects to Discord, not a page: it must be a
                      plain anchor, so it is never prefetched. */}
                  {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
                  <a href="/auth/discord" className={BUTTON}>
                    Present yourself
                  </a>
                  <span className="text-[11px] tracking-[0.2em] text-petal-100/40 uppercase">
                    by Discord
                  </span>
                </div>
              </>
            )}
          </div>

          {gateMessage ? (
            <p role="alert" className="mt-6 text-center text-sm text-petal-300">
              {gateMessage}
            </p>
          ) : null}

          {/* The galleries */}
          {items.length > 0 ? <VaultFilters items={items} rarity={rarity} kind={kind} /> : null}

          {shown.length > 0 ? (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {shown.map((item) => (
                <VaultCard
                  key={item.id}
                  item={item}
                  mayAmend={
                    member !== null &&
                    clearance >= 1 &&
                    (clearance === 2 || keeperIdOf(item) === member.id)
                  }
                />
              ))}
            </div>
          ) : (
            <p className="mt-14 text-center font-display text-2xl text-petal-100/50 italic">
              {items.length > 0
                ? 'Nothing of that description is kept here. Or nothing you may see.'
                : 'The galleries stand empty. The Rose is patient.'}
            </p>
          )}

          <div className="mt-14 text-center">
            {hidden > 0 ? (
              <p className="text-sm text-petal-100/50">{hiddenLine(hidden)}</p>
            ) : null}
            <p className="mt-3 font-display text-sm text-petal-100/30 italic">
              The deeper vaults are kept warm. Old things prefer it.
            </p>
          </div>
        </Section>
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

function VaultCard({ item, mayAmend }: { item: VaultItem; mayAmend: boolean }) {
  const image = typeof item.image === 'object' ? item.image : null
  const keeper = typeof item.keeper === 'object' ? item.keeper : null
  const denied = item.fate === 'denied'
  const eyebrow = [labelOf(KINDS, item.kind), item.origin].filter(Boolean).join(' · ')

  return (
    <article className="glass flex flex-col overflow-hidden rounded-3xl transition duration-500 hover:-translate-y-0.5 hover:border-petal-300/25">
      {image?.url && image.width && image.height ? (
        <Link href={`/vault/${item.id}`} tabIndex={-1} aria-hidden>
          <Image
            src={image.url}
            alt=""
            width={image.width}
            height={image.height}
            unoptimized
            className={`h-48 w-full object-cover ${denied ? 'opacity-40 grayscale' : ''}`}
          />
        </Link>
      ) : null}

      <div className="flex flex-1 flex-col p-7">
        {eyebrow ? (
          <p className="text-[11px] tracking-[0.25em] text-petal-300/70 uppercase">{eyebrow}</p>
        ) : null}
        <h3
          className={`mt-3 font-display text-2xl font-medium text-petal-50 ${
            denied ? 'line-through decoration-petal-300/40' : ''
          }`}
        >
          <Link href={`/vault/${item.id}`} className="transition hover:text-petal-200">
            {item.name}
          </Link>
        </h3>
        <p className="mt-4 line-clamp-5 flex-1 text-sm/6 whitespace-pre-line text-petal-100/60">
          {item.description}
        </p>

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
          {mayAmend ? (
            <Link
              href={`/vault/${item.id}/edit`}
              className="ml-auto rounded-full px-2.5 py-0.5 text-petal-100/50 transition hover:bg-white/5 hover:text-petal-50"
            >
              Amend
            </Link>
          ) : null}
        </div>

        {keeper ? (
          <p className="mt-4 text-xs text-petal-100/35">
            Recorded by {keeper.displayName}
          </p>
        ) : null}
      </div>
    </article>
  )
}
