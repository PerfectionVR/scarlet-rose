import type { Metadata } from 'next'
import Link from 'next/link'
import type { ReactNode } from 'react'

import { Ambient } from '@/components/Ambient'
import { Nav } from '@/components/Nav'
import { PetitionForm } from '@/components/PetitionForm'
import { Section } from '@/components/Section'
import { getLatestPetition } from '@/lib/petitions'
import { getViewer } from '@/lib/session'

export const metadata: Metadata = {
  title: 'Petition the Rose',
  description: 'The Rose does not recruit. It notices.',
}

const BUTTON =
  'inline-block rounded-full bg-linear-to-b from-petal-400 to-petal-600 px-6 py-3 text-sm font-medium text-white shadow-[0_10px_40px_-12px_rgb(194_42_75/0.8)] transition hover:brightness-110'

function Word({ children }: { children: ReactNode }) {
  return (
    <div className="glass mx-auto max-w-2xl rounded-3xl p-8 text-center sm:p-12">{children}</div>
  )
}

export default async function PetitionPage() {
  const { member, clearance } = await getViewer()
  const petition = member && clearance < 1 ? await getLatestPetition(member.id) : null

  let body: ReactNode

  if (!member) {
    body = (
      <Word>
        <p className="text-base/7 text-petal-100/65">
          Present yourself first, so the Rose knows whose words these are.
        </p>
        <div className="mt-8 flex flex-col items-center gap-2">
          {/* A route handler that redirects to Discord: a plain anchor, never prefetched. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/auth/discord" className={BUTTON}>
            Present yourself
          </a>
          <span className="text-[11px] tracking-[0.2em] text-petal-100/40 uppercase">
            by Discord
          </span>
        </div>
        <p className="mt-8 text-xs text-petal-100/40">
          You will be returned to the vault. Come back here when you are known.
        </p>
      </Word>
    )
  } else if (clearance >= 1) {
    body = (
      <Word>
        <p className="font-display text-2xl text-petal-50">You are already of the Rose.</p>
        <p className="mt-3 text-base/7 text-petal-100/60">There is nothing left to ask.</p>
        <Link href="/vault" className={`${BUTTON} mt-8`}>
          Enter the vault
        </Link>
      </Word>
    )
  } else if (petition?.status === 'pending') {
    body = (
      <Word>
        <p className="font-display text-2xl text-petal-50">
          Your petition lies before the Rosewarder.
        </p>
        <p className="mt-3 text-base/7 text-petal-100/60">
          It will be read. Do not ask after it. Be worth finding in the meantime.
        </p>
      </Word>
    )
  } else if (petition?.status === 'accepted') {
    body = (
      <Word>
        <p className="font-display text-2xl text-petal-50">The Rose has noticed you.</p>
        <p className="mt-3 text-base/7 text-petal-100/60">
          {petition.answer || 'A warder will find you. Be where you can be found.'}
        </p>
      </Word>
    )
  } else {
    body = (
      <>
        {petition?.status === 'declined' ? (
          <div className="glass mx-auto mb-6 max-w-2xl rounded-3xl p-7 text-center">
            <p className="font-display text-2xl text-petal-50">The Rose has answered. Not yet.</p>
            <p className="mt-3 text-sm/6 whitespace-pre-line text-petal-100/60">
              {petition.answer || 'No reason was given. None is owed.'}
            </p>
            <p className="mt-3 text-xs text-petal-100/40">You may ask again, differently.</p>
          </div>
        ) : null}
        <div className="mx-auto max-w-2xl">
          <PetitionForm
            initial={{ characterName: member.displayName, about: '', plea: '' }}
          />
        </div>
      </>
    )
  }

  return (
    <>
      <Ambient />
      <Nav />
      <main id="content" className="mx-auto max-w-4xl px-5 pt-10 sm:px-8">
        <Section
          id="petition"
          kicker="The Gate"
          title="Petition the Rose"
          intro="The Rose does not recruit. It notices. Say who you are, and why you should be seen."
        >
          {body}
        </Section>
      </main>
    </>
  )
}
