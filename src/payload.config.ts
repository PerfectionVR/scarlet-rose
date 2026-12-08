import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { buildConfig } from 'payload'
import sharp from 'sharp'

import { Media } from './collections/Media'
import { Members } from './collections/Members'
import { Petitions } from './collections/Petitions'
import { Users } from './collections/Users'
import { VaultItems } from './collections/VaultItems'
import { OrderLore } from './globals/OrderLore'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' · Scarlet Rose',
    },
  },
  collections: [Users, Members, Petitions, VaultItems, Media],
  globals: [OrderLore],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL ?? 'file:./scarlet-rose.db',
    },
  }),
  sharp,
})
