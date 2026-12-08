import type { Metadata } from 'next'
import { redirect } from 'next/navigation'

import { Ambient } from '@/components/Ambient'
import { Nav } from '@/components/Nav'
import { Section } from '@/components/Section'
import { VaultForm } from '@/components/VaultForm'
import { getViewer } from '@/lib/session'

export const metadata: Metadata = { title: 'Record an Acquisition · The Order of the Scarlet Rose' }

export default async function NewVaultItemPage() {
  const { member, clearance } = await getViewer()
  if (!member || clearance < 1) redirect('/vault')

  return (
    <>
      <Ambient />
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pt-10 sm:px-8">
        <Section
          id="record"
          kicker="The Vault"
          title="Record an Acquisition"
          intro="Name it. Say where it was found. Say who may look upon it."
        >
          <VaultForm
            clearance={clearance}
            initial={{
              name: '',
              kind: 'relic',
              rarity: 'common',
              origin: '',
              description: '',
              visibility: 'members',
              fate: 'kept',
            }}
          />
        </Section>
      </main>
    </>
  )
}
