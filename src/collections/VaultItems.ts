import { revalidatePath } from 'next/cache'
import type { CollectionConfig } from 'payload'

import { FATES, KINDS, RARITIES, VISIBILITIES } from '@/content/vault'

const refreshVault = () => {
  try {
    revalidatePath('/vault')
    revalidatePath('/') // the home page shows a few items on display
  } catch {
    // Not running inside Next.js (e.g. Payload CLI); nothing to revalidate.
  }
}

/** Things the Order has collected. Who may see each one is set by `visibility`. */
export const VaultItems: CollectionConfig = {
  slug: 'vault-items',
  labels: { singular: 'Vault Item', plural: 'Vault Items' },
  admin: {
    group: 'The Order',
    useAsTitle: 'name',
    defaultColumns: ['name', 'rarity', 'kind', 'visibility', 'fate', 'keeper'],
    description: 'Everything the Order has vaulted. Members also record items from the site.',
  },
  access: {
    // Administrators see everything. Over the public API, only what is on display.
    // The site applies member clearance itself (see src/lib/vault.ts).
    read: ({ req }) => (req.user ? true : { visibility: { equals: 'public' } }),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    afterChange: [refreshVault],
    afterDelete: [refreshVault],
  },
  fields: [
    { name: 'name', type: 'text', required: true, maxLength: 120 },
    {
      type: 'row',
      fields: [
        { name: 'kind', type: 'select', options: [...KINDS], defaultValue: 'relic' },
        {
          name: 'rarity',
          type: 'select',
          required: true,
          defaultValue: 'common',
          options: [...RARITIES],
          admin: { description: 'Its worth to the Order.' },
        },
        {
          name: 'visibility',
          type: 'select',
          required: true,
          defaultValue: 'members',
          options: [...VISIBILITIES],
          admin: { description: 'Who may look upon it.' },
        },
        {
          name: 'fate',
          type: 'select',
          required: true,
          defaultValue: 'kept',
          options: [...FATES],
          admin: { description: 'Denied: it could not be kept, so it was unmade.' },
        },
      ],
    },
    {
      name: 'origin',
      type: 'text',
      maxLength: 120,
      admin: { description: 'Where it was found.' },
    },
    {
      name: 'description',
      type: 'textarea',
      required: true,
      maxLength: 4000,
      admin: { description: 'The roleplay account, written as the Order would remember it.' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional. Original art only.' },
    },
    {
      name: 'keeper',
      type: 'relationship',
      relationTo: 'members',
      admin: { description: 'The member who recorded it.' },
    },
  ],
}
