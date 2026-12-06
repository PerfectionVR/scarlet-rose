import { revalidatePath } from 'next/cache'
import type { GlobalConfig } from 'payload'

import { defaultLore } from '@/content/lore'

export const OrderLore: GlobalConfig = {
  slug: 'order-lore',
  label: 'Order Lore',
  admin: {
    description: 'Everything shown on the public splash page.',
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      () => {
        try {
          revalidatePath('/')
        } catch {
          // Not running inside Next.js (e.g. Payload CLI); nothing to revalidate.
        }
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          name: 'hero',
          label: 'Hero',
          fields: [
            { name: 'eyebrow', type: 'text', defaultValue: defaultLore.hero.eyebrow },
            {
              name: 'title',
              type: 'text',
              required: true,
              defaultValue: defaultLore.hero.title,
            },
            { name: 'tagline', type: 'textarea', defaultValue: defaultLore.hero.tagline },
          ],
        },
        {
          label: 'Creed',
          fields: [
            {
              name: 'creed',
              type: 'array',
              labels: { singular: 'Tenet', plural: 'Tenets' },
              defaultValue: defaultLore.creed,
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'text', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Hierarchy',
          fields: [
            {
              name: 'hierarchy',
              type: 'array',
              labels: { singular: 'Rank', plural: 'Ranks' },
              defaultValue: defaultLore.hierarchy,
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'role', type: 'text', required: true },
                { name: 'description', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Reach',
          fields: [
            {
              name: 'reach',
              type: 'array',
              labels: { singular: 'Branch', plural: 'Branches' },
              defaultValue: defaultLore.reach,
              fields: [
                { name: 'name', type: 'text', required: true },
                { name: 'region', type: 'text', required: true },
                { name: 'description', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          name: 'closing',
          label: 'Closing quote',
          fields: [
            { name: 'quote', type: 'textarea', defaultValue: defaultLore.closing.quote },
            { name: 'attribution', type: 'text', defaultValue: defaultLore.closing.attribution },
          ],
        },
        {
          name: 'recruitment',
          label: 'Recruitment',
          fields: [
            { name: 'heading', type: 'text', defaultValue: defaultLore.recruitment.heading },
            { name: 'text', type: 'textarea', defaultValue: defaultLore.recruitment.text },
            {
              name: 'contactLabel',
              type: 'text',
              defaultValue: defaultLore.recruitment.contactLabel,
            },
            {
              name: 'contactValue',
              type: 'text',
              defaultValue: defaultLore.recruitment.contactValue,
            },
          ],
        },
      ],
    },
  ],
}
