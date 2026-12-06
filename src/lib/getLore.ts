import 'server-only'

import config from '@payload-config'
import { getPayload } from 'payload'

import { defaultLore, type Lore } from '@/content/lore'

type UnknownRecord = Record<string, unknown>

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const text = (value: unknown, fallback: string): string =>
  typeof value === 'string' && value.trim().length > 0 ? value : fallback

function list<T extends Record<string, string>>(value: unknown, fallback: T[]): T[] {
  if (!Array.isArray(value) || value.length === 0) return fallback
  const keys = Object.keys(fallback[0] ?? {}) as (keyof T)[]

  const items = value.filter(isRecord).map((row) => {
    const item = {} as T
    for (const key of keys) {
      item[key] = text(row[key as string], '') as T[keyof T]
    }
    return item
  })

  return items.length > 0 ? items : fallback
}

function normalize(doc: unknown): Lore {
  if (!isRecord(doc)) return defaultLore

  const hero = isRecord(doc.hero) ? doc.hero : {}
  const closing = isRecord(doc.closing) ? doc.closing : {}
  const recruitment = isRecord(doc.recruitment) ? doc.recruitment : {}

  return {
    hero: {
      eyebrow: text(hero.eyebrow, defaultLore.hero.eyebrow),
      title: text(hero.title, defaultLore.hero.title),
      tagline: text(hero.tagline, defaultLore.hero.tagline),
    },
    creed: list(doc.creed, defaultLore.creed),
    hierarchy: list(doc.hierarchy, defaultLore.hierarchy),
    reach: list(doc.reach, defaultLore.reach),
    closing: {
      quote: text(closing.quote, defaultLore.closing.quote),
      attribution: text(closing.attribution, defaultLore.closing.attribution),
    },
    recruitment: {
      heading: text(recruitment.heading, defaultLore.recruitment.heading),
      text: text(recruitment.text, defaultLore.recruitment.text),
      contactLabel: text(recruitment.contactLabel, defaultLore.recruitment.contactLabel),
      contactValue: text(recruitment.contactValue, defaultLore.recruitment.contactValue),
    },
  }
}

/** Loads the Order's lore from Payload, falling back to the default copy. */
export async function getLore(): Promise<Lore> {
  try {
    const payload = await getPayload({ config })
    const doc: unknown = await payload.findGlobal({ slug: 'order-lore', depth: 0 })
    return normalize(doc)
  } catch (error) {
    console.error('[scarlet-rose] Could not load lore from Payload, using defaults.', error)
    return defaultLore
  }
}
