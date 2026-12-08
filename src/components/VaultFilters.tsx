import Link from 'next/link'

import { KINDS, RARITIES, type Kind, type Rarity } from '@/content/vault'
import type { VaultItem } from '@/payload-types'

type VaultFiltersProps = {
  /** Everything the viewer may see, before filtering. */
  items: VaultItem[]
  rarity: Rarity | null
  kind: Kind | null
}

const CHIP = 'rounded-full border px-3.5 py-1.5 text-xs transition'
const CHIP_ON = 'border-petal-300/40 bg-petal-500/15 text-petal-50'
const CHIP_OFF = 'border-white/10 text-petal-100/60 hover:border-petal-300/25 hover:text-petal-50'
const CHIP_EMPTY = 'border-white/5 text-petal-100/25'

const hrefFor = (rarity: Rarity | null, kind: Kind | null): string => {
  const params = new URLSearchParams()
  if (rarity) params.set('rarity', rarity)
  if (kind) params.set('kind', kind)
  const query = params.toString()
  return query ? `/vault?${query}` : '/vault'
}

/** Narrows the galleries by worth and by kind. Plain links, so it works without scripts. */
export function VaultFilters({ items, rarity, kind }: VaultFiltersProps) {
  const inKind = kind ? items.filter((item) => item.kind === kind) : items
  const inRarity = rarity ? items.filter((item) => item.rarity === rarity) : items

  return (
    <nav aria-label="Narrow the galleries" className="mt-14 flex flex-col items-center gap-3">
      <ul className="flex flex-wrap justify-center gap-2">
        <li>
          <Link
            href={hrefFor(null, kind)}
            scroll={false}
            aria-current={rarity === null ? 'true' : undefined}
            className={`${CHIP} ${rarity === null ? CHIP_ON : CHIP_OFF}`}
          >
            Every worth
          </Link>
        </li>
        {[...RARITIES].reverse().map((option) => {
          const count = inKind.filter((item) => item.rarity === option.value).length
          const active = rarity === option.value
          return (
            <li key={option.value}>
              <Link
                href={hrefFor(option.value, kind)}
                scroll={false}
                aria-current={active ? 'true' : undefined}
                className={`${CHIP} ${active ? CHIP_ON : count > 0 ? CHIP_OFF : CHIP_EMPTY}`}
              >
                {option.label} <span className="opacity-50">{count}</span>
              </Link>
            </li>
          )
        })}
      </ul>

      <ul className="flex flex-wrap justify-center gap-2">
        <li>
          <Link
            href={hrefFor(rarity, null)}
            scroll={false}
            aria-current={kind === null ? 'true' : undefined}
            className={`${CHIP} ${kind === null ? CHIP_ON : CHIP_OFF}`}
          >
            Every kind
          </Link>
        </li>
        {KINDS.map((option) => {
          const count = inRarity.filter((item) => item.kind === option.value).length
          const active = kind === option.value
          return (
            <li key={option.value}>
              <Link
                href={hrefFor(rarity, option.value)}
                scroll={false}
                aria-current={active ? 'true' : undefined}
                className={`${CHIP} ${active ? CHIP_ON : count > 0 ? CHIP_OFF : CHIP_EMPTY}`}
              >
                {option.label} <span className="opacity-50">{count}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
