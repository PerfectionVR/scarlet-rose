import { timingSafeEqual } from 'node:crypto'

import config from '@payload-config'
import { NextResponse, type NextRequest } from 'next/server'
import { getPayload } from 'payload'

import { fetchDiscordUser, getDiscordConfig, getRedirectUri, getSiteUrl } from '@/lib/discord'
import {
  cookieOptions,
  createSessionToken,
  SESSION_COOKIE,
  SESSION_MAX_AGE,
  STATE_COOKIE,
} from '@/lib/session'

const sameState = (a: string, b: string): boolean => {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

/** Discord sends the visitor back here. Finds or creates the member and signs them in. */
export async function GET(request: NextRequest) {
  const site = getSiteUrl(request)
  const back = (gate?: string) => {
    const response = NextResponse.redirect(`${site}/vault${gate ? `?gate=${gate}` : ''}`)
    response.cookies.delete(STATE_COOKIE)
    return response
  }

  const discord = getDiscordConfig()
  if (!discord) return back('unbuilt')

  const { searchParams } = request.nextUrl
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const expectedState = request.cookies.get(STATE_COOKIE)?.value

  if (searchParams.get('error')) return back('refused')
  if (!code || !state || !expectedState || !sameState(state, expectedState)) return back('failed')

  try {
    const user = await fetchDiscordUser(discord, getRedirectUri(request), code)
    const payload = await getPayload({ config })
    const now = new Date().toISOString()

    const existing = await payload.find({
      collection: 'members',
      where: { discordId: { equals: user.id } },
      limit: 1,
      depth: 0,
    })
    const known = existing.docs[0]

    // The display name and rank belong to the CMS after the first sign-in.
    const member = known
      ? await payload.update({
          collection: 'members',
          id: known.id,
          data: { username: user.username, lastLoginAt: now },
          depth: 0,
        })
      : await payload.create({
          collection: 'members',
          data: {
            discordId: user.id,
            username: user.username,
            displayName: user.displayName,
            rank: 'petitioner',
            lastLoginAt: now,
          },
          depth: 0,
        })

    const response = back()
    response.cookies.set(
      SESSION_COOKIE,
      createSessionToken(member.id),
      cookieOptions(SESSION_MAX_AGE),
    )
    return response
  } catch (error) {
    console.error('[scarlet-rose] Discord sign-in failed.', error)
    return back('failed')
  }
}
