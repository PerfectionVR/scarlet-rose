import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'

import { Ambient } from '@/components/Ambient'
import { Nav } from '@/components/Nav'
import { Section } from '@/components/Section'
import { VaultForm } from '@/components/VaultForm'
import { clearanceForVisibility } from '@/content/vault'
import { getViewer } from '@/lib/session'
import { getVaultItem, keeperIdOf } from '@/lib/vault'

export const metadata: Metadata = { title: 'Amend an Entry · The Order of the Scarlet Rose' }

type Props = { params: Promise<{ id: string }> }

export default async function EditVaultItemPage({ params }: Props) {
  const { member, clearance } = await getViewer()
  if (!member || clearance < 1) redirect('/vault')

  const { id } = await params
  const item = await getVaultItem(Number(id))

  // Same answer for "does not exist" and "not yours", so nothing leaks.
  const mayAmend =
    item !== null &&
    clearanceForVisibility(item.visibility) <= clearance &&
    (clearance === 2 || keeperIdOf(item) === member.id)
  if (!item || !mayAmend) notFound()

  return (
    <>
      <Ambient />
      <Nav />
      <main className="mx-auto max-w-3xl px-5 pt-10 sm:px-8">
        <Section
          id="amend"
          kicker="The Vault"
          title="Amend an Entry"
          intro="The ledger remembers what it is told."
        >
          <VaultForm
            id={item.id}
            currentImage={
              typeof item.image === 'object' && item.image?.url
                ? { url: item.image.url, alt: item.image.alt }
                : undefined
            }
            clearance={clearance}
            initial={{
              name: item.name,
              kind: item.kind ?? 'relic',
              rarity: item.rarity,
              origin: item.origin ?? '',
              description: item.description,
              visibility: item.visibility,
              fate: item.fate,
            }}
          />
        </Section>
      </main>
    </>
  )
}
