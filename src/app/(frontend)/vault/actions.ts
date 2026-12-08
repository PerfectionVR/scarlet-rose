'use server'

import config from '@payload-config'
import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'

import {
  clearanceForVisibility,
  isFate,
  isKind,
  isRarity,
  isVisibility,
  NAME_MAX_LENGTH,
  NAME_MIN_LENGTH,
} from '@/content/vault'
import { getViewer, SESSION_COOKIE } from '@/lib/session'
import { getVaultItem, keeperIdOf } from '@/lib/vault'

export type VaultFormValues = {
  name: string
  kind: string
  rarity: string
  origin: string
  description: string
  visibility: string
  fate: string
}

export type VaultFormState = {
  error?: string
  values?: VaultFormValues
}

const field = (formData: FormData, name: string): string => {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

/** Records a new item, or amends an existing one when the form carries an id. */
export async function saveVaultItem(
  _previous: VaultFormState,
  formData: FormData,
): Promise<VaultFormState> {
  const values: VaultFormValues = {
    name: field(formData, 'name'),
    kind: field(formData, 'kind'),
    rarity: field(formData, 'rarity'),
    origin: field(formData, 'origin'),
    description: field(formData, 'description'),
    visibility: field(formData, 'visibility'),
    fate: field(formData, 'fate'),
  }
  const fail = (error: string): VaultFormState => ({ error, values })

  const { member, clearance } = await getViewer()
  if (!member || clearance < 1) return fail('The vault does not know your hand.')

  if (!values.name) return fail('A thing kept must be named.')
  if (values.name.length > 120) return fail('The name is too long for the ledger.')
  if (values.origin.length > 120) return fail('Its origin is too long for the ledger.')
  if (!values.description) return fail('Write how the Order remembers it.')
  if (values.description.length > 4000) return fail('The account is too long for the ledger.')
  if (
    !isKind(values.kind) ||
    !isRarity(values.rarity) ||
    !isVisibility(values.visibility) ||
    !isFate(values.fate)
  ) {
    return fail('The ledger does not accept that entry.')
  }
  if (clearanceForVisibility(values.visibility) > clearance) {
    return fail('You may not seal a thing behind a door you cannot open.')
  }

  const data = {
    name: values.name,
    kind: values.kind,
    rarity: values.rarity,
    origin: values.origin || null,
    description: values.description,
    visibility: values.visibility,
    fate: values.fate,
  }

  try {
    const payload = await getPayload({ config })
    const rawId = field(formData, 'id')

    if (rawId) {
      const item = await getVaultItem(Number(rawId))
      const mayAmend =
        item !== null &&
        clearanceForVisibility(item.visibility) <= clearance &&
        (clearance === 2 || keeperIdOf(item) === member.id)
      if (!item || !mayAmend) return fail('That entry is not yours to amend.')

      await payload.update({ collection: 'vault-items', id: item.id, data, depth: 0 })
    } else {
      await payload.create({
        collection: 'vault-items',
        data: { ...data, keeper: member.id },
        depth: 0,
      })
    }
  } catch (error) {
    console.error('[scarlet-rose] Could not save the vault item.', error)
    return fail('The ledger would not take the ink. Try again.')
  }

  revalidatePath('/vault')
  redirect('/vault')
}

export type NameFormState = {
  error?: string
  saved?: boolean
}

/** Lets a signed-in member choose the character name they are shown by. */
export async function setCharacterName(
  _previous: NameFormState,
  formData: FormData,
): Promise<NameFormState> {
  const { member } = await getViewer()
  if (!member) return { error: 'The Rose does not know you.' }

  // Turn control characters into spaces, then collapse runs of whitespace.
  const name = field(formData, 'name')
    .replace(/\p{Cc}/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (name.length < NAME_MIN_LENGTH) return { error: 'A name needs at least two letters.' }
  if (name.length > NAME_MAX_LENGTH) return { error: 'That name is too long for the ledger.' }

  try {
    const payload = await getPayload({ config })
    await payload.update({
      collection: 'members',
      id: member.id,
      data: { displayName: name },
      depth: 0,
    })
  } catch (error) {
    console.error('[scarlet-rose] Could not save the character name.', error)
    return { error: 'The ledger would not take the ink. Try again.' }
  }

  revalidatePath('/vault')
  return { saved: true }
}

/** Ends the member session. */
export async function signOut(): Promise<void> {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
  redirect('/vault')
}
