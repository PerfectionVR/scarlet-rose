import 'server-only'

import config from '@payload-config'
import { getPayload } from 'payload'

import { rarityRank, visibleTo, type Clearance } from '@/content/vault'
import type { VaultItem } from '@/payload-types'

export type VaultView = {
  items: VaultItem[]
  /** How many items exist that this viewer may not see. */
  hidden: number
}

/** Everything in the vault that someone with the given clearance may look upon. */
export async function getVault(clearance: Clearance): Promise<VaultView> {
  const levels = visibleTo(clearance)
  try {
    const payload = await getPayload({ config })
    const [visible, hidden] = await Promise.all([
      payload.find({
        collection: 'vault-items',
        where: { visibility: { in: levels } },
        sort: '-createdAt',
        limit: 200,
        depth: 1,
      }),
      payload.count({
        collection: 'vault-items',
        where: { visibility: { not_in: levels } },
      }),
    ])
    // Most precious first; within a rarity, newest first (the query's order).
    const items = [...visible.docs].sort((a, b) => rarityRank(b.rarity) - rarityRank(a.rarity))
    return { items, hidden: hidden.totalDocs }
  } catch (error) {
    console.error('[scarlet-rose] Could not open the vault.', error)
    return { items: [], hidden: 0 }
  }
}

/** A few of the finest things on display, for the front of the house. Pictured ones first. */
export async function getDisplayed(count: number): Promise<VaultItem[]> {
  try {
    const payload = await getPayload({ config })
    const found = await payload.find({
      collection: 'vault-items',
      where: { and: [{ visibility: { equals: 'public' } }, { fate: { equals: 'kept' } }] },
      sort: '-createdAt',
      limit: 200,
      depth: 1,
    })
    const pictured = (item: VaultItem) => (item.image ? 1 : 0)
    return [...found.docs]
      .sort(
        (a, b) => pictured(b) - pictured(a) || rarityRank(b.rarity) - rarityRank(a.rarity),
      )
      .slice(0, count)
  } catch {
    // The vault tables may not exist yet (fresh database); the page simply omits the section.
    return []
  }
}

/** A single item, or null when it does not exist. Callers must check clearance. */
export async function getVaultItem(id: number): Promise<VaultItem | null> {
  if (!Number.isInteger(id) || id <= 0) return null
  const payload = await getPayload({ config })
  return payload.findByID({ collection: 'vault-items', id, depth: 1, disableErrors: true })
}

/** The image's id, whether the relationship is populated or not. */
export const imageIdOf = (item: VaultItem): number | null => {
  const image = item.image
  if (image === null || image === undefined) return null
  return typeof image === 'object' ? image.id : image
}

/** The keeper's id, whether the relationship is populated or not. */
export const keeperIdOf = (item: VaultItem): number | null => {
  const keeper = item.keeper
  if (keeper === null || keeper === undefined) return null
  return typeof keeper === 'object' ? keeper.id : keeper
}
