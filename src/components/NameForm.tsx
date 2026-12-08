'use client'

import { useActionState } from 'react'

import { setCharacterName, type NameFormState } from '@/app/(frontend)/vault/actions'
import { NAME_MAX_LENGTH, NAME_MIN_LENGTH } from '@/content/vault'

/** Lets a member choose the character name they are shown by. Closed until asked for. */
export function NameForm({ name }: { name: string }) {
  const [state, action, pending] = useActionState<NameFormState, FormData>(setCharacterName, {})

  return (
    <details className="group mt-3">
      <summary className="inline-block cursor-pointer list-none rounded-full text-xs text-petal-100/45 transition hover:text-petal-50 [&::-webkit-details-marker]:hidden">
        Be known by another name
      </summary>

      <form action={action} className="mt-3 flex flex-wrap items-center gap-2">
        <label className="sr-only" htmlFor="character-name">
          Character name
        </label>
        <input
          id="character-name"
          name="name"
          required
          minLength={NAME_MIN_LENGTH}
          maxLength={NAME_MAX_LENGTH}
          defaultValue={name}
          key={name}
          autoComplete="off"
          className="w-56 rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm text-petal-50 transition focus:border-petal-300/40 focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer rounded-full border border-petal-300/25 px-4 py-2 text-sm text-petal-50 transition hover:bg-white/5 disabled:opacity-60"
        >
          {pending ? 'Writing…' : 'Take this name'}
        </button>
      </form>

      {state.error ? (
        <p role="alert" className="mt-2 text-sm text-petal-300">
          {state.error}
        </p>
      ) : state.saved ? (
        <p role="status" className="mt-2 text-sm text-petal-100/50">
          The ledger is amended.
        </p>
      ) : null}
    </details>
  )
}
