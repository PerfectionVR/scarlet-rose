/**
 * Ranks, vault options and the clearance rules that tie them together.
 * Shared by the Payload collections, the server-side vault code and the forms.
 */

export const RANKS = [
  { value: 'petitioner', label: 'Petitioner (no access)' },
  { value: 'bloomwarder', label: 'Bloomwarder' },
  { value: 'thornwarder', label: 'Thornwarder' },
  { value: 'emberwarder', label: 'Emberwarder (inner circle)' },
  { value: 'rosewarder', label: 'Rosewarder (inner circle)' },
] as const

export type Rank = (typeof RANKS)[number]['value']

/** Bounds for the character name a member is shown by. */
export const NAME_MIN_LENGTH = 2
export const NAME_MAX_LENGTH = 40

export const PETITION_STATUSES = [
  { value: 'pending', label: 'Pending' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'declined', label: 'Declined' },
] as const

/** What a member may upload as an item's likeness. */
export const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'] as const
export const IMAGE_MAX_BYTES = 8 * 1024 * 1024

/** In-world name of each rank, as shown on the public site. */
export const RANK_TITLES: Record<Rank, string> = {
  petitioner: 'Petitioner',
  bloomwarder: 'Bloomwarder',
  thornwarder: 'Thornwarder',
  emberwarder: 'Emberwarder',
  rosewarder: 'Rosewarder',
}

export const VISIBILITIES = [
  { value: 'public', label: 'On display' },
  { value: 'members', label: 'Members of the Order' },
  { value: 'inner', label: 'The inner circle' },
] as const

export type Visibility = (typeof VISIBILITIES)[number]['value']

export const KINDS = [
  { value: 'relic', label: 'Relic' },
  { value: 'tome', label: 'Tome' },
  { value: 'arms', label: 'Arms' },
  { value: 'font', label: 'Font of power' },
  { value: 'curiosity', label: 'Curiosity' },
] as const

export type Kind = (typeof KINDS)[number]['value']

/** Lowest to highest. The order here is the order of worth. */
export const RARITIES = [
  { value: 'common', label: 'Common' },
  { value: 'uncommon', label: 'Uncommon' },
  { value: 'rare', label: 'Rare' },
  { value: 'epic', label: 'Epic' },
  { value: 'legendary', label: 'Legendary' },
] as const

export type Rarity = (typeof RARITIES)[number]['value']

/** Position of a rarity in the order of worth; unknown values rank lowest. */
export const rarityRank = (rarity: unknown): number =>
  RARITIES.findIndex((option) => option.value === rarity)

export const FATES = [
  { value: 'kept', label: 'Kept' },
  { value: 'denied', label: 'Denied' },
] as const

export type Fate = (typeof FATES)[number]['value']

/** 0: anyone. 1: members of the Order. 2: the inner circle. */
export type Clearance = 0 | 1 | 2

const RANK_CLEARANCE: Record<Rank, Clearance> = {
  petitioner: 0,
  bloomwarder: 1,
  thornwarder: 1,
  emberwarder: 2,
  rosewarder: 2,
}

const VISIBILITY_CLEARANCE: Record<Visibility, Clearance> = {
  public: 0,
  members: 1,
  inner: 2,
}

export const clearanceOfRank = (rank: Rank | null | undefined): Clearance =>
  rank ? RANK_CLEARANCE[rank] : 0

export const clearanceForVisibility = (visibility: Visibility): Clearance =>
  VISIBILITY_CLEARANCE[visibility]

/** The visibility levels someone with the given clearance may look upon. */
export const visibleTo = (clearance: Clearance): Visibility[] =>
  VISIBILITIES.map((option) => option.value).filter(
    (visibility) => VISIBILITY_CLEARANCE[visibility] <= clearance,
  )

const isOneOf =
  <T extends string>(options: readonly { value: T }[]) =>
  (value: unknown): value is T =>
    typeof value === 'string' && options.some((option) => option.value === value)

export const isVisibility = isOneOf(VISIBILITIES)
export const isKind = isOneOf(KINDS)
export const isFate = isOneOf(FATES)
export const isRarity = isOneOf(RARITIES)
