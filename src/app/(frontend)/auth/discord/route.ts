import { randomBytes } from 'node:crypto'

import { NextResponse } from 'next/server'

import { getAuthorizeUrl, getDiscordConfig, getRedirectUri, getSiteUrl } from '@/lib/discord'
import { cookieOptions, STATE_COOKIE } from '@/lib/session'

/** Sends the visitor to Discord to sign in. */
export function GET(request: Request) {
  const discord = getDiscordConfig()
  if (!discord) {
    return NextResponse.redirect(`${getSiteUrl(request)}/vault?gate=unbuilt`)
  }

  const state = randomBytes(24).toString('base64url')
  const response = NextResponse.redirect(
    getAuthorizeUrl(discord, getRedirectUri(request), state),
  )
  response.cookies.set(STATE_COOKIE, state, cookieOptions(600))
  return response
}
