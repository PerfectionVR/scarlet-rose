import 'server-only'

/** Discord OAuth2 (authorization code grant, `identify` scope only). */

// Overridable so the flow can be tested against a stand-in server.
const API = (process.env.DISCORD_API_URL ?? 'https://discord.com/api').replace(/\/+$/, '')

export type DiscordConfig = { clientId: string; clientSecret: string }

export type DiscordUser = {
  id: string
  username: string
  displayName: string
}

/** Null until DISCORD_CLIENT_ID and DISCORD_CLIENT_SECRET are set. */
export function getDiscordConfig(): DiscordConfig | null {
  const clientId = process.env.DISCORD_CLIENT_ID?.trim()
  const clientSecret = process.env.DISCORD_CLIENT_SECRET?.trim()
  return clientId && clientSecret ? { clientId, clientSecret } : null
}

/** Public origin of the site. SITE_URL wins; otherwise the origin of the request. */
export function getSiteUrl(request: Request): string {
  const configured = process.env.SITE_URL?.trim().replace(/\/+$/, '')
  return configured || new URL(request.url).origin
}

export const getRedirectUri = (request: Request): string =>
  `${getSiteUrl(request)}/auth/discord/callback`

export function getAuthorizeUrl(config: DiscordConfig, redirectUri: string, state: string): string {
  const params = new URLSearchParams({
    response_type: 'code',
    client_id: config.clientId,
    scope: 'identify',
    redirect_uri: redirectUri,
    state,
    prompt: 'none',
  })
  return `${API}/oauth2/authorize?${params.toString()}`
}

/** Exchanges the authorization code and returns who signed in. */
export async function fetchDiscordUser(
  config: DiscordConfig,
  redirectUri: string,
  code: string,
): Promise<DiscordUser> {
  const tokenResponse = await fetch(`${API}/oauth2/token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
      client_id: config.clientId,
      client_secret: config.clientSecret,
    }),
    cache: 'no-store',
  })
  if (!tokenResponse.ok) {
    throw new Error(`Discord token exchange failed (${tokenResponse.status}).`)
  }
  const token: unknown = await tokenResponse.json()
  const accessToken =
    typeof token === 'object' && token !== null && 'access_token' in token
      ? token.access_token
      : null
  if (typeof accessToken !== 'string' || !accessToken) {
    throw new Error('Discord returned no access token.')
  }

  const userResponse = await fetch(`${API}/users/@me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: 'no-store',
  })
  if (!userResponse.ok) {
    throw new Error(`Discord user lookup failed (${userResponse.status}).`)
  }
  const user = (await userResponse.json()) as {
    id?: unknown
    username?: unknown
    global_name?: unknown
  }
  if (typeof user.id !== 'string' || typeof user.username !== 'string') {
    throw new Error('Discord returned an unexpected user.')
  }

  return {
    id: user.id,
    username: user.username,
    displayName:
      typeof user.global_name === 'string' && user.global_name.trim()
        ? user.global_name.trim()
        : user.username,
  }
}
