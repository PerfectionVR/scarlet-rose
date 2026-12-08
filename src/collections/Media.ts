import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    // Administrators may browse the library. Everyone else may only fetch a file whose
    // address they were shown; the list itself is closed, so restricted likenesses
    // cannot be found by looking.
    // (A query rather than `true` for files, so a missing file answers "not found".)
    read: ({ req }) => {
      if (req.user) return true
      return (req.pathname ?? '').includes('/media/file/') ? { id: { exists: true } } : false
    },
  },
  upload: {
    mimeTypes: ['image/*'],
    // Stored once, at a sensible size, as WebP. This also strips any metadata.
    resizeOptions: { width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true },
    formatOptions: { format: 'webp', options: { quality: 82 } },
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
    },
  ],
}
