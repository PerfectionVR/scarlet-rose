import 'server-only'

import { createHmac, timingSafeEqual } from 'node:crypto'

import config from '@payload-config'
import { cookies } from 'next/headers'
import { getPayload } from 'payload'
import { cache } from 'react'

import { clearanceOfRank, type Clearance } from '@/content/vault'
import type { Member } from '@/payload-types'

/**
 * Member sessions. Deliberately separate from Payload's own `payload-token`
 * cookie, so signing in to the site never touches a CMS administrator session.
 *
 * The cookie holds only a member id and an expiry, signed with PAYLOAD_SECRET.
 * The member is loaded from the database on every request, so a change of rank
 * (or removing the member) in the CMS takes effect at once.
 */

export const SESSION_COOKIE = 'sr_session'
export const STATE_COOKIE = 'sr_oauth_state'
export const SESSION_MAX_AGE = 60 * 60 * 24 * 30 // 30 days, in seconds

export const cookieOptions = (maxAge: number) => ({
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
  maxAge,
})

function sign(value: string): string {
  const secret = process.env.PAYLOAD_SECRET
  if (!secret) throw new Error('PAYLOAD_SECRET is not set.')
  return createHmac('sha256', `scarlet-rose:member-session:${secret}`)
    .update(value)
    .digest('base64url')
}

export function createSessionToken(memberId: Member['id']): string {
  const body = Buffer.from(
    JSON.stringify({ sub: memberId, exp: Math.floor(Date.now() / 1000) + SESSION_MAX_AGE }),
  ).toString('base64url')
  return `${body}.${sign(body)}`
}

/** Returns the member id held in a session token, or null if it is forged or expired. */
export function readSessionToken(token: string | undefined): Member['id'] | null {
  if (!token) return null
  const [body, signature, ...rest] = token.split('.')
  if (!body || !signature || rest.length > 0) return null

  const expected = Buffer.from(sign(body))
  const given = Buffer.from(signature)
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null

  try {
    const data: unknown = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'))
    if (typeof data !== 'object' || data === null) return null
    const { sub, exp } = data as { sub?: unknown; exp?: unknown }
    if (typeof exp !== 'number' || exp < Date.now() / 1000) return null
    return typeof sub === 'number' ? sub : null
  } catch {
    return null
  }
}

export type Viewer = {
  member: Member | null
  clearance: Clearance
}

/** The signed-in member for this request, if any, and what they may see. */
export const getViewer = cache(async (): Promise<Viewer> => {
  const cookieStore = await cookies()
  const memberId = readSessionToken(cookieStore.get(SESSION_COOKIE)?.value)
  if (memberId === null) return { member: null, clearance: 0 }

  try {
    const payload = await getPayload({ config })
    const member = await payload.findByID({
      collection: 'members',
      id: memberId,
      depth: 0,
      disableErrors: true,
    })
    if (!member) return { member: null, clearance: 0 }
    return { member, clearance: clearanceOfRank(member.rank) }
  } catch (error) {
    console.error('[scarlet-rose] Could not load the signed-in member.', error)
    return { member: null, clearance: 0 }
  }
})
