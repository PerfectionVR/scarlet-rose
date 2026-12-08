import type { CollectionConfig } from 'payload'

import { NAME_MAX_LENGTH, RANKS } from '@/content/vault'

/**
 * People who sign in to the public site with Discord. Separate from `users`,
 * which are the CMS administrators. A member is created as a Petitioner on
 * first sign-in; an administrator raises their rank here to open the vault.
 */
export const Members: CollectionConfig = {
  slug: 'members',
  labels: { singular: 'Member', plural: 'Members' },
  admin: {
    group: 'The Order',
    useAsTitle: 'displayName',
    defaultColumns: ['displayName', 'rank', 'username', 'lastLoginAt'],
    description:
      'Everyone who has signed in with Discord. Set a rank to grant access to the vault.',
  },
  // Only CMS administrators may read or change members. The site itself uses the Local API.
  access: {
    read: ({ req }) => Boolean(req.user),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'displayName',
      label: 'Character name',
      type: 'text',
      required: true,
      maxLength: NAME_MAX_LENGTH,
      admin: {
        description:
          'The name shown on the site. Starts as their Discord name; members may change it themselves.',
      },
    },
    {
      name: 'rank',
      type: 'select',
      required: true,
      defaultValue: 'petitioner',
      options: [...RANKS],
      admin: {
        description:
          'Petitioners see only what is on display. Bloomwarders and Thornwarders see members-only items and may record items. Emberwarders and the Rosewarder see everything.',
      },
    },
    {
      name: 'discordId',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        description:
          'Discord user ID. To admit someone before their first sign-in, create them here with their ID.',
      },
    },
    {
      name: 'username',
      type: 'text',
      admin: { readOnly: true, description: 'Discord username, refreshed on every sign-in.' },
    },
    {
      name: 'lastLoginAt',
      type: 'date',
      admin: { readOnly: true, date: { pickerAppearance: 'dayAndTime' } },
    },
    {
      name: 'notes',
      type: 'textarea',
      admin: { description: 'Private. Never shown on the site.' },
    },
  ],
}
