import type { CollectionConfig } from 'payload'

import { PETITION_STATUSES } from '@/content/vault'

/**
 * Requests to join, sent from the site by signed-in Petitioners.
 * Accepting one does not change the member's rank: set that under Members.
 */
export const Petitions: CollectionConfig = {
  slug: 'petitions',
  labels: { singular: 'Petition', plural: 'Petitions' },
  admin: {
    group: 'The Order',
    useAsTitle: 'characterName',
    defaultColumns: ['characterName', 'status', 'member', 'createdAt'],
    description:
      'Requests to join. Set a status to answer one. Accepting does not change rank: raise the member under Members.',
  },
  // Only CMS administrators. The site itself uses the Local API.
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'characterName', type: 'text', required: true, maxLength: 40 },
        {
          name: 'status',
          type: 'select',
          required: true,
          defaultValue: 'pending',
          options: [...PETITION_STATUSES],
        },
      ],
    },
    { name: 'member', type: 'relationship', relationTo: 'members', required: true, index: true },
    {
      name: 'about',
      label: 'Who they are',
      type: 'textarea',
      required: true,
      maxLength: 1500,
    },
    {
      name: 'plea',
      label: 'Why the Rose should notice them',
      type: 'textarea',
      required: true,
      maxLength: 2000,
    },
    {
      name: 'answer',
      type: 'textarea',
      maxLength: 1000,
      admin: {
        description: 'Optional. Shown to the petitioner on the site once the status is not pending.',
      },
    },
  ],
}
