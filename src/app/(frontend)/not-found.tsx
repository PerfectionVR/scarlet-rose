import type { Metadata } from 'next'

import { Notice } from '@/components/Notice'

export const metadata: Metadata = { title: 'Nothing Grows Here' }

export default function NotFound() {
  return (
    <Notice kicker="Lost" title="Nothing Grows Here">
      The path you followed ends at a wall. Perhaps it was never a path. Perhaps it was closed
      behind you.
    </Notice>
  )
}
