'use client'

import { useActionState } from 'react'

import {
  sendPetition,
  type PetitionFormState,
  type PetitionFormValues,
} from '@/app/(frontend)/petition/actions'
import { NAME_MAX_LENGTH, NAME_MIN_LENGTH } from '@/content/vault'

const LABEL = 'block text-[11px] font-medium tracking-[0.25em] text-petal-300/80 uppercase'
const INPUT =
  'mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-petal-50 transition placeholder:text-petal-100/25 focus:border-petal-300/40 focus:outline-none'

export function PetitionForm({ initial }: { initial: PetitionFormValues }) {
  const [state, action, pending] = useActionState<PetitionFormState, FormData>(sendPetition, {})
  const values = state.values ?? initial

  return (
    <form action={action} className="glass rounded-3xl p-7 text-left sm:p-10">
      <div className="grid gap-6">
        <label>
          <span className={LABEL}>The name you are known by</span>
          <input
            name="characterName"
            required
            minLength={NAME_MIN_LENGTH}
            maxLength={NAME_MAX_LENGTH}
            defaultValue={values.characterName}
            autoComplete="off"
            className={INPUT}
          />
        </label>

        <label>
          <span className={LABEL}>Who you are</span>
          <textarea
            name="about"
            required
            rows={5}
            minLength={20}
            maxLength={1500}
            defaultValue={values.about}
            placeholder="Your people, your calling, your bearing."
            className={`${INPUT} resize-y leading-7`}
          />
        </label>

        <label>
          <span className={LABEL}>Why the Rose should notice you</span>
          <textarea
            name="plea"
            required
            rows={6}
            minLength={20}
            maxLength={2000}
            defaultValue={values.plea}
            placeholder="Speak plainly. Flattery is noticed, and weighed against you."
            className={`${INPUT} resize-y leading-7`}
          />
        </label>
      </div>

      {state.error ? (
        <p role="alert" className="mt-6 text-sm text-petal-300">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="mt-8 cursor-pointer rounded-full bg-linear-to-b from-petal-400 to-petal-600 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_40px_-12px_rgb(194_42_75/0.8)] transition hover:brightness-110 disabled:opacity-60"
      >
        {pending ? 'Laying it down…' : 'Lay it before the Rose'}
      </button>
    </form>
  )
}
