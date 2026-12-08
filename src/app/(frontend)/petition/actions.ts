'use server'

import config from '@payload-config'
import { revalidatePath } from 'next/cache'
import { getPayload } from 'payload'

import { NAME_MAX_LENGTH, NAME_MIN_LENGTH } from '@/content/vault'
import { getLatestPetition } from '@/lib/petitions'
import { getViewer } from '@/lib/session'

export type PetitionFormValues = { characterName: string; about: string; plea: string }

export type PetitionFormState = {
  error?: string
  values?: PetitionFormValues
}

const field = (formData: FormData, name: string): string => {
  const value = formData.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

/** Lays a petition before the Order. One at a time: a pending petition must be answered first. */
export async function sendPetition(
  _previous: PetitionFormState,
  formData: FormData,
): Promise<PetitionFormState> {
  const values: PetitionFormValues = {
    characterName: field(formData, 'characterName').replace(/\s+/g, ' '),
    about: field(formData, 'about'),
    plea: field(formData, 'plea'),
  }
  const fail = (error: string): PetitionFormState => ({ error, values })

  const { member, clearance } = await getViewer()
  if (!member) return fail('The Rose does not know you. Present yourself first.')
  if (clearance >= 1) return fail('You are already of the Rose.')

  if (values.characterName.length < NAME_MIN_LENGTH) return fail('Give the name you are known by.')
  if (values.characterName.length > NAME_MAX_LENGTH) return fail('That name is too long.')
  if (values.about.length < 20) return fail('Say a little more of who you are.')
  if (values.about.length > 1500) return fail('Say less of who you are. The Rose reads closely.')
  if (values.plea.length < 20) return fail('Say a little more of why you should be seen.')
  if (values.plea.length > 2000) return fail('Say it in fewer words.')

  const latest = await getLatestPetition(member.id)
  if (latest?.status === 'pending') return fail('Your petition already lies before the Rose.')

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'petitions',
      data: { ...values, member: member.id, status: 'pending' },
      depth: 0,
    })
  } catch (error) {
    console.error('[scarlet-rose] Could not save the petition.', error)
    return fail('The page would not take the ink. Try again.')
  }

  revalidatePath('/petition')
  return {}
}
