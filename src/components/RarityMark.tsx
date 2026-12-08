import { RARITIES, type Rarity } from '@/content/vault'

/** Tint of each rarity. Legendary burns the colour of the sigil's heart. */
const RARITY_TINT: Record<Rarity, string> = {
  common: 'border-white/15 text-petal-100/55',
  uncommon: 'border-emerald-200/25 text-emerald-200/80',
  rare: 'border-sky-200/25 text-sky-200/80',
  epic: 'border-violet-200/30 text-violet-200/85',
  legendary: 'border-ember/40 text-ember/90',
}

export function RarityMark({ rarity }: { rarity: Rarity }) {
  return (
    <span className={`rounded-full border px-2.5 py-0.5 ${RARITY_TINT[rarity]}`}>
      {RARITIES.find((option) => option.value === rarity)?.label}
    </span>
  )
}
