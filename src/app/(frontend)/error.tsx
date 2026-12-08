'use client'

import { useEffect } from 'react'

import { Notice } from '@/components/Notice'

export default function FrontendError({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <Notice
      kicker="Disturbed"
      title="The Garden Is Unsettled"
      actions={
        <button
          type="button"
          onClick={() => retry()}
          className="cursor-pointer rounded-full px-5 py-3 text-sm text-petal-100/60 transition hover:bg-white/5 hover:text-petal-50"
        >
          Try the door again
        </button>
      }
    >
      Something stirred that should not have. It will be seen to. Wait a moment, then try again.
    </Notice>
  )
}
