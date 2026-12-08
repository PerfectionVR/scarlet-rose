import 'server-only'

import config from '@payload-config'
import { getPayload } from 'payload'

import type { Petition } from '@/payload-types'

/** The member's most recent petition, or null if they have never sent one. */
export async function getLatestPetition(memberId: number): Promise<Petition | null> {
  try {
    const payload = await getPayload({ config })
    const found = await payload.find({
      collection: 'petitions',
      where: { member: { equals: memberId } },
      sort: '-createdAt',
      limit: 1,
      depth: 0,
    })
    return found.docs[0] ?? null
  } catch (error) {
    console.error('[scarlet-rose] Could not look up the petition.', error)
    return null
  }
}
