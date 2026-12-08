'use client'

import Link from 'next/link'
import { useActionState, useState } from 'react'

import {
  saveVaultItem,
  type VaultFormState,
  type VaultFormValues,
} from '@/app/(frontend)/vault/actions'
import {
  clearanceForVisibility,
  FATES,
  IMAGE_MAX_BYTES,
  IMAGE_TYPES,
  KINDS,
  RARITIES,
  VISIBILITIES,
  type Clearance,
} from '@/content/vault'

type VaultFormProps = {
  /** Present when amending an existing entry. */
  id?: number
  /** The likeness already attached, when amending. */
  currentImage?: { url: string; alt: string }
  initial: VaultFormValues
  clearance: Clearance
}

const LABEL = 'block text-[11px] font-medium tracking-[0.25em] text-petal-300/80 uppercase'
const INPUT =
  'mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-petal-50 transition placeholder:text-petal-100/25 focus:border-petal-300/40 focus:outline-none'

export function VaultForm({ id, currentImage, initial, clearance }: VaultFormProps) {
  const [state, action, pending] = useActionState<VaultFormState, FormData>(saveVaultItem, {})
  const [tooLarge, setTooLarge] = useState(false)
  const values = state.values ?? initial

  return (
    <form action={action} className="glass rounded-3xl p-7 sm:p-10">
      {id ? <input type="hidden" name="id" value={id} /> : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className={LABEL}>Name</span>
          <input
            name="name"
            required
            maxLength={120}
            defaultValue={values.name}
            className={INPUT}
          />
        </label>

        <label>
          <span className={LABEL}>Kind</span>
          <select name="kind" defaultValue={values.kind} className={INPUT}>
            {KINDS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className={LABEL}>Its worth</span>
          <select name="rarity" defaultValue={values.rarity} className={INPUT}>
            {RARITIES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="sm:col-span-2">
          <span className={LABEL}>Where it was found</span>
          <input name="origin" maxLength={120} defaultValue={values.origin} className={INPUT} />
        </label>

        <label className="sm:col-span-2">
          <span className={LABEL}>The account</span>
          <textarea
            name="description"
            required
            rows={8}
            maxLength={4000}
            defaultValue={values.description}
            placeholder="Write it as the Order would remember it."
            className={`${INPUT} resize-y leading-7`}
          />
        </label>

        <label>
          <span className={LABEL}>Who may look upon it</span>
          <select name="visibility" defaultValue={values.visibility} className={INPUT}>
            {VISIBILITIES.filter(
              (option) => clearanceForVisibility(option.value) <= clearance,
            ).map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          <span className={LABEL}>Its fate</span>
          <select name="fate" defaultValue={values.fate} className={INPUT}>
            {FATES.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <div className="sm:col-span-2">
          <label htmlFor="vault-image" className={LABEL}>
            Its likeness
          </label>
          {currentImage ? (
            // eslint-disable-next-line @next/next/no-img-element -- small preview of an uploaded file
            <img
              src={currentImage.url}
              alt={currentImage.alt}
              className="mt-3 h-32 w-auto rounded-xl border border-white/10 object-cover"
            />
          ) : null}
          <input
            id="vault-image"
            name="image"
            type="file"
            accept={IMAGE_TYPES.join(',')}
            onChange={(event) =>
              setTooLarge((event.target.files?.[0]?.size ?? 0) > IMAGE_MAX_BYTES)
            }
            className="mt-3 block w-full cursor-pointer text-sm text-petal-100/60 file:mr-4 file:cursor-pointer file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-sm file:text-petal-50 hover:file:bg-white/15"
          />
          <p className="mt-2 text-xs text-petal-100/40">
            {currentImage ? 'Choose another to replace it. ' : 'If one exists. '}
            PNG, JPEG or WebP, no larger than 8 MB.
          </p>
          {tooLarge ? (
            <p role="alert" className="mt-2 text-sm text-petal-300">
              That likeness is too large for the ledger.
            </p>
          ) : null}
          {currentImage ? (
            <label className="mt-3 flex items-center gap-2 text-sm text-petal-100/60">
              <input type="checkbox" name="removeImage" className="accent-petal-500" />
              Remove the likeness
            </label>
          ) : null}
        </div>
      </div>

      {state.error ? (
        <p role="alert" className="mt-6 text-sm text-petal-300">
          {state.error}
        </p>
      ) : null}

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending || tooLarge}
          className="rounded-full bg-linear-to-b from-petal-400 to-petal-600 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_40px_-12px_rgb(194_42_75/0.8)] transition hover:brightness-110 disabled:opacity-60"
        >
          {pending ? 'Committing…' : 'Commit to the vault'}
        </button>
        <Link
          href="/vault"
          className="rounded-full px-5 py-3 text-sm text-petal-100/60 transition hover:bg-white/5 hover:text-petal-50"
        >
          Leave it unrecorded
        </Link>
      </div>
    </form>
  )
}
